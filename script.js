// 아공 사이트 공통 스크립트: 메뉴/푸터 생성 + 페이지별 렌더링
// 데이터는 data/site.js, data/projects.js 에서 읽습니다.
(function () {
  const S = window.SITE || {};
  const P = window.PROJECTS || [];
  const ST = window.STORIES || [];
  const page = document.body.dataset.page;
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const file = location.pathname.split("/").pop() || "index.html";

  // ---- header / footer ----
  const logo = S.logo_image ? `<img src="${esc(S.logo_image)}" alt="${esc(S.name)}">` : esc(S.name);
  $("#site-header").innerHTML = `
    <div class="header-inner">
      <a href="index.html" class="logo">${logo}</a>
      <nav class="nav" id="nav">${(S.nav || []).map((n) => `<a href="${n.href}" class="${n.href === file ? "current" : ""}">${n.label}</a>`).join("")}</nav>
      <button class="menu-btn" id="menuBtn" aria-label="menu"><span></span><span></span><span></span></button>
    </div>`;
  $("#menuBtn").addEventListener("click", () => $("#nav").classList.toggle("open"));
  $("#site-footer").innerHTML = `
    <nav>${(S.nav || []).map((n) => `<a href="${n.href}">${n.label}</a>`).join("")}<a href="contact.html">CONTACT</a></nav>
    <div>${esc(S.footer?.copyright)}</div>`;

  // ---- helpers ----
  const thumb = (p) => (p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title_ko)}" loading="lazy">` : `<div class="ph">${esc(p.title_en || p.title_ko)}</div>`);
  const card = (p) => `
    <a class="card" href="project.html?id=${encodeURIComponent(p.id)}">
      ${thumb(p)}
      <div class="meta"><b>${esc(p.title_ko)}</b><span>${esc(p.category)} · ${esc(p.year)}</span></div>
    </a>`;
  const head = (kicker, title) => `<div class="page-head"><div class="kicker">${esc(kicker)}</div><h1>${esc(title)}</h1></div>`;

  // ---- pages ----
  if (page === "home") {
    const h = S.hero || {};
    $("#hero").innerHTML = `
      <div class="hero-inner">
        <div class="eyebrow">${esc(h.eyebrow)}</div>
        <h1>${esc(h.title)}</h1>
        <div class="sub-ko">${esc(h.sub_ko)}</div>
        <div class="sub-en">${esc(h.sub_en)}</div>
        <div class="desc">${esc(h.desc_ko)}</div>
        <div class="cta">${(h.cta || []).map((c) => `<a class="btn ${c.style}" href="${c.href}">${esc(c.label)}</a>`).join("")}</div>
      </div>`;
    $("#intro").innerHTML = `<h2>${esc(S.intro_title)}</h2>`;
    const feat = P.filter((p) => p.featured);
    $("#slider").innerHTML = (feat.length ? feat : P).map((p) => `<a class="slide" href="project.html?id=${encodeURIComponent(p.id)}">${thumb(p)}<div class="slide-cap">${esc(p.title_ko)}</div></a>`).join("");
    const sl = $("#slider");
    $("#prev").onclick = () => sl.scrollBy({ left: -sl.clientWidth * 0.6, behavior: "smooth" });
    $("#next").onclick = () => sl.scrollBy({ left: sl.clientWidth * 0.6, behavior: "smooth" });
    $("#gallery").innerHTML = P.map(card).join("");
  }

  if (page === "about") {
    const a = S.about || {};
    $("#head").innerHTML = head("ABOUT US", a.headline);
    $("#body").innerHTML = `<p>${esc(a.body_ko)}</p>${a.image ? `<img src="${esc(a.image)}" alt="">` : `<div class="ph">IMAGE</div>`}`;
  }

  if (page === "art") {
    $("#head").innerHTML = head("ART", S.art?.headline);
    $("#gallery").innerHTML = P.filter((p) => p.category === "ART").map(card).join("");
  }

  if (page === "space") {
    $("#head").innerHTML = head("SPACE", S.space?.headline);
    const fs = S.space?.filters || ["ALL"];
    const render = (f) => {
      $("#gallery").innerHTML = P.filter((p) => f === "ALL" || p.category === f).map(card).join("");
      document.querySelectorAll(".filters button").forEach((b) => b.classList.toggle("active", b.dataset.f === f));
    };
    $("#filters").innerHTML = fs.map((f) => `<button data-f="${esc(f)}">${esc(f)}</button>`).join("");
    document.querySelectorAll(".filters button").forEach((b) => (b.onclick = () => { history.replaceState(null, "", "?f=" + encodeURIComponent(b.dataset.f)); render(b.dataset.f); }));
    render(new URLSearchParams(location.search).get("f") || "ALL");
  }

  if (page === "story") {
    $("#head").innerHTML = head("STORY", "Stories of art and care.");
    $("#list").innerHTML = ST.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).map((s) => `
      <div class="story-item"><div class="d">${esc(s.date)}</div><div><h3>${esc(s.title_ko)}</h3><p>${esc(s.summary_ko)}</p></div></div>`).join("");
  }

  if (page === "project") {
    const id = new URLSearchParams(location.search).get("id");
    const p = P.find((x) => x.id === id) || P[0];
    if (p) {
      document.title = `${p.title_ko} — ${S.name}`;
      const imgs = [p.image, ...(p.images || [])].filter(Boolean);
      $("#detail").innerHTML = `
        <div class="cat">${esc(p.category)}</div>
        <h1>${esc(p.title_ko)}</h1>
        <div class="yr">${esc(p.title_en)} · ${esc(p.year)}</div>
        <div class="desc">${esc(p.desc_ko)}</div>
        <div class="imgs">${imgs.length ? imgs.map((i) => `<img src="${esc(i)}" alt="">`).join("") : `<div class="ph">IMAGE</div>`}</div>
        <a class="back" href="space.html">← BACK TO SPACE</a>`;
    }
  }

  if (page === "contact") {
    const c = S.contact || {};
    $("#head").innerHTML = head("CONTACT", c.headline);
    const row = (k, v) => (v ? `<p><small>${k}</small>${esc(v)}</p>` : "");
    $("#info").innerHTML = `<p>${esc(c.desc_ko)}</p><br>${row("EMAIL", c.email)}${row("TEL", c.phone)}${row("ADDRESS", c.address)}${row("INSTAGRAM", c.instagram)}`;
    const form = $("#form");
    if (c.form_action) { form.action = c.form_action; form.method = "POST"; }
    else {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const d = new FormData(form);
        const body = `${d.get("message")}\n\n— ${d.get("name")} / ${d.get("phone") || ""}`;
        location.href = `mailto:${c.email || ""}?subject=${encodeURIComponent("[문의] " + d.get("name"))}&body=${encodeURIComponent(body)}`;
      });
    }
  }
})();

// ---- 스크롤 등장 효과 (IntersectionObserver) ----
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const targets = document.querySelectorAll(
    ".intro h2, .slider-wrap, .masonry .card, .page-head, .filters, .about-body > *, .story-item, .contact-wrap > *, .detail > *"
  );
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  targets.forEach((el, i) => {
    el.classList.add("reveal");
    if (el.matches(".slider-wrap")) el.classList.add("fade");
    if (el.matches(".masonry .card")) el.style.transitionDelay = (Array.prototype.indexOf.call(el.parentNode.children, el) % 3) * 0.12 + "s";
    io.observe(el);
  });
})();
