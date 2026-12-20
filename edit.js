/* ============================================================
   Her little editor — add posts/cats/projects from a phone.
   NOTE: this password is a cute deterrent only (client-side).
   For real security, put the site behind a host login later.
   ============================================================ */
const EDIT_PASSWORD = "mimi123"; // ← change me!

let D = window.SITE_DATA;
try {
  const o = localStorage.getItem("mimi-site-data-override-v1");
  const parsed = o ? JSON.parse(o) : null;
  if(parsed && typeof parsed === "object" && parsed.profile && Array.isArray(parsed.cats) && Array.isArray(parsed.posts)) D = parsed;
} catch(e){}

const $ = id => document.getElementById(id);
// match the site's pink/purple theme choice
try { if(JSON.parse(localStorage.getItem("mimi-theme-v1") || '""') === "lavender") document.body.dataset.theme = "lavender"; } catch(e){}
const save = () => { try{ localStorage.setItem("mimi-site-data-override-v1", JSON.stringify(D)); }catch(e){} };
/* storage can throw when cookies/site data are blocked — never let that break the editor */
const sessionGet = k => { try{ return sessionStorage.getItem(k); }catch(e){ return null; } };
const sessionSet = (k, v) => { try{ sessionStorage.setItem(k, v); }catch(e){} };
const say = msg => { $("savedMsg").textContent = msg; };

function fillProfile(){
  $("f-name").value = D.profile.name || "";
  $("f-mood").value = D.profile.moodToday || "";
  $("f-tagline").value = D.profile.tagline || "";
  $("f-location").value = D.profile.location || "";
  $("f-birthday").value = D.profile.birthday || "";
  $("f-birthdayISO").value = D.profile.birthdayISO || "";
  $("f-anniversaryISO").value = D.profile.anniversaryISO || "";
  const set = (id, v) => { const el = $(id); if(el) el.value = v || ""; };
  set("f-heroPhoto", D.profile.heroPhoto);
  set("f-heroCaption", D.profile.heroCaption);
  const links = D.profile.links || {};
  set("f-link-etsy", links.etsy); set("f-link-kofi", links["ko-fi"]);
  set("f-link-instagram", links.instagram); set("f-link-pinterest", links.pinterest);
}
function renderCatEditor(){
  const box = $("editCatsList"); if(!box) return;
  box.innerHTML = D.cats.map((c,i) => `
    <div class="edit-row-card">
      <div class="row">
        <div class="field"><label>name</label><input data-catname="${i}" value="${String(c.name).replace(/"/g,'&quot;')}" maxlength="24" /></div>
        <div class="field"><label>title</label><input data-cattitle="${i}" value="${String(c.title||"").replace(/"/g,'&quot;')}" maxlength="40" /></div>
      </div>
      <div class="field"><label>fun fact</label><input data-catfact="${i}" value="${String(c.funFact||"").replace(/"/g,'&quot;')}" maxlength="160" /></div>
      <div class="field"><label>bio</label><textarea data-catbio="${i}" rows="2" maxlength="400">${String(c.bio||"").replace(/</g,'&lt;')}</textarea></div>
      <button type="button" class="del-btn" data-catdel="${i}">delete ${c.name} 🗑</button>
    </div>`).join("");
  box.querySelectorAll("[data-catdel]").forEach(b => b.addEventListener("click", () => {
    if(!confirm("Delete this cat from the site?")) return;
    D.cats.splice(+b.dataset.catdel, 1); save(); renderCatEditor(); say("cat removed (the real cat remains in charge, obviously)");
  }));
}
function renderPostEditor(){
  const box = $("editPostsList"); if(!box) return;
  box.innerHTML = D.posts.length ? D.posts.map((p,i) => `
    <div class="edit-row-card" style="display:flex;justify-content:space-between;align-items:center;gap:12px">
      <span><b>${p.title}</b><br><small>${p.date}</small></span>
      <button type="button" class="del-btn" data-postdel="${i}">delete 🗑</button>
    </div>`).join("") : `<p class="hand note">no posts yet ♡</p>`;
  box.querySelectorAll("[data-postdel]").forEach(b => b.addEventListener("click", () => {
    if(!confirm("Delete this journal post?")) return;
    D.posts.splice(+b.dataset.postdel, 1); save(); renderPostEditor(); say("post deleted");
  }));
}
function renderGalleryEditor(){
  const box = $("editGalleryList"); if(!box) return;
  box.innerHTML = D.gallery.map((g,i) => `
    <div class="edit-row-card">
      <div class="row">
        <div class="field"><label>caption</label><input data-gcap="${i}" value="${String(g.caption||"").replace(/"/g,'&quot;')}" maxlength="90" /></div>
        <div class="field"><label>place</label><input data-gplace="${i}" value="${String(g.place||"").replace(/"/g,'&quot;')}" maxlength="40" /></div>
      </div>
      <div class="field"><label>album</label><input data-galbm="${i}" value="${String(g.album||"").replace(/"/g,'&quot;')}" maxlength="30" /></div>
    </div>`).join("");
}

