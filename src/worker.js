// The ward program's small server. It does two jobs:
//   GET  /api/program  public: returns the published program
//   POST /api/admin    leadership only: checks the PIN, then confirms it (login) or saves the program (publish)
// Every other address is served from the /public folder.
// The PIN lives in a Cloudflare secret called ADMIN_PIN. It is never in the page code.

const enc = new TextEncoder();
const MAX_TRIES = 8;          // wrong PINs allowed per device address...
const LOCK_SECONDS = 900;     // ...before waiting 15 minutes

async function sameText(a, b) {
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(a)),
    crypto.subtle.digest("SHA-256", enc.encode(b))
  ]);
  const x = new Uint8Array(ha), y = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

const str = (v, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Only these fields are ever saved. Conducting-sheet-only items (releasings, sustainings,
// notes, speaker times, "read from the pulpit" flags) are dropped here even if a page sends them.
function cleanProgram(d) {
  const out = {};
  for (const k of ["ward","stake","date","startTime","theme","meetingType","presiding","conducting","chorister","organist",
    "openingHymn","invocation","business","sacramentHymn","ordinances","middleType","middle","middlePerformer",
    "closingHymn","benediction","schedule","leadership","updated"]) out[k] = str(d[k], k === "schedule" || k === "leadership" || k === "business" ? 4000 : 300);
  out.speakers = (Array.isArray(d.speakers) ? d.speakers : []).slice(0, 12)
    .map(s => ({ name: str(s && s.name, 200), topic: str(s && s.topic, 300) }))
    .filter(s => s.name || s.topic);
  out.announcements = (Array.isArray(d.announcements) ? d.announcements : []).slice(0, 40)
    .map(a => ({
      title: str(a && a.title, 200), details: str(a && a.details, 2000),
      date: str(a && a.date, 10), start: str(a && a.start, 5), end: str(a && a.end, 5), where: str(a && a.where, 300)
    }))
    .filter(a => a.title || a.details);
  return out;
}


async function handleProgram(env) {
  const raw = env.WARD_KV ? await env.WARD_KV.get("program") : null;
  return new Response(raw || "null", {
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}

async function handleAdmin(request, env) {
  const json = (o, status = 200) => new Response(JSON.stringify(o), {
    status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
  if (!env.ADMIN_PIN || !env.WARD_KV) return json({ error: "The server is not set up yet (missing PIN or storage)." }, 500);

  let body;
  try { body = await request.json(); } catch { return json({ error: "Bad request." }, 400); }

  const lockKey = "lock:" + (request.headers.get("CF-Connecting-IP") || "unknown");
  const tries = parseInt((await env.WARD_KV.get(lockKey)) || "0", 10);
  if (tries >= MAX_TRIES) return json({ error: "Too many wrong PINs. Please wait 15 minutes and try again." }, 429);

  const ok = typeof body.pin === "string" && body.pin.length > 0 && await sameText(body.pin, String(env.ADMIN_PIN));
  if (!ok) {
    await env.WARD_KV.put(lockKey, String(tries + 1), { expirationTtl: LOCK_SECONDS });
    return json({ error: "That PIN is not correct." }, 401);
  }
  if (tries) await env.WARD_KV.delete(lockKey);

  if (body.action === "login") return json({ ok: true });

  if (body.action === "publish") {
    if (!body.data || typeof body.data !== "object") return json({ error: "No program was sent." }, 400);
    const data = cleanProgram(body.data);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.updated)) data.updated = new Date().toISOString().slice(0, 10);
    await env.WARD_KV.put("program", JSON.stringify(data));
    return json({ ok: true });
  }
  return json({ error: "Unknown request." }, 400);
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/program" && request.method === "GET") return handleProgram(env);
    if (pathname === "/api/admin" && request.method === "POST") return handleAdmin(request, env);
    if (pathname.startsWith("/api/")) return new Response("Not found", { status: 404 });
    return env.ASSETS.fetch(request);   // everything else is the website files in /public
  }
};
