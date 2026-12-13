// Public: returns the published ward program (no PIN needed). Nothing private is ever stored here.
export async function onRequestGet({ env }) {
  const raw = env.WARD_KV ? await env.WARD_KV.get("program") : null;
  return new Response(raw || "null", {
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}
