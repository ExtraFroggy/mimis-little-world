/* ============================================================
   Mimi's Little World — rendering & interactions
   All content comes from data.js (window.SITE_DATA).
   You should never need to edit this file!
   ============================================================ */
let D = window.SITE_DATA;
try {
  const override = localStorage.getItem("mimi-site-data-override-v1");
  const parsed = override ? JSON.parse(override) : null;
  /* only trust a saved override that actually looks like the site data */
  if(parsed && typeof parsed === "object" && parsed.profile && Array.isArray(parsed.cats) && Array.isArray(parsed.posts)) D = parsed;
} catch(e){}
const $  = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Profile / Hero ---------- */
function initProfile(){
  const p = D.profile;
  if(!document.getElementById("heroName")){
    const bn = $("#brandName"); if(bn) bn.textContent = p.name;
    const fn = $("#footerName"); if(fn) fn.textContent = p.name;
    document.title = `${p.name}'s Little World ✿ handmade with love`;
    return;
  }
  document.title = `${p.name}'s Little World ✿ handmade with love`;
  $("#brandName").textContent = p.name;
  $("#heroName").textContent = p.name;
  $("#footerName").textContent = p.name;
  $("#heroTagline").textContent = p.tagline;
  $("#heroPhoto").src = p.heroPhoto;
  $("#heroCaption").textContent = p.heroCaption;
  $("#aboutIntro").textContent = p.fullIntro;
  $("#aboutBio").innerHTML = p.bio.map(t => `<p>${esc(t)}</p>`).join("");
  $("#moodToday").textContent = p.moodToday;

  const facts = [
    ["📍 based in", p.location],
    ["🎂 birthday", p.birthday],
    ["💼 by day", p.occupation],
  ];
  $("#aboutFacts").innerHTML = facts.map(([k,v]) => `<span class="fact-chip"><b>${esc(k)}:</b> ${esc(v)}</span>`).join("");

  $("#favoritesList").innerHTML = p.favorites.map(f =>
    `<li><span class="fav-label">${esc(f.label)}</span><span class="fav-val">${esc(f.value)}</span></li>`).join("");

  const chips = [
    [`<b>${D.cats.length}</b> cats in charge`],
    [`<b>${D.projects.filter(x=>x.status==="finished").length}</b> makes finished`],
    [`<b>${D.books.filter(x=>x.status==="read").length}</b> books read`],
    [`<b>${D.books[0].progress ?? 0}%</b> into current book`],
    [`<b>${D.gallery.length}</b> moments scrapbooked`],
  ];
  $("#heroChips").innerHTML = chips.map(([c]) => `<span class="hero-chip">${c}</span>`).join("");

  $("#polaroidMini").innerHTML = p.polaroids.map(pol => `
    <figure class="polaroid tilt-r" data-tilt>
      <img src="${esc(pol.img)}" alt="${esc(pol.caption)}" loading="lazy" />
      <figcaption class="hand">${esc(pol.caption)}</figcaption>
      <span class="tape tape-yellow"></span>
    </figure>`).join("");

  const words = ["crochet ✿","knitting ♡","cats 🐱","books 📚","movies 🍿","skincare ✨","yummy food 🍓","shopping 🛍️","cozy days 🧸","handmade with love 🎀"];
  const seq = [...words, ...words];
  $("#marqueeTrack").innerHTML = seq.map(w => `<span>${esc(w)}</span><span>✿</span>`).join("");
}
boot("profile", initProfile);

/* ---------- Shared helpers (Level 2) ---------- */
/* in-memory copy of saved data: if the browser blocks storage (private/sandboxed
   preview/strict privacy), everything still works for the rest of the visit */
const memStore = {};
function storeGet(k, fb){
  try{ const v = localStorage.getItem(k); if(v) return JSON.parse(v); }catch(e){}
  return Object.prototype.hasOwnProperty.call(memStore, k) ? JSON.parse(memStore[k]) : fb;
}
function storeSet(k, v){
  const s = JSON.stringify(v); memStore[k] = s;
  try{ localStorage.setItem(k, s); }catch(e){}
}
/* sessionStorage can throw too (blocked cookies, sandboxed preview, strict privacy) */
function sessionGet(k){ try{ return sessionStorage.getItem(k); }catch(e){ return null; } }
function sessionSet(k, v){ try{ sessionStorage.setItem(k, v); }catch(e){} }
function todayKey(){ return new Date().toISOString().slice(0,10); }
function nextOccurrence(iso){
  if(!iso) return null;
  const [,m,d] = iso.split("-").map(Number);
  const now = new Date(); let t = new Date(now.getFullYear(), m-1, d);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if(t < today) t = new Date(now.getFullYear()+1, m-1, d);
  return t;
}
function daysUntil(iso){
  const t = nextOccurrence(iso); if(!t) return null;
  const now = new Date();
  return Math.round((t - new Date(now.getFullYear(),now.getMonth(),now.getDate())) / 86400000);
}
function confettiBurst(x, y){
  if(REDUCED_MOTION()) return;
  const cx = x ?? innerWidth/2, cy = y ?? innerHeight/3;
  for(let i=0;i<26;i++){
    const s = document.createElement("span"); s.className = "confetti-bit";
    s.textContent = ["♡","✿","✨","🎀","⭐"][i % 5];
    s.style.left = (cx + (Math.random()*260-130)) + "px";
    s.style.top = (cy + (Math.random()*40-20)) + "px";
    s.style.animationDelay = (Math.random()*0.25) + "s";
    document.body.appendChild(s); setTimeout(() => s.remove(), 2100);
  }
}
function petLevel(n){
  if(n >= 500) return "Certified Cat Whisperer 🏆";
  if(n >= 200) return "Chief Purr Officer";
  if(n >= 100) return "Professional Cat Petter";
  if(n >= 50)  return "Trusted Lap Human";
  if(n >= 20)  return "Official Treat Giver";
  if(n >= 5)   return "Apprentice Petter";
  return "Stranger (so far)";
}
let currentCatIndex = 0;
function petCat(i, x, y){
  const key = "mimi-pets-v1";
  const pets = storeGet(key, {});
  pets[D.cats[i].name] = (pets[D.cats[i].name] || 0) + 1;
  storeSet(key, pets);
  const lines = ["purr purr purr…","*happy blink*","that’s the spot ♡","purr intensifies","*loaf mode achieved*","mrrp! (cat for thank you)"];
  const msg = lines[Math.floor(Math.random()*lines.length)];
  const pm = $("#petMsg"); if(pm && currentCatIndex===i) pm.textContent = msg;
  $("#petCount").textContent = `♡ ${pets[D.cats[i].name]} pets · ${petLevel(pets[D.cats[i].name])}`;
  const f = document.createElement("span"); f.className = "pet-float";
  f.textContent = ["♡","purr…","♡"][Math.floor(Math.random()*3)];
  f.style.left = (x ?? innerWidth/2) + "px"; f.style.top = (y ?? innerHeight/2) + "px";
  f.style.fontSize = (18 + Math.random()*8) + "px";
  document.body.appendChild(f); setTimeout(() => f.remove(), 1150);
  renderCats(true);
}

/* ---------- Cats ---------- */
function renderCats(keepIn=false){
  const pets = storeGet("mimi-pets-v1", {});
  $("#catsGrid").innerHTML = D.cats.map((c,i) => {
    const bdays = c.birthISO ? daysUntil(c.birthISO) : null;
    return `
    <article class="card cat-card reveal ${keepIn?'in':''}" id="cat-${esc(c.name.toLowerCase().replace(/[^a-z0-9]+/g,'-'))}" data-cat="${i}" tabindex="0" role="button" aria-label="About ${esc(c.name)}">
      <span class="tape" style="--x:0"></span>
      <div class="cat-photo">
        <img src="${esc(c.img)}" alt="${esc(c.name)} the cat" loading="lazy" />
        <span class="cat-badge">${esc(c.emoji)} ${esc(c.title)}</span>
      </div>
      <h3>${esc(c.name)}</h3>
      <p class="cat-title">${esc(c.breed)}</p>
      <div class="tag-row">${c.personality.map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div>
      ${bdays !== null ? `<span class="bday-chip">🎂 birthday in ${bdays} day${bdays===1?'':'s'}</span>` : ""}
      <div class="pet-btn-row"><button type="button" class="btn btn-pink small" data-pet="${i}">pet ${esc(c.name)} ♡ ${pets[c.name]||0}</button></div>
      <p class="cat-cta">click card for full biography ↓</p>
    </article>`; }).join("");

  $$(".cat-card").forEach(card => {
    const open = () => openCat(+card.dataset.cat);
    card.addEventListener("click", e => { if(!e.target.closest("[data-pet]")) open(); });
    card.addEventListener("keydown", e => { if(e.key==="Enter"||e.key===" "){ e.preventDefault(); open(); }});
  });
  $$("[data-pet]").forEach(btn => btn.addEventListener("click", e => {
    e.stopPropagation(); petCat(+btn.dataset.pet, e.clientX, e.clientY);
  }));
}
function openCat(i){
  const c = D.cats[i];
  $("#catModalImg").src = c.img;
  $("#catModalImg").alt = c.name;
  $("#catModalTitle").textContent = `${c.emoji} ${c.title}`;
  $("#catModalName").textContent = c.name;
  $("#catModalMeta").textContent = `${c.breed} · ${c.age}`;
  $("#catModalTags").innerHTML = c.personality.map(t=>`<span class="tag">${esc(t)}</span>`).join("");
  $("#catModalBio").textContent = c.bio;
  $("#catModalLoves").innerHTML = c.loves.map(x=>`<li>${esc(x)}</li>`).join("");
  $("#catModalHates").innerHTML = c.hates.map(x=>`<li>${esc(x)}</li>`).join("");
  $("#catModalFact").textContent = `★ fun fact: ${c.funFact}`;
  currentCatIndex = i;
  $("#petName").textContent = c.name;
  $("#petMsg").textContent = "";
  const petsNow = storeGet("mimi-pets-v1", {})[c.name] || 0;
  $("#petCount").textContent = `♡ ${petsNow} pets · ${petLevel(petsNow)}`;
  const bd = c.birthISO ? daysUntil(c.birthISO) : null;
  $("#catModalBirthday").textContent = bd !== null ? `🎂 next birthday in ${bd} day${bd===1?'':'s'} — cake-based celebrations are mandatory` : "";
  $("#catModalDestroyed").innerHTML = (c.destroyed||[]).map(x=>`<li>${esc(x)}</li>`).join("") || "<li>no crimes on record (yet)</li>";
  const m = $("#catModal"); m.classList.add("open"); m.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden"; focusInto(m);
}
function closeCat(){
  const m = $("#catModal"); if(!m || !m.classList.contains("open")) return;
  m.classList.remove("open"); m.setAttribute("aria-hidden","true");
  document.body.style.overflow = ""; restoreFocus();
}
$$("#catModal [data-close]").forEach(el => el.addEventListener("click", closeCat));
$("#petBtn")?.addEventListener("click", e => petCat(currentCatIndex, e.clientX, e.clientY));

