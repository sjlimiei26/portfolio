/* data.js 의 PORTFOLIO 데이터를 읽어 화면을 그립니다. (콘텐츠 수정은 data.js 에서) */
(function () {
  const D = window.PORTFOLIO;
  const $ = (id) => document.getElementById(id);

  /* 안전한 DOM 빌더: 문자열은 항상 textContent 로 들어가므로 HTML 주입이 없습니다. */
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === false || v == null || v === "") continue;
      if (k === "class") el.className = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v);
    }
    for (const kid of kids.flat()) {
      if (kid == null || kid === false || kid === "") continue;
      el.append(kid.nodeType ? kid : document.createTextNode(kid));
    }
    return el;
  }
  const ext = (href, text, cls) =>
    h("a", { href, class: cls, target: "_blank", rel: "noopener noreferrer" }, text);

  /* ── 상단 / 소개 ── */
  const P = D.profile;
  $("brand").textContent = P.name;
  $("hero-position").textContent = P.position;
  $("hero-headline").textContent = P.headline;
  $("hero-tagline").textContent = P.tagline;
  $("hero-intro").textContent = P.intro;

  const heroLinks = $("hero-links");
  if (P.links.github) heroLinks.append(ext(P.links.github, "GitHub ↗", "btn btn--primary"));
  if (P.links.blog) heroLinks.append(ext(P.links.blog, "기술 블로그 ↗", "btn"));
  if (P.links.resume) heroLinks.append(ext(P.links.resume, "이력서 ↗", "btn"));

  $("strengths").append(
    ...P.strengths.map((s, i) =>
      h("li", { class: "strength" },
        h("span", { class: "strength__n" }, String(i + 1).padStart(2, "0")),
        h("h3", {}, s.title),
        h("p", {}, s.text))
    )
  );

  /* ── 프로젝트 카드 ── */
  const STEPS = [["problem", "문제"], ["solution", "해결"], ["result", "성과"]];

  function projectCard(p) {
    return h("article", { class: "card" },
      h("button", { class: "card__btn", type: "button", "aria-label": p.title + " 상세 보기", onclick: () => openProject(p.id) }),
      h("div", { class: "card__meta" }, [p.period, p.type].filter(Boolean).join(" · ")),
      h("h3", { class: "card__title" }, p.title),
      h("ul", { class: "tags" }, (p.tags || []).map((t) => h("li", {}, t))),
      h("dl", { class: "psr" },
        STEPS.map(([key, label]) =>
          h("div", { class: "psr__row psr__row--" + key },
            h("dt", {}, label),
            h("dd", {}, p.summary[key])))),
      h("span", { class: "card__more", "aria-hidden": "true" }, "상세 보기 →")
    );
  }
  $("project-cards").append(...D.projects.map(projectCard));

  /* ── 프로젝트 상세 모달 ── */
  const modal = $("modal");
  const box = $("modal-box");
  let lastFocus = null;

  function section(title, body) {
    if (!body || (Array.isArray(body) && !body.length)) return null;
    return h("section", { class: "m-sec" }, h("h3", {}, title), body);
  }
  const para = (t) => (t ? h("p", {}, t) : null);

  function renderProject(p) {
    const d = p.details || {};
    const links = [["github", "GitHub"], ["demo", "데모"], ["blog", "블로그 글"]]
      .filter(([k]) => p.links && p.links[k])
      .map(([k, label]) => ext(p.links[k], label + " ↗", "btn btn--sm"));

    box.replaceChildren(
      h("button", { class: "modal__close", type: "button", "aria-label": "닫기", onclick: closeProject }, "×"),
      h("p", { class: "eyebrow" }, [p.period, p.type, p.role].filter(Boolean).join(" · ")),
      h("h2", { id: "modal-title" }, p.title),
      h("ul", { class: "tags" }, (p.tags || []).map((t) => h("li", {}, t))),
      p.metrics && p.metrics.length
        ? h("ul", { class: "metrics" }, p.metrics.map((m) =>
            h("li", {}, h("strong", {}, m.value), h("span", {}, m.label))))
        : null,
      links.length ? h("div", { class: "modal__links" }, links) : null,
      section("개요", para(d.overview)),
      section("문제 상황", para(d.problem)),
      section("원인 분석", para(d.cause)),
      section("해결 과정", d.solution && d.solution.length ? h("ul", {}, d.solution.map((s) => h("li", {}, s))) : null),
      section("결과", para(d.result)),
      section("배운 점", para(d.learned)),
      section("사용 기술", d.stack && d.stack.length ? h("ul", { class: "tags" }, d.stack.map((t) => h("li", {}, t))) : null),
      d.images && d.images.length
        ? section("스크린샷", h("div", { class: "shots" }, d.images.map((src) => h("img", { src, alt: p.title + " 화면", loading: "lazy" }))))
        : null
    );
  }

  function openProject(id, fromHash) {
    const p = D.projects.find((x) => x.id === id);
    if (!p) return;
    lastFocus = document.activeElement;
    renderProject(p);
    if (!modal.open) modal.showModal();
    box.scrollTop = 0;
    document.body.classList.add("noscroll");
    if (!fromHash) history.pushState(null, "", "#project/" + id);
  }
  function closeProject(fromHash) {
    if (modal.open) modal.close();
  }
  modal.addEventListener("close", () => {
    document.body.classList.remove("noscroll");
    if (location.hash.startsWith("#project/")) history.replaceState(null, "", "#projects");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  });
  modal.addEventListener("click", (e) => { if (e.target === modal) closeProject(); }); // 배경 클릭
  function syncHash() {
    const m = location.hash.match(/^#project\/(.+)$/);
    if (m) openProject(decodeURIComponent(m[1]), true);
    else if (modal.open) modal.close();
  }
  window.addEventListener("hashchange", syncHash);

  /* ── 기술 스택 ── */
  $("skills-grid").append(
    ...D.skills.map((g) =>
      h("div", { class: "skill" },
        h("h3", {}, g.category),
        g.description ? h("p", { class: "skill__desc" }, g.description) : null,
        h("ul", {}, g.items.map((it) =>
          h("li", {}, h("strong", {}, it.name), it.note ? h("span", {}, it.note) : null))))
    )
  );

  /* ── 경력 / 교육 / 자격 / 활동 ── */
  $("timeline").append(
    ...D.timeline.map((t) =>
      h("li", { class: "tl" },
        h("div", { class: "tl__when" }, t.period, h("span", { class: "chip" }, t.type)),
        h("div", { class: "tl__body" },
          h("h3", {}, t.title),
          t.org ? h("p", { class: "tl__org" }, t.org) : null,
          h("ul", {}, t.points.map((x) => h("li", {}, x)))))
    )
  );
  $("certs").append(
    ...D.certifications.map((c) =>
      h("li", {},
        h("strong", {}, c.name),
        h("span", {}, [c.date, c.status].filter(Boolean).join(" · ")),
        h("em", {}, c.issuer)))
  );
  $("activities").append(
    ...D.activities.flatMap((g) => [
      h("h3", {}, g.title),
      h("ul", { class: "acts" }, g.items.map((i) =>
        h("li", {}, i.url ? ext(i.url, i.text) : i.text))),
    ])
  );

  /* ── 연락처 ── */
  const C = D.contact;
  $("contact-msg").textContent = C.message;
  const contactRows = [
    ["Email", C.email, C.email && "mailto:" + C.email],
    ["Phone", C.phone, C.phone && "tel:" + C.phone.replace(/[^\d+]/g, "")],
    ["GitHub", C.github && C.github.replace(/^https?:\/\//, ""), C.github],
    ["Blog", C.blog && C.blog.replace(/^https?:\/\//, ""), C.blog],
  ].filter(([, text]) => text);
  $("contact-list").append(
    ...contactRows.map(([label, text, href]) =>
      h("li", {}, h("span", {}, label),
        href.startsWith("http") ? ext(href, text) : h("a", { href }, text)))
  );

  $("footer").textContent = `© ${new Date().getFullYear()} ${P.name}. All rights reserved.`;

  /* 스크롤 시 내비게이션 그림자 */
  const nav = $("nav");
  const onScroll = () => nav.classList.toggle("nav--on", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  syncHash();
})();
