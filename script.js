// 아공 사이트 공통 스크립트: 헤더(햄버거 패널)·푸터 생성 + 페이지별 렌더링 + 슬라이더 + 스크롤 효과
// 데이터는 data/site.js, data/projects.js 에서 읽습니다.
(function () {
  const S = window.SITE || {};
  const P = window.PROJECTS || [];
  const ST = window.STORIES || [];
  const page = document.body.dataset.page;
  let io = null; // 스크롤 등장 효과 관찰자 (initReveal 에서 생성)
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const file = location.pathname.split("/").pop() || "index.html";
  const logoHtml = (src, cls) => (src ? `<img class="${cls}" src="${esc(src)}" alt="${esc(S.name)}">` : `<span class="${cls} logo-text">${esc(S.name)}</span>`);

  // ================= 헤더 + 오른쪽 슬라이드 메뉴 =================
  $("#site-header").innerHTML = `
    <div class="header-inner">
      <a href="index.html" class="logo" aria-label="${esc(S.name)}">${logoHtml(S.logo_image, "logo-img")}</a>
      <button class="menu-btn" id="menuBtn" aria-label="menu" aria-expanded="false"><span></span><span></span><span></span></button>
    </div>`;

  const menuItems = (S.nav || []).map((n) => {
    const hasSub = n.sub && n.sub.length;
    return `<li class="depth-1${hasSub ? " has-sub" : ""}">
      <a href="${n.href}" class="${n.href === file ? "current" : ""}">${esc(n.label)}${hasSub ? '<i class="caret"></i>' : ""}</a>
      ${hasSub ? `<ul class="depth-2">${n.sub.map((s) => `<li><a href="${s.href}">${esc(s.label)}</a></li>`).join("")}</ul>` : ""}
    </li>`;
  }).join("");
  document.body.insertAdjacentHTML("beforeend", `
    <div class="menu-backdrop" id="menuBackdrop"></div>
    <aside class="menu-panel" id="menuPanel" aria-hidden="true">
      <button class="menu-close" id="menuClose" aria-label="close"></button>
      <a href="index.html" class="panel-logo">${logoHtml(S.logo_white_image, "panel-logo-img")}</a>
      <ul class="panel-nav">${menuItems}</ul>
    </aside>`);

  const panel = $("#menuPanel"), backdrop = $("#menuBackdrop"), btn = $("#menuBtn");
  const setMenu = (open) => {
    panel.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", open);
    panel.setAttribute("aria-hidden", !open);
  };
  btn.addEventListener("click", () => setMenu(true));
  $("#menuClose").addEventListener("click", () => setMenu(false));
  backdrop.addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  // ART / SPACE: 글자를 누르면 그 페이지로 이동, 화살표를 누르면 하위 메뉴만 펼침/접힘
  panel.querySelectorAll(".has-sub > a .caret").forEach((c) =>
    c.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); c.closest(".has-sub").classList.toggle("open"); })
  );
  // 지금 보고 있는 메뉴(또는 하위 항목이 가리키는 곳)는 펼쳐 둠
  panel.querySelectorAll(".has-sub").forEach((li) => {
    const here = file + location.search;
    if (li.querySelector(":scope > a.current") || [...li.querySelectorAll(".depth-2 a")].some((a) => a.getAttribute("href") === here)) li.classList.add("open");
  });

  // ================= 푸터 =================
  const F = S.footer || {};
  $("#site-footer").innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <a href="index.html">${logoHtml(S.logo_image, "footer-logo")}</a>
          <p>${esc(F.tagline_ko)}</p>
        </div>
        <nav class="footer-nav">${(S.nav || []).map((n) => `<a href="${n.href}">${esc(n.label)}</a>`).join("")}</nav>
      </div>
      <div class="footer-bottom">
        <span>${esc(F.copyright)}</span>
        <span class="footer-legal"><a href="${esc(F.terms_href || "#")}">Terms of Use</a><i></i><a href="${esc(F.privacy_href || "#")}">Privacy</a></span>
      </div>
    </div>`;

  // ================= 공통 조각 =================
  const groupHref = (p) => `project.html?g=${encodeURIComponent(p.category)}#${encodeURIComponent(p.id)}`;
  const thumb = (p) => ((p.image || (p.images || [])[0]) ? `<img src="${esc(p.image || p.images[0])}" alt="${esc(p.title_ko)}" loading="lazy">` : `<div class="ph">${esc(p.title_en || p.title_ko)}</div>`);
  // 마우스를 올리면 어두운 막과 제목이 나타남 (아임웹 갤러리와 동일), 터치 기기에서는 제목을 아래에 표시
  const card = (p) => `
    <a class="card" href="${groupHref(p)}">
      ${thumb(p)}
      <div class="ov"><b>${esc(p.title_ko)}</b><span>${esc(p.category)} · ${esc(p.year)}</span></div>
      <div class="meta"><b>${esc(p.title_ko)}</b><span>${esc(p.category)} · ${esc(p.year)}</span></div>
    </a>`;
  const head = (kicker, title) => `<div class="page-head"><div class="kicker">${esc(kicker)}</div><h1>${esc(title)}</h1></div>`;

  const nl = (t) => esc(t).replace(/\n/g, "<br>");
  // 아임웹 Projects 머리글: 왼쪽 큰 제목, 오른쪽 이탤릭 문구
  const projHead = (title, tagline) => `<div class="proj-head"><h1>${esc(title)}</h1><p>${nl(tagline)}</p></div>`;

  // SPACE 페이지: 위쪽 탭 + 한 줄에 프로젝트 하나 (왼쪽 글, 오른쪽 사진 3장)
  const projectList = (conf) => {
    $("#head").innerHTML = projHead(conf.title, conf.tagline);
    const tabs = conf.filters || ["ALL"];
    const params = new URLSearchParams(location.search);
    const g = params.get("g"); // 메뉴 하위 항목(category)으로 들어온 경우
    const row = (p) => {
      const imgs = (p.list && p.list.length ? p.list : (p.images && p.images.length ? p.images.slice(0, 3) : [null, null, null])).map((src) => (src ? `<img src="${esc(src)}" alt="${esc(p.title_ko)}" loading="lazy">` : `<div class="ph"></div>`)).join("");
      return `<article class="proj-item">
        <div class="proj-text">
          <span class="year">${esc(p.year)}</span>
          <h2>${esc(p.title_ko)}</h2>
          <span class="en">${esc(p.title_en)}</span>
          <p>${nl(p.desc_ko)}</p>
          <a class="more" href="${groupHref(p)}">VIEW MORE →</a>
        </div>
        <div class="proj-images">${imgs}</div>
      </article>`;
    };
    const render = (f) => {
      const list = P.filter((p) => (!g || p.category === g) && (f === "ALL" || p.filter === f));
      $("#list").innerHTML = list.length ? list.map(row).join("") : `<p class="proj-empty">등록된 프로젝트가 없습니다.</p>`;
      document.querySelectorAll(".proj-filters button").forEach((b) => b.classList.toggle("active", b.dataset.f === f));
      initReveal();
    };
    $("#filters").innerHTML = tabs.map((f) => `<button type="button" data-f="${esc(f)}">${esc(f)}</button>`).join("");
    document.querySelectorAll(".proj-filters button").forEach((b) => (b.onclick = () => render(b.dataset.f)));
    render("ALL");
  };

  // ART 페이지: 제목·문구, 사진 2장(왼쪽 1/3, 오른쪽 2/3)과 설명
  const artPage = (a) => {
    $("#head").innerHTML = projHead(a.title, a.tagline);
    const pic = (o, cls) => `<figure class="${cls}">${o.image ? `<img src="${esc(o.image)}" alt="">` : `<div class="ph"></div>`}<figcaption>${nl(o.caption)}</figcaption></figure>`;
    $("#feature").innerHTML = `<div class="art-feature">${pic(a.left || {}, "af-left")}${pic(a.right || {}, "af-right")}</div>`;
  };

  // ================= 슬라이더 (아임웹 슬라이더 위젯과 같은 동작) =================
  // 가로로 밀려 넘어가는 방식(500ms ease-in-out), 5초 자동 재생, 선 화살표, 아래 진행 막대 점, 드래그/스와이프
  function initSlider(root, slides, interval) {
    const n = slides.length;
    root.innerHTML = `
      <div class="iw-slider" tabindex="0">
        <div class="iw-track">${slides.map((s) => `
          <div class="iw-slide">${s.image
            ? `<picture>${s.image_mobile ? `<source media="(max-width: 960px)" srcset="${esc(s.image_mobile)}">` : ""}<img src="${esc(s.image)}" alt="${esc(s.alt)}" draggable="false"></picture>`
            : `<div class="ph">${esc(s.alt || "IMAGE")}</div>`}
            ${s.href ? `<a class="iw-link" href="${esc(s.href)}" aria-label="${esc(s.alt)}"></a>` : ""}</div>`).join("")}
        </div>
        <button class="iw-nav prev" aria-label="prev"><i class="iw-arrow"></i></button>
        <button class="iw-nav next" aria-label="next"><i class="iw-arrow"></i></button>
        <div class="iw-pagination">${slides.map((_, i) => `<span class="iw-dot" data-i="${i}"><b class="iw-dot-progress"></b></span>`).join("")}</div>
      </div>`;
    const el = $(".iw-slider", root), track = $(".iw-track", root), dots = [...root.querySelectorAll(".iw-dot")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur = 0, timer = null;
    el.style.setProperty("--duration", interval / 1000 + "s");
    const go = (i) => {
      cur = (i + n) % n;
      track.style.transform = `translateX(-${cur * 100}%)`;
      dots.forEach((d, k) => d.removeAttribute("data-state"));
      void el.offsetWidth; // 진행 막대 애니메이션을 처음부터 다시 시작
      dots[cur].setAttribute("data-state", "active");
      restart();
    };
    const restart = () => { clearTimeout(timer); if (!reduce && n > 1) timer = setTimeout(() => go(cur + 1), interval); };
    $(".prev", root).onclick = () => go(cur - 1);
    $(".next", root).onclick = () => go(cur + 1);
    dots.forEach((d) => (d.onclick = () => go(+d.dataset.i)));
    el.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") go(cur - 1); if (e.key === "ArrowRight") go(cur + 1); });
    // 드래그 / 스와이프
    let sx = null, dx = 0;
    el.addEventListener("pointerdown", (e) => { sx = e.clientX; dx = 0; });
    window.addEventListener("pointermove", (e) => { if (sx !== null) dx = e.clientX - sx; });
    window.addEventListener("pointerup", () => { if (sx !== null && Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); sx = null; });
    document.addEventListener("visibilitychange", () => (document.hidden ? clearTimeout(timer) : restart()));
    go(0);
  }

  // ================= 페이지별 =================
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
    initSlider($("#slider"), S.slider || [], S.slider_interval || 5000);

    const a = S.home_about || {};
    const wm = S.watermark_image || S.logo_image;
    $("#home-about").innerHTML = `
      <div class="wm">${wm ? `<img src="${esc(wm)}" alt="">` : `<span>AGONG</span>`}</div>
      <h3>${esc(a.title_ko)}</h3>
      <p>${esc(a.body_ko)}</p>`;
    // 홈 갤러리: 아임웹과 같은 사진 순서 (site.js 의 home_gallery), 없으면 프로젝트 순서
    const hg = (S.home_gallery || []).map((h) => { const p = P.find((x) => x.id === h.id); return p ? { ...p, image: h.image } : null; }).filter(Boolean);
    $("#gallery").innerHTML = (hg.length ? hg : P).map(card).join("");
  }

  if (page === "about") {
    const a = S.about || {};
    $("#head").innerHTML = head("ABOUT US", a.headline);
    $("#body").innerHTML = `<p>${esc(a.body_ko)}</p>${a.image ? `<img src="${esc(a.image)}" alt="">` : `<div class="ph">IMAGE</div>`}`;
  }

  if (page === "art") artPage(S.art || {});
  if (page === "space") projectList(S.space || {});

  if (page === "story") {
    $("#head").innerHTML = head("STORY", "Stories of art and care.");
    $("#list").innerHTML = ST.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).map((s) => `
      <div class="story-item"><div class="d">${esc(s.date)}</div><div><h3>${esc(s.title_ko)}</h3><p>${esc(s.summary_ko)}</p></div></div>`).join("");
  }

  // 프로젝트 그룹 페이지 (아임웹 /29·/30·/31·/28·/Exhibition 과 같은 양식):
  // 프로젝트마다 연도·제목·영문·크레딧 + 4열 사진 격자, 사진을 누르면 크게 보임
  if (page === "project") {
    const g = new URLSearchParams(location.search).get("g");
    let list = P.filter((p) => p.category === g);
    if (!list.length) list = P.slice();
    document.title = `${g || "PROJECTS"} — ${S.name}`;
    const gallery = (p) => {
      const imgs = p.images && p.images.length ? p.images : [];
      return imgs.length
        ? imgs.map((src, i) => `<button type="button" class="gi" data-p="${esc(p.id)}" data-i="${i}"><img src="${esc(src)}" alt="${esc(p.title_ko)}" loading="lazy"></button>`).join("")
        : Array(8).fill(`<div class="gi"><div class="ph"></div></div>`).join("");
    };
    $("#detail").innerHTML = list.map((p) => `
      <section class="pg" id="${esc(p.id)}">
        <div class="pg-head">
          <p class="year">${esc(p.year)}</p>
          <h2>${esc(p.title_ko)}</h2>
          <p class="en">${esc(p.title_en)}</p>
          <p class="credit">${esc(p.credit || "")}</p>
        </div>
        <div class="pg-grid">${gallery(p)}</div>
      </section>`).join("");
    // 라이트박스
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = `<button class="lb-close" aria-label="close"></button><button class="lb-prev" aria-label="prev"></button><img alt=""><button class="lb-next" aria-label="next"></button><span class="lb-count"></span>`;
    document.body.appendChild(lb);
    let cur = { p: null, i: 0 };
    const show = (pid, i) => {
      const p = P.find((x) => x.id === pid); const n = p.images.length;
      cur = { p, i: (i + n) % n };
      $("img", lb).src = p.images[cur.i];
      $(".lb-count", lb).textContent = `${cur.i + 1} / ${n}`;
      lb.classList.add("open");
    };
    document.querySelectorAll(".gi[data-p]").forEach((b) => b.addEventListener("click", () => show(b.dataset.p, +b.dataset.i)));
    $(".lb-close", lb).onclick = () => lb.classList.remove("open");
    $(".lb-prev", lb).onclick = () => show(cur.p.id, cur.i - 1);
    $(".lb-next", lb).onclick = () => show(cur.p.id, cur.i + 1);
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("open"); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") lb.classList.remove("open");
      if (e.key === "ArrowLeft") show(cur.p.id, cur.i - 1);
      if (e.key === "ArrowRight") show(cur.p.id, cur.i + 1);
    });
    if (location.hash) setTimeout(() => { const el = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (el) el.scrollIntoView(); }, 50);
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

  // ================= 스크롤 등장 효과 (IntersectionObserver) =================
  function initReveal() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    io = io || new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(
      ".intro h2, .slider-wrap, .home-about, .masonry .card, .page-head, .proj-head, .proj-filters, .proj-item, .af-left, .af-right, .about-body > *, .story-item, .contact-wrap > *, .pg-head"
    ).forEach((el) => {
      if (el.classList.contains("reveal")) return;
      el.classList.add("reveal");
      if (el.matches(".slider-wrap")) el.classList.add("fade");
      if (el.matches(".masonry .card")) el.style.transitionDelay = (Array.prototype.indexOf.call(el.parentNode.children, el) % 3) * 0.12 + "s";
      io.observe(el);
    });
  }
  initReveal();
})();
