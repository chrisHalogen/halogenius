const { SITE, RESOURCES } = window;
const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...kids);
  return e;
};
const ext = { rel: "noopener", target: "_blank" };

// Links from the config
document.querySelectorAll("[data-paystack]").forEach((a) => (a.href = SITE.paystack));
document.querySelectorAll("[data-youtube]").forEach((a) => (a.href = SITE.youtube));
document.querySelectorAll("[data-facebook]").forEach((a) => (SITE.facebook ? (a.href = SITE.facebook) : a.remove()));
document.getElementById("year").textContent = new Date().getFullYear();

// Resource groups: one <details> per video. Same name = only one open at a time (native accordion).
const PER_PAGE = 5;
const list = document.getElementById("groups");
const pager = document.getElementById("pager");
const pages = Math.max(1, Math.ceil(RESOURCES.length / PER_PAGE));

function card(g) {
  const files = el("ul", { class: "files" });
  for (const f of g.files) {
    const a = el("a", { class: "btn small", href: f.href, download: "", "data-count": `${g.id}--${f.id}` }, "Download");
    files.append(el("li", {}, el("div", {}, el("strong", {}, f.name), el("p", {}, f.desc)), a));
  }
  const head = el("summary", { class: "group-head" },
    el("img", { src: g.thumb, alt: "", width: "320", height: "180", loading: "lazy" }),
    el("div", {}, el("h3", {}, g.title), el("p", {}, g.blurb),
      el("span", { class: "count" }, `${g.files.length} free file${g.files.length === 1 ? "" : "s"}`)));
  const body = el("div", { class: "group-body" },
    g.video ? el("a", { class: "watch", href: g.video, ...ext }, "Watch the video") : "", files);
  return el("details", { class: "group", id: g.id, name: "video" }, head, body);
}

function show(page, openId) {
  page = Math.min(Math.max(1, page), pages);
  list.replaceChildren(...RESOURCES.slice((page - 1) * PER_PAGE, page * PER_PAGE).map(card));
  const open = (openId && document.getElementById(openId)) || list.firstElementChild;
  if (open) open.open = true;
  pager.replaceChildren();
  if (pages > 1) {
    for (let p = 1; p <= pages; p++) {
      const b = el("button", { type: "button", "aria-label": `Page ${p}` }, String(p));
      if (p === page) b.setAttribute("aria-current", "page");
      b.onclick = () => { history.replaceState(null, "", location.pathname); show(p); list.scrollIntoView(); };
      pager.append(b);
    }
  }
  return open;
}

// #hi-002 opens the page that holds that video, with its card open.
function fromHash() {
  const i = RESOURCES.findIndex((g) => g.id === location.hash.slice(1));
  if (i < 0) return show(1);
  show(Math.floor(i / PER_PAGE) + 1, RESOURCES[i].id)?.scrollIntoView();
}
fromHash();
addEventListener("hashchange", fromHash);

// Download counter: one Firestore doc per file, count +1 per click. Rules allow nothing else.
if (SITE.firebase.apiKey) {
  const v = "13.5.1";
  const [{ initializeApp }, fs] = await Promise.all([
    import(`https://www.gstatic.com/firebasejs/${v}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${v}/firebase-firestore-lite.js`),
  ]);
  const db = fs.getFirestore(initializeApp(SITE.firebase));
  list.addEventListener("click", (e) => {
    const id = e.target.closest("[data-count]")?.dataset.count;
    if (id) fs.setDoc(fs.doc(db, "downloads", id), { count: fs.increment(1) }, { merge: true }).catch(() => {});
  });
}
