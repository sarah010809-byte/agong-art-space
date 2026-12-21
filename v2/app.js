// AGONG v2 — 건축과 예술 사이. 데이터는 ../data/*.js 를 그대로 사용합니다 (문구·사진·분류 변경 없음).
(function () {
  const S = window.SITE || {}, P = window.PROJECTS || [];
  const page = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const src = (p) => (p ? "../" + p : "");
  const nl = (t) => esc(t).replace(/\n/g, "<br>");
  const params = new URLSearchParams(location.search);

  // 분류: 두 축 ART / SPACE (목록 구조는 아임웹과 동일)
  const ART_CATS = ["EXHIBITION", "ARTWORK"];
  const side = (p) => (ART_CATS.includes(p.category) ? "ART" : "SPACE");
  const catLabel = { "HEALING SPACE": "Healing Space", "LIVING SPACE": "Living Space", "ART SPACE": "Art Space", EXHIBITION: "Exhibition", ARTWORK: "Artwork" };
  const sorted = (side_) => P.filter((p) => side(p) === side_);
  const no = (p) => String(P.indexOf(p) + 1).padStart(2, "0");

  // ---------- 헤더 / 푸터 ----------
  const file = location.pathname.split("/").pop() || "index.html";
  const nav = [["about", "../about.html", "About"], ["art", "art.html", "Art"], ["space", "space.html", "Space"], ["story", "../story.html", "Story"]];
  const cur = page === "project" ? (side(P.find((x) => x.id === params.get("id")) || P[0]) === "ART" ? "art" : "space") : page;
  $("#hd").innerHTML = `<a class="wm" href="index.html">AGONG<small>아공</small></a>
    <button class="mb" aria-label="menu"></button>
    <nav class="nv">${nav.map(([k, h, l]) => `<a href="${h}" class="${k === cur ? "on" : ""}">${l}</a>`).join("")}</nav>`;
  $(".mb").onclick = () => document.body.classList.toggle("open");
  const F = S.footer || {};
  $("#ft").innerHTML = `<div class="big">Art<span style="font-style:normal;font-family:var(--sans);font-weight:200"> / </span>Space</div>
    <div class="cols"><p class="tg">${esc(F.tagline_ko)}</p><nav>${nav.map(([k, h, l]) => `<a href="${h}">${l}</a>`).join("")}</nav></div>
    <div class="cp"><span>${esc(F.copyright)}</span><span>Terms of Use · Privacy</span></div>`;

  // ---------- 프로젝트 인덱스 (번호 / 제목 / 분류 / 연도 + 호버 미리보기) ----------
  const index = (list) => list.map((p) => `
    <a class="row rv" href="project.html?id=${esc(p.id)}" data-img="${esc(src((p.list && p.list[0]) || (p.images || [])[0]))}">
      <span class="n">${no(p)}</span>
      <h3>${esc(p.title_ko)}<em>${esc(p.title_en)}</em></h3>
      <span class="c"><i class="${side(p) === "ART" ? "art" : ""}"></i>${esc(catLabel[p.category] || p.category)}</span>
      <span class="y">${esc(p.year)}</span>
    </a>`).join("");
  const preview = () => {
    const pv = document.createElement("div"); pv.className = "pv"; pv.innerHTML = "<img alt=''>"; document.body.appendChild(pv);
    const im = $("img", pv);
    $$(".row").forEach((r) => {
      r.addEventListener("mouseenter", () => { if (r.dataset.img) { im.src = r.dataset.img; pv.classList.add("on"); } });
      r.addEventListener("mouseleave", () => pv.classList.remove("on"));
      r.addEventListener("mousemove", (e) => { pv.style.left = e.clientX + 170 + "px"; pv.style.top = e.clientY + "px"; });
    });
  };
  const firstImg = (id) => { const p = P.find((x) => x.id === id); return p ? src((p.images || [])[0]) : ""; };

  // ---------- 홈 ----------
  if (page === "home") {
    const a = S.home_about || {};
    $("#main").innerHTML = `
      <section class="split">
        <a class="pane" href="art.html"><img src="${esc(src("images/uploads/lausanne-booth/06.jpg"))}" alt="">
          <div class="cap"><h2>Art</h2><div class="meta"><b>(A)</b>Exhibition<br>Artwork</div></div></a>
        <a class="pane" href="space.html"><img src="${esc(src("images/uploads/ewha-bookstore/05.jpg"))}" alt="">
          <div class="cap"><h2>Space</h2><div class="meta"><b>(S)</b>Healing · Living<br>Art Space</div></div></a>
      </section>
      <section class="stmt"><span class="label rv">Between art &amp; space</span>
        <h1 class="rv">${esc(a.title_ko)}</h1><p class="rv">${esc(a.body_ko)}</p></section>
      <div class="sec-h"><span class="label">Selected projects</span><span class="label">(${String(P.length).padStart(2, "0")})</span></div>
      <div class="ix">${index(P)}</div>`;
    preview();
  }

  // ---------- ART / SPACE 목록 ----------
  if (page === "art" || page === "space") {
    const isArt = page === "art";
    const list = sorted(isArt ? "ART" : "SPACE");
    const conf = isArt ? S.art || {} : S.space || {};
    const cats = isArt ? ["EXHIBITION", "ARTWORK"] : ["HEALING SPACE", "LIVING SPACE", "ART SPACE"];
    const tagline = conf.tagline || "";
    let pair = "";
    if (isArt) {
      const l = (conf.left && conf.left.image) || (list[0] && ((list[0].list || [])[0] || (list[0].images || [])[0]));
      const r = (conf.right && conf.right.image) || (list[1] && (list[1].images || [])[1]);
      pair = `<section class="pair"><figure class="rv"><img src="${esc(l && !l.startsWith("images") ? l : src(l))}" alt=""><figcaption>${esc((conf.left || {}).caption)}</figcaption></figure>
        <figure class="rv"><img src="${esc(src(r))}" alt=""><figcaption>${esc((conf.right || {}).caption)}</figcaption></figure></section>`;
    }
    $("#main").innerHTML = `
      <section class="ph-h"><h1 class="rv">${isArt ? "Art" : "Space"}</h1>
        <div class="side rv"><span class="label">${isArt ? "(A)" : "(S)"} — ${list.length} projects</span><p>${nl(tagline)}</p></div></section>
      ${pair}
      <div class="flt"><button class="on" data-c="ALL">All</button>${cats.map((c) => `<button data-c="${c}">${catLabel[c]}</button>`).join("")}</div>
      <div class="ix" id="ix">${index(list)}</div>`;
    const draw = (c) => { $("#ix").innerHTML = index(list.filter((p) => c === "ALL" || p.category === c)); $$(".flt button").forEach((b) => b.classList.toggle("on", b.dataset.c === c)); $$(".row").forEach((r) => r.classList.add("in")); preview(); };
    $$(".flt button").forEach((b) => (b.onclick = () => draw(b.dataset.c)));
    const q = params.get("g"); if (q && cats.includes(q)) draw(q);
    preview();
  }

  // ---------- 프로젝트 상세 ----------
  if (page === "project") {
    const p = P.find((x) => x.id === params.get("id")) || P[0];
    const same = sorted(side(p)); const i = same.indexOf(p);
    const prev = same[(i - 1 + same.length) % same.length], next = same[(i + 1) % same.length];
    document.title = `${p.title_ko} — AGONG`;
    $("#main").innerHTML = `
      <section class="pj-h"><div class="crumb"><a class="label" href="${side(p) === "ART" ? "art" : "space"}.html">← ${side(p)}</a><span class="label">${no(p)} / ${String(P.length).padStart(2, "0")}</span></div>
        <h1 class="rv">${esc(p.title_ko)}</h1><p class="en rv">${esc(p.title_en)}</p></section>
      <section class="spec"><dl>
        <div><dt>Year</dt><dd>${esc(p.year)}</dd></div>
        <div><dt>Type</dt><dd>${esc(side(p))} — ${esc(catLabel[p.category] || p.category)}</dd></div>
        <div><dt>Credit</dt><dd>${esc((p.credit || "").replace("기획·아트디렉션", "기획·아트디렉션"))}</dd></div></dl>
        <p class="rv">${esc(p.desc_ko)}</p></section>
      <section class="seq" id="seq"></section>
      <nav class="nx"><a href="project.html?id=${esc(prev.id)}"><span class="label">← Prev</span><b>${esc(prev.title_ko)}</b></a><a href="project.html?id=${esc(next.id)}"><span class="label">Next →</span><b>${esc(next.title_ko)}</b></a></nav>`;
    // 사진 비율을 읽어 가로 사진은 전폭, 세로 사진은 둘씩, 남는 한 장은 가운데로 편집 배치
    const imgs = p.images || [];
    Promise.all(imgs.map((s) => new Promise((res) => { const im = new Image(); im.onload = () => res({ s, w: im.naturalWidth, h: im.naturalHeight }); im.onerror = () => res({ s, w: 4, h: 3 }); im.src = src(s); }))).then((d) => {
      const out = []; let k = 0, wide = 0;
      while (k < d.length) {
        const a = d[k], land = a.w >= a.h * 1.15;
        if (land) { out.push([a, wide++ % 3 === 2 ? "s" : "w"]); k++; if (out[out.length - 1][1] === "s" && d[k] && d[k].w >= d[k].h * 1.15) { out.push([d[k], "s"]); k++; } continue; }
        const b = d[k + 1];
        if (b && b.w < b.h * 1.15) { out.push([a, "h"], [b, "h"]); k += 2; } else { out.push([a, "o"]); k++; }
      }
      $("#seq").innerHTML = out.map(([x, c], n) => `<button class="${c} rv" data-i="${imgs.indexOf(x.s)}"><img src="${esc(src(x.s))}" alt="${esc(p.title_ko)}" loading="lazy"></button>`).join("");
      observe();
      const lb = document.createElement("div"); lb.className = "lb";
      lb.innerHTML = `<button class="x">Close</button><button class="p">Prev</button><img alt=""><button class="q">Next</button><span class="ct"></span>`; document.body.appendChild(lb);
      let c = 0; const show = (n) => { c = (n + imgs.length) % imgs.length; $("img", lb).src = src(imgs[c]); $(".ct", lb).textContent = `${c + 1} / ${imgs.length}`; lb.classList.add("on"); };
      $$("#seq button").forEach((b) => (b.onclick = () => show(+b.dataset.i)));
      $(".x", lb).onclick = () => lb.classList.remove("on"); $(".p", lb).onclick = () => show(c - 1); $(".q", lb).onclick = () => show(c + 1);
      document.addEventListener("keydown", (e) => { if (!lb.classList.contains("on")) return; if (e.key === "Escape") lb.classList.remove("on"); if (e.key === "ArrowLeft") show(c - 1); if (e.key === "ArrowRight") show(c + 1); });
    });
  }

  // ---------- 스크롤 등장 ----------
  let io;
  function observe() {
    if (!("IntersectionObserver" in window)) return $$(".rv").forEach((e) => e.classList.add("in"));
    io = io || new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
    $$(".rv:not(.in)").forEach((e) => io.observe(e));
  }
  observe();
})();
