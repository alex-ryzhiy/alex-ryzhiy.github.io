// Alexey Ryzhiy — Executive Portfolio (Obsidian Studio · Systems Lattice · English)
// Routes:
//   #about          — Compact Home (Hero + 6 Featured Cases + About & Recognition)
//   #cases          — 13 Full Cases + 13 Short Cards by 5 Business Domains + Sector Filter
//   #ai             — Applied AI Hub (Enterprise MCP flagship + 5 AI tracks + Principles)
//   #recognition    — Rankings, Awards, Registered Software IP & Speaking
//   #case/<id>      — Individual shareable STAR + Architecture Case Study page

(function () {
  const D = window.PORTFOLIO_DATA;
  const appEl = document.getElementById("app");

  const state = {
    page: "about", // about | cases | ai | recognition | case
    caseId: "carrier-claims",
    lang: "en",
    sectorFilter: "all",
    modalCaseId: null
  };

  let activeHeroVisual = null;
  let activeRevealObserver = null;
  let activeScrollRevealCleanup = null;

  const EMAIL = "alexeyr9@gmail.com";
  const LINKEDIN = "https://www.linkedin.com/in/alexey-ryzhiy/";

  function t(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj.en || "";
  }

  function stripYearText(str) {
    return String(str || "")
      .replace(/\s*\(20\d{2}(?:[–-]20\d{2})?\)/g, "")
      .trim();
  }

  function getHomeCardModel(c) {
    if (D.homeCards && D.homeCards[c.id]) return D.homeCards[c.id];
    return {
      badge: t(c.sector),
      title: t(c.title),
      summary: t(c.tagline),
      metric: c.heroMetric.value,
      metricSub: stripYearText(t(c.heroMetric.unit))
    };
  }

  function parseHash() {
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw) return;
    const parts = raw.split("/");
    if (parts[0] === "case" && parts[1]) {
      state.page = "case";
      if (D.cases.some((c) => c.id === parts[1])) state.caseId = parts[1];
      return;
    }
    if (["about", "cases", "ai", "recognition"].includes(parts[0])) {
      state.page = parts[0];
      return;
    }
    // Graceful migration from old prototype hashes (#o1/home/en etc.)
    if (parts[1] === "case" && parts[2] && D.cases.some((c) => c.id === parts[2])) {
      state.page = "case";
      state.caseId = parts[2];
    } else if (["en", "ru"].includes(parts[2])) {
      state.page = "about";
    }
  }

  function syncHash() {
    const next =
      state.page === "case"
        ? `#case/${state.caseId}`
        : `#${state.page}`;
    if (window.location.hash !== next) {
      try {
        history.replaceState(null, "", next);
      } catch (_err) {
        window.location.hash = next;
      }
    }
  }

  function updateDocumentTitle() {
    const brand = t(D.brand);
    if (state.page === "about") {
      document.title = `${brand} — ${t(D.roleShort)}`;
    } else if (state.page === "case") {
      const c = getActiveCase();
      document.title = `${t(c.title)} — ${brand}`;
    } else {
      const navItem = D.nav.find((n) => n.id === state.page);
      document.title = `${navItem ? t(navItem) : ""} — ${brand}`;
    }
  }

  function getActiveCase() {
    return D.cases.find((c) => c.id === state.caseId) || D.cases[0];
  }

  function getNextCase(currentId) {
    const idx = D.cases.findIndex((c) => c.id === currentId);
    return D.cases[(idx + 1) % D.cases.length];
  }

  function destroyVisual() {
    if (activeHeroVisual) {
      activeHeroVisual.destroy();
      activeHeroVisual = null;
    }
    if (activeRevealObserver) {
      activeRevealObserver.disconnect();
      activeRevealObserver = null;
    }
    if (activeScrollRevealCleanup) {
      activeScrollRevealCleanup();
      activeScrollRevealCleanup = null;
    }
  }

  function initCardReveals() {
    const cards = Array.from(document.querySelectorAll(".reveal-card"));
    if (!cards.length) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      cards.forEach((el) => el.classList.add("is-inview"));
      return;
    }

    const revealIfVisible = () => {
      const vh = window.innerHeight || 800;
      cards.forEach((el) => {
        if (el.classList.contains("is-inview")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh - 24 && rect.bottom > 0) {
          el.classList.add("is-inview");
        }
      });
    };

    if (typeof IntersectionObserver !== "undefined") {
      activeRevealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-inview");
              activeRevealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
      );
      cards.forEach((el) => activeRevealObserver.observe(el));
    }

    window.addEventListener("scroll", revealIfVisible, { passive: true });
    window.addEventListener("resize", revealIfVisible, { passive: true });
    activeScrollRevealCleanup = () => {
      window.removeEventListener("scroll", revealIfVisible);
      window.removeEventListener("resize", revealIfVisible);
    };
    requestAnimationFrame(revealIfVisible);
  }

  function initVisual() {
    destroyVisual();
    const heroCanvas = document.querySelector("canvas[data-abstraction]");
    if (heroCanvas && window.HeroAbstraction) {
      activeHeroVisual = new window.HeroAbstraction(heroCanvas, "lattice");
    }
    initCardReveals();
  }

  // Unified dark artwork helper: uses studio photo for Cases 1–6, obsidian+cobalt architectural cover for Cases 7–13
  function renderCaseArtwork(c, offsetRight = false) {
    if (c.image) {
      return `<img src="${c.image}" alt="${t(c.title)}" ${offsetRight ? "" : 'loading="lazy"'} />`;
    }
    return window.renderCatalogArtwork(c.id, state.lang, offsetRight);
  }

  function renderHeader(showRole = false) {
    const activeNav = state.page === "case" ? "cases" : state.page;
    return `
      <header class="site-header">
        <div class="wrap site-header-inner">
          <button class="brand-lockup" data-nav="about" aria-label="${t(D.brand)}">
            <span class="brand-name">${t(D.brand)}</span>
            ${
              showRole
                ? `<span class="brand-sep"></span><span class="brand-role">${t(D.roleShort)}</span>`
                : ""
            }
          </button>
          <div class="nav-right">
            <nav class="main-nav" aria-label="Main navigation">
              ${D.nav
                .map(
                  (item) => `
                  <button
                    class="${item.id === activeNav ? "is-active" : ""}"
                    data-nav="${item.id}"
                  >${t(item)}</button>
                `
                )
                .join("")}
            </nav>
            <button class="nav-contact-btn" data-scroll-contact="1">Let's talk ↗</button>
          </div>
        </div>
      </header>
    `;
  }

  function renderFooter() {
    return `
      <footer class="site-footer">
        <div class="wrap">
          <div class="site-footer-inner">
            <div>
              <strong>${t(D.brand)}</strong> · ${t(D.roleShort)}
            </div>
            <div class="footer-links">
              <a href="https://www.linkedin.com/in/alexey-ryzhiy/" target="_blank" rel="noopener">LinkedIn ↗</a>
              <a href="https://github.com/alex-ryzhiy" target="_blank" rel="noopener">GitHub ↗</a>
              <a href="mailto:alexeyr9@gmail.com">alexeyr9@gmail.com</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  function renderSpotlightCard(c, labelText) {
    return `
      <button class="c1-spotlight case-card reveal-card" data-preview-case="${c.id}">
        <div class="c1-spotlight-media">
          ${renderCaseArtwork(c, true)}
          <div class="c1-spotlight-scrim"></div>
          <div class="c1-spotlight-overlay">
            <div class="c1-spotlight-tag">[ ${labelText} · ${t(c.group)} ]</div>
            <h3>${t(c.title)}</h3>
            <p class="c1-spotlight-desc">${t(c.tagline)}</p>
            <span class="c1-spotlight-cta">${t(D.ui.exploreCase)} <span class="arrow">↗</span></span>
          </div>
        </div>
        <div class="c1-metric-strip">
          <div class="c1-metric-main">
            <span class="c1-metric-num num">${c.heroMetric.value}</span>
            <span class="c1-metric-unit">${t(c.heroMetric.unit)}</span>
          </div>
          <div class="c1-metric-year num">${c.year}</div>
        </div>
      </button>
    `;
  }

  function renderProjectCard(c, isWide = false) {
    return `
      <button class="c1-card case-card reveal-card ${isWide ? "c1-card--wide" : ""}" data-preview-case="${c.id}">
        <div class="c1-card-media">
          ${renderCaseArtwork(c, false)}
          <span class="c1-card-badge">${t(c.sector)}</span>
        </div>
        <div class="c1-card-body">
          <div>
            <h3>${t(c.title)}</h3>
            <p class="c1-card-tagline">${t(c.tagline)}</p>
          </div>
          <div class="c1-card-foot">
            <div>
              <div class="c1-card-metric-val num">${c.heroMetric.value}</div>
              <div class="c1-card-metric-sub">${t(c.heroMetric.unit)}</div>
            </div>
            <span class="c1-card-year num">${c.year} <span class="arrow">↗</span></span>
          </div>
        </div>
      </button>
    `;
  }

  function renderSplitProjectCard(c, index, total) {
    const numStr = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    return `
      <button class="split-project-card case-card reveal-card" data-preview-case="${c.id}">
        <div class="spc-left">
          <div class="spc-top">
            <div class="spc-meta-row">
              <span class="spc-idx num">[ ${numStr} ]</span>
              <span class="spc-tag">${t(c.sector)}</span>
            </div>
            <h3>${t(c.title)}</h3>
            <p class="spc-tagline">${t(c.tagline)}</p>
          </div>
          <div class="spc-foot">
            <div>
              <div class="spc-metric-val num">${c.heroMetric.value}</div>
              <div class="spc-metric-sub">${t(c.heroMetric.unit)}</div>
            </div>
            <span class="spc-year num">${c.year} <span class="arrow">↗</span></span>
          </div>
        </div>
        <div class="spc-right">
          ${renderCaseArtwork(c, false)}
        </div>
      </button>
    `;
  }

  function renderHomeTileCard(c) {
    const m = getHomeCardModel(c);
    return `
      <button class="home-tile case-card" data-preview-case="${c.id}">
        <div class="home-tile-media">
          ${renderCaseArtwork(c, false)}
        </div>
        <div class="home-tile-body">
          <div>
            <span class="home-tile-tag">${m.badge}</span>
            <div class="home-metric-bar">
              <div class="home-metric-left">
                <span class="home-metric-val num">${m.metric}</span>
                <span class="home-metric-sub">${m.metricSub}</span>
              </div>
              <span class="home-tile-arrow">↗</span>
            </div>
            <div class="home-tile-text">
              <h3>${m.title}</h3>
              <p>${m.summary}</p>
            </div>
          </div>
        </div>
      </button>
    `;
  }

  // =========================================================================
  // PAGE 1: ABOUT / HOME
  // =========================================================================
  function renderAboutPage() {
    const featured = D.cases.filter((c) => c.featured);

    return `
      ${renderHeader(false)}
      <section class="wave-hero c1-hero">
        <canvas class="wave-canvas" data-abstraction="lattice"></canvas>
        <div class="wrap wave-hero-content c1-hero-inner">
          <div class="c1-hero-top">
            <div class="c1-hero-eyebrow">
              <span class="dot"></span>
              <span>[ ${t(D.hero.eyebrow)} ]</span>
            </div>
            <h1>${t(D.hero.title)}</h1>
            <p class="c1-hero-sub">${t(D.hero.subtitle)}</p>
            <div class="c1-hero-actions">
              <button class="pill-btn pill-btn--light" data-scroll-contact="1">${t(D.hero.cta)} ↗</button>
              <button class="pill-btn pill-btn--ghost" data-scroll-projects="1">${t(D.hero.projectsCta)} ↓</button>
              <button class="pill-btn pill-btn--ghost" data-nav="ai">${t(D.hero.secondaryCta)} <span class="arrow">↗</span></button>
            </div>
          </div>

          <div class="c1-hero-foot">
            ${D.scaleStrip
              .map(
                (s, i) => `
                <div class="c1-stat-card">
                  <div class="c1-stat-head">
                    <span>0${i + 1}</span>
                    <span>/0${D.scaleStrip.length}</span>
                  </div>
                  <div>
                    <div class="c1-stat-val num">${s.value}</div>
                    <div class="c1-stat-lbl" style="margin-top:8px;">${t(s)}</div>
                  </div>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="c1-projects" id="selected-projects">
        <div class="wrap">
          <div class="c1-section-head">
            <div>
              <div class="eyebrow" style="color:var(--cobalt-bright);margin-bottom:8px;">[ ${t(D.ui.selectedProjectsEyebrow)} ]</div>
              <h2>${t(D.ui.selectedProjects)}</h2>
              <p class="home-section-sub">${t(D.ui.selectedProjectsSub)}</p>
            </div>
            <button class="c1-all-link" data-nav="cases">${t(D.ui.viewAllProjects)} <span class="arrow">↗</span></button>
          </div>

          <div class="home-tiles-grid">
            ${featured.map((c) => renderHomeTileCard(c)).join("")}
          </div>
        </div>
      </section>

      <section class="c1-about-band">
        <div class="wrap c1-about-grid">
          <div class="c1-portrait-card">
            <img class="portrait-avatar" src="assets/images/portrait.jpg?v=13" alt="${t(D.brand)}" />
            <div class="c1-portrait-meta">
              <strong>${t(D.brand)}</strong>
              ${t(D.roleShort)}
            </div>
            <div class="home-portrait-contact" id="contact-target">
              <div class="home-portrait-head">
                <span class="home-status-dot"></span>
                <span>${D.aboutBlock.contact.heading}</span>
              </div>
              <p class="home-portrait-note">${D.aboutBlock.contact.note}</p>
              <div class="home-portrait-btns">
                <a class="home-mini-btn home-mini-btn--primary" href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn ↗</a>
                <button class="home-mini-btn home-mini-btn--ghost" data-copy-email="${EMAIL}">${EMAIL} · Copy</button>
              </div>
            </div>
          </div>
          <div class="c1-about-main">
            <div class="eyebrow" style="color:var(--cobalt-bright);">[ ${t(D.aboutBlock.label)} ]</div>
            <h2>${t(D.aboutBlock.heading)}</h2>
            <p class="c1-about-bio">${t(D.aboutBlock.bio)}</p>
            <div class="c1-expertise-row">
              ${D.aboutBlock.expertiseItems
                .map(
                  (ex) => `
                  <div class="c1-exp-col">
                    <h4>${t(ex)}</h4>
                    <p>${state.lang === "ru" ? ex.descRu : ex.descEn}</p>
                  </div>
                `
                )
                .join("")}
            </div>
            <div class="c1-recog-row">
              <div>
                <div class="eyebrow" style="color:var(--d-muted);margin-bottom:6px;">[ ${t(D.aboutBlock.recognitionTitle)} ]</div>
                <p>${t(D.aboutBlock.recognitionSummary)}</p>
              </div>
              <button class="pill-btn pill-btn--dark" data-nav="recognition">${t(D.aboutBlock.recognitionTitle)} <span class="arrow">↗</span></button>
            </div>
          </div>
        </div>
      </section>
      ${renderFooter()}
    `;
  }

  // =========================================================================
  // PAGE 2: CASE STUDIES CATALOG (13 FULL + 13 SHORT BY 5 BUSINESS DOMAINS)
  // =========================================================================
  function matchesFilter(item) {
    if (state.sectorFilter === "all") return true;
    return (item.sectors || []).includes(state.sectorFilter);
  }

  function renderCasesPage() {
    const filteredFull = D.cases.filter(matchesFilter);
    const filteredShort = D.shorts.filter(matchesFilter);

    const blocksHtml = D.domains
      .map((dom, idx) => {
        const domFull = filteredFull.filter((c) => c.domainId === dom.id);
        const domShort = filteredShort.filter((s) => s.domainId === dom.id);
        if (domFull.length === 0 && domShort.length === 0) return "";

        return `
          <section class="domain-block">
            <div class="domain-head">
              <div>
                <div class="eyebrow" style="color:var(--cobalt);margin-bottom:8px;">[ 0${idx + 1} · ${t(dom)} ]</div>
                <h2>${t(dom)}</h2>
                <p>${state.lang === "ru" ? dom.descRu : dom.descEn}</p>
              </div>
              <div class="catalog-counter num">
                ${domFull.length ? `${domFull.length} ${t(D.ui.catalogIntro.fullCountLabel)}` : ""}
                ${domFull.length && domShort.length ? " · " : ""}
                ${domShort.length ? `${domShort.length} ${t(D.ui.catalogIntro.shortCountLabel)}` : ""}
              </div>
            </div>

            ${
              domFull.length
                ? `<div class="split-projects-stack" style="margin-bottom:24px;">${domFull
                    .map((c, i) => renderSplitProjectCard(c, i, domFull.length))
                    .join("")}</div>`
                : ""
            }

            ${
              domShort.length
                ? `
                <div class="shorts-wrap">
                  <div class="shorts-header">[ ${t(D.ui.catalogIntro.shortSectionLabel)} · ${domShort.length} ]</div>
                  ${domShort
                    .map(
                      (s) => `
                      <details class="short-item">
                        <summary>
                          <span class="short-title">${t(s.title)}</span>
                          <span class="short-outcome">${t(s.outcome)}</span>
                          <span class="short-toggle">+</span>
                        </summary>
                        <div class="short-detail">
                          <div class="short-role">${t(s.role)}</div>
                          <p>${t(s.summary)}</p>
                        </div>
                      </details>
                    `
                    )
                    .join("")}
                </div>
              `
                : ""
            }
          </section>
        `;
      })
      .join("");

    return `
      ${renderHeader(true)}
      <section class="page-banner">
        <div class="wrap">
          <div class="c1-hero-eyebrow">
            <span class="dot"></span>
            <span>[ ${t(D.ui.catalogIntro.eyebrow)} ]</span>
          </div>
          <h1>${t(D.ui.catalogIntro.title)}</h1>
          <p>${t(D.ui.catalogIntro.subtitle)}</p>
        </div>
      </section>

      <section class="catalog-controls">
        <div class="wrap catalog-controls-inner">
          <div class="filter-pills" role="group" aria-label="Sector filter">
            ${D.sectorFilters
              .map(
                (f) => `
                <button class="filter-pill ${state.sectorFilter === f.id ? "is-active" : ""}" data-filter="${f.id}">
                  ${t(f)}
                </button>
              `
              )
              .join("")}
          </div>
          <div class="catalog-counter num">
            ${filteredFull.length} ${t(D.ui.catalogIntro.fullCountLabel)} · ${filteredShort.length} ${t(D.ui.catalogIntro.shortCountLabel)}
          </div>
        </div>
      </section>

      <main class="catalog-body">
        <div class="wrap">
          ${blocksHtml || `<p>${t(D.ui.catalogIntro.emptyFilter)}</p>`}
        </div>
      </main>
      ${renderFooter()}
    `;
  }

  // =========================================================================
  // PAGE 3: APPLIED AI (Opens with Enterprise MCP per structure doc)
  // =========================================================================
  function renderAiPage() {
    const aiCases = D.cases
      .filter((c) => c.appliedAi)
      .sort((a, b) => (a.aiOrder || 99) - (b.aiOrder || 99));

    return `
      ${renderHeader(true)}
      <section class="page-banner">
        <div class="wrap">
          <div class="c1-hero-eyebrow">
            <span class="dot"></span>
            <span>[ ${t(D.ui.appliedAi.eyebrow)} ]</span>
          </div>
          <h1>${t(D.ui.appliedAi.title)}</h1>
          <p>${t(D.ui.appliedAi.subtitle)}</p>
        </div>
      </section>

      <main class="ai-page-body">
        <div class="wrap">
          <div class="split-projects-stack">
            ${aiCases.map((c, i) => renderSplitProjectCard(c, i, aiCases.length)).join("")}
          </div>

          <div class="c1-section-head" style="margin-top:64px;margin-bottom:24px;">
            <div>
              <div class="eyebrow" style="color:var(--cobalt-bright);margin-bottom:8px;">[ GOVERNANCE ]</div>
              <h2>${t(D.ui.appliedAi.principlesHeading)}</h2>
            </div>
          </div>

          <div class="ai-principles-grid" style="margin-top:0;">
            ${D.ui.appliedAi.principles
              .map(
                (p) => `
                <div class="ai-principle-card">
                  <div class="ai-principle-code">[ ${p.code} ]</div>
                  <h3>${state.lang === "ru" ? p.ruTitle : p.enTitle}</h3>
                  <p>${state.lang === "ru" ? p.ruBody : p.enBody}</p>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      </main>
      ${renderFooter()}
    `;
  }

  // =========================================================================
  // PAGE 4: RECOGNITION
  // =========================================================================
  function renderRecognitionPage() {
    const R = D.recognition;
    return `
      ${renderHeader(true)}
      <section class="page-banner">
        <div class="wrap">
          <div class="c1-hero-eyebrow">
            <span class="dot"></span>
            <span>[ ${t(D.ui.recognition.eyebrow)} ]</span>
          </div>
          <h1>${t(D.ui.recognition.title)}</h1>
          <p>${t(D.ui.recognition.subtitle)}</p>
        </div>
      </section>

      <main class="recog-body">
        <div class="wrap">
          <section class="recog-section">
            <div class="eyebrow" style="color:var(--ink-muted-light);margin-bottom:8px;">[ 01 · RANKINGS & AWARDS ]</div>
            <h2>${t(D.ui.recognition.rankingsTitle)}</h2>
            <div class="recog-cards">
              ${R.rankings
                .map(
                  (r) => `
                  <div class="recog-card">
                    <div>
                      <div class="recog-card-top">
                        <span class="recog-metric num">${r.metric}</span>
                        <span class="recog-badge num">${r.badge}</span>
                      </div>
                      <h3 style="margin-top:18px;">${t(r.title)}</h3>
                      <div class="recog-org">${t(r.org)}</div>
                      <p>${t(r.desc)}</p>
                    </div>
                  </div>
                `
                )
                .join("")}
            </div>
          </section>

          <section class="recog-section">
            <div class="eyebrow" style="color:var(--ink-muted-light);margin-bottom:8px;">[ 02 · INTELLECTUAL PROPERTY ]</div>
            <h2>${t(D.ui.recognition.ipTitle)}</h2>
            <div class="cert-list">
              ${R.certificates
                .map(
                  (cert) => `
                  <button class="cert-row" data-open-case="${cert.caseId}">
                    <span class="cert-num num">${cert.number}</span>
                    <span class="cert-title">${t(cert.title)}</span>
                    <span class="cert-role">${t(cert.role)}</span>
                    <span class="cert-year num">${cert.year} <span class="arrow">↗</span></span>
                  </button>
                `
                )
                .join("")}
            </div>
            <div class="additional-certs">
              <h3>${t(D.ui.recognition.additionalIpTitle)}</h3>
              <p class="cert-role">${t(D.ui.recognition.additionalIpContext)}</p>
              <ul class="additional-cert-list">
                ${R.additionalCertificates.map((cert) => `
                  <li>
                    <span class="cert-title">${t(cert.title)}</span>
                    <span class="cert-num num">${cert.numbers}</span>
                  </li>
                `).join("")}
              </ul>
            </div>
          </section>

          <section class="recog-section">
            <div class="eyebrow" style="color:var(--ink-muted-light);margin-bottom:8px;">[ 03 · INDUSTRY & CREDENTIALS ]</div>
            <h2>${t(D.ui.recognition.talksTitle)}</h2>
            <div class="talks-grid">
              ${R.talksAndCredentials
                .map(
                  (item) => `
                  <div class="talk-card">
                    <div class="eyebrow">[ ${t(item.tag)} ]</div>
                    <h3>${t(item.title)}</h3>
                    <p>${t(item.detail)}</p>
                  </div>
                `
                )
                .join("")}
            </div>
          </section>
        </div>
      </main>
      ${renderFooter()}
    `;
  }

  // =========================================================================
  // PAGE 5: INDIVIDUAL CASE STUDY (Unified Split Hero + 3 Hero-Style KPI Cards)
  // =========================================================================
  function renderCasePage() {
    const c = getActiveCase();
    const next = getNextCase(c.id);
    const starOrder = ["situation", "task", "action", "result"];

    return `
      ${renderHeader(true)}
      <section class="case-split-hero">
        <div class="wrap">
          <button class="c1-back-btn case-back-mono" data-nav="cases">← [ ${t(D.ui.backToCases)} ]</button>

          <div class="case-split-grid">
            <div class="case-split-text">
              <div class="c1-hero-eyebrow">
                <span class="dot"></span>
                <span>[ ${t(c.group)} · ${t(c.sector)} ]</span>
              </div>
              <h1>${t(c.title)}</h1>
              <p class="case-split-summary">${t(c.tagline)}</p>
              <div class="c1-case-meta-row">
                <div><span>${t(D.ui.roleLabel)}</span>${t(c.role)}</div>
                <div><span>${t(D.ui.periodLabel)}</span>${t(c.period)}</div>
                <div><span>${t(D.ui.stageLabel)}</span>${t(c.stage)}</div>
              </div>
            </div>
            <div class="case-split-media">
              ${renderCaseArtwork(c, false)}
            </div>
          </div>

          <div class="case-kpi-cards">
            ${c.metrics
              .map(
                (m, i) => `
                <div class="c1-stat-card">
                  <div class="c1-stat-head">
                    <span>0${i + 1}</span>
                    <span>/0${c.metrics.length}</span>
                  </div>
                  <div>
                    <div class="c1-stat-val num">${m.value}</div>
                    <div class="c1-stat-lbl" style="margin-top:8px;">${t(m.label)}</div>
                  </div>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      </section>

      <article class="c1-case-body">
        <div class="wrap">
          <div class="c1-star-list">
            ${starOrder
              .map(
                (key, idx) => `
                <div class="c1-star-row">
                  <div>
                    <div class="eyebrow" style="color:var(--cobalt-bright);margin-bottom:6px;">[ 0${idx + 1} ]</div>
                    <h3>${t(D.ui.starTitles[key])}</h3>
                  </div>
                  <p>${t(c.star[key])}</p>
                </div>
              `
              )
              .join("")}
          </div>

          <div class="c1-takeaway">
            <div class="eyebrow" style="color:var(--cobalt-bright);">[ ${t(D.ui.execTakeaway)} ]</div>
            <p>${t(c.takeaway)}</p>
          </div>

          <div class="c1-arch-panel">
            <div class="eyebrow" style="color:var(--cobalt-bright);">[ ${t(D.ui.architectureTitle)} ]</div>
            <h2>${t(c.title)}</h2>
            <div class="arch-diagram-box">
              ${window.renderCaseDiagram(c.id, state.lang, "dark")}
            </div>
            <div class="c1-tech-grid">
              ${c.techStack
                .map(
                  (tech) => `
                  <div class="c1-tech-item">
                    <strong>${tech.name}</strong>
                    <span>${t(tech.role)}</span>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>

          <div class="c1-next-bar">
            <button class="c1-back-btn case-back-mono" style="margin:0;" data-nav="cases">← [ ${t(D.ui.backToCases)} ]</button>
            <button class="c1-next-btn" data-open-case="${next.id}">
              <span>${t(D.ui.nextCase)}: ${t(next.shortTitle)}</span>
              <span class="arrow">↗</span>
            </button>
          </div>
        </div>
      </article>
      ${renderFooter()}
    `;
  }

  function renderProjectModal() {
    let backdrop = document.getElementById("project-modal-backdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "project-modal-backdrop";
      backdrop.className = "project-modal-backdrop";
      backdrop.setAttribute("role", "dialog");
      backdrop.setAttribute("aria-modal", "true");
      document.body.appendChild(backdrop);
    }

    if (!state.modalCaseId) {
      backdrop.classList.remove("is-open");
      document.body.style.overflow = "";
      return;
    }

    const c = D.cases.find((item) => item.id === state.modalCaseId);
    if (!c) return;
    const idx = D.cases.findIndex((item) => item.id === c.id);
    const prevId = D.cases[(idx - 1 + D.cases.length) % D.cases.length].id;
    const nextId = D.cases[(idx + 1) % D.cases.length].id;
    const isRu = state.lang === "ru";
    const fromHome = state.page === "about";
    const homeCard = fromHome ? getHomeCardModel(c) : null;

    backdrop.classList.remove("is-open");
    backdrop.innerHTML = `
      <div class="project-modal" data-modal-box="1">
        <button class="pm-close" data-close-modal="1" aria-label="Close">×</button>
        <div class="pm-media">
          ${renderCaseArtwork(c, false)}
        </div>
        <div class="pm-body">
          <div class="pm-header">
            <div class="eyebrow" style="color:var(--cobalt-bright);">[ ${fromHome ? homeCard.badge : `${t(c.group)} · ${c.year}`} ]</div>
            <h2>${fromHome ? homeCard.title : t(c.title)}</h2>
            <p class="pm-tagline">${fromHome ? homeCard.summary : t(c.tagline)}</p>
          </div>
          <div class="pm-details">
            <div class="pm-kpis">
              ${c.metrics
                .map(
                  (m) => `
                  <div class="pm-kpi">
                    <strong class="num">${m.value}</strong>
                    <span>${fromHome ? stripYearText(t(m.label)) : t(m.label)}</span>
                  </div>
                `
                )
                .join("")}
            </div>
            <div class="pm-result">${t(c.star.result)}</div>
            <div class="pm-actions">
              <div class="pm-nav-btns">
                <button class="pm-nav-btn" data-preview-case="${prevId}" aria-label="Previous project">←</button>
                <button class="pm-nav-btn" data-preview-case="${nextId}" aria-label="Next project">→</button>
              </div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <a class="pill-btn pill-btn--ghost" href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn ↗</a>
                <button class="pill-btn pill-btn--light" data-open-case="${c.id}">
                  ${isRu ? "Открыть полный кейс и схему" : "Open full technical case"} <span class="arrow">↗</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.style.overflow = "hidden";
    // Trigger staged entrance (Photo -> Title -> Details) on next frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        backdrop.classList.add("is-open");
      });
    });
  }

  function render(scrollTop = false) {
    document.documentElement.lang = state.lang;
    document.body.className = "theme-c1 theme-dark theme-d1 is-production";
    state.modalCaseId = null;
    renderProjectModal();
    syncHash();
    updateDocumentTitle();

    if (state.page === "about") {
      appEl.innerHTML = renderAboutPage();
    } else if (state.page === "cases") {
      appEl.innerHTML = renderCasesPage();
    } else if (state.page === "ai") {
      appEl.innerHTML = renderAiPage();
    } else if (state.page === "recognition") {
      appEl.innerHTML = renderRecognitionPage();
    } else {
      appEl.innerHTML = renderCasePage();
    }

    initVisual();

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy-email]");
    if (copyBtn) {
      const addr = copyBtn.getAttribute("data-copy-email");
      const origText = copyBtn.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(addr).then(() => {
          copyBtn.textContent = "Copied ✓";
          setTimeout(() => {
            copyBtn.textContent = origText;
          }, 1800);
        });
      } else {
        window.location.href = `mailto:${addr}`;
      }
      return;
    }

    const scrollContact = e.target.closest("[data-scroll-contact]");
    if (scrollContact) {
      if (state.page !== "about") {
        state.page = "about";
        render(false);
      }
      const el = document.getElementById("contact-target");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const scrollProjects = e.target.closest("[data-scroll-projects]");
    if (scrollProjects) {
      const el = document.getElementById("selected-projects");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      state.modalCaseId = null;
      renderProjectModal();
      return;
    }

    if (e.target && e.target.id === "project-modal-backdrop") {
      state.modalCaseId = null;
      renderProjectModal();
      return;
    }

    const previewBtn = e.target.closest("[data-preview-case]");
    if (previewBtn) {
      state.modalCaseId = previewBtn.getAttribute("data-preview-case");
      renderProjectModal();
      return;
    }

    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      state.page = navBtn.getAttribute("data-nav");
      render(true);
      return;
    }

    const openCase = e.target.closest("[data-open-case]");
    if (openCase) {
      state.caseId = openCase.getAttribute("data-open-case");
      state.page = "case";
      render(true);
      return;
    }

    const filterBtn = e.target.closest("[data-filter]");
    if (filterBtn) {
      state.sectorFilter = filterBtn.getAttribute("data-filter");
      render(false);
      return;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!state.modalCaseId) return;
    if (e.key === "Escape") {
      state.modalCaseId = null;
      renderProjectModal();
    } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const idx = D.cases.findIndex((item) => item.id === state.modalCaseId);
      const delta = e.key === "ArrowRight" ? 1 : -1;
      state.modalCaseId = D.cases[(idx + delta + D.cases.length) % D.cases.length].id;
      renderProjectModal();
    }
  });

  window.addEventListener("hashchange", () => {
    parseHash();
    render(true);
  });

  parseHash();
  render(false);
})();