/* ---------- Journal ---------- */
let journalQuery = "", journalTag = "";
function postLikes(){ return storeGet("mimi-post-likes-v1", {}); }
function renderJournal(){
  const q = journalQuery.toLowerCase();
  const list = D.posts.map((post,i)=>({post,i})).filter(({post}) =>
    (!journalTag || (post.tags||[]).includes(journalTag)) &&
    (!q || `${post.title} ${post.excerpt} ${post.body} ${(post.tags||[]).join(" ")}`.toLowerCase().includes(q)));
  const likes = postLikes();
  $("#journalGrid").innerHTML = list.length ? list.map(({post,i}) => `
    <article class="card post-card reveal in" data-post="${i}">
      <span class="tape ${i%3===0?'tape-pink':i%3===1?'tape-mint':'tape-lav'}"></span>
      ${post.img ? `<img class="post-img" src="${esc(post.img)}" alt="" loading="lazy" />` : ""}
      <div class="post-meta"><span>${esc(post.date)}</span><span class="post-mood">${esc(post.mood)}</span></div>
      <h3>${esc(post.title)}</h3>
      <p class="post-excerpt">${esc(post.excerpt)}</p>
      <div style="display:flex;gap:8px;align-items:center;margin-top:auto;padding-top:12px;flex-wrap:wrap">
        <button class="btn btn-pink small" type="button" data-read="${i}">read the post ✿</button>
        <button class="post-like" type="button" data-like="${i}" style="margin-top:0">♡ ${likes[i]||0} loved</button>
      </div>
      <div class="tag-row" style="justify-content:flex-start;margin-top:10px">${(post.tags||[]).map(t=>`<span class="tag">#${esc(t)}</span>`).join("")}</div>
    </article>`).join("")
  : `<p class="board-empty">no diary entries match that search… try “cats” 🐱</p>`;

  $$("[data-read]").forEach(btn => btn.addEventListener("click", () => openPost(+btn.dataset.read)));
  $$("[data-like]").forEach(btn => btn.addEventListener("click", e => {
    const idx = btn.dataset.like; const l = postLikes();
    l[idx] = (l[idx]||0) + 1; storeSet("mimi-post-likes-v1", l);
    btn.textContent = `♡ ${l[idx]} loved`;
    confettiBurst(e.clientX, e.clientY);
  }));
  renderJournalTags(); renderMoodCalendar();
}
function renderJournalTags(){
  const tags = [...new Set(D.posts.flatMap(p => p.tags||[]))];
  $("#journalTags").innerHTML = `<button type="button" class="tag ${!journalTag?'active-tag':''}" data-jtag="">all ✿</button>` +
    tags.map(t=>`<button type="button" class="tag ${journalTag===t?'active-tag':''}" data-jtag="${esc(t)}">#${esc(t)}</button>`).join("");
  $$("[data-jtag]").forEach(b => b.addEventListener("click", () => { journalTag = b.dataset.jtag; renderJournal(); }));
}
function openPost(i){
  const p = D.posts[i];
  const img = $("#postModalImg");
  img.src = p.img || ""; img.alt = p.title || ""; img.style.display = p.img ? "" : "none";
  $("#postModalDate").textContent = p.date;
  $("#postModalMood").textContent = p.mood;
  $("#postModalTitle").textContent = p.title;
  $("#postModalBody").textContent = p.body;
  $("#postModalTags").innerHTML = (p.tags||[]).map(t=>`<span class="tag">#${esc(t)}</span>`).join("");
  const m = $("#postModal"); m.classList.add("open"); m.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden"; focusInto(m);
}
function closePost(){
  const m = $("#postModal"); if(!m || !m.classList.contains("open")) return;
  m.classList.remove("open"); m.setAttribute("aria-hidden","true"); document.body.style.overflow = ""; restoreFocus();
}
$$("#postModal [data-close-post]").forEach(el => el.addEventListener("click", closePost));
function parsePostDate(s){
  const d = new Date(s); return isNaN(d) ? null : d;
}
function renderMoodCalendar(){
  const cal = $("#moodCal"); if(!cal) return;
  const dates = D.posts.map((p,i)=>({p,i,d:parsePostDate(p.date)})).filter(x=>x.d);
  if(!dates.length){ cal.innerHTML = ""; return; }
  const ref = dates[dates.length-1].d;
  const y = ref.getFullYear(), mo = ref.getMonth();
  $("#moodCalMonth").textContent = ref.toLocaleDateString(undefined,{month:"long",year:"numeric"});
  const first = new Date(y, mo, 1);
  let startDay = (first.getDay() + 6) % 7; // Monday start
  const daysInMonth = new Date(y, mo+1, 0).getDate();
  const today = new Date();
  let html = "";
  for(let k=0;k<startDay;k++) html += `<div class="mood-day empty"></div>`;
  for(let day=1; day<=daysInMonth; day++){
    const hit = dates.find(x => x.d.getDate()===day && x.d.getMonth()===mo && x.d.getFullYear()===y);
    const isToday = today.getDate()===day && today.getMonth()===mo && today.getFullYear()===y;
    html += `<div class="mood-day ${hit?'has-post':''} ${isToday?'today':''}" ${hit?`data-calpost="${hit.i}" title="${esc(hit.p.title)}"`:''}>${hit?'♡':day}</div>`;
  }
  cal.innerHTML = html + `<div class="mood-weekdays" style="grid-column:1/-1"><span>mon</span><span>tue</span><span>wed</span><span>thu</span><span>fri</span><span>sat</span><span>sun</span></div>`;
  $$("[data-calpost]").forEach(el => el.addEventListener("click", () => openPost(+el.dataset.calpost)));
}
const journalSearchEl = $("#journalSearch");
if(journalSearchEl) journalSearchEl.addEventListener("input", e => { journalQuery = e.target.value; renderJournal(); });

/* ---------- Generic filter wiring ---------- */
function wireFilters(containerId, renderFn){
  const box = document.getElementById(containerId);
  if(!box) return;
  box.addEventListener("click", e => {
    const btn = e.target.closest(".chip"); if(!btn) return;
    $$(".chip", box).forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    renderFn(btn.dataset.filter);
  });
}
const statusLabel = { finished:["finished ♡","status-finished"], wip:["in progress 🧶","status-wip"], idea:["dreaming 💭","status-idea"] };

/* ---------- Projects ---------- */
function renderProjects(filter="all"){
  const list = D.projects.filter(p =>
    filter==="all" || p.status===filter || p.type===filter);
  $("#projectsGrid").innerHTML = list.length ? list.map((p,i) => `
    <article class="card project-card reveal in">
      <div class="project-media">
        <img src="${esc(p.img)}" alt="${esc(p.title)}" loading="lazy" />
        <span class="status-pill ${statusLabel[p.status][1]}">${statusLabel[p.status][0]}</span>
        <span class="type-pill">${p.type==="crochet" ? "🧶 crochet" : "🧵 knitting"}</span>
      </div>
      <div class="project-body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.desc)}</p>
        ${p.patternNotes ? `<details class="pattern-box"><summary>📝 pattern notes</summary><p style="margin-top:6px">${esc(p.patternNotes)}</p></details>` : ""}
        ${p.gallery?.length ? `<div class="mini-gallery">${p.gallery.map(g=>`<img src="${esc(g)}" alt="Progress photo for ${esc(p.title)}" loading="lazy" data-prog />`).join("")}</div>` : ""}
        ${p.status==="wip" ? `
          <div class="progress-wrap">
            <div class="progress-label"><span>progress</span><span>${p.progress ?? 0}%</span></div>
            <div class="progress"><div class="progress-bar" style="width:${p.progress ?? 0}%"></div></div>
          </div>` : ""}
        <div class="project-meta">
          <span>🧶 ${esc(p.yarn)}</span><span>⏰ ${esc(p.time)}</span><span>${esc(p.difficulty)}</span>
        </div>
      </div>
    </article>`).join("")
  : `<p class="board-empty">nothing here yet — check back soon! ✿</p>`;
}

/* ---------- Watching ---------- */
const hearts = n => `<span class="hearts">${"♡".repeat(n)}<span class="dim">${"♡".repeat(5-n)}</span></span>`;
function renderWatching(filter="all"){
  const list = D.watching.filter(w => filter==="all" || w.status===filter);
  const pill = { watching:"pill-watching · watching now", watched:"pill-watched · finished ♡", want:"pill-want · want to watch" };
  $("#watchGrid").innerHTML = list.length ? list.map(w => `
    <article class="card watch-card reveal in">
      <div class="watch-emoji">${w.emoji}</div>
      <div>
        <div class="watch-top"><h3>${esc(w.title)}</h3>${w.rating ? hearts(w.rating) : ""}</div>
        <p class="watch-meta">${esc(w.type)}</p>
        <p>${esc(w.note)}</p>
        <div class="watch-status"><span class="pill ${pill[w.status].split(" ")[0]}">${pill[w.status].split("·")[1].trim()}</span></div>
      </div>
    </article>`).join("")
  : `<p class="board-empty">nothing here yet ✿</p>`;
}

/* ---------- Books ---------- */
function renderBooks(filter="all"){
  const list = D.books.filter(b => filter==="all" || b.status===filter);
  const pill = { reading:"pill-watching · currently reading 🔖", read:"pill-watched · finished ♡", want:"pill-want · on the wishlist 💭" };
  $("#booksGrid").innerHTML = list.length ? list.map(b => `
    <article class="card book-card reveal in" style="border-left-color:${b.color}">
      <div class="watch-top">
        <span class="book-emoji">${b.emoji}</span>
        ${b.rating ? hearts(b.rating) : ""}
      </div>
      <h3>${esc(b.title)}</h3>
      <p class="book-author">${esc(b.author)}</p>
      <p>${esc(b.note)}</p>
      ${b.quote ? `<blockquote class="book-quote">“${esc(b.quote)}”<br><span style="font-size:15px">— my favourite line ♡</span></blockquote>` : ""}
      ${b.status==="reading" ? `
        <div class="progress-wrap" style="margin-top:12px">
          <div class="progress-label"><span>reading progress</span><span>${b.progress ?? 0}%</span></div>
          <div class="progress"><div class="progress-bar" style="width:${b.progress ?? 0}%"></div></div>
        </div>` : ""}
      <div class="watch-status"><span class="pill ${pill[b.status].split(" ")[0]}">${pill[b.status].split("·")[1].trim()}</span></div>
    </article>`).join("")
  : `<p class="board-empty">the shelf is empty here — for now! 📚</p>`;
}

/* ---------- Shopping ---------- */
function renderShop(filter="all"){
  const list = D.shopping.filter(s => filter==="all" || s.status===filter);
  $("#shopGrid").innerHTML = list.length ? list.map(s => `
    <article class="card shop-card reveal in">
      <div class="shop-media">
        ${s.img ? `<img src="${esc(s.img)}" alt="${esc(s.name)}" loading="lazy" />` : `<span class="no-img-emoji">${s.emoji}</span>`}
        <span class="status-pill ${s.status==="bought" ? "status-finished" : "status-idea"}" style="top:10px;left:10px">${s.status==="bought" ? "bought ♡" : "wishlist 💭"}</span>
      </div>
      <div class="shop-body">
        <h3>${esc(s.name)}</h3>
        <div><span class="shop-price">${esc(s.price)}</span> <span class="shop-from">· from ${esc(s.shop)}</span></div>
        <p>${esc(s.note)}</p>
        <div class="shop-tags">${(s.tags||[]).map(t=>`<span class="tag">#${esc(t)}</span>`).join("")}</div>
      </div>
    </article>`).join("")
  : `<p class="board-empty">nothing here... yet 🛍️</p>`;
}

/* ---------- Routine ---------- */
let routineMode = "am";
function routineChecks(){ return storeGet("mimi-routine-v1", {}); }
function renderRoutine(mode="am"){
  routineMode = mode;
  const steps = D.routine[mode];
  const ol = $("#routineSteps");
  ol.className = `routine-steps ${mode==="pm" ? "mode-pm" : ""}`;
  const tk = todayKey();
  const done = (routineChecks()[tk] || {})[mode] || [];
  ol.innerHTML = steps.map((s,i) => `
    <li class="${done.includes(i)?'done':''}" style="animation-delay:${i*70}ms">
      <label><input type="checkbox" data-step="${i}" ${done.includes(i)?'checked':''} />
      <span><b>${esc(s.step)}</b>${esc(s.detail)}</span></label>
    </li>`).join("");
  $$("#routineSteps input[type=checkbox]").forEach(cb => cb.addEventListener("change", () => {
    const all = routineChecks();
    all[tk] = all[tk] || {};
    const cur = new Set(all[tk][mode] || []);
    cb.checked ? cur.add(+cb.dataset.step) : cur.delete(+cb.dataset.step);
    all[tk][mode] = [...cur];
    if(cur.size === steps.length){
      all[tk][mode + "Complete"] = true;
      confettiBurst(innerWidth/2, innerHeight/3);
      const note = $("#routineProgressNote");
      if(note) note.textContent = "✨ routine complete! glowing era activated ✨";
    } else { delete all[tk][mode + "Complete"]; }
    storeSet("mimi-routine-v1", all);
    renderRoutine(mode); renderStreak();
  }));
  updateRoutineProgress();
}
function updateRoutineProgress(){
  const steps = D.routine[routineMode];
  const done = ((routineChecks()[todayKey()]||{})[routineMode]||[]).length;
  const pct = steps.length ? Math.round(done/steps.length*100) : 0;
  const bar = $("#routineProgressBar"); if(bar) bar.style.width = pct + "%";
  const note = $("#routineProgressNote");
  if(note && pct < 100) note.textContent = `${done}/${steps.length} done today — keep going ♡`;
}
function renderStreak(){
  const all = routineChecks();
  let streak = 0; const d = new Date();
  // count back from today (or yesterday if today not finished yet)
  const complete = day => { const k = day.toISOString().slice(0,10); const r = all[k]; return r && (r.amComplete || r.pmComplete); };
  if(!complete(d)) d.setDate(d.getDate()-1);
  while(complete(d)){ streak++; d.setDate(d.getDate()-1); }
  const el = $("#streakCount"); if(el) el.textContent = streak;
}
function renderRoutineStatic(){
  $("#routineIntro").textContent = D.routine.intro;
  $("#holyGrails").innerHTML = D.routine.holyGrails.map(g => {
    let badge = "";
    if(g.openedISO && g.monthsToUse){
      const exp = new Date(g.openedISO); exp.setMonth(exp.getMonth() + g.monthsToUse);
      const left = Math.ceil((exp - new Date()) / 86400000);
      badge = left < 0
        ? `<span class="expiry-badge soon">expired ${Math.abs(left)}d ago — repurchase soon!</span>`
        : left <= 45
          ? `<span class="expiry-badge soon">expires in ${left} days</span>`
          : `<span class="expiry-badge">fresh for ${left} more days ♡</span>`;
    }
    return `<li><b>${esc(g.name)}</b>${badge}<br>${esc(g.why)}</li>`;
  }).join("");
  $("#routineRules").innerHTML = D.routine.rules.map(r => `<li>${esc(r)}</li>`).join("");
  renderStreak();
}
$$(".ampm").forEach(btn => btn.addEventListener("click", () => {
  $$(".ampm").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderRoutine(btn.dataset.mode);
}));

/* ---------- Diet ---------- */
function renderDiet(){
  $("#dietIntro").textContent = D.diet.intro;
  $("#dietMeals").innerHTML = D.diet.meals.map((m,i) => `
    <div class="meal reveal" data-recipe="${i}" tabindex="0" role="button" aria-label="Recipe for ${esc(m.title)}">
      <div class="meal-emoji">${m.emoji}</div>
      <div><span class="meal-when">${esc(m.when)}</span><br><b>${esc(m.title)}</b><p>${esc(m.note)}</p><p class="hand" style="color:var(--pink);font-size:18px">tap for recipe ♡</p></div>
    </div>`).join("");
  $$("[data-recipe]").forEach(el => {
    const open = () => openRecipe(+el.dataset.recipe);
    el.addEventListener("click", open);
    el.addEventListener("keydown", e => { if(e.key==="Enter") open(); });
  });
  $("#dietPhil").innerHTML = D.diet.philosophy.map(f => `<li><b>${esc(f.label)}:</b> ${esc(f.value)}</li>`).join("");
  $("#dietCravings").innerHTML = D.diet.cravings.map(c => `<li>${esc(c)}</li>`).join("");
}

/* ---------- Gallery + Lightbox ---------- */
let lbIndex = 0, galleryAlbum = "all", visibleGallery = [];
function renderGallery(album="all"){
  galleryAlbum = album;
  visibleGallery = D.gallery.map((g,i)=>({g,i})).filter(({g}) => album==="all" || g.album===album);
  $("#galleryGrid").innerHTML = visibleGallery.length ? visibleGallery.map(({g,i}) => `
    <figure class="gal-item reveal in" data-lb="${i}" tabindex="0" role="button" aria-label="Photo: ${esc(g.caption)}">
      <img src="${esc(g.img)}" alt="${esc(g.caption)}" loading="lazy" />
      <figcaption>${esc(g.caption)}</figcaption>
      ${g.place ? `<p class="gal-place">📍 ${esc(g.place)}</p>` : ""}
      <span class="tape tape-pink" style="width:64px;height:18px;top:-9px"></span>
    </figure>`).join("")
  : `<p class="board-empty">no photos in this album yet 📸</p>`;
  $$(".gal-item").forEach(el => {
    el.addEventListener("click", () => openLB(+el.dataset.lb));
    el.addEventListener("keydown", e => { if(e.key==="Enter"){ openLB(+el.dataset.lb); }});
  });
}
function renderGalleryFilters(){
  const albums = ["all", ...new Set(D.gallery.map(g => g.album || "daily life"))];
  const labels = { all:"everything ✿", cats:"cats 🐱", crafts:"crafts 🧶", books:"books 📚", "daily life":"daily life 🌸" };
  $("#galleryFilters").innerHTML = albums.map(a =>
    `<button class="chip ${galleryAlbum===a?'active':''}" data-album="${esc(a)}">${labels[a] || esc(a)}</button>`).join("");
  $$("[data-album]").forEach(b => b.addEventListener("click", () => { galleryAlbum = b.dataset.album; renderGalleryFilters(); renderGallery(b.dataset.album); }));
}
function renderMemoryMap(){
  const grid = $("#memoryGrid"); if(!grid) return;
  grid.innerHTML = (D.memoryPlaces||[]).map((m,i) => `
    <button type="button" class="card memory-card reveal in" data-memory="${i}">
      <span class="mem-emoji">${m.emoji}</span>
      <h4>${esc(m.place)}</h4>
      <p class="mem-when">${esc(m.when)}</p>
      <p>${esc(m.memory)}</p>
    </button>`).join("");
  $$("[data-memory]").forEach(el => el.addEventListener("click", () => {
    const m = D.memoryPlaces[+el.dataset.memory];
    const dLat = 0.01;
    const src = `https://www.openstreetmap.org/export/embed.html?bbox=${m.lon-dLat}%2C${m.lat-dLat}%2C${m.lon+dLat}%2C${m.lat+dLat}&layer=mapnik&marker=${m.lat}%2C${m.lon}`;
    $("#mapFrame").innerHTML = `<iframe title="Map of ${esc(m.place)}" src="${src}" loading="lazy"></iframe>
      <p class="hand" style="font-size:21px;padding:12px">📍 ${esc(m.place)} — ${esc(m.memory)}</p>`;
    $("#mapFrame").scrollIntoView({behavior:"smooth", block:"center"});
  }));
}
function openLB(i){
  lbIndex = i;
  const g = D.gallery[lbIndex];
  $("#lbImg").src = g.img; $("#lbImg").alt = g.caption;
  const pos = visibleGallery.findIndex(x => x.i === lbIndex);
  $("#lbCaption").innerHTML = `${esc(g.caption)}${g.place ? `<br><span style="font-size:18px;color:var(--lav)">📍 ${esc(g.place)}</span>` : ""}${pos >= 0 ? `<br><span style="font-size:15px;color:var(--ink-soft)">photo ${pos+1} of ${visibleGallery.length}</span>` : ""}`;
  const box = $(".lightbox-box");
  if(box){
    let dl = $("#lbDownload");
    if(!dl){
      dl = document.createElement("a");
      dl.id = "lbDownload"; dl.className = "lb-download hand";
      dl.textContent = "⬇ save this photo ♡";
      dl.target = "_blank"; dl.rel = "noopener";
      box.appendChild(dl);
    }
    dl.href = g.img;
  }
  const lb = $("#lightbox"); lb.classList.add("open"); lb.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden"; focusInto(lb);
}
function closeLB(){
  const lb = $("#lightbox"); if(!lb || !lb.classList.contains("open")) return;
  lb.classList.remove("open"); lb.setAttribute("aria-hidden","true");
  document.body.style.overflow = ""; restoreFocus();
}
function stepLB(dir){
  lbIndex = (lbIndex + dir + D.gallery.length) % D.gallery.length;
  openLB(lbIndex);
}
$("#lbNext")?.addEventListener("click", () => stepLB(1));
$("#lbPrev")?.addEventListener("click", () => stepLB(-1));
$$("#lightbox [data-close-lb]").forEach(el => el.addEventListener("click", closeLB));
document.addEventListener("keydown", e => {
  if($("#lightbox").classList.contains("open")){
    if(e.key==="Escape") closeLB();
    if(e.key==="ArrowRight") stepLB(1);
    if(e.key==="ArrowLeft") stepLB(-1);
  }
  if(e.key==="Escape") closeCat();
});