$("lockForm").addEventListener("submit", e => {
  e.preventDefault();
  if($("pw").value === EDIT_PASSWORD){
    $("lockCard").style.display = "none";
    $("editor").style.display = "";
    sessionSet("mimi-edit-ok", "1");
    fillProfile(); renderCatEditor(); renderPostEditor(); renderGalleryEditor();
    say("welcome in! ♡ everything you save shows on the site instantly (in this browser)");
  } else {
    $("lockMsg").textContent = "wrong password — hint: it's the demo one below ♡";
  }
});
if(sessionGet("mimi-edit-ok") === "1"){
  $("lockCard").style.display = "none"; $("editor").style.display = ""; fillProfile(); renderCatEditor(); renderPostEditor(); renderGalleryEditor();
}

$("profileForm").addEventListener("submit", e => {
  e.preventDefault();
  D.profile.name = $("f-name").value.trim() || D.profile.name;
  D.profile.moodToday = $("f-mood").value.trim();
  D.profile.tagline = $("f-tagline").value.trim();
  D.profile.location = $("f-location").value.trim();
  D.profile.birthday = $("f-birthday").value.trim();
  D.profile.birthdayISO = $("f-birthdayISO").value;
  D.profile.anniversaryISO = $("f-anniversaryISO").value;
  const get = id => { const el = $(id); return el ? el.value.trim() : ""; };
  if(get("f-heroPhoto")) D.profile.heroPhoto = get("f-heroPhoto");
  D.profile.heroCaption = get("f-heroCaption");
  D.profile.links = {
    etsy: get("f-link-etsy"), "ko-fi": get("f-link-kofi"),
    instagram: get("f-link-instagram"), pinterest: get("f-link-pinterest"),
  };
  save(); say("profile saved ♡ refresh the main site to see it!");
});

$("saveCatsBtn")?.addEventListener("click", () => {
  document.querySelectorAll("[data-catname]").forEach(inp => {
    const i = +inp.dataset.catname; if(!D.cats[i]) return;
    D.cats[i].name = inp.value.trim() || D.cats[i].name;
  });
  document.querySelectorAll("[data-cattitle]").forEach(inp => { const i = +inp.dataset.cattitle; if(D.cats[i]) D.cats[i].title = inp.value.trim(); });
  document.querySelectorAll("[data-catfact]").forEach(inp => { const i = +inp.dataset.catfact; if(D.cats[i]) D.cats[i].funFact = inp.value.trim(); });
  document.querySelectorAll("[data-catbio]").forEach(inp => { const i = +inp.dataset.catbio; if(D.cats[i]) D.cats[i].bio = inp.value.trim(); });
  save(); renderCatEditor(); say("cats updated! 🐱 go check their page");
});

$("saveGalleryBtn")?.addEventListener("click", () => {
  document.querySelectorAll("[data-gcap]").forEach(inp => { const i = +inp.dataset.gcap; if(D.gallery[i]) D.gallery[i].caption = inp.value.trim(); });
  document.querySelectorAll("[data-gplace]").forEach(inp => { const i = +inp.dataset.gplace; if(D.gallery[i]) D.gallery[i].place = inp.value.trim(); });
  document.querySelectorAll("[data-galbm]").forEach(inp => { const i = +inp.dataset.galbm; if(D.gallery[i]) D.gallery[i].album = inp.value.trim(); });
  save(); say("photo captions updated! 📸 go look at the gallery");
});

$("postForm").addEventListener("submit", e => {
  e.preventDefault();
  const body = $("p-body").value.trim();
  const excerpt = $("p-excerpt").value.trim() || body.slice(0, 120) + (body.length > 120 ? "…" : "");
  D.posts.unshift({
    date: new Date().toLocaleDateString("en-GB", { day:"numeric", month:"short", year:"numeric" }),
    title: $("p-title").value.trim(),
    mood: $("p-mood").value.trim() || "happy ♡",
    excerpt, body,
    img: $("p-img").value.trim() || undefined,
    tags: $("p-tags").value.split(",").map(t => t.trim()).filter(Boolean),
  });
  save(); e.target.reset(); renderPostEditor(); say("journal post pinned! 📌 go look at the site ♡");
});

