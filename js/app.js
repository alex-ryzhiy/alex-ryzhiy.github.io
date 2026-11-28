// Alexey Ryzhiy — Full Bilingual Executive Portfolio (Obsidian & Paper · Systems Lattice)
// Routes:
//   #about/en | #about/ru              — Compact Home (Hero + 6 Featured Cases + About & Recognition)
//   #cases/en | #cases/ru              — 13 Full Cases + 13 Short Cards by 5 Business Domains + Sector Filter
//   #ai/en    | #ai/ru                 — Applied AI Hub (Enterprise MCP flagship + 5 AI tracks + Principles)
//   #recognition/en | #recognition/ru  — Rankings, Awards, Registered Software IP & Speaking
//   #case/<id>/en | #case/<id>/ru      — Individual shareable STAR + Architecture Case Study page

(function () {
  const D = window.PORTFOLIO_DATA;
  const appEl = document.getElementById("app");

  const state = {
    page: "about", // about | cases | ai | recognition | case
    caseId: "carrier-claims",
    lang: "en", // en | ru (EN default per structure doc)
    sectorFilter: "all"
  };

  let activeHeroVisual = null;
  let activeScrollCleanup = null;

  function t(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.en || "";
  }

  function parseHash() {
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw) return;
    const parts = raw.split("/");
    if (parts[0] === "case" && parts[1]) {
      state.page = "case";
      if (D.cases.some((c) => c.id === parts[1])) state.caseId = parts[1];
      if (["en", "ru"].includes(parts[2])) state.lang = parts[2];
      return;
    }
    if (["about", "cases", "ai", "recognition"].includes(parts[0])) {
      state.page = parts[0];
      if (["en", "ru"].includes(parts[1])) state.lang = parts[1];
      return;
    }
    // Graceful migration from old prototype hashes (#o1/home/en etc.)
    if (parts[1] === "case" && parts[2] && D.cases.some((c) => c.id === parts[2])) {
      state.page = "case";
      state.caseId = parts[2];
      if (["en", "ru"].includes(parts[3])) state.lang = parts[3];
    } else if (["en", "ru"].includes(parts[2])) {
      state.page = "about";
      state.lang = parts[2];
    }
  }

  function syncHash() {
    const next =
      state.page === "case"
        ? `#case/${state.caseId}/${state.lang}`
        : `#${state.page}/${state.lang}`;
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
    if (activeScrollCleanup) {
      activeScrollCleanup();
      activeScrollCleanup = null;
    }
  }

  function initVisual() {
    destroyVisual();
    const heroCanvas = document.querySelector("canvas[data-abstraction]");
    if (heroCanvas && window.HeroAbstraction) {
      activeHeroVisual = new window.HeroAbstraction(heroCanvas, "lattice");
    }

    const cueEl = document.querySelector(".hero-scroll-cue");
    const sheetEl = document.querySelector(".hero-reveal-sheet");
    if (cueEl || sheetEl) {
      const onScroll = () => {
        const y = window.scrollY || window.pageYOffset || 0;
        if (cueEl) {
          cueEl.classList.toggle("is-hidden", y > 48);
        }
        if (sheetEl) {
          const rect = sheetEl.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.92) {
            sheetEl.classList.add("is-revealed");
          }
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      activeScrollCleanup = () => window.removeEventListener("scroll", onScroll);
    }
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
            <div class="lang-switch" role="group" aria-label="Language">
              <button class="${state.lang === "en" ? "is-active" : ""}" data-lang="en">EN</button>
              <span>/</span>
              <button class="${state.lang === "ru" ? "is-active" : ""}" data-lang="ru">RU</button>
            </div>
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
          <div class="footer-nda">${t(D.ui.ndaNote)}</div>
        </div>
      </footer>
    `;
  }

  function renderSpotlightCard(c, labelText) {
    return `
      <button class="c1-spotlight case-card" data-open-case="${c.id}">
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
      <button class="c1-card case-card ${isWide ? "c1-card--wide" : ""}" data-open-case="${c.id}">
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

  // =========================================================================
  // PAGE 1: ABOUT / HOME
  // =========================================================================
  function renderAboutPage() {
    const featured = D.cases.filter((c) => c.featured);
    const flagship = featured[0];
    const rest = featured.slice(1);

    const cueText = state.lang === "ru" ? "Прокрутите вниз" : "Scroll to explore";

    return `
      ${renderHeader(false)}
      <section class="hero-stage-wrap">
        <div class="hero-canvas-stage">
          <canvas class="wave-canvas" data-abstraction="lattice"></canvas>
          <button class="hero-scroll-cue" data-scroll-hero="1" aria-label="${cueText}">
            <span>[ ${cueText} ]</span>
            <span class="cue-arrow">↓</span>
          </button>
        </div>

        <div class="hero-reveal-sheet" id="hero-title-anchor">
          <div class="wrap hero-reveal-inner">
            <div class="c1-hero-top">
              <div class="c1-hero-eyebrow">
                <span class="dot"></span>
                <span>[ ${t(D.hero.eyebrow)} ]</span>
              </div>
              <h1>${t(D.hero.title)}</h1>
              <p class="c1-hero-sub">${t(D.hero.subtitle)}</p>
              <div class="c1-hero-actions">
                <button class="pill-btn pill-btn--light" data-nav="cases">${t(D.hero.cta)}</button>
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
        </div>
      </section>

      <section class="c1-projects">
        <div class="wrap">
          <div class="c1-section-head">
            <div>
              <div class="eyebrow" style="color:var(--ink-muted-light);margin-bottom:8px;">[ 01 — 06 ]</div>
              <h2>${t(D.ui.selectedProjects)}</h2>
            </div>
            <button class="c1-all-link" data-nav="cases">${t(D.ui.viewAllProjects)} <span class="arrow">↗</span></button>
          </div>

          ${renderSpotlightCard(flagship, t(D.ui.selectedProjectSingular))}

          <div class="c1-grid">
            ${rest.map((c, i) => renderProjectCard(c, i === rest.length - 1)).join("")}
          </div>
        </div>
      </section>

      <section class="c1-about-band">
        <div class="wrap c1-about-grid">
          <div class="c1-portrait-card">
            <img class="portrait-avatar" src="assets/images/portrait.jpg" alt="${t(D.brand)}" />
            <div class="c1-portrait-meta">
              <strong>${t(D.brand)}</strong>
              ${t(D.roleShort)}
            </div>
          </div>
          <div class="c1-about-main">
            <div class="eyebrow" style="color:var(--cobalt);">[ ${t(D.aboutBlock.label)} ]</div>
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
                <div class="eyebrow" style="color:var(--ink-muted-light);margin-bottom:6px;">[ ${t(D.aboutBlock.recognitionTitle)} ]</div>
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
                ? `<div class="catalog-full-grid">${domFull
                    .map((c, i) => renderProjectCard(c, domFull.length % 2 === 1 && i === domFull.length - 1))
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
          <div class="eyebrow" style="color:var(--cobalt-bright);">[ ${t(D.ui.catalogIntro.eyebrow)} ]</div>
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
    const mcpFlagship = aiCases[0];
    const otherAi = aiCases.slice(1);

    return `
      ${renderHeader(true)}
      <section class="page-banner">
        <div class="wrap">
          <div class="eyebrow" style="color:var(--cobalt-bright);">[ ${t(D.ui.appliedAi.eyebrow)} ]</div>
          <h1>${t(D.ui.appliedAi.title)}</h1>
          <p>${t(D.ui.appliedAi.subtitle)}</p>
        </div>
      </section>

      <main class="ai-page-body">
        <div class="wrap">
          ${renderSpotlightCard(mcpFlagship, t(D.ui.appliedAi.flagshipLabel))}

          <div class="c1-section-head" style="margin-top:48px;">
            <div>
              <div class="eyebrow" style="color:var(--ink-muted-light);margin-bottom:8px;">[ 02 — 05 ]</div>
              <h2>${t(D.ui.appliedAi.trackHeading)}</h2>
            </div>
          </div>

          <div class="c1-grid">
            ${otherAi.map((c) => renderProjectCard(c, false)).join("")}
          </div>

          <div class="c1-section-head" style="margin-top:56px;margin-bottom:20px;">
            <div>
              <div class="eyebrow" style="color:var(--cobalt);margin-bottom:8px;">[ GOVERNANCE ]</div>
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
          <div class="eyebrow" style="color:var(--cobalt-bright);">[ ${t(D.ui.recognition.eyebrow)} ]</div>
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
  // PAGE 5: INDIVIDUAL CASE STUDY (All 13 Full Cases)
  // =========================================================================
  function renderCasePage() {
    const c = getActiveCase();
    const next = getNextCase(c.id);

    return `
      ${renderHeader(true)}
      <section class="c1-case-hero">
        ${
          c.image
            ? `<img class="c1-case-hero-bg" src="${c.image}" alt="${t(c.title)}" />`
            : window.renderCatalogArtwork(c.id, state.lang, true)
        }
        <div class="c1-case-hero-scrim"></div>
        <div class="wrap c1-case-hero-inner">
          <button class="c1-back-btn" data-nav="cases">← ${t(D.ui.backToCases)}</button>
          <div class="eyebrow" style="color:var(--cobalt-bright);">[ ${t(c.group)} · ${t(c.sector)} ]</div>
          <h1>${t(c.title)}</h1>
          <p class="c1-case-summary">${t(c.tagline)}</p>
          <div class="c1-case-meta-row">
            <div><span>${t(D.ui.roleLabel)}</span>${t(c.role)}</div>
            <div><span>${t(D.ui.periodLabel)}</span>${t(c.period)}</div>
            <div><span>${t(D.ui.stageLabel)}</span>${t(c.stage)}</div>
          </div>
        </div>
      </section>

      <section class="c1-case-kpis">
        <div class="wrap c1-case-kpis-grid">
          ${c.metrics
            .map(
              (m) => `
              <div class="c1-kpi-cell">
                <div class="c1-kpi-val num">${m.value}</div>
                <div class="c1-kpi-lbl">${t(m.label)}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </section>

      <article class="c1-case-body">
        <div class="wrap">
          <div class="c1-star-list">
            ${["situation", "task", "action", "result"]
              .map(
                (key) => `
                <div class="c1-star-row">
                  <h3>${t(D.ui.starTitles[key])}</h3>
                  <p>${t(c.star[key])}</p>
                </div>
              `
              )
              .join("")}
          </div>

          <div class="c1-takeaway">
            <div class="eyebrow">[ ${t(D.ui.execTakeaway)} ]</div>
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

          <div class="nda-bar c1-boundaries">
            <strong>${t(D.ui.boundariesTitle)}</strong>
            <div>${t(c.boundaries)} ${t(D.ui.ndaNote)}</div>
          </div>

          <div class="c1-next-bar">
            <button class="c1-back-btn" style="color:var(--ink-muted-light);margin:0;" data-nav="cases">← ${t(D.ui.backToCases)}</button>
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

  function render(scrollTop = false) {
    document.documentElement.lang = state.lang;
    document.body.className = "theme-c1 theme-dark theme-d1 is-production";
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
    const scrollHeroBtn = e.target.closest("[data-scroll-hero]");
    if (scrollHeroBtn) {
      const target = document.getElementById("hero-title-anchor");
      if (target) target.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const langBtn = e.target.closest("[data-lang]");
    if (langBtn) {
      state.lang = langBtn.getAttribute("data-lang");
      render(false);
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

  window.addEventListener("hashchange", () => {
    parseHash();
    render(true);
  });

  parseHash();
  render(false);
})();
