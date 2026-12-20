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

// Resource groups
const list = document.getElementById("groups");
for (const g of RESOURCES) {
  const files = el("ul", { class: "files" });
  for (const f of g.files) {
    const a = el("a", { class: "btn small", href: f.href, download: "", "data-count": `${g.id}--${f.id}` }, "Download");
    files.append(el("li", {}, el("div", {}, el("strong", {}, f.name), el("p", {}, f.desc)), a));
  }
  const head = el("div", { class: "group-head" },
    el("img", { src: g.thumb, alt: "", width: "320", height: "180", loading: "lazy" }),
    el("div", {}, el("h3", {}, g.title), el("p", {}, g.blurb),
      g.video ? el("a", { class: "watch", href: g.video, ...ext }, "Watch the video") : ""));
  list.append(el("article", { class: "group", id: g.id }, head, files));
}
// The QR link opens /#hi-002: scroll after the groups exist.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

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