/* ---------- Guestbook (local demo OR live Supabase backend) ---------- */
const GB_KEY = "mimi-guestbook-v1";
const NOTE_COLORS = ["#ffeef5","#efe9ff","#e6fff3","#fff7d6","#ffe9e9"];
const seedNotes = [
  { name: "your #1 fan", msg: "this website is the cutest thing on the internet and i will not be taking questions ♡", likes: 12, created_at: null },
  { name: "a very biased visitor", msg: "the cats deserve their own fan club. starting one. membership: mandatory.", likes: 8, created_at: null },
];
const backendOn = () => !!(D.backend?.supabaseUrl && D.backend?.supabaseAnonKey);
function sbFetch(path, opts={}){
  return fetch(`${D.backend.supabaseUrl}${path}`, {
    ...opts,
    headers: { apikey: D.backend.supabaseAnonKey, Authorization: `Bearer ${D.backend.supabaseAnonKey}`,
      "Content-Type": "application/json", Prefer: "return=representation", ...(opts.headers||{}) }
  });
}
function getNotes(){ return storeGet(GB_KEY, null) || [...seedNotes]; }
function saveNotes(n){ storeSet(GB_KEY, n); }
async function loadGuestbook(){
  const status = $("#backendStatus");
  if(backendOn()){
    try {
      const r = await sbFetch(`/rest/v1/guestbook?select=*&order=created_at.desc&limit=60`);
      if(!r.ok) throw new Error("bad response");
      const rows = await r.json();
      saveNotes(rows); renderGuestbook();
      if(status) status.textContent = "♡ live mode: notes here are shared with everyone, forever ♡";
      return;
    } catch(e){ /* fall through to demo */ }
  }
  renderGuestbook();
  if(status) status.textContent = "demo mode: notes save in this browser only — add free Supabase keys in data.js to make it live for everyone (see README)";
}
function renderGuestbook(){
  const notes = getNotes();
  const board = $("#guestBoard");
  if(!notes.length){ board.innerHTML = `<p class="board-empty">no notes yet — be the first to pin something sweet! 💌</p>`; return; }
  board.innerHTML = notes.map((n,i) => `
    <div class="note-card" style="background:${NOTE_COLORS[i % NOTE_COLORS.length]};transform:rotate(${(i%3-1)*1.6}deg)">
      ${backendOn() ? "" : `<button class="n-del" data-del="${i}" title="Remove note" aria-label="Remove note">✕</button>`}
      <span class="tape ${i%3===0?'tape-pink':i%3===1?'tape-mint':'tape-yellow'}" style="width:56px;height:16px;top:-8px"></span>
      <p class="n-name">${esc(n.name)}</p>
      <p class="n-msg">${esc(n.msg)}</p>
      ${n.created_at ? `<p class="n-time">${new Date(n.created_at).toLocaleDateString(undefined,{day:"numeric",month:"short"})}</p>` : ""}
      <button type="button" class="note-like" data-nlike="${i}">♡ ${n.likes||0} loved</button>
    </div>`).join("");
  $$("[data-del]", board).forEach(btn => btn.addEventListener("click", () => {
    const notes2 = getNotes(); notes2.splice(+btn.dataset.del, 1); saveNotes(notes2); renderGuestbook();
  }));
  $$("[data-nlike]", board).forEach(btn => btn.addEventListener("click", async e => {
    const notes2 = getNotes(); const note = notes2[+btn.dataset.nlike]; if(!note) return;
    note.likes = (note.likes||0) + 1;
    btn.textContent = `♡ ${note.likes} loved`;
    saveNotes(notes2);
    if(backendOn() && note.id){ try{ await sbFetch(`/rest/v1/guestbook?id=eq.${note.id}`, {method:"PATCH", body: JSON.stringify({likes: note.likes})}); }catch(err){} }
    confettiBurst(e.clientX, e.clientY);
  }));
}
$("#guestForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const name = $("#guestName").value.trim(), msg = $("#guestMsg").value.trim();
  if(!name || !msg) return;
  if(backendOn()){
    try {
      const r = await sbFetch(`/rest/v1/guestbook`, {method:"POST", body: JSON.stringify({name, msg})});
      if(!r.ok) throw new Error("post failed");
      e.target.reset(); littlePop(e.target); await loadGuestbook(); return;
    } catch(err){ /* fall back to local below */ }
  }
  const notes = getNotes();
  notes.unshift({ name, msg, likes: 0, created_at: new Date().toISOString() });
  saveNotes(notes);
  renderGuestbook();
  e.target.reset();
  littlePop(e.target);
});

/* tiny confetti-ish pop on submit */
function littlePop(anchor){
  const r = anchor.getBoundingClientRect();
  for(let i=0;i<10;i++){
    const s = document.createElement("span"); s.className = "sparkle";
    s.textContent = ["♡","✿","✨","🎀"][i % 4];
    s.style.left = (r.left + r.width/2 + (Math.random()*120-60)) + "px";
    s.style.top  = (r.top + Math.random()*30) + "px";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 850);
  }
}

/* ---------- Sparkle cursor trail ---------- */
let lastSpark = 0;
document.addEventListener("mousemove", e => {
  if(REDUCED_MOTION()) return;
  const now = Date.now();
  if(now - lastSpark < 90) return;
  lastSpark = now;
  const s = document.createElement("span");
  s.className = "sparkle";
  s.textContent = ["♡","✨","✿"][Math.floor(Math.random()*3)];
  s.style.left = (e.clientX + (Math.random()*14-7)) + "px";
  s.style.top  = (e.clientY + (Math.random()*10-5)) + "px";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 820);
});

/* ---------- Scroll reveal + nav active ----------
   Content is VISIBLE by default; it is only hidden for the scroll animation after
   JS has successfully armed the observer (html.js-reveal). If anything goes wrong
   (unsupported browser, reduced motion, a script error, blocked storage) the
   content is shown anyway — it can never be left invisible. */
const io = (typeof IntersectionObserver === "function") ? new IntersectionObserver(entries => {
  entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target);} });
}, { threshold: .05 }) : null;
function revealEverything(){
  $$(".reveal").forEach(el => el.classList.add("in"));
  document.documentElement.classList.remove("js-reveal");
}
function watchReveals(){
  const els = $$(".reveal:not(.in)");
  if(!els.length) return;
  if(!io || REDUCED_MOTION()){ revealEverything(); return; }
  document.documentElement.classList.add("js-reveal");
  els.forEach(el => io.observe(el));
  // belt-and-braces: even if the observer stays silent, anything at/above the viewport shows up
  const sweep = () => {
    let left = 0;
    els.forEach(el => {
      if(el.classList.contains("in")) return;
      if(el.getBoundingClientRect().top < innerHeight + 40){ el.classList.add("in"); io.unobserve(el); }
      else left++;
    });
    if(!left){ removeEventListener("scroll", sweep); removeEventListener("resize", sweep); }
  };
  setTimeout(sweep, 1200);
  addEventListener("scroll", sweep, { passive: true });
  addEventListener("resize", sweep);
}
/* any unexpected uncaught error must never leave sections hidden */
addEventListener("error", revealEverything);

