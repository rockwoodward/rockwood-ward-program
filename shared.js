/* Shared helpers for the ward program (index.html) and the leadership page (admin.html). */
(function(){
/* Hymns of The Church of Jesus Christ of Latter-day Saints, in book order: hymn number = position + 1 */
const HYMNS = [
'The Morning Breaks','The Spirit of God','Now Let Us Rejoice','Truth Eternal','High on the Mountain Top','Redeemer of Israel','Israel, Israel, God Is Calling','Awake and Arise','Come, Rejoice','Come, Sing to the Lord',
'What Was Witnessed in the Heavens?','’Twas Witnessed in the Morning Sky','An Angel from on High','Sweet Is the Peace the Gospel Brings','I Saw a Mighty Angel Fly','What Glorious Scenes Mine Eyes Behold','Awake, Ye Saints of God, Awake!','The Voice of God Again Is Heard','We Thank Thee, O God, for a Prophet','God of Power, God of Right',
'Come, Listen to a Prophet’s Voice','We Listen to a Prophet’s Voice','We Ever Pray for Thee','God Bless Our Prophet Dear','Now We’ll Sing with One Accord','Joseph Smith’s First Prayer','Praise to the Man','Saints, Behold How Great Jehovah','A Poor Wayfaring Man of Grief','Come, Come, Ye Saints',
'O God, Our Help in Ages Past','The Happy Day at Last Has Come','Our Mountain Home So Dear','O Ye Mountains High','For the Strength of the Hills','They, the Builders of the Nation','The Wintry Day, Descending to Its Close','Come, All Ye Saints of Zion','O Saints of Zion','Arise, O Glorious Zion',
'Let Zion in Her Beauty Rise','Hail to the Brightness of Zion’s Glad Morning!','Zion Stands with Hills Surrounded','Beautiful Zion, Built Above','Lead Me into Life Eternal','Glorious Things of Thee Are Spoken','We Will Sing of Zion','Glorious Things Are Sung of Zion','Adam-ondi-Ahman','Come, Thou Glorious Day of Promise',
'Sons of Michael, He Approaches','The Day Dawn Is Breaking','Let Earth’s Inhabitants Rejoice','Behold, the Mountain of the Lord','Lo, the Mighty God Appearing!','Softly Beams the Sacred Dawning','We’re Not Ashamed to Own Our Lord','Come, Ye Children of the Lord','Come, O Thou King of Kings','Battle Hymn of the Republic',
'Raise Your Voices to the Lord','All Creatures of Our God and King','Great King of Heaven','On This Day of Joy and Gladness','Come, All Ye Saints Who Dwell on Earth','Rejoice, the Lord Is King!','Glory to God on High','A Mighty Fortress Is Our God','All Glory, Laud, and Honor','Sing Praise to Him',
'With Songs of Praise','Praise to the Lord, the Almighty','Praise the Lord with Heart and Voice','Praise Ye the Lord','In Hymns of Praise','God of Our Fathers, We Come unto Thee','Great Is the Lord','God of Our Fathers, Whose Almighty Hand','With All the Power of Heart and Tongue','God of Our Fathers, Known of Old',
'Press Forward, Saints','For All the Saints','Guide Us, O Thou Great Jehovah','Faith of Our Fathers','How Firm a Foundation','How Great Thou Art','God Is Love','Great God, Attend While Zion Sings','The Lord Is My Light','From All That Dwell below the Skies',
'Father, Thy Children to Thee Now Raise','For the Beauty of the Earth','Prayer of Thanksgiving','Come, Ye Thankful People','Now Thank We All Our God','Dearest Children, God Is Near You','Lead, Kindly Light','I Need Thee Every Hour','Nearer, Dear Savior, to Thee','Nearer, My God, to Thee',
'Guide Me to Thee','Jesus, Lover of My Soul','Precious Savior, Dear Redeemer','Jesus, Savior, Pilot Me','Master, the Tempest Is Raging','God Speed the Right','Lord, Accept Our True Devotion','The Lord Is My Shepherd','The Lord My Pasture Will Prepare','Cast Thy Burden upon the Lord',
'Rock of Ages','Savior, Redeemer of My Soul','Our Savior’s Love','Come unto Him','Come, Ye Disconsolate','Come, Follow Me','Come unto Jesus','Ye Simple Souls Who Stray','Come, We That Love the Lord','Lean on My Ample Arm',
'I’m a Pilgrim, I’m a Stranger','Though Deepening Trials','Oh, May My Soul Commune with Thee','Be Still, My Soul','How Gentle God’s Commands','How Long, O Lord Most Holy and True','Does the Journey Seem Long?','When Faith Endures','Where Can I Turn for Peace?','Be Thou Humble',
'More Holiness Give Me','God Is in His Holy Temple','Father in Heaven','I Believe in Christ','My Redeemer Lives','I Know That My Redeemer Lives','Testimony','Bless Our Fast, We Pray','In Fasting We Approach Thee','Did You Think to Pray?',
'Jesus, the Very Thought of Thee','Sweet Hour of Prayer','Let the Holy Spirit Guide','Secret Prayer','Prayer Is the Soul’s Sincere Desire','Gently Raise the Sacred Strain','Sweet Is the Work','Sabbath Day','As the Dew from Heaven Distilling','O Thou Kind and Gracious Father',
'We Meet, Dear Lord','God Be with You Till We Meet Again','Lord, We Ask Thee Ere We Part','Father, This Hour Has Been One of Joy','We Have Partaken of Thy Love','Sing We Now at Parting','Thy Spirit, Lord, Has Stirred Our Souls','Before Thee, Lord, I Bow My Head','Now the Day Is Over','Softly Now the Light of Day',
'The Lord Be with Us','Lord, We Come before Thee Now','Lord, Dismiss Us with Thy Blessing','Great God, to Thee My Evening Song','Abide with Me; ’Tis Eventide','Abide with Me!','Come, Let Us Sing an Evening Hymn','As the Shadows Fall','As Now We Take the Sacrament','God, Our Father, Hear Us Pray',
'With Humble Heart','In Humility, Our Savior','While of These Emblems We Partake','While of These Emblems We Partake','O God, the Eternal Father','’Tis Sweet to Sing the Matchless Love','’Tis Sweet to Sing the Matchless Love','O Lord of Hosts','Again, Our Dear Redeeming Lord','Father in Heaven, We Do Believe',
'Jesus of Nazareth, Savior and King','We’ll Sing All Hail to Jesus’ Name','In Remembrance of Thy Suffering','Upon the Cross of Calvary','Reverently and Meekly Now','Again We Meet around the Board','God Loved Us, So He Sent His Son','Thy Will, O Lord, Be Done','O Thou, Before the World Began','In Memory of the Crucified',
'Behold the Great Redeemer Die','He Died! The Great Redeemer Died','I Stand All Amazed','There Is a Green Hill Far Away','How Great the Wisdom and the Love','Jesus, Once of Humble Birth','O Savior, Thou Who Wearest a Crown','That Easter Morn','He Is Risen!','Christ the Lord Is Risen Today',
'Joy to the World','Oh, Come, All Ye Faithful','Angels We Have Heard on High','Silent Night','Once in Royal David’s City','Away in a Manger','It Came upon the Midnight Clear','O Little Town of Bethlehem','Hark! The Herald Angels Sing','With Wondering Awe',
'While Shepherds Watched Their Flocks','Far, Far Away on Judea’s Plains','The First Noel','I Heard the Bells on Christmas Day','Ring Out, Wild Bells','We Are Sowing','Come, Let Us Anew','We Give Thee But Thine Own','Because I Have Been Given Much','Lord, I Would Follow Thee',
'Dear to the Heart of the Shepherd','Hear Thou Our Hymn, O Lord','Have I Done Any Good?','I Have Work Enough to Do','We Are Marching On to Glory','Improve the Shining Moments','There Is Sunshine in My Soul Today','You Can Make the Pathway Bright','Today, While the Sun Shines','Scatter Sunshine',
'Father, Cheer Our Souls Tonight','Let Us Oft Speak Kind Words','Nay, Speak No Ill','Jesus, Mighty King in Zion','Should You Feel Inclined to Censure','Lord, Accept into Thy Kingdom','Do What Is Right','Behold Thy Sons and Daughters, Lord','Choose the Right','Know This, That Every Soul Is Free',
'Count Your Blessings','Praise God, from Whom All Blessings Flow','Let Us All Press On','Come Along, Come Along','This House We Dedicate to Thee','Onward, Christian Soldiers','We Love Thy House, O God','Up, Awake, Ye Defenders of Zion','Called to Serve','We Are All Enlisted',
'Behold! A Royal Army','Put Your Shoulder to the Wheel','Like Ten Thousand Legions Marching','True to the Faith','Carry On','As Zion’s Youth in Latter Days','Rejoice! A Glorious Sound Is Heard','O Thou Rock of Our Salvation','Hope of Israel','Who’s on the Lord’s Side?',
'Thy Servants Are Prepared','Go, Ye Messengers of Glory','Go Forth with Faith','Hark, All Ye Nations!','Arise, O God, and Shine','The Time Is Far Spent','How Wondrous and Great','Come, All Whose Souls Are Lighted','Jehovah, Lord of Heaven and Earth','I’ll Go Where You Want Me to Go',
'Oh, Holy Words of Truth and Love','Oh Say, What Is Truth?','Truth Reflects upon Our Senses','The Iron Rod','Men Are That They Might Have Joy','Come Away to the Sunday School','As I Search the Holy Scriptures','Thanks for the Sabbath School','Thy Holy Word','Welcome, Welcome, Sabbath Morning',
'Help Me Teach with Inspiration','We Meet Again in Sabbath School','The Glorious Gospel Light Has Shone','If You Could Hie to Kolob','God Moves in a Mysterious Way','Oh, What Songs of the Heart','Rise, Ye Saints, and Temples Enter','How Beautiful Thy Temples, Lord','Holy Temples on Mount Zion','Rejoice, Ye Saints of Latter Days',
'Turn Your Hearts','O My Father','Each Life That Touches Ours for Good','Love at Home','O Love That Glorifies the Son','Our Father, by Whose Name','From Homes of Saints Glad Songs Arise','Home Can Be a Heaven on Earth','Children of Our Heavenly Father','Families Can Be Together Forever',
'I Am a Child of God','I Know My Father Lives','Keep the Commandments','Teach Me to Walk in the Light','The Light Divine','God’s Daily Care','In Our Lovely Deseret','Love One Another','As Sisters in Zion (Women)','A Key Was Turned in Latter Days (Women)',
'We Meet Again as Sisters (Women)','We Ever Pray for Thee (Women)','God Is Love (Women)','How Gentle God’s Commands (Women)','Jesus, the Very Thought of Thee (Women)','The Lord Is My Shepherd (Women)','Sweet Is the Work (Women)','Love at Home (Women)','Ye Elders of Israel (Men)','The Priesthood of Our Lord (Men)',
'Ye Who Are Called to Labor (Men)','Come, All Ye Sons of God (Men)','Rise Up, O Men of God (Men’s Choir)','Rise Up, O Men of God (Men)','See the Mighty Priesthood Gathered (Men’s Choir)','Come, Come, Ye Saints (Men’s Choir)','Go, Ye Messengers of Heaven (Men’s Choir)','An Angel from on High (Men’s Choir)','Thy Servants Are Prepared (Men’s Choir)','See, the Mighty Angel Flying (Men’s Choir)',
'Oh Say, What Is Truth? (Men’s Choir)','Come, O Thou King of Kings (Men’s Choir)','High on the Mountain Top (Men’s Choir)','I Need Thee Every Hour (Men’s Choir)','Brightly Beams Our Father’s Mercy (Men’s Choir)','School Thy Feelings (Men’s Choir)','O Home Beloved (Men’s Choir)','America the Beautiful','My Country, ’Tis of Thee','The Star-Spangled Banner',
'God Save the King'
];
const SLUG_EX = {173:"while-of-these-emblems-we-partake-saul",174:"while-of-these-emblems-we-partake-aeolian",176:"tis-sweet-to-sing-the-matchless-love-meredith",177:"tis-sweet-to-sing-the-matchless-love-hancock"};
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const slug = n => SLUG_EX[n] || HYMNS[n-1].toLowerCase().replace(/[\u2019']/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
const hymnUrl = n => "https://www.churchofjesuschrist.org/study/manual/hymns/" + slug(n) + "?lang=eng";
function hymnNum(v){
  const m = String(v||"").match(/^\s*#?(\d{1,3})\s*(?:\|.*)?$/);
  const n = m ? +m[1] : 0;
  return n >= 1 && n <= HYMNS.length ? n : 0;
}
function hymnHtml(v){
  const s = String(v||"").trim();
  if (!s) return "";
  const n = hymnNum(s);
  if (n) return `<span class="hn">#${n}</span><a href="${esc(hymnUrl(n))}" target="_blank" rel="noopener">${esc(HYMNS[n-1])}</a>`;
  return esc(s);
}
function hymnPlain(v){
  const s = String(v||"").trim();
  const n = hymnNum(s);
  return n ? `#${n}  ${HYMNS[n-1]}` : s;
}
function hymnHint(v){
  const s = String(v||"").trim();
  if (!s) return "";
  const n = hymnNum(s);
  if (n) return `#${n}: ${HYMNS[n-1]}`;
  return /^\d+$/.test(s) ? `No hymn with that number (1 to ${HYMNS.length})` : "Shown as typed";
}
function isFast(d){
  if (d.meetingType === "testimony") return true;
  if (d.meetingType === "regular") return false;
  const t = new Date((d.date || "") + "T12:00:00");
  return !isNaN(t) && t.getDay() === 0 && t.getDate() <= 7;
}
function fmtDate(iso){
  const d = new Date(iso + "T12:00:00");
  return isNaN(d) ? (iso || "") : d.toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"});
}
function fmtTime(v){
  const m = String(v||"").match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return "";
  const h = +m[1];
  return `${((h + 11) % 12) + 1}:${m[2]} ${h >= 12 ? "p.m." : "a.m."}`;
}
/* The order of the meeting, shared by the public page and the conducting sheet. */
function flow(d){
  const spk = (d.speakers || []).filter(s => s && (s.name || s.topic));
  const out = [{t:"welcome", who:d.conducting}];
  if (d.openingHymn) out.push({t:"hymn", label:"Opening hymn", v:d.openingHymn});
  if (d.invocation) out.push({t:"prayer", label:"Invocation", who:d.invocation});
  if (d.business || d._forceBusiness) out.push({t:"business", text:d.business || ""});
  if (d.sacramentHymn) out.push({t:"hymn", label:"Sacrament hymn", v:d.sacramentHymn});
  out.push({t:"sacrament"});
  if (d.ordinances) out.push({t:"ordinances", text:d.ordinances});
  if (isFast(d)) {
    out.push({t:"testimonies"});
  } else {
    const mid = (d.middle || d.middlePerformer)
      ? {t:"middle", label:d.middleType || "Musical number", v:d.middle, who:d.middlePerformer} : null;
    if (spk.length > 1 && mid) {
      out.push({t:"speakers", list:spk.slice(0,-1)}, mid, {t:"speakers", list:spk.slice(-1)});
    } else {
      if (spk.length) out.push({t:"speakers", list:spk});
      if (mid) out.push(mid);
    }
  }
  if (d.closingHymn) out.push({t:"hymn", label:"Closing hymn", v:d.closingHymn});
  if (d.benediction) out.push({t:"prayer", label:"Benediction", who:d.benediction});
  return out;
}
window.Ward = {HYMNS, esc, hymnNum, hymnUrl, hymnHtml, hymnPlain, hymnHint, isFast, fmtDate, fmtTime, flow};
if (typeof module !== "undefined") module.exports = window.Ward;
})();