$("catForm").addEventListener("submit", e => {
  e.preventDefault();
  D.cats.push({
    name: $("c-name").value.trim(),
    title: $("c-title").value.trim() || "the newest boss",
    emoji: "🐱",
    img: $("c-img").value.trim() || D.cats[0].img,
    breed: "Certified cutie (domestic)",
    age: "new here!",
    personality: ["new", "mysterious"],
    bio: $("c-bio").value.trim() || "A brand new bundle of chaos. Biography pending.",
    loves: ["to be filled in"], hates: ["being ignored"],
    funFact: "Just joined the website. History will be written.",
    birthISO: "", camUrl: "", destroyed: [], color: "#ffb6d9",
  });
  save(); e.target.reset(); renderCatEditor(); say("cat added! 🐱 the website is theirs now");
});

$("quickForm").addEventListener("submit", e => {
  e.preventDefault();
  const kind = $("q-kind").value, title = $("q-title").value.trim(),
        detail = $("q-detail").value.trim(), img = $("q-img").value.trim(), note = $("q-note").value.trim();
  if(kind === "projects"){
    D.projects.unshift({ title, type:"crochet", status:"wip", progress: 5, img: img || D.projects[0].img,
      desc: note, yarn: detail || "mystery yarn", time: "just started", difficulty: "♡♡ medium" });
  } else if(kind === "books"){
    D.books.unshift({ title, author: detail || "unknown author", status:"want", rating: 0,
      note: note || "just added to the pile!", emoji:"📖", color:"#ffb6d9" });
  } else if(kind === "shopping"){
    D.shopping.unshift({ name: title, shop: detail || "somewhere lovely", price: detail ? "" : "?", status:"bought",
      emoji:"🛍️", img: img || undefined, note: note || "no regrets.", tags:["haul"] });
    if(D.shopping[0].price === "?") D.shopping[0].price = "cute price";
  } else if(kind === "watching"){
    D.watching.unshift({ title, type: detail || "Show", status:"want", rating: 0,
      note: note || "on the list!", emoji:"🍿" });
  } else if(kind === "trips"){
    D.travels.trips.unshift({ place: title, country: detail || "somewhere lovely", when: "just added",
      emoji: "✈️", status: "wishlist", region: "Europe", img: img || D.travels.trips[0].img, rating: 0,
      highlight: note || "new adventure loading…", tags: ["dream"], wouldReturn: true });
  } else if(kind === "clothing"){
    D.clothing.wardrobe.unshift({ name: title, category: detail || "fashion", emoji: "👗",
      status: "wishlist", price: "?", note: note || "new wardrobe dream!", tags: ["fashion"] });
  } else if(kind === "gymwin"){
    D.gym.wins.unshift(title + (note ? " — " + note : ""));
  }
  save(); e.target.reset(); say("added! ✿ check the site");
});

$("downloadBtn").addEventListener("click", () => {
  const code = "/* Updated from her little editor ✿ — replace your old data.js with this file! */\nwindow.SITE_DATA = " + JSON.stringify(D, null, 2) + ";\n";
  const blob = new Blob([code], { type: "text/javascript" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "data.js";
  document.body.appendChild(a); a.click(); a.remove();
  say("downloaded! replace data.js next to index.html with this file ♡");
});

$("resetBtn").addEventListener("click", () => {
  if(!confirm("Reset to the original data.js content? Browser edits will be lost.")) return;
  try{ localStorage.removeItem("mimi-site-data-override-v1"); }catch(e){}
  location.reload();
});

/* import a previously exported data.js (or plain JSON) and replace everything */
function parseImport(text){
  text = (text || "").trim();
  if(!text) return null;
  const start = text.indexOf("{"), end = text.lastIndexOf("}");
  const json = start >= 0 && end > start ? text.slice(start, end + 1) : text;
  const obj = JSON.parse(json);
  if(!obj || typeof obj !== "object" || !obj.profile || !Array.isArray(obj.cats) || !Array.isArray(obj.posts))
    throw new Error("missing profile / cats / posts");
  return obj;
}
$("importFile")?.addEventListener("change", async e => {
  const f = e.target.files?.[0]; if(!f) return;
  $("importData").value = await f.text();
  say("file loaded below — now press import ♡");
});
$("importBtn")?.addEventListener("click", () => {
  let obj;
  try { obj = parseImport($("importData").value); }
  catch(err){ say("hmm, that doesn't look like the data file ♡ (" + err.message + ")"); return; }
  if(!obj){ say("paste something first ♡"); return; }
  if(!confirm("Replace everything with this import? Current browser edits will be overwritten.")) return;
  D = obj; save();
  say("imported! ♡ reloading…");
  setTimeout(() => location.reload(), 700);
});