const navIO = (typeof IntersectionObserver === "function") ? new IntersectionObserver(entries => {
  entries.forEach(en => {
    if(en.isIntersecting){
      $$(".nav-links a").forEach(a => { const h = a.getAttribute("href")||""; if(h.startsWith("#")) a.classList.toggle("active", h === "#"+en.target.id); });
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" }) : { observe(){} };

/* ---------- Mobile nav ---------- */
$("#navToggle")?.addEventListener("click", () => $("#navLinks").classList.toggle("open"));
$$(".nav-links a").forEach(a => a.addEventListener("click", () => $("#navLinks").classList.remove("open")));

/* Page detection (v0.2 multi-page site): only render sections that exist */
function has(id){ return !!document.getElementById(id); }
const REDUCED_MOTION = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/* modal focus management: remember trigger, focus inside, restore on close */
let lastFocusedEl = null;
function focusInto(container){
  lastFocusedEl = document.activeElement;
  const f = container.querySelector("button, a[href], input, select, textarea, [tabindex]");
  if(f) setTimeout(() => f.focus(), 30);
}
function restoreFocus(){
  if(lastFocusedEl && document.contains(lastFocusedEl)) lastFocusedEl.focus();
  lastFocusedEl = null;
}
/* keep Tab inside whichever modal/overlay is open */
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
function topOverlay(){ return $$(".modal.open, .lightbox.open, .search-overlay.open").pop() || null; }
document.addEventListener("keydown", e => {
  if(e.key !== "Tab") return;
  const box = topOverlay(); if(!box) return;
  const els = $$(FOCUSABLE, box); if(!els.length) return;
  const first = els[0], last = els[els.length - 1];
  if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
  else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  else if(!box.contains(document.activeElement)){ e.preventDefault(); first.focus(); }
});
function markActiveNav(){
  const page = location.pathname.split("/").pop() || "index.html";
  $$(".nav-links a").forEach(a => {
    const href = a.getAttribute("href") || "";
    if(href === page || (!page || page === "index.html") && (href === "index.html" || href === "./" || href === "/")) a.classList.add("active");
  });
}

/* ============================================================
   LEVEL 2 — themes, toys, planners, romantic extras
   ============================================================ */

/* --- Theme switcher (persistent + seasonal auto-suggestion) --- */
function applyTheme(name){
  const valid = ["strawberry","lavender"]; // pink & purple only ♡
  if(!valid.includes(name)) name = "strawberry";
  document.body.dataset.theme = name;
  storeSet("mimi-theme-v1", name);
  $$("#themeSwitcher button").forEach(b => b.classList.toggle("active", b.dataset.themeVal === name));
}
function initThemes(){
  $$("#themeSwitcher button").forEach(b => b.addEventListener("click", () => { applyTheme(b.dataset.themeVal); confettiBurst(innerWidth-80, 40); }));
  const saved = storeGet("mimi-theme-v1", null);
  if(saved && ["strawberry","lavender"].includes(saved)){ applyTheme(saved); return; }
  applyTheme("strawberry");
}

/* --- Get to know me: timeline, flip facts, quiz --- */
function renderGetToKnow(){
  $("#timeline").innerHTML = (D.timeline||[]).map(t => `
    <div class="tl-item reveal in"><div class="tl-dot">${t.emoji}</div>
      <div><span class="tl-when">${esc(t.when)}</span><br><b>${esc(t.title)}</b><p>${esc(t.text)}</p></div></div>`).join("");
  $("#flipGrid").innerHTML = (D.funFacts||[]).map(f => `
    <div class="flip-card reveal in" tabindex="0" role="button" aria-label="${esc(f.prompt)}">
      <span class="flip-q">${esc(f.prompt)}</span><span class="flip-a">${esc(f.fact)}</span>
    </div>`).join("");
  $$(".flip-card").forEach(c => {
    const flip = () => c.classList.toggle("revealed");
    c.addEventListener("click", e => { flip(); if(c.classList.contains("revealed")) confettiBurst(e.clientX, e.clientY); });
    c.addEventListener("keydown", e => { if(e.key==="Enter") flip(); });
  });
  renderQuiz();
}
let quizAnswers = {};
function renderQuiz(){
  const box = $("#quizBox"); if(!box) return;
  quizAnswers = {};
  const scoreEl = $("#quizScore"); if(scoreEl) scoreEl.textContent = "";
  box.innerHTML = (D.quiz||[]).map((q,qi) => `
    <p class="quiz-q">${qi+1}. ${esc(q.q)}</p>
    <div class="quiz-opts">${q.options.map((o,oi) =>
      `<button type="button" class="quiz-opt" data-quiz="${qi}" data-opt="${oi}">${esc(o)}</button>`).join("")}
    </div><p class="quiz-why" id="quizWhy${qi}"></p>`).join("");
  $$("[data-quiz]").forEach(btn => btn.addEventListener("click", e => {
    const qi = +btn.dataset.quiz, oi = +btn.dataset.opt, q = D.quiz[qi];
    if(quizAnswers[qi] !== undefined) return;
    quizAnswers[qi] = oi;
    $$(`[data-quiz="${qi}"]`).forEach(b => {
      b.disabled = true;
      if(+b.dataset.opt === q.answer) b.classList.add("correct");
      else if(b === btn) b.classList.add("wrong");
    });
    $("#quizWhy"+qi).textContent = oi === q.answer ? `✓ ${q.why}` : `✗ ${q.why}`;
    if(oi === q.answer) confettiBurst(e.clientX, e.clientY);
    const score = Object.entries(quizAnswers).filter(([k,v]) => D.quiz[k].answer === v).length;
    const done = Object.keys(quizAnswers).length === D.quiz.length;
    $("#quizScore").textContent = done
      ? (score === D.quiz.length ? `🎉 ${score}/${D.quiz.length} — you know me SO well!` : `${score}/${D.quiz.length} — not bad, bestie! retake ↺ below`)
      : `${score} correct so far…`;
    if(done && score === D.quiz.length) setTimeout(() => confettiBurst(innerWidth/2, innerHeight/2), 250);
  }));
  const again = document.createElement("button");
  again.type = "button"; again.className = "chip"; again.textContent = "↺ retake quiz";
  again.style.marginTop = "14px";
  again.addEventListener("click", renderQuiz);
  box.appendChild(again);
}

/* --- Cat cam + destroyed log --- */
function renderCatOfDay(){
  const box = $("#catOfDay"); if(!box || !D.cats?.length) return;
  const idx = Math.floor(Date.now() / 86400000) % D.cats.length;
  const c = D.cats[idx];
  const slug = c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  box.innerHTML = `
    <article class="card cat-of-day reveal in">
      <span class="tape tape-lav"></span>
      <img class="cod-photo" src="${esc(c.img)}" alt="${esc(c.name)} the cat" loading="lazy" />
      <div class="cod-body">
        <p class="kicker">⭐ cat of the day ⭐</p>
        <h3>${esc(c.emoji)} ${esc(c.name)} <span class="hand">${esc(c.title)}</span></h3>
        <p style="font-size:15px">${esc(c.funFact)}</p>
        <a class="btn btn-pink small" href="#cat-${slug}">visit ${esc(c.name)}'s card ♡</a>
      </div>
    </article>`;
}
function initBirthdayBanner(){
  const main = $("main"); if(!main) return;
  const people = [
    { name: D.profile?.name || "Mimi", iso: D.profile?.birthdayISO },
    ...(D.cats || []).filter(c => c.birthISO).map(c => ({ name: c.name, iso: c.birthISO })),
  ].filter(x => x.iso && daysUntil(x.iso) === 0);
  if(!people.length) return;
  const today = todayKey();
  const skips = storeGet("mimi-bday-skips-v1", {});
  const fresh = people.filter(x => !skips[`${today}-${x.name}`]);
  if(!fresh.length) return;
  const banner = document.createElement("div");
  banner.className = "bday-banner";
  banner.setAttribute("role", "status");
  banner.innerHTML = `<span>🎂 happy birthday ${fresh.map(x => `<b>${esc(x.name)}</b>`).join(" & ")}! 🎉</span>
    <button type="button" class="bday-x" aria-label="Dismiss birthday banner">✕</button>`;
  main.prepend(banner);
  confettiBurst(innerWidth / 2, 120);
  $(".bday-x", banner).addEventListener("click", () => {
    fresh.forEach(x => skips[`${today}-${x.name}`] = true);
    storeSet("mimi-bday-skips-v1", skips);
    banner.remove();
  });
}
function renderCatExtras(){
  const camCat = D.cats.find(c => c.camUrl) || D.cats[0];
  $("#catCamBox").innerHTML = camCat.camUrl
    ? `<div class="cat-cam-frame"><iframe src="${esc(camCat.camUrl)}" title="${esc(camCat.name)} cat cam" allow="autoplay; fullscreen" loading="lazy"></iframe></div>
       <p class="hand note">📹 watching: ${esc(camCat.name)}</p>`
    : `<div class="cat-cam-frame"><span style="font-size:52px">📹</span>
         <p class="hand" style="font-size:23px">cat-cam coming soon…</p>
         <p class="small-text">the cats are unionising for better treat rates before going live</p></div>`;
  $("#destroyedLog").innerHTML = D.cats.map(c => `
    <p style="margin-top:10px"><b style="font-family:Fredoka;color:var(--pink)">${esc(c.name)}</b> <span class="hand" style="color:var(--ink-soft)">(${esc(c.title)})</span></p>
    <ul class="destroyed-list">${(c.destroyed||[]).map(x=>`<li>${esc(x)}</li>`).join("") || "<li>spotless record (suspicious)</li>"}</ul>`).join("");
}

/* --- Crochet tools: row counter, yarn stash, commission form --- */
function counterState(){ return storeGet("mimi-counters-v1", {}); }
function renderCounter(){
  const sel = $("#counterProject"); if(!sel) return;
  const wips = D.projects.filter(p => p.status==="wip");
  const opts = [...wips.map(p=>p.title), "Freehand chaos project"];
  sel.innerHTML = opts.map(t=>`<option>${esc(t)}</option>`).join("");
  const saved = storeGet("mimi-counter-pick-v1", opts[0]);
  if(opts.includes(saved)) sel.value = saved;
  updateCounterUI();
  sel.addEventListener("change", () => { storeSet("mimi-counter-pick-v1", sel.value); updateCounterUI(); });
  $$("[data-counter]").forEach(b => b.addEventListener("click", () => {
    const [what, delta] = b.dataset.counter.split(":");
    const all = counterState(); const cur = all[sel.value] || {row:0, stitch:0, repeat:0};
    cur[what] = Math.max(0, (cur[what]||0) + (+delta));
    all[sel.value] = cur; storeSet("mimi-counters-v1", all);
    updateCounterUI();
    if(what==="row" && +delta>0) $("#counterNote").textContent = ["row done! ♡","looking great ✿","the cats are supervising 🐱"][Math.floor(Math.random()*3)];
  }));
  $("#counterReset").addEventListener("click", () => {
    const all = counterState(); all[sel.value] = {row:0, stitch:0, repeat:0};
    storeSet("mimi-counters-v1", all); updateCounterUI();
    $("#counterNote").textContent = "fresh start ↺";
  });
}
function updateCounterUI(){
  const sel = $("#counterProject"); if(!sel) return;
  const cur = counterState()[sel.value] || {row:0, stitch:0, repeat:0};
  $("#rowCount").textContent = cur.row; $("#stitchCount").textContent = cur.stitch; $("#repeatCount").textContent = cur.repeat;
}
function getStash(){ return storeGet("mimi-stash-v1", null) || JSON.parse(JSON.stringify(D.yarnStash||[])); }
function renderStash(){
  const stash = getStash();
  $("#stashList").innerHTML = stash.length ? stash.map((s,i) => `
    <li><span style="font-size:19px">${esc(s.color.split(" ")[0])}</span>
      <span><span class="stash-name">${esc(s.name)}</span><br><span class="stash-meta">${esc(s.color)} · ${esc(s.weight)}</span></span>
      <span class="stash-qty"><button type="button" data-stash="-1:${i}" aria-label="One less">−</button>
      <b>${s.qty}</b><button type="button" data-stash="1:${i}" aria-label="One more">+</button>
      <button type="button" class="stash-del" data-stashdel="${i}" title="Remove">🗑</button></span>
    </li>`).join("") : `<li>nothing stashed yet — time for a yarn shop visit 🧶</li>`;
  const total = stash.reduce((a,s)=>a+(+s.qty||0),0);
  $("#stashTotal").textContent = `total: ${total} skeins of pure potential ✿`;
  $$("[data-stash]").forEach(b => b.addEventListener("click", () => {
    const [d,i] = b.dataset.stash.split(":").map(Number);
    stash[i].qty = Math.max(0, stash[i].qty + d);
    storeSet("mimi-stash-v1", stash); renderStash();
  }));
  $$("[data-stashdel]").forEach(b => b.addEventListener("click", () => {
    stash.splice(+b.dataset.stashdel, 1); storeSet("mimi-stash-v1", stash); renderStash();
  }));
}
function initCraftTools(){
  renderCounter(); renderStash();
  $("#stashForm").addEventListener("submit", e => {
    e.preventDefault();
    const stash = getStash();
    stash.push({ name: $("#stashName").value.trim(), color: $("#stashColor").value.trim(),
      weight: $("#stashWeight").value, qty: Math.max(1, +$("#stashQty").value || 1) });
    storeSet("mimi-stash-v1", stash); renderStash(); e.target.reset(); $("#stashQty").value = 1;
    confettiBurst(innerWidth/2, innerHeight*0.6);
  });
  const links = D.profile.links || {};
  $("#shopLinks").innerHTML = Object.entries(links).filter(([,v])=>v)
    .map(([k,v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">my ${esc(k)} ♡</a>`).join("")
    || `<span class="hand note">no shop links yet — add Etsy/Ko-fi in data.js!</span>`;
  $("#commissionForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#comName").value.trim(), item = $("#comItem").value,
          colors = $("#comColors").value.trim(), when = $("#comWhen").value, msg = $("#comMsg").value.trim();
    const orders = storeGet("mimi-commissions-v1", []);
    orders.unshift({ name, item, colors, when, msg, at: new Date().toISOString() });
    storeSet("mimi-commissions-v1", orders);
    const subject = encodeURIComponent(`Commission idea: ${item} 💌`);
    const body = encodeURIComponent(`Hi! I'm ${name}.\nItem: ${item}\nColours: ${colors || "(surprise me!)"}\nNeeded by: ${when || "no rush"}\nDetails: ${msg}`);
    $("#commissionDone").textContent = "saved! opening your email app to send it properly 💌";
    confettiBurst(e.clientX || innerWidth/2, e.clientY || 300);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
    e.target.reset();
  });
}

/* --- Shopping: share wishlist / page link --- */
function initShopShare(){
  $("#shareWishlist").addEventListener("click", async () => {
    const wish = D.shopping.filter(s => s.status==="wishlist");
    const text = `💌 my wishlist hints (no pressure!!):\n` + wish.map(s => `• ${s.name} (${s.price})`).join("\n")
      + `\n— from ${D.profile.name}'s little world 🎀`;
    try { await navigator.clipboard.writeText(text); $("#shareDone").textContent = "copied! now go drop hints shamelessly ♡"; }
    catch(e){ $("#shareDone").textContent = text; }
    confettiBurst(innerWidth/2, 200);
  });
  $("#sharePage").addEventListener("click", async () => {
    const url = location.href.split("#")[0] + "#shopping";
    try { await navigator.clipboard.writeText(url); $("#shareDone").textContent = "link copied! 🔗"; }
    catch(e){ $("#shareDone").textContent = url; }
  });
}

/* --- Diet: recipe modal + weekly planner + grocery list --- */
function openRecipe(i){
  const m = D.diet.meals[i]; if(!m) return;
  $("#recipeWhen").textContent = `${m.emoji} ${m.when} favourite`;
  $("#recipeTitle").textContent = m.title;
  $("#recipeMeta").textContent = `serves ${m.serves||"1"} · ${m.time||"quick"} · click outside to close`;
  $("#recipeIngredients").innerHTML = (m.ingredients||[]).map(x=>`<li style="margin-bottom:5px">${esc(x)}</li>`).join("");
  $("#recipeSteps").innerHTML = (m.steps||[]).map(x=>`<li>${esc(x)}</li>`).join("");
  const card = $("#recipeModal .modal-card");
  if(card && !$("#printRecipeBtn")){
    const pb = document.createElement("button");
    pb.type = "button"; pb.id = "printRecipeBtn"; pb.className = "btn btn-ghost small print-recipe-btn";
    pb.textContent = "🖨 print this recipe ♡";
    pb.addEventListener("click", () => { document.body.classList.add("print-recipe"); window.print(); });
    card.appendChild(pb);
  }
  const md = $("#recipeModal"); md.classList.add("open"); md.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden"; focusInto(md);
}
function closeRecipe(){
  const md = $("#recipeModal"); if(!md || !md.classList.contains("open")) return;
  md.classList.remove("open"); md.setAttribute("aria-hidden","true"); document.body.style.overflow = ""; restoreFocus();
}
$$("#recipeModal [data-close-recipe]").forEach(el => el.addEventListener("click", closeRecipe));
const PLAN_DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
function renderPlanner(){
  const grid = $("#plannerGrid"); if(!grid) return;
  const plan = storeGet("mimi-plan-v1", {});
  const opts = ["— nothing planned —", ...D.diet.meals.map(m=>m.title)];
  grid.innerHTML = PLAN_DAYS.map(day => `
    <div class="planner-day"><b>${day}</b>
      <select data-plan="${day}" aria-label="${day} dinner">
        ${opts.map(o=>`<option ${plan[day]===o?'selected':''}>${esc(o)}</option>`).join("")}
      </select></div>`).join("");
  $$("[data-plan]").forEach(sel => sel.addEventListener("change", () => {
    const p = storeGet("mimi-plan-v1", {}); p[sel.dataset.plan] = sel.value;
    storeSet("mimi-plan-v1", p); renderGrocery();
  }));
  renderGrocery();
}
function renderGrocery(){
  const box = $("#groceryList"); if(!box) return;
  const plan = storeGet("mimi-plan-v1", {});
  const ticked = storeGet("mimi-grocery-ticked-v1", {});
  const items = new Set();
  Object.values(plan).forEach(title => {
    const meal = D.diet.meals.find(m => m.title === title);
    (meal?.ingredients||[]).forEach(x => items.add(x));
  });
  box.innerHTML = items.size ? [...items].map(x =>
    `<button type="button" class="grocery-item ${ticked[x]?'ticked':''}" data-grocery="${esc(x)}">${ticked[x]?'✓ ':''}${esc(x)}</button>`).join("")
    : `<p class="hand note">plan a dinner above and the list builds itself ♡</p>`;
  $$("[data-grocery]").forEach(b => b.addEventListener("click", () => {
    const t = storeGet("mimi-grocery-ticked-v1", {});
    t[b.dataset.grocery] = !t[b.dataset.grocery];
    storeSet("mimi-grocery-ticked-v1", t); renderGrocery();
  }));
}

/* --- Countdowns (hero strip + forever cards) --- */
function tickCountdowns(){
  const items = [
    { label: "🎂 birthday", iso: D.profile.birthdayISO, emoji:"🎂" },
    { label: "💌 anniversary", iso: D.profile.anniversaryISO, emoji:"💌" },
    ...D.cats.filter(c=>c.birthISO).map(c=>({ label: `${c.emoji} ${c.name}'s birthday`, iso: c.birthISO, emoji:"🐾" })),
  ].filter(x => x.iso);
  const strip = $("#countdownStrip"), cards = $("#countdowns");
  if(strip){
    const now = Date.now();
    strip.innerHTML = items.slice(0,3).map(x => {
      const target = nextOccurrence(x.iso); target.setHours(0,0,0,0);
      const days = Math.max(0, Math.ceil((target - now)/86400000));
      return `<span class="cd-chip">${x.label}: ${days}d to go!</span>`;
    }).join("");
  }
  if(cards){
    cards.innerHTML = items.map(x => {
      const target = nextOccurrence(x.iso); target.setHours(0,0,0,0);
      let diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff/86400000); diff %= 86400000;
      const h = Math.floor(diff/3600000); diff %= 3600000;
      const min = Math.floor(diff/60000);
      return `<article class="card cd-card"><div style="font-size:36px">${x.emoji}</div>
        <div class="cd-num">${d}</div><div class="cd-lab">days until</div>
        <p class="hand" style="font-size:22px">${esc(x.label.replace(/^[^\w]+/,""))}</p>
        <div class="cd-units"><span>${h}<small>hours</small></span><span>${min}<small>mins</small></span></div></article>`;
    }).join("");
  }
  // birthday celebration!
  items.filter(x => x.label.includes("birthday")).forEach(x => {
    if(daysUntil(x.iso) === 0 && !sessionGet("bday-"+x.label)){
      sessionSet("bday-"+x.label, "1");
      confettiBurst(innerWidth/2, innerHeight/3);
      setTimeout(() => confettiBurst(innerWidth/3, innerHeight/2), 500);
    }
  });
}

/* --- Love letters + reasons jar --- */
function renderForever(){
  const grid = $("#lettersGrid"); if(!grid) return;
  const now = new Date(); now.setHours(0,0,0,0);
  grid.innerHTML = (D.loveLetters||[]).map((l,i) => {
    const unlock = new Date(l.unlockISO + "T00:00:00");
    const open = now >= unlock;
    const days = Math.ceil((unlock - now)/86400000);
    return `<article class="card letter-card reveal in ${open?'':'locked'}">
      <div class="letter-emoji">${open ? l.emoji : "🔒"}</div>
      <h3 class="card-title" style="margin-top:8px">${esc(l.title)}</h3>
      ${open
        ? `<p class="letter-text">${esc(l.text)}</p>`
        : `<p class="letter-lock-note">sealed until ${unlock.toLocaleDateString(undefined,{day:"numeric",month:"long",year:"numeric"})}<br>(${days} day${days===1?'':'s'} to go…)</p>`}
    </article>`;
  }).join("");
  updateJarCount();
}
function jarReasons(){ return storeGet("mimi-jar-v1", null) || [...(D.reasonsILoveYou||[])]; }
function updateJarCount(){
  const el = $("#jarCount"); if(el) el.textContent = `${jarReasons().length} reasons inside ♡`;
}
function initJar(){
  const jar = $(".jar-visual"); if(!jar) return;
  const draw = () => {
    const reasons = jarReasons();
    if(!reasons.length){ $("#jarText").textContent = "the jar is empty… add a reason below ♡"; return; }
    $("#jarText").textContent = reasons[Math.floor(Math.random()*reasons.length)];
    confettiBurst(innerWidth/2, innerHeight*0.55);
  };
  jar.addEventListener("click", draw);
  $("#jarDraw").addEventListener("click", draw);
  $("#jarForm").addEventListener("submit", e => {
    e.preventDefault();
    const v = $("#jarNew").value.trim(); if(!v) return;
    const reasons = jarReasons(); reasons.push(v);
    storeSet("mimi-jar-v1", reasons);
    $("#jarText").textContent = v;
    $("#jarNew").value = ""; updateJarCount();
    confettiBurst(innerWidth/2, innerHeight*0.55);
  });
}

/* --- Mascot + cozy music box --- */
const MASCOT_TIPS = [
  "hi hi! ✿ tip: tick off your skincare steps for a streak 🔥",
  "pet the cats! they have a counter and everything 🐱",
  "try the theme buttons up top — pink or purple, both elite 🎀",
  "psst… there are hidden hearts around the page ♡ can you find all 5?",
  "the row counter in crochet is actually genius, use it 🧶",
  "click the jar in the forever section. trust me 🫙",
  "your wishlist has a share button. just saying 🛍️",
];
let mascotTimer = null;
function showMascotTip(){
  const m = $("#mascot"); if(!m) return;
  const bubble = $("#mascotBubble");
  bubble.textContent = MASCOT_TIPS[Math.floor(Math.random()*MASCOT_TIPS.length)];
  m.classList.add("show");
  const cat = $("#mascotCat"); cat.classList.add("boop");
  setTimeout(() => cat.classList.remove("boop"), 250);
  clearTimeout(mascotTimer);
  mascotTimer = setTimeout(() => m.classList.remove("show"), 6000);
}
function initMascot(){
  const m = $("#mascot"); if(!m) return;
  m.addEventListener("click", e => { showMascotTip(); confettiBurst(e.clientX, e.clientY); });
  setTimeout(showMascotTip, 2500);
  setInterval(showMascotTip, 24000);
}
/* generated cozy tones — no audio files needed */
let audioCtx = null, musicTimer = null, musicOn = false;
function initMusic(){
  const btn = $("#musicBtn"); if(!btn) return;
  btn.addEventListener("click", () => {
    if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if(audioCtx.state === "suspended") audioCtx.resume();
    musicOn = !musicOn;
    btn.classList.toggle("playing", musicOn);
    if(musicOn){
      const notes = [261.6, 329.6, 392.0, 523.3, 392.0, 329.6]; // soft pentatonic-ish loop
      let step = 0;
      const play = () => {
        if(!musicOn) return;
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = "sine"; o.frequency.value = notes[step % notes.length];
        g.gain.setValueAtTime(0, audioCtx.currentTime);
        g.gain.linearRampToValueAtTime(0.05, audioCtx.currentTime + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.1);
        o.connect(g).connect(audioCtx.destination);
        o.start(); o.stop(audioCtx.currentTime + 1.2);
        step++;
      };
      play(); musicTimer = setInterval(play, 650);
    } else { clearInterval(musicTimer); }
  });
}

/* --- Draggable hero stickers (positions saved) --- */
function initDraggableStickers(){
  $$("[data-draggable]").forEach((el, idx) => {
    const key = `mimi-sticker-v1-${idx}`;
    const saved = storeGet(key, null);
    if(saved){ el.style.left = saved.left + "px"; el.style.top = saved.top + "px"; el.style.right = "auto"; }
    let drag = false, ox = 0, oy = 0;
    el.addEventListener("pointerdown", e => {
      drag = true; el.setPointerCapture(e.pointerId);
      const r = el.getBoundingClientRect();
      ox = e.clientX - r.left; oy = e.clientY - r.top;
      el.style.left = r.left + "px"; el.style.top = r.top + "px"; el.style.right = "auto";
    });
    el.addEventListener("pointermove", e => {
      if(!drag) return;
      el.style.left = (e.clientX - ox) + "px"; el.style.top = (e.clientY - oy) + "px";
    });
    el.addEventListener("pointerup", () => {
      drag = false;
      storeSet(key, { left: parseFloat(el.style.left), top: parseFloat(el.style.top) });
    });
  });
}

/* --- Hidden heart hunt --- */
function initHeartHunt(){
  const found = storeGet("mimi-hearts-found-v1", []);
  const hearts = $$(".hidden-heart");
  const paint = () => {
    hearts.forEach(h => h.classList.toggle("found", found.includes(h.dataset.heart)));
    const hc = $("#heartCount"); if(hc) hc.textContent = found.length;
    if(found.length === hearts.length && hearts.length){
      setTimeout(() => confettiBurst(innerWidth/2, innerHeight/3), 150);
    }
  };
  hearts.forEach(h => h.addEventListener("click", e => {
    if(!found.includes(h.dataset.heart)){ found.push(h.dataset.heart); storeSet("mimi-hearts-found-v1", found); }
    paint(); confettiBurst(e.clientX, e.clientY);
    if(found.length === hearts.length) showMascotTip();
  }));
  paint();
  $("#heartBadge")?.addEventListener("click", e => {
    const left = hearts.length - found.length;
    confettiBurst(e.clientX, e.clientY);
    const m = $("#mascot"); const b = $("#mascotBubble");
    if(m && b){ b.textContent = left === 0 ? "you found them all!! 🏆♡" : `${left} hidden heart${left===1?'':'s'} still out there… keep exploring! 🔍`; m.classList.add("show"); setTimeout(()=>m.classList.remove("show"), 5000); }
  });
}

/* --- close extra modals on Escape --- */
document.addEventListener("keydown", e => {
  if(e.key === "Escape"){ closePost(); closeRecipe(); }
});
addEventListener("afterprint", () => document.body.classList.remove("print-recipe"));

/* ============================================================
   LEVEL 3 — hobbies, clothing, gym, apartment, fridge, travels
   ============================================================ */

/* --- Hobbies: rollerskating + creative corner + stickers --- */
function renderHobbies(){
  const H = D.hobbies; if(!H) return;
  $("#hobbiesIntro").textContent = H.intro;
  const sk = H.rollerskating;
  $("#skateImg").src = sk.img;
  $("#skateCaption").textContent = `${sk.emoji} golden hour laps, always`;
  $("#skateLevel").textContent = `${sk.level} · since ${sk.since}`;
  $("#skateDesc").textContent = sk.desc;
  $("#skateStats").innerHTML = sk.stats.map(s =>
    `<span class="fact-chip"><b>${esc(s.label)}:</b> ${esc(s.value)}</span>`).join("");

  const tricksDone = storeGet("mimi-tricks-v1", {});
  const renderTricks = () => {
    $("#trickList").innerHTML = sk.tricks.map((t,i) => `
      <li class="${tricksDone[t.name]?'done':''}">
        <label><input type="checkbox" data-trick="${esc(t.name)}" ${tricksDone[t.name]?'checked':''} />
        <span><span class="trick-name"><b>${esc(t.name)}</b></span>
        <span class="trick-status trick-${t.status}">${t.status==="done"?"nailed ♡":t.status==="learning"?"learning ✿":"dream 💭"}</span>
        <br><span class="gear-note">${esc(t.note)}</span></span></label>
      </li>`).join("");
    const doneCount = sk.tricks.filter(t => tricksDone[t.name]).length;
    $("#trickNote").textContent = `${doneCount}/${sk.tricks.length} tricks ticked off — progress!!`;
    $$("[data-trick]").forEach(cb => cb.addEventListener("change", () => {
      tricksDone[cb.dataset.trick] = cb.checked;
      storeSet("mimi-tricks-v1", tricksDone);
      if(cb.checked) confettiBurst(innerWidth/2, innerHeight*0.45);
      renderTricks();
    }));
  };
  renderTricks();

  let falls = storeGet("mimi-falls-v1", 0);
  const fallLines = ["floor: 1, me: 0 (fine!)","dramatic. the pigeons applauded.","practise makes perfect-ish 💥","worth it for the story","the helmet did its job. hero.","adding it to the highlight reel"];
  const paintFalls = () => { $("#fallCount").textContent = falls; };
  paintFalls();
  $("#fallBtn").addEventListener("click", e => {
    falls++; storeSet("mimi-falls-v1", falls); paintFalls();
    $("#fallNote").textContent = fallLines[Math.floor(Math.random()*fallLines.length)] + " — wear those pads!";
    if(falls % 5 === 0) confettiBurst(e.clientX, e.clientY);
  });

  $("#gearList").innerHTML = sk.gear.map(g => `<li><b>${esc(g.item)}</b><br><span class="gear-note">${esc(g.note)}</span></li>`).join("");
  $("#spotList").innerHTML = sk.spots.map(s => `<li><b>${esc(s.name)}</b><br><span class="gear-note">${esc(s.note)}</span></li>`).join("");

  $("#creativeGrid").innerHTML = H.creative.map(c => `
    <article class="card creative-card reveal in">
      <img src="${esc(c.img)}" alt="${esc(c.title)}" loading="lazy" />
      <div class="creative-body">
        <h3>${c.emoji} ${esc(c.title)}</h3>
        <p class="hand" style="font-size:20px;color:var(--pink)">${esc(c.level)} · ${esc(c.since)}</p>
        <p style="font-size:14.5px">${esc(c.desc)}</p>
        <p class="hand" style="font-size:20px">📌 now: ${esc(c.current)}</p>
        <div class="progress-wrap" style="margin-top:6px">
          <div class="progress-label"><span>skill progress</span><span>${c.progress}%</span></div>
          <div class="progress"><div class="progress-bar" style="width:${c.progress}%"></div></div>
        </div>
        <ul class="creative-supplies">${c.supplies.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>
      </div>
    </article>`).join("");

  const getStickers = () => storeGet("mimi-stickers-v1", null) || JSON.parse(JSON.stringify(H.stickerCollections||[]));
  const renderStickers = () => {
    const cols = getStickers();
    $("#stickerList").innerHTML = cols.length ? cols.map((c,i) => `
      <li><span style="font-size:19px">✨</span>
        <span><span class="stash-name">${esc(c.name)}</span><br><span class="stash-meta">${esc(c.note||"")}</span></span>
        <span class="stash-qty"><button type="button" data-sticker="-5:${i}">−5</button><b>${c.count}</b>
        <button type="button" data-sticker="5:${i}">+5</button>
        <button type="button" class="stash-del" data-stickerdel="${i}" title="Remove">🗑</button></span></li>`).join("")
      : `<li>no sticker collections yet — emergency craft shop run needed! ✿</li>`;
    $("#stickerTotal").textContent = `total: ${cols.reduce((a,c)=>a+(+c.count||0),0)} stickers of pure joy 🎉`;
    $$("[data-sticker]").forEach(b => b.addEventListener("click", () => {
      const [d,i] = b.dataset.sticker.split(":").map(Number);
      cols[i].count = Math.max(0, cols[i].count + d);
      storeSet("mimi-stickers-v1", cols); renderStickers();
    }));
    $$("[data-stickerdel]").forEach(b => b.addEventListener("click", () => {
      cols.splice(+b.dataset.stickerdel, 1); storeSet("mimi-stickers-v1", cols); renderStickers();
    }));
  };
  renderStickers();
  $("#stickerForm").addEventListener("submit", e => {
    e.preventDefault();
    const cols = getStickers();
    cols.push({ name: $("stickerName").value.trim(), count: Math.max(1, +$("stickerCount").value || 10), note: "freshly added!" });
    storeSet("mimi-stickers-v1", cols); renderStickers(); e.target.reset();
    confettiBurst(innerWidth/2, innerHeight*0.6);
  });
  $("#hobbyGoals").innerHTML = (H.goals||[]).map(g => `<li>${esc(g)}</li>`).join("");
}

/* --- Clothing & style --- */
let clothingStatus = "all", clothingCat = "all";
function renderClothing(filter="all", cat="all"){
  const C = D.clothing; if(!C) return;
  clothingStatus = filter; clothingCat = cat;
  $("#clothingIntro").textContent = C.intro;
  $("#clothingChips").innerHTML = [`<span class="hero-chip">vibe: <b>${esc(C.vibe)}</b></span>`,
    ...C.palette.map(p => `<span class="hero-chip">${esc(p)}</span>`)].join("");
  $("#clothingPrefs").innerHTML = C.preferences.map(p => `<li><b>${esc(p.label)}:</b> ${esc(p.value)}</li>`).join("");
  $("#outfitGrid").innerHTML = C.outfits.map(o => `
    <figure class="outfit-card reveal in"><img src="${esc(o.img)}" alt="${esc(o.name)}" loading="lazy" />
      <h4>${esc(o.name)}</h4><p>${esc(o.note)}</p><span class="tape tape-pink" style="width:56px;height:15px;top:-7px"></span></figure>`).join("");

  // Inspo boards (look photo + piece breakdown, like her screenshots)
  const boardsBox = $("#inspoBoards");
  if(boardsBox && C.inspoBoards){
    const stCls = { found:"trick-done", soldout:"", alternative:"trick-dream", hunting:"trick-learning" };
    const stTxt = { found:"found it ♡", soldout:"sold out 😢", alternative:"alternative", hunting:"still hunting 🔍" };
    boardsBox.innerHTML = C.inspoBoards.map(b => `
      <article class="card inspo-board reveal in">
        <div class="inspo-photo">
          <img src="${esc(b.img)}" alt="${esc(b.title)} outfit inspo" loading="lazy" />
          <span class="tape tape-pink"></span>
          <p class="hand" style="font-size:20px;text-align:center;color:var(--ink-soft);margin-top:6px">${esc(b.vibe)}</p>
        </div>
        <div class="inspo-pieces">
          <h3 class="card-title">📌 ${esc(b.title)}</h3>
          ${b.pieces.map(p => `
            <div class="inspo-piece">
              <span class="inspo-role hand">${esc(p.role)}:</span>
              <div class="inspo-piece-main">
                <b>${esc(p.name)}</b>
                <span class="inspo-meta">${esc(p.shop||"")} ${p.note?`· ${esc(p.note)}`:""}
                  <span class="trick-status ${stCls[p.status]||""}" style="${p.status==="soldout"?"background:#ffe3e3;border-color:#ff8f8f;color:#a33":""}">${stTxt[p.status]||esc(p.status)}</span>
                </span>
              </div>
              ${p.url ? `<a class="inspo-link" href="${esc(p.url)}" target="_blank" rel="noopener">shop ↗</a>` : ""}
            </div>`).join("")}
        </div>
      </article>`).join("");
  }
  const moodBox = $("#moodBoardGrid");
  if(moodBox && C.moodBoard){
    moodBox.innerHTML = C.moodBoard.map(m => `
      <figure class="mood-tile reveal in"><img src="${esc(m.img)}" alt="Clothing moodboard: ${esc(m.note)}" loading="lazy" />
        <figcaption class="hand">${esc(m.note)}</figcaption></figure>`).join("");
  }

  const catBox = $("#clothingCatFilters");
  if(catBox){
    const cats = ["all", ...new Set(C.wardrobe.map(w => w.category))];
    catBox.innerHTML = cats.map(c =>
      `<button type="button" class="chip ${cat===c?'active':''}" data-clothcat="${esc(c)}">${c==="all" ? "all categories ✿" : esc(c)}</button>`).join("");
    $$("[data-clothcat]", catBox).forEach(b => b.addEventListener("click", () => renderClothing(clothingStatus, b.dataset.clothcat)));
  }
  const list = C.wardrobe.filter(w =>
    (filter==="all" || w.status===filter || (filter==="handmade" && ((w.tags||[]).includes("handmade") || w.category==="handmade"))) &&
    (cat==="all" || w.category===cat));
  const pillCls = { "in rotation":"status-finished", wishlist:"status-idea", making:"status-wip" };
  const pillTxt = { "in rotation":"in rotation ♡", wishlist:"wishlist 💭", making:"making 🧶" };
  $("#clothingGrid").innerHTML = list.length ? list.map(w => `
    <article class="card shop-card reveal in">
      <div class="shop-media"><span class="no-img-emoji">${w.emoji}</span>
        <span class="status-pill ${pillCls[w.status]||""}" style="top:10px;left:10px">${pillTxt[w.status]||esc(w.status)}</span>
        <span class="type-pill">${esc(w.category)}</span></div>
      <div class="shop-body">
        <h3>${esc(w.name)}</h3>
        <div><span class="shop-price">${esc(w.price||"")}</span></div>
        <p>${esc(w.note)}</p>
        <div class="shop-tags">${(w.tags||[]).map(t=>`<span class="tag">#${esc(t)}</span>`).join("")}</div>
      </div>
    </article>`).join("")
  : `<p class="board-empty">nothing in this rail of the wardrobe yet 👗</p>`;
}

/* --- Gym --- */
function isoWeekKey(d=new Date()){
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = (t.getUTCDay() + 6) % 7;
  t.setUTCDate(t.getUTCDate() - day + 3);
  const firstThu = new Date(Date.UTC(t.getUTCFullYear(), 0, 4));
  const fd = (firstThu.getUTCDay() + 6) % 7;
  firstThu.setUTCDate(firstThu.getUTCDate() - fd + 3);
  const week = 1 + Math.round((t - firstThu) / (7*86400000));
  return `${t.getUTCFullYear()}-W${week}`;
}
function renderGymCalendar(){
  const box = $("#gymCalendar"); if(!box) return;
  const logged = new Set(storeGet("mimi-gym-dates-v1", []));
  const now = new Date();
  const y = now.getFullYear(), mo = now.getMonth();
  const first = new Date(y, mo, 1);
  let startDay = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(y, mo+1, 0).getDate();
  const tk = todayKey();
  let html = `<p class="hand" style="font-size:20px;color:var(--pink);text-align:center;margin:4px 0 8px">${now.toLocaleDateString(undefined,{month:"long",year:"numeric"})} — logged days 💪</p><div class="gym-cal-grid">`;
  ["M","T","W","T","F","S","S"].forEach(dn => html += `<span class="gym-cal-dow">${dn}</span>`);
  for(let k=0;k<startDay;k++) html += `<span class="gym-cal-day empty"></span>`;
  for(let day=1; day<=daysInMonth; day++){
    const key = `${y}-${String(mo+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
    const cls = logged.has(key) ? "done" : "";
    html += `<span class="gym-cal-day ${cls} ${key===tk?'today':''}" title="${key}">${logged.has(key)?"♡":day}</span>`;
  }
  html += `</div><p class="hand" style="font-size:16px;color:var(--ink-soft);text-align:center;margin-top:4px">♡ = workout logged</p>`;
  box.innerHTML = html;
}
function renderGym(){
  const G = D.gym; if(!G) return;
  $("#gymIntro").textContent = G.intro;
  $("#gymGoal").textContent = "🎯 " + G.goal;
  $("#gymWins").innerHTML = G.wins.map(w => `<li>${esc(w)}</li>`).join("");
  $("#gymRules").innerHTML = G.rules.map(r => `<li>${esc(r)}</li>`).join("");

  const wk = isoWeekKey();
  let week = storeGet("mimi-gym-week-v2", null);
  if(!week || week.key !== wk){ week = { key: wk, count: 0, days: {} }; storeSet("mimi-gym-week-v2", week); }
  const dates = storeGet("mimi-gym-dates-v1", []);
  const paintWeek = () => {
    $("#weekSessions").textContent = week.count;
    let streak = 0; const d = new Date();
    const has = day => dates.includes(day.toISOString().slice(0,10));
    if(!has(d)) d.setDate(d.getDate()-1);
    while(has(d)){ streak++; d.setDate(d.getDate()-1); }
    $("#gymStreakNote").textContent = streak ? `🔥 ${streak}-day streak — keep it alive!` : "log a workout to start a streak ♡";
  };
  paintWeek(); renderGymCalendar();
  $("#logWorkoutBtn").addEventListener("click", e => {
    const tk = todayKey();
    if(dates.includes(tk)){ $("#logNote").textContent = "already logged today — strong girl behaviour 💪"; confettiBurst(e.clientX, e.clientY); return; }
    dates.push(tk); storeSet("mimi-gym-dates-v1", dates);
    week.count++; week.days[tk] = true; storeSet("mimi-gym-week-v2", week);
    // keep the weekly split in sync: tick today's weekday automatically
    const dayNames = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    const sched = storeGet("mimi-gym-sched-v2", {});
    sched[wk] = sched[wk] || {}; sched[wk][dayNames[new Date().getDay()]] = true;
    storeSet("mimi-gym-sched-v2", sched);
    paintWeek(); renderGymCalendar(); renderGymSchedule();
    $("#logNote").textContent = ["session logged! future you says thanks ♡","strong girl era: active 🔥","that’s another one in the bank 💪"][Math.floor(Math.random()*3)];
    confettiBurst(e.clientX, e.clientY);
  });

  function renderGymSchedule(){
    const schedDone = storeGet("mimi-gym-sched-v2", {});
    const key = wk;
    schedDone[key] = schedDone[key] || {};
    $("#gymSchedule").innerHTML = G.schedule.map(s => `
      <button type="button" class="gym-day ${schedDone[key][s.day]?'done':''}" data-gymday="${esc(s.day)}">
        <b>${s.emoji} ${esc(s.day)}</b><p>${esc(s.focus)}</p></button>`).join("");
    $$("[data-gymday]").forEach(b => b.addEventListener("click", e => {
      const all = storeGet("mimi-gym-sched-v2", {});
      all[key] = all[key] || {};
      all[key][b.dataset.gymday] = !all[key][b.dataset.gymday];
      storeSet("mimi-gym-sched-v2", all);
      // weekly session counter follows the split ticks
      week.count = Object.values(all[key]).filter(Boolean).length;
      storeSet("mimi-gym-week-v2", week); paintWeek();
      if(all[key][b.dataset.gymday]) confettiBurst(e.clientX, e.clientY);
      renderGymSchedule();
    }));
  }
  renderGymSchedule();

  const getMilestones = () => storeGet("mimi-gym-ms-v2", null) || JSON.parse(JSON.stringify(G.milestones||[]));
  const renderMilestones = () => {
    const ms = getMilestones();
    $("#gymMilestones").innerHTML = ms.map((m,i) => {
      const pct = m.unit === "min"
        ? Math.max(0, Math.min(100, Math.round((45 - m.current) / Math.max(1,(45 - m.goal)) * 100)))
        : Math.max(0, Math.min(100, Math.round(m.current / Math.max(1,m.goal) * 100)));
      return `<div class="milestone">
        <div class="milestone-head"><b>${esc(m.name)}</b>
          <span>${m.current} / ${m.goal} ${esc(m.unit)} ${pct>=100?"🏆":""}
          <button type="button" class="ms-add" data-ms="${i}" title="I improved!">+</button></span></div>
        <div class="progress"><div class="progress-bar" style="width:${pct}%"></div></div></div>`;
    }).join("");
    $$("[data-ms]").forEach(b => b.addEventListener("click", e => {
      const all = getMilestones(); const m = all[+b.dataset.ms];
      const step = m.unit === "kg" ? 2.5 : m.unit === "sec" ? 15 : m.unit === "min" ? -1 : 1;
      m.current = m.unit === "min" ? Math.max(m.goal, m.current + step) : m.current + step;
      storeSet("mimi-gym-ms-v2", all); confettiBurst(e.clientX, e.clientY); renderMilestones();
    }));
  };
  renderMilestones();

  const maxS = Math.max(...G.monthlyProgress.map(p => p.sessions), 1);
  $("#gymChart").innerHTML = G.monthlyProgress.map(p => `
    <div class="chart-col"><span style="font-family:Fredoka;font-weight:700;color:var(--pink)">${p.sessions}</span>
      <div class="chart-bar" style="height:${Math.round(p.sessions/maxS*100)}%"></div>
      <span class="chart-lab">${esc(p.label)}</span></div>`).join("");
}

/* --- Apartment --- */
function renderApartment(){
  const A = D.apartment; if(!A) return;
  $("#apartmentIntro").textContent = A.intro;
  renderApartmentChipsOnly();
  $("#roomTabs").innerHTML = A.rooms.map(r =>
    `<button type="button" class="chip" data-room="${esc(r.id)}">${r.emoji} ${esc(r.name)} · ${r.progress}%</button>`).join("");
  $$("[data-room]").forEach(b => b.addEventListener("click", () => renderRoom(b.dataset.room)));
  renderRoom(A.rooms[0].id);
}
function renderRoom(id){
  const A = D.apartment; const r = A.rooms.find(x => x.id === id) || A.rooms[0];
  $$("[data-room]").forEach(b => b.classList.toggle("active", b.dataset.room === r.id));
  const statusTxt = { done:"finished ♡", wip:"work in progress 🛠️", dream:"dreaming 💭" };
  const todoState = storeGet("mimi-room-todo-v2", {});
  const customTodos = storeGet("mimi-room-custom-v2", {});
  const todos = [...r.todo, ...(customTodos[r.id]||[])];
  const wishState = storeGet("mimi-room-wish-v2", {});
  const wishGot = w => { const k = r.id + "|" + w.item; return k in wishState ? wishState[k] : w.got; };

  $("#roomPanel").innerHTML = `
  <article class="card room-panel reveal in">
    <div class="room-hero">
      <img src="${esc(r.photo)}" alt="${esc(r.name)} — current look" />
      <div class="room-info">
        <h3>${r.emoji} ${esc(r.name)}</h3>
        <span class="room-status status-${r.status==="done"?"finished":r.status==="wip"?"wip":"idea"}">${statusTxt[r.status]||esc(r.status)}</span>
        <div class="progress-wrap" style="margin-top:10px">
          <div class="progress-label"><span>room progress</span><span>${r.progress}%</span></div>
          <div class="progress"><div class="progress-bar" style="width:${r.progress}%"></div></div>
        </div>
        <p style="margin-top:12px">${esc(r.desc)}</p>
        <div class="palette-row">${(r.palette||[]).map(p=>`<span class="palette-chip">${esc(p)}</span>`).join("")}</div>
      </div>
    </div>
    <div class="room-body">
      <h4 class="mini-head hand" style="text-align:left;margin-top:2px">📌 moodboard — the vision</h4>
      <div class="moodboard">${r.moodboard.map(m => `<a class="mood-item" href="${esc(m)}" target="_blank" rel="noopener"><img src="${esc(m)}" alt="Moodboard inspiration for the ${esc(r.name)}" loading="lazy" /></a>`).join("")}</div>
      <div class="room-cols">
        <div>
          <h4 class="mini-head hand" style="text-align:left;margin-top:2px">✅ to-do list</h4>
          <ul class="todo-list">${todos.map(t => {
            const k = r.id + "|" + t; const done = !!todoState[k];
            return `<li class="${done?'done':''}"><label><input type="checkbox" data-todo="${esc(r.id)}|${esc(t)}" ${done?'checked':''} /><span>${esc(t)}</span></label></li>`;
          }).join("")}</ul>
          <form class="stash-form" id="todoForm">
            <input id="todoNew" placeholder="add a to-do…" maxlength="70" aria-label="New to-do" />
            <button type="submit" class="chip">+ add</button>
          </form>
        </div>
        <div>
          <h4 class="mini-head hand" style="text-align:left;margin-top:2px">🛍️ room wishlist <span class="hand note" style="font-size:17px">(tap ♡ when bought!)</span></h4>
          <ul class="todo-list room-wish">${r.wishlist.map(w => {
            const got = wishGot(w);
            return `<li class="${got?'done':''}"><span>${got?"✓ ":""}${esc(w.item)}</span>
              <span><span class="shop-price" style="font-size:14px;margin-right:8px">${esc(w.price)}</span>
              <button type="button" class="wish-toggle" data-wish="${esc(r.id)}|${esc(w.item)}" title="Mark bought">${got?"💚":"♡"}</button></span></li>`;
          }).join("")}</ul>
        </div>
      </div>
    </div>
  </article>`;

  $$("[data-todo]").forEach(cb => cb.addEventListener("change", () => {
    const st = storeGet("mimi-room-todo-v2", {});
    st[cb.dataset.todo] = cb.checked; storeSet("mimi-room-todo-v2", st);
    if(cb.checked) confettiBurst(innerWidth/2, innerHeight*0.5);
    renderRoom(r.id);
  }));
  $$("[data-wish]").forEach(b => b.addEventListener("click", e => {
    const st = storeGet("mimi-room-wish-v2", {});
    const w = r.wishlist.find(x => (r.id + "|" + x.item) === b.dataset.wish);
    const cur = b.dataset.wish in st ? st[b.dataset.wish] : (w ? w.got : false);
    st[b.dataset.wish] = !cur; storeSet("mimi-room-wish-v2", st);
    if(!cur) confettiBurst(e.clientX, e.clientY);
    renderRoom(r.id); renderApartmentChipsOnly();
  }));
  $("#todoForm").addEventListener("submit", e => {
    e.preventDefault();
    const v = $("#todoNew").value.trim(); if(!v) return;
    const ct = storeGet("mimi-room-custom-v2", {});
    ct[r.id] = ct[r.id] || []; ct[r.id].push(v);
    storeSet("mimi-room-custom-v2", ct); renderRoom(r.id);
  });
}
function renderApartmentChipsOnly(){
  const A = D.apartment; if(!A) return;
  const wishState = storeGet("mimi-room-wish-v2", {});
  const wishLeft = A.rooms.reduce((acc, r) =>
    acc + r.wishlist.filter(w => {
      const k = r.id + "|" + w.item;
      return !(k in wishState ? wishState[k] : w.got);
    }).length, 0);
  const chips = $("#apartmentChips"); if(!chips) return;
  const avg = Math.round(A.rooms.reduce((a,r)=>a+r.progress,0) / A.rooms.length);
  chips.innerHTML = [
    `<span class="hero-chip">📍 ${esc(A.movedIn)}</span>`,
    `<span class="hero-chip"><b>${A.rooms.length}</b> rooms</span>`,
    `<span class="hero-chip">overall progress: <b>${avg}%</b></span>`,
    `<span class="hero-chip"><b>${wishLeft}</b> wishlist wishes left 💭</span>`,
  ].join("");
}

/* --- Fridge & pantry --- */
function renderFridge(){
  const F = D.fridgePantry; if(!F) return;
  $("#fridgeIntro").textContent = F.intro;
  const noteCols = ["#fff7d6","#ffeef5","#e6fff3","#efe9ff","#ffe9e9"];
  $("#fridgeNotes").innerHTML = F.fridgeNotes.map((n,i) => `
    <div class="fridge-note reveal in" style="background:${noteCols[i%noteCols.length]}">
      <span class="fn-magnet">${i%2?"🧲":"🎀"}</span>${esc(n.text)}
      <span class="fn-from">— ${esc(n.from)}</span></div>`).join("");

  const customFridge = storeGet("mimi-fridge-custom-v2", []);
  const items = [...customFridge, ...F.fridge];
  const now = new Date(); now.setHours(0,0,0,0);
  $("#fridgeList").innerHTML = items.map(it => {
    let badge = `<span class="exp-badge">no rush ♡</span>`;
    if(it.expiresISO){
      const exp = new Date(it.expiresISO + "T00:00:00");
      const days = Math.ceil((exp - now)/86400000);
      badge = days < 0 ? `<span class="exp-badge gone">expired — toss it!</span>`
            : days <= 7 ? `<span class="exp-badge soon">eat in ${days}d!</span>`
            : `<span class="exp-badge">good for ${days}d ♡</span>`;
    }
    return `<div class="fridge-item reveal in"><div><b>${esc(it.name)}</b>
      <div class="fi-meta">${esc(it.qty||"")} · ${esc(it.note||"")}</div></div>${badge}</div>`;
  }).join("");

  const customPantry = storeGet("mimi-pantry-custom-v2", []);
  const shelves = [...F.pantry];
  if(customPantry.length) shelves.push({ category:"Just added", emoji:"✨", items: customPantry });
  $("#pantryShelves").innerHTML = shelves.map(s => `
    <div class="pantry-shelf reveal in"><h4>${s.emoji} ${esc(s.category)}</h4>
      <div class="pantry-items">${s.items.map(it =>
        `<span class="pantry-chip">${esc(it.name)} <span class="pq">· ${esc(it.qty||"")}</span></span>`).join("")}</div></div>`).join("");

  const lowState = storeGet("mimi-runninglow-v2", {});
  $("#runningLow").innerHTML = F.runningLow.map(x =>
    `<button type="button" class="grocery-item ${lowState[x]?'ticked':''}" data-low="${esc(x)}">${lowState[x]?'✓ ':''}${esc(x)}</button>`).join("");
  $$("[data-low]").forEach(b => b.addEventListener("click", () => {
    const st = storeGet("mimi-runninglow-v2", {});
    st[b.dataset.low] = !st[b.dataset.low]; storeSet("mimi-runninglow-v2", st); renderFridge();
  }));

  const pantryForm = $("#pantryAddForm");
  if(pantryForm?.dataset.bound) return; // renderFridge() re-runs — bind the form only once
  if(pantryForm) pantryForm.dataset.bound = "1";
  pantryForm?.addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#pantryAddName").value.trim(); if(!name) return;
    if($("#pantryAddWhere").value === "fridge"){
      const cf = storeGet("mimi-fridge-custom-v2", []);
      cf.unshift({ name, qty: "just added!", note: "" });
      storeSet("mimi-fridge-custom-v2", cf);
    } else {
      const cp = storeGet("mimi-pantry-custom-v2", []);
      cp.unshift({ name, qty: "new" });
      storeSet("mimi-pantry-custom-v2", cp);
    }
    e.target.reset(); confettiBurst(innerWidth/2, innerHeight*0.5); renderFridge();
  });
}

/* --- Travels (v0.2: regions + cutesy map) --- */
let travelStatus = "all", travelRegion = "Europe";
const REGION_BOUNDS = {
  Europe: { lonMin:-14, lonMax:42, latMin:33, latMax:63 },
  Asia:   { lonMin:50,  lonMax:152, latMin:-14, latMax:56 },
  Africa: { lonMin:-22, lonMax:42, latMin:-38, latMax:38 },
  World:  { lonMin:-170, lonMax:195, latMin:-55, latMax:78 },
};
const REGION_BLOBS = {
  Europe: `<ellipse cx="300" cy="150" rx="180" ry="90" transform="rotate(-12 300 150)"/><ellipse cx="170" cy="95" rx="55" ry="75" transform="rotate(-18 170 95)"/><ellipse cx="430" cy="235" rx="95" ry="70" transform="rotate(14 430 235)"/><ellipse cx="330" cy="300" rx="120" ry="55"/>`,
  Asia: `<ellipse cx="400" cy="190" rx="300" ry="150"/><ellipse cx="520" cy="330" rx="60" ry="70" transform="rotate(24 520 330)"/><ellipse cx="180" cy="150" rx="110" ry="80"/>`,
  Africa: `<ellipse cx="400" cy="225" rx="150" ry="185"/><ellipse cx="360" cy="80" rx="170" ry="60"/>`,
  World: `<ellipse cx="150" cy="140" rx="110" ry="75"/><ellipse cx="235" cy="300" rx="65" ry="95"/><ellipse cx="400" cy="125" rx="55" ry="60"/><ellipse cx="415" cy="250" rx="80" ry="105"/><ellipse cx="590" cy="150" rx="165" ry="110"/><ellipse cx="640" cy="330" rx="60" ry="35"/>`,
};
function showTravelMap(t){
  if(!t || t.lat == null) return;
  const box = $("#travelMapFrame"); if(!box) return;
  const dLat = t.place.includes("Lake") ? 0.4 : 0.06;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${t.lon-dLat}%2C${t.lat-dLat}%2C${t.lon+dLat}%2C${t.lat+dLat}&layer=mapnik&marker=${t.lat}%2C${t.lon}`;
  box.innerHTML = `<iframe title="Map of ${esc(t.place)}" src="${src}" loading="lazy"></iframe>
    <p class="hand" style="font-size:21px;padding:12px">📍 ${esc(t.place)}, ${esc(t.country)} — ${esc(t.highlight)}${t.tip?`<br><span style="color:var(--pink)">💡 ${esc(t.tip)}</span>`:""}</p>`;
  box.scrollIntoView({behavior:"smooth", block:"center"});
}
function renderCuteMap(region){
  const wrap = $("#cuteMap"); if(!wrap) return;
  const T = D.travels;
  const b = REGION_BOUNDS[region] || REGION_BOUNDS.World;
  const trips = T.trips.filter(t => t.lat != null && (region === "World" || t.region === region));
  const pins = trips.map(t => {
    const x = Math.max(3, Math.min(97, (t.lon - b.lonMin) / (b.lonMax - b.lonMin) * 100));
    const y = Math.max(6, Math.min(94, (b.latMax - t.lat) / (b.latMax - b.latMin) * 100));
    return `<button type="button" class="map-pin pin-${t.status}" data-pin="${esc(t.place)}" style="left:${x}%;top:${y}%" title="${esc(t.place)}, ${esc(t.country)} — ${esc(t.status)}" aria-label="Show ${esc(t.place)} on the map">${esc(t.emoji)}</button>`;
  }).join("");
  const regionEmoji = { Europe:"🗼", Asia:"🌸", Africa:"🦒", World:"🌍" };
  wrap.innerHTML = `
    <div class="cute-map-head">
      <span class="hand" style="font-size:26px">${regionEmoji[region]||"📍"} my ${region.toLowerCase()} map ♡</span>
      <span class="hand" style="font-size:18px;color:var(--ink-soft)">vibes-based geography — tap a pin! 📌</span>
    </div>
    <div class="cute-map">
      <svg viewBox="0 0 800 450" preserveAspectRatio="none" aria-hidden="true">
        <defs><pattern id="mapdots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.4" fill="#ffc7dd" opacity=".65"/></pattern></defs>
        <rect width="800" height="450" fill="url(#mapdots)"/>
        <g fill="#ffc7dd" opacity=".75">${REGION_BLOBS[region]||REGION_BLOBS.World}</g>
        <g fill="#e9d5ff" opacity=".55">${REGION_BLOBS[region]||REGION_BLOBS.World}</g>
      </svg>
      ${pins}
    </div>
    <div class="map-legend">
      <span><i class="dot dot-visited"></i> been there ♡</span>
      <span><i class="dot dot-wishlist"></i> want to go 💭</span>
      <span><i class="dot dot-dream"></i> dream trip ✨</span>
    </div>`;
  $$("[data-pin]").forEach(pin => pin.addEventListener("click", e => {
    const t = T.trips.find(x => x.place === pin.dataset.pin);
    confettiBurst(e.clientX, e.clientY);
    showTravelMap(t);
  }));
}
function renderTravels(filter="all"){
  const T = D.travels; if(!T) return;
  if(filter !== undefined) travelStatus = filter;
  $("#travelsIntro").textContent = T.intro;
  const visited = T.trips.filter(t => t.status === "visited");
  const countries = new Set(visited.map(t => t.country)).size;
  const euVisited = visited.filter(t => t.region === "Europe").length;
  $("#travelChips").innerHTML = [
    `<span class="hero-chip"><b>${visited.length}</b> places visited ♡</span>`,
    `<span class="hero-chip">Europe is home turf: <b>${euVisited}</b> trips 🗼</span>`,
    `<span class="hero-chip"><b>${countries}</b> countries</span>`,
    `<span class="hero-chip"><b>${T.trips.filter(t=>t.status!=="visited").length}</b> adventures still dreaming 💭</span>`,
  ].join("");

  const list = T.trips.filter(t =>
    (travelStatus==="all" || t.status===travelStatus) &&
    (travelRegion==="World" || t.region===travelRegion));
  const pill = { visited:"status-finished · been there ♡", wishlist:"status-idea · want to go 💭", dream:"status-wip · dream trip ✨" };
  const regionEmoji = { Europe:"🗼 Europe", Asia:"🌸 Asia", Africa:"🦒 Africa" };
  $("#travelGrid").innerHTML = list.length ? list.map(t => `
    <article class="card travel-card reveal in" data-trip="${esc(t.place)}" tabindex="0" role="button" aria-label="${esc(t.place)} on the map" style="cursor:pointer">
      <div class="travel-media"><img src="${esc(t.img)}" alt="${esc(t.place)}" loading="lazy" />
        <span class="status-pill ${pill[t.status].split(" ")[0]}">${pill[t.status].split("·")[1].trim()}</span>
        <span class="type-pill">${regionEmoji[t.region]||esc(t.region||"")}</span></div>
      <div class="travel-body">
        <div class="watch-top"><h3>${t.emoji} ${esc(t.place)}</h3>${t.rating?hearts(t.rating):""}</div>
        <p class="travel-when">${esc(t.country)} · ${esc(t.when)}</p>
        <p style="font-size:14.5px">${esc(t.highlight)}</p>
        ${t.tip ? `<p class="travel-tip">💡 ${esc(t.tip)}</p>` : ""}
        ${t.status==="visited" && t.wouldReturn ? `<p class="travel-return">would return in a heartbeat ♡</p>` : ""}
        <div class="tag-row" style="justify-content:flex-start;margin-top:auto">${(t.tags||[]).map(x=>`<span class="tag">#${esc(x)}</span>`).join("")}
          <span class="tag" style="background:var(--butter-pale);border-color:var(--butter)">📍 tap for map</span></div>
      </div>
    </article>`).join("")
  : `<p class="board-empty">no trips match that combo yet — the dreaming continues ✈️</p>`;

  $$("[data-trip]").forEach(card => {
    const show = () => showTravelMap(T.trips.find(x => x.place === card.dataset.trip));
    card.addEventListener("click", show);
    card.addEventListener("keydown", e => { if(e.key==="Enter") show(); });
  });
  renderCuteMap(travelRegion);
}
function initTravelRegions(){
  const box = $("#travelRegionFilters"); if(!box) return;
  $$("[data-region]", box).forEach(b => b.addEventListener("click", () => {
    travelRegion = b.dataset.region;
    $$("[data-region]", box).forEach(x => x.classList.toggle("active", x === b));
    renderTravels(travelStatus);
  }));
}

/* ============================================================
   v0.3 — site-wide search, scroll toys, share, deep links
   ============================================================ */
const SITE_PAGES = [
  ["index.html","🏠","home","welcome intro about me get to know me quiz explore hub start"],
  ["cats.html","🐱","cats","Miso Suki Tofu cat cam pet crimes biography"],
  ["journal.html","📓","journal","posts diary moods tags calendar"],
  ["crafts.html","🧶","crochet & knitting","projects wips yarn stash row counter makes"],
  ["hobbies.html","🛼","hobbies","rollerskating journaling drawing painting creative"],
  ["watching.html","🍿","watching","movies shows anime ratings"],
  ["books.html","📚","bookshelf","books read reading to-read pile"],
  ["shopping.html","🛍️","shopping haul","bought wishlist wishlist share"],
  ["clothing.html","👗","clothes & style","wardrobe outfit inspo boards mood board"],
  ["routine.html","🧖‍♀️","face routine","skincare am pm steps streak"],
  ["diet.html","🍓","yums & recipes","meals planner grocery list favourites"],
  ["gym.html","💪","gym progress","milestones weekly split streak calendar workouts"],
  ["apartment.html","🏠","the apartment","rooms moodboards wishlists home"],
  ["fridge.html","🧲","fridge & pantry","stock expiring notes"],
  ["gallery.html","📸","photo scrapbook","photos albums memories lightbox"],
  ["travels.html","✈️","travels","trips map Europe Asia Africa visited wishlist dream"],
  ["forever.html","💌","forever","countdowns love letters reasons jar"],
  ["guestbook.html","🎀","guestbook","leave a note board"],
  ["edit.html","✏️","edit the site","phone editor update from your phone"],
];
function siteSearchItems(){
  const items = [];
  const add = (title, sub, page, kw="") => items.push({ title, sub, page, hay: `${title} ${sub} ${kw}`.toLowerCase() });
  SITE_PAGES.forEach(([page, emoji, label, kw]) => add(`${emoji} ${label}`, "📄 page · go there", page, kw));
  (D.cats||[]).forEach(c => add(`${c.emoji} ${c.name}`, c.title, "cats.html", `${c.breed} ${c.personality.join(" ")}`));
  (D.posts||[]).forEach(p => add(p.title, `📓 journal · ${p.date}`, "journal.html", (p.tags||[]).join(" ")));
  (D.projects||[]).forEach(p => add(p.title, `🧶 ${p.type} · ${p.status}`, "crafts.html", p.desc));
  if(D.hobbies?.rollerskating) add("🛼 Rollerskating", D.hobbies.rollerskating.level, "hobbies.html", "skates tricks gear");
  (D.hobbies?.creative||[]).forEach(c => add(`${c.emoji} ${c.title}`, c.current, "hobbies.html", c.desc));
  (D.watching||[]).forEach(x => add(`${x.emoji} ${x.title}`, `🍿 ${x.type} · ${x.status}`, "watching.html", x.note));
  (D.books||[]).forEach(b => add(`${b.emoji} ${b.title}`, `📚 ${b.author} · ${b.status}`, "books.html", b.note));
  (D.shopping||[]).forEach(s => add(`${s.emoji} ${s.name}`, `🛍️ ${s.status} · ${s.price}`, "shopping.html", (s.tags||[]).join(" ")));
  (D.clothing?.wardrobe||[]).forEach(w => add(`${w.emoji} ${w.name}`, `👗 ${w.category} · ${w.status}`, "clothing.html", w.note));
  (D.clothing?.inspoBoards||[]).forEach(b => add(b.title, "👗 outfit inspo board", "clothing.html", b.vibe));
  (D.diet?.meals||[]).forEach(m => add(`${m.emoji} ${m.title}`, `🍓 ${m.when} favourite`, "diet.html", m.note));
  (D.gym?.milestones||[]).forEach(m => add(m.name, `💪 gym · ${m.current}/${m.goal} ${m.unit}`, "gym.html", "progress pr"));
  (D.apartment?.rooms||[]).forEach(r => add(`${r.emoji} ${r.name}`, `🏠 apartment · ${r.progress}%`, "apartment.html", r.desc));
  (D.travels?.trips||[]).forEach(t => add(`${t.emoji} ${t.place}`, `✈️ ${t.country} · ${t.region||""} · ${t.status}`, "travels.html", t.highlight));
  (D.gallery||[]).forEach(g => add(g.caption, `📸 photo${g.place ? " · " + g.place : ""}`, "gallery.html", g.album||""));
  (D.loveLetters||[]).forEach(l => add(`${l.emoji} ${l.title}`, "💌 love letter", "forever.html", l.text));
  return items;
}
let searchLastFocus = null, searchActive = -1;
function recentSearches(){ return storeGet("mimi-search-recent-v1", []); }
function rememberSearch(q){
  q = (q || "").trim(); if(!q) return;
  const list = recentSearches().filter(x => x.toLowerCase() !== q.toLowerCase());
  list.unshift(q); storeSet("mimi-search-recent-v1", list.slice(0, 5));
}
function hlSearch(text, q){
  const src = String(text ?? "");
  if(!q) return esc(src);
  const i = src.toLowerCase().indexOf(q);
  if(i < 0) return esc(src);
  return esc(src.slice(0, i)) + "<mark>" + esc(src.slice(i, i + q.length)) + "</mark>" + esc(src.slice(i + q.length));
}
function initSiteSearch(){
  const nav = $(".nav"); if(!nav) return;
  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "nav-search-btn"; btn.id = "siteSearchBtn";
  btn.setAttribute("aria-label", "Search the whole site (Control K)");
  btn.innerHTML = '🔍 <span>search</span><kbd>Ctrl K</kbd>';
  const switcher = $("#themeSwitcher");
  if(switcher) switcher.after(btn); else nav.appendChild(btn);

  const overlay = document.createElement("div");
  overlay.className = "search-overlay"; overlay.id = "siteSearchOverlay"; overlay.setAttribute("aria-hidden","true");
  overlay.innerHTML = `
    <div class="search-backdrop" data-search-close></div>
    <div class="search-panel" role="dialog" aria-modal="true" aria-label="Site search">
      <button type="button" class="modal-x" data-search-close aria-label="Close search">✕</button>
      <div class="search-box big">
        <span>🔍</span>
        <input id="siteSearchInput" type="search" placeholder="search cats, crochet, trips, outfits…" aria-label="Search the site" autocomplete="off" />
      </div>
      <div class="search-results" id="siteSearchResults"></div>
      <p class="hand" style="font-size:17px;color:var(--ink-soft);text-align:center;margin-top:8px">↑↓ to pick · enter to go · esc to close ♡</p>
    </div>`;
  document.body.appendChild(overlay);
  const input = $("#siteSearchInput"), results = $("#siteSearchResults");
  const renderResults = q => {
    searchActive = -1;
    const raw = (q || "").trim(), ql = raw.toLowerCase();
    if(!ql){
      const recent = recentSearches();
      results.innerHTML = `
        ${recent.length ? `<div class="search-recent"><p class="hand">recent searches ♡</p><div class="search-recent-chips">${recent.map(r => `<button type="button" class="chip" data-recent="${esc(r)}">${esc(r)}</button>`).join("")}</div></div>` : ""}
        <p class="hand" style="font-size:21px;text-align:center;color:var(--ink-soft);padding:14px">try “cats”, “skating”, “paris”, “cardigan”, “gym”… ♡</p>`;
      $$("[data-recent]", results).forEach(b => b.addEventListener("click", () => { input.value = b.dataset.recent; renderResults(input.value); input.focus(); }));
      return;
    }
    let hits = siteSearchItems().filter(it => it.hay.includes(ql));
    const exact = SITE_PAGES.find(([page, , label]) => label.toLowerCase() === ql || page.replace(".html", "") === ql);
    if(exact) hits = [...hits.filter(h => h.page === exact[0]), ...hits.filter(h => h.page !== exact[0])];
    hits = hits.slice(0, 14);
    results.innerHTML = hits.length ? hits.map(it =>
      `<a class="search-hit" href="${it.page}"><b>${hlSearch(it.title, ql)}</b><span>${hlSearch(it.sub, ql)}</span></a>`).join("")
      : `<p class="hand" style="font-size:21px;text-align:center;color:var(--ink-soft);padding:14px">nothing found for “${esc(raw)}” — try another word ♡</p>`;
  };
  const open = () => {
    searchLastFocus = document.activeElement;
    overlay.classList.add("open"); overlay.setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
    renderResults(input.value);
    setTimeout(() => input.focus(), 30);
  };
  const close = () => {
    if(!overlay.classList.contains("open")) return;
    overlay.classList.remove("open"); overlay.setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
    if(searchLastFocus) searchLastFocus.focus();
  };
  btn.addEventListener("click", open);
  $$("[data-search-close]", overlay).forEach(el => el.addEventListener("click", close));
  input.addEventListener("input", () => renderResults(input.value));
  input.addEventListener("keydown", e => {
    const hits = $$(".search-hit", results);
    if((e.key === "ArrowDown" || e.key === "ArrowUp") && hits.length){
      e.preventDefault();
      searchActive = (searchActive + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length;
      hits.forEach((h, i) => h.classList.toggle("active", i === searchActive));
      hits[searchActive].scrollIntoView?.({ block: "nearest" });
    } else if(e.key === "Enter"){
      const target = hits[searchActive] || hits[0];
      if(target){ e.preventDefault(); rememberSearch(input.value); target.click(); }
    }
  });
  results.addEventListener("click", e => { if(e.target.closest(".search-hit")) rememberSearch(input.value); });
  document.addEventListener("keydown", e => {
    if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"){ e.preventDefault(); overlay.classList.contains("open") ? close() : open(); }
    if(e.key === "Escape" && overlay.classList.contains("open")) close();
  });
  renderResults("");
}
function initSiteChrome(){
  const main = $("main");
  if(main && !main.id) main.id = "main";
  const skip = document.createElement("a");
  skip.className = "skip-link"; skip.href = "#main"; skip.textContent = "skip to content ♡";
  document.body.prepend(skip);

  const footerEdit = $(".footer-edit");
  if(footerEdit && !footerEdit.textContent.includes("v0.3")) footerEdit.textContent += " · v0.3.3 ♡";

  const footerLinks = $(".footer-links");
  if(footerLinks && !$("#footerShareBtn")){
    const shareBtn = document.createElement("button");
    shareBtn.type = "button"; shareBtn.id = "footerShareBtn"; shareBtn.className = "footer-share";
    shareBtn.textContent = " · share this page ♡";
    shareBtn.addEventListener("click", async () => {
      const url = location.href;
      if(navigator.share){
        try { await navigator.share({ title: document.title, url }); return; } catch(e){ if(e.name === "AbortError") return; }
      }
      try { await navigator.clipboard.writeText(url); shareBtn.textContent = " · link copied! ♡"; setTimeout(() => shareBtn.textContent = " · share this page ♡", 2200); } catch(e){}
    });
    footerLinks.appendChild(shareBtn);
  }

  const bar = document.createElement("div"); bar.id = "readProgress"; bar.setAttribute("aria-hidden","true");
  document.body.appendChild(bar);
  const backTop = document.createElement("button");
  backTop.type = "button"; backTop.id = "backTop"; backTop.textContent = "↑ top";
  backTop.setAttribute("aria-label", "Back to top");
  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: REDUCED_MOTION() ? "auto" : "smooth" }));
  document.body.appendChild(backTop);
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    backTop.classList.toggle("show", scrollY > 600);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  initSiteSearch();
}
function initCatDeepLink(){
  const m = location.hash.match(/^#cat-([a-z0-9-]+)$/);
  if(!m) return;
  const i = D.cats.findIndex(c => c.name.toLowerCase().replace(/[^a-z0-9]+/g,'-') === m[1]);
  if(i >= 0) setTimeout(() => openCat(i), 400);
}
/* ---------- Offline support (installable PWA) ---------- */
function initServiceWorker(){
  if(!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)) return;
  addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
}

/* ---------- Boot ----------
   Every step is isolated: if one feature fails (blocked storage, a browser quirk,
   anything), the rest of the site still renders and works. */
function boot(label, fn){
  try { fn(); }
  catch(err){ console.warn(`[Mimi's Little World] "${label}" failed to start:`, err); }
}
boot("themes", initThemes);
boot("active nav link", markActiveNav);
boot("site chrome", initSiteChrome);
boot("cats", () => { if(has("catsGrid")){ renderCats(); renderCatOfDay(); initCatDeepLink(); } });
boot("cat corner", () => { if(has("catCamBox")) renderCatExtras(); });
boot("journal", () => { if(has("journalGrid")) renderJournal(); });
boot("crochet projects", () => { if(has("projectsGrid")) renderProjects(); });
boot("watching list", () => { if(has("watchGrid")) renderWatching(); });
boot("bookshelf", () => { if(has("booksGrid")) renderBooks(); });
boot("shopping", () => { if(has("shopGrid")) renderShop(); });
boot("face routine", () => { if(has("routineSteps")) renderRoutine("am"); });
boot("routine intro", () => { if(has("routineIntro")) renderRoutineStatic(); });
boot("meals & planner", () => { if(has("dietMeals")) renderDiet(); });
boot("meal planner", () => { if(has("plannerGrid")) renderPlanner(); });
boot("hobbies", () => { if(has("skateImg")) renderHobbies(); });
boot("clothing", () => { if(has("clothingGrid")) renderClothing(); });
boot("gym", () => { if(has("gymSchedule")) renderGym(); });
boot("apartment", () => { if(has("roomPanel")) renderApartment(); });
boot("fridge", () => { if(has("fridgeList")) renderFridge(); });
boot("travels", () => { if(has("travelGrid")){ renderTravels(); initTravelRegions(); } });
boot("gallery", () => { if(has("galleryGrid")){ renderGallery(); renderGalleryFilters(); } });
boot("memory map", () => { if(has("memoryGrid")) renderMemoryMap(); });
boot("get to know me", () => { if(has("timeline")) renderGetToKnow(); });
boot("forever", () => { if(has("lettersGrid")) renderForever(); });
boot("reasons jar", () => { if(has("jarDraw")) initJar(); });
boot("yarn counter", () => { if(has("counterProject")) initCraftTools(); });
boot("wishlist share", () => { if(has("shareWishlist")) initShopShare(); });
boot("mascot", initMascot);
boot("music", initMusic);
boot("draggable stickers", initDraggableStickers);
boot("heart hunt", initHeartHunt);
boot("countdowns", () => { tickCountdowns(); setInterval(tickCountdowns, 60000); });
boot("birthday banner", initBirthdayBanner);
boot("guestbook", () => { if(has("guestBoard")) loadGuestbook(); });
boot("filters", () => {
  wireFilters("projectFilters", renderProjects);
  wireFilters("watchingFilters", renderWatching);
  wireFilters("bookFilters", renderBooks);
  wireFilters("shopFilters", renderShop);
  wireFilters("clothingFilters", renderClothing);
  wireFilters("travelFilters", renderTravels);
});
boot("scroll reveal", watchReveals);
boot("section spy", () => $$("section[id]").forEach(s => navIO.observe(s)));
boot("offline support", initServiceWorker);
/* last-resort guard: whatever happens, never leave content behind the reveal animation */
setTimeout(() => {
  if(typeof IntersectionObserver !== "function" || !io) revealEverything();
}, 3000);
