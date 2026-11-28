// Dark Obsidian + Cobalt Architectural Cover Visuals for Catalog Cases 7–13
// Harmonizes seamlessly with the 6 dark studio photographs (Cases 1–6) on #04060B backgrounds.

window.renderCatalogArtwork = function renderCatalogArtwork(caseId, lang, offsetRight = false) {
  const isRu = lang === "ru";
  const bg = "#04060B";
  const grid = "rgba(255,255,255,0.055)";
  const stroke = "rgba(244,245,248,0.26)";
  const strokeHi = "rgba(244,245,248,0.72)";
  const cobalt = "#60A5FA";
  const cobaltDeep = "#3B82F6";
  const cobaltSoft = "rgba(59,130,246,0.18)";
  const muted = "rgba(244,245,248,0.45)";
  const shift = offsetRight ? "translate(160, 0)" : "";

  const defs = `
    <defs>
      <pattern id="ca-grid-${caseId}-${offsetRight ? "r" : "c"}" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${grid}" stroke-width="0.7"/>
      </pattern>
      <radialGradient id="ca-glow-${caseId}-${offsetRight ? "r" : "c"}" cx="${offsetRight ? "72%" : "52%"}" cy="50%" r="48%">
        <stop offset="0%" stop-color="rgba(59,130,246,0.22)"/>
        <stop offset="60%" stop-color="rgba(99,102,241,0.06)"/>
        <stop offset="100%" stop-color="rgba(4,6,11,0)"/>
      </radialGradient>
    </defs>
    <rect width="640" height="340" fill="${bg}"/>
    <rect width="640" height="340" fill="url(#ca-grid-${caseId}-${offsetRight ? "r" : "c"})"/>
    <rect width="640" height="340" fill="url(#ca-glow-${caseId}-${offsetRight ? "r" : "c"})"/>
  `;

  if (caseId === "ai-service") {
    // Bespoke dark architectural glass visual for AI-Enabled IT Service Transformation:
    // Incoming IT support tickets (left) -> AI triage & Qdrant KB glass core (center) -> Clean L1/L2 resolved lanes (right)
    return `
      <svg class="dw-svg" viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="sup-glow-${offsetRight ? "r" : "c"}" cx="52%" cy="48%" r="54%">
            <stop offset="0%" stop-color="rgba(59,130,246,0.34)"/>
            <stop offset="45%" stop-color="rgba(99,102,241,0.14)"/>
            <stop offset="100%" stop-color="rgba(3,5,10,0)"/>
          </radialGradient>
          <linearGradient id="sup-glass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.12)"/>
            <stop offset="100%" stop-color="rgba(255,255,255,0.02)"/>
          </linearGradient>
          <linearGradient id="sup-beam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="rgba(96,165,250,0.12)"/>
            <stop offset="50%" stop-color="rgba(147,197,253,0.95)"/>
            <stop offset="100%" stop-color="rgba(99,102,241,0.75)"/>
          </linearGradient>
        </defs>
        <rect width="640" height="340" fill="#03050A"/>
        <rect width="640" height="340" fill="url(#sup-glow-${offsetRight ? "r" : "c"})"/>
        <g transform="${shift}">
          <!-- Left: Unstructured incoming IT tickets (floating frosted glass slips) -->
          <g transform="rotate(-7 104 112)">
            <rect x="44" y="84" width="114" height="44" rx="7" fill="url(#sup-glass)" stroke="rgba(255,255,255,0.22)"/>
            <line x1="58" y1="101" x2="124" y2="101" stroke="rgba(255,255,255,0.48)" stroke-width="2" stroke-linecap="round"/>
            <line x1="58" y1="113" x2="104" y2="113" stroke="rgba(255,255,255,0.2)" stroke-width="2" stroke-linecap="round"/>
          </g>
          <g transform="rotate(4 108 176)">
            <rect x="48" y="150" width="122" height="46" rx="7" fill="url(#sup-glass)" stroke="rgba(96,165,250,0.45)"/>
            <circle cx="64" cy="173" r="4.5" fill="#60A5FA"/>
            <line x1="77" y1="168" x2="146" y2="168" stroke="rgba(255,255,255,0.68)" stroke-width="2" stroke-linecap="round"/>
            <line x1="77" y1="180" x2="128" y2="180" stroke="rgba(147,197,253,0.42)" stroke-width="2" stroke-linecap="round"/>
          </g>
          <g transform="rotate(-4 104 238)">
            <rect x="46" y="216" width="114" height="42" rx="7" fill="url(#sup-glass)" stroke="rgba(255,255,255,0.18)"/>
            <line x1="60" y1="232" x2="122" y2="232" stroke="rgba(255,255,255,0.38)" stroke-width="2" stroke-linecap="round"/>
            <line x1="60" y1="244" x2="98" y2="244" stroke="rgba(255,255,255,0.18)" stroke-width="2" stroke-linecap="round"/>
          </g>

          <!-- Converging routing filaments into AI Triage & KB Core -->
          <path d="M 160 106 C 204 106, 214 166, 250 166" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.2"/>
          <path d="M 170 173 L 250 173" fill="none" stroke="url(#sup-beam)" stroke-width="2"/>
          <path d="M 160 236 C 204 236, 214 180, 250 180" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.2"/>

          <!-- Center: Layered Glass AI Triage & Knowledge Base Core -->
          <rect x="252" y="96" width="136" height="152" rx="14" fill="rgba(12,18,34,0.72)" stroke="rgba(96,165,250,0.58)" stroke-width="1.4"/>
          <rect x="264" y="108" width="112" height="128" rx="9" fill="url(#sup-glass)" stroke="rgba(255,255,255,0.16)"/>
          <!-- Glowing AI Knowledge Matrix Nodes -->
          <circle cx="320" cy="158" r="24" fill="rgba(59,130,246,0.24)" stroke="#60A5FA" stroke-width="1.4"/>
          <circle cx="320" cy="158" r="7" fill="#FFFFFF"/>
          <circle cx="294" cy="134" r="3" fill="#93C5FD"/>
          <circle cx="346" cy="134" r="3" fill="#93C5FD"/>
          <circle cx="294" cy="182" r="3" fill="#818CF8"/>
          <circle cx="346" cy="182" r="3" fill="#818CF8"/>
          <line x1="294" y1="134" x2="320" y2="158" stroke="rgba(147,197,253,0.45)" stroke-width="1"/>
          <line x1="346" y1="134" x2="320" y2="158" stroke="rgba(147,197,253,0.45)" stroke-width="1"/>
          <line x1="294" y1="182" x2="320" y2="158" stroke="rgba(129,140,248,0.45)" stroke-width="1"/>
          <line x1="346" y1="182" x2="320" y2="158" stroke="rgba(129,140,248,0.45)" stroke-width="1"/>
          <text x="281" y="216" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="rgba(244,245,248,0.78)" letter-spacing="0.08em">7 AI · 11K KB</text>

          <!-- Clean sorted output channels to L1 / L2 Resolution -->
          <path d="M 388 142 C 424 142, 430 112, 464 112" fill="none" stroke="#60A5FA" stroke-width="1.8"/>
          <path d="M 388 172 L 464 172" fill="none" stroke="#93C5FD" stroke-width="1.8"/>
          <path d="M 388 202 C 424 202, 430 232, 464 232" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.2" stroke-dasharray="4 4"/>

          <!-- Right: Structured Resolved Queue Lanes (L1 / L2 / L3) -->
          <rect x="466" y="88" width="130" height="46" rx="8" fill="rgba(59,130,246,0.18)" stroke="rgba(96,165,250,0.65)"/>
          <path d="M 480 111 L 485 116 L 495 104" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="506" y="109" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#FFFFFF">L1 · 75%</text>
          <text x="506" y="123" font-family="IBM Plex Mono, monospace" font-size="8.5" fill="rgba(191,219,254,0.85)">AUTO-GUIDED</text>

          <rect x="466" y="149" width="130" height="46" rx="8" fill="rgba(99,102,241,0.15)" stroke="rgba(129,140,248,0.52)"/>
          <path d="M 480 172 L 485 177 L 495 165" fill="none" stroke="#C7D2FE" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="506" y="170" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#E0E7FF">L2 · 16%</text>
          <text x="506" y="184" font-family="IBM Plex Mono, monospace" font-size="8.5" fill="rgba(199,210,254,0.8)">SHIFT ROUTED</text>

          <rect x="466" y="210" width="130" height="42" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)"/>
          <text x="484" y="235" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="rgba(244,245,248,0.45)">L3 ESCALATION &lt;10%</text>
        </g>
      </svg>`;
  }

  if (caseId === "drug-serialization") {
    // Directly honors Reference 2 (DataMatrix serialization scan on dark obsidian box)
    return `
      <svg class="dw-svg" viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${defs}
        <g transform="${shift}">
          <polygon points="190,120 320,66 450,120 320,174" fill="rgba(255,255,255,0.04)" stroke="${strokeHi}" stroke-width="1.2"/>
          <polygon points="190,120 320,174 320,276 190,222" fill="rgba(255,255,255,0.02)" stroke="${stroke}" stroke-width="1.1"/>
          <polygon points="450,120 320,174 320,276 450,222" fill="${cobaltSoft}" stroke="${cobalt}" stroke-width="1.3"/>
          <!-- Minimal geometric DataMatrix grid on box face -->
          <g transform="translate(348,176) skewY(-22)">
            <rect width="58" height="58" fill="none" stroke="${strokeHi}" stroke-width="1.2"/>
            <rect x="6" y="6" width="12" height="12" fill="${strokeHi}"/>
            <rect x="24" y="6" width="10" height="10" fill="${cobalt}"/>
            <rect x="42" y="6" width="10" height="10" fill="${strokeHi}"/>
            <rect x="6" y="24" width="10" height="10" fill="${cobalt}"/>
            <rect x="24" y="24" width="12" height="12" fill="${strokeHi}"/>
            <rect x="42" y="24" width="10" height="10" fill="${cobalt}"/>
            <rect x="6" y="42" width="12" height="10" fill="${strokeHi}"/>
            <rect x="26" y="42" width="26" height="10" fill="${cobalt}"/>
          </g>
          <line x1="150" y1="262" x2="498" y2="96" stroke="${cobalt}" stroke-width="2"/>
          <text x="190" y="308" font-family="IBM Plex Mono, monospace" font-size="10" fill="${muted}" letter-spacing="0.08em">LINE → SAP / 1C → TRACELINK → MDLP</text>
        </g>
      </svg>`;
  }

  if (caseId === "retail-pos") {
    return `
      <svg class="dw-svg" viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${defs}
        <g transform="${shift}">
          <circle cx="320" cy="156" r="88" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="4 5"/>
          <circle cx="320" cy="156" r="46" fill="${cobaltSoft}" stroke="${cobalt}" stroke-width="1.4"/>
          <line x1="148" y1="156" x2="492" y2="156" stroke="${cobalt}" stroke-width="1.3"/>
          <line x1="320" y1="54" x2="320" y2="258" stroke="${stroke}" stroke-width="1"/>
          <circle cx="232" cy="156" r="5" fill="#FFFFFF"/>
          <circle cx="408" cy="156" r="5" fill="#FFFFFF"/>
          <circle cx="320" cy="156" r="7" fill="#FFFFFF" stroke="${cobaltDeep}" stroke-width="2"/>
          <circle cx="384" cy="96" r="4.5" fill="${cobalt}"/>
          <circle cx="256" cy="216" r="4.5" fill="${cobalt}"/>
          <text x="176" y="304" font-family="IBM Plex Mono, monospace" font-size="10" fill="${muted}" letter-spacing="0.08em">MENA · CIS · 10+ PAYMENT ADAPTERS · KAFKA</text>
        </g>
      </svg>`;
  }

  if (caseId === "meanch-ai") {
    return `
      <svg class="dw-svg" viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${defs}
        <g transform="${shift}">
          <rect x="166" y="72" width="308" height="176" rx="8" fill="rgba(255,255,255,0.02)" stroke="${stroke}" stroke-width="1.1"/>
          <line x1="196" y1="112" x2="390" y2="112" stroke="${stroke}" stroke-width="2"/>
          <line x1="196" y1="138" x2="440" y2="138" stroke="${stroke}" stroke-width="2"/>
          <rect x="184" y="154" width="272" height="28" rx="4" fill="${cobaltSoft}" stroke="${cobalt}" stroke-width="1.3"/>
          <line x1="196" y1="206" x2="352" y2="206" stroke="${stroke}" stroke-width="2"/>
          <circle cx="430" cy="168" r="14" fill="none" stroke="#FFFFFF" stroke-width="1.6"/>
          <line x1="440" y1="178" x2="454" y2="192" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
          <text x="166" y="294" font-family="IBM Plex Mono, monospace" font-size="10" fill="${muted}" letter-spacing="0.08em">FULL-TEXT + BERT SEMANTIC · #2023660092</text>
        </g>
      </svg>`;
  }

  if (caseId === "immunify") {
    return `
      <svg class="dw-svg" viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${defs}
        <g transform="${shift}">
          <line x1="120" y1="164" x2="520" y2="164" stroke="${stroke}" stroke-width="1.2"/>
          <line x1="120" y1="164" x2="380" y2="164" stroke="${cobalt}" stroke-width="2"/>
          ${[160, 265, 380, 480]
            .map(
              (x, i) => `
            <circle cx="${x}" cy="164" r="${i === 2 ? 16 : 9}" fill="${i <= 2 ? cobaltSoft : "none"}" stroke="${i <= 2 ? cobalt : stroke}" stroke-width="1.4"/>
            <circle cx="${x}" cy="164" r="3.5" fill="${i <= 2 ? "#FFFFFF" : stroke}"/>
          `
            )
            .join("")}
          <text x="172" y="290" font-family="IBM Plex Mono, monospace" font-size="10" fill="${muted}" letter-spacing="0.08em">WEB BETA · BIOMEDTECH · ~14K USD OFFER</text>
        </g>
      </svg>`;
  }

  if (caseId === "track-trace") {
    return `
      <svg class="dw-svg" viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${defs}
        <g transform="${shift}">
          <rect x="148" y="190" width="44" height="58" rx="4" fill="rgba(255,255,255,0.04)" stroke="${stroke}"/>
          <rect x="218" y="156" width="44" height="92" rx="4" fill="rgba(255,255,255,0.06)" stroke="${stroke}"/>
          <rect x="288" y="124" width="44" height="124" rx="4" fill="${cobaltSoft}" stroke="${cobalt}"/>
          <rect x="358" y="96" width="44" height="152" rx="4" fill="${cobaltSoft}" stroke="${cobalt}" stroke-width="1.4"/>
          <rect x="428" y="72" width="44" height="176" rx="4" fill="rgba(96,165,250,0.28)" stroke="#FFFFFF" stroke-width="1.4"/>
          <path d="M 170 172 L 240 138 L 310 108 L 380 82 L 450 56" fill="none" stroke="${cobalt}" stroke-width="1.8"/>
          <text x="164" y="294" font-family="IBM Plex Mono, monospace" font-size="10" fill="${muted}" letter-spacing="0.08em">MDLP → AZURE DWH → POWER BI · 50K USD</text>
        </g>
      </svg>`;
  }

  if (caseId === "digital-water") {
    return `
      <svg class="dw-svg" viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${defs}
        <g transform="${shift}">
          <path d="M 110 180 L 220 120 L 340 164 L 440 104 L 530 148" fill="none" stroke="${cobalt}" stroke-width="1.7"/>
          <path d="M 220 120 L 260 220 L 390 220 L 440 104" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="4 4"/>
          ${[
            [110, 180],
            [220, 120],
            [340, 164],
            [440, 104],
            [530, 148],
            [260, 220],
            [390, 220]
          ]
            .map(
              ([x, y], i) => `
            <circle cx="${x}" cy="${y}" r="${i === 2 || i === 3 ? 11 : 6}" fill="${cobaltSoft}" stroke="${cobalt}" stroke-width="1.3"/>
            <circle cx="${x}" cy="${y}" r="3" fill="#FFFFFF"/>
          `
            )
            .join("")}
          <text x="150" y="292" font-family="IBM Plex Mono, monospace" font-size="10" fill="${muted}" letter-spacing="0.08em">1,184 ASSETS · 20 TELEMETRY SITES · MODEL</text>
        </g>
      </svg>`;
  }

  // mobile-inspections
  return `
    <svg class="dw-svg" viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      ${defs}
      <g transform="${shift}">
        <rect x="194" y="64" width="112" height="196" rx="14" fill="rgba(255,255,255,0.03)" stroke="${strokeHi}" stroke-width="1.3"/>
        <rect x="210" y="92" width="80" height="72" rx="4" fill="${cobaltSoft}" stroke="${cobalt}"/>
        <line x1="210" y1="186" x2="274" y2="186" stroke="${stroke}" stroke-width="1.8"/>
        <line x1="210" y1="206" x2="258" y2="206" stroke="${stroke}" stroke-width="1.8"/>
        <path d="M 306 156 L 380 156" stroke="${cobalt}" stroke-width="1.7"/>
        <rect x="384" y="106" width="118" height="100" rx="8" fill="rgba(255,255,255,0.03)" stroke="${cobalt}" stroke-width="1.2"/>
        <text x="410" y="160" font-family="IBM Plex Mono, monospace" font-size="12" fill="#FFFFFF">1C · BILL</text>
        <text x="168" y="298" font-family="IBM Plex Mono, monospace" font-size="10" fill="${muted}" letter-spacing="0.08em">${isRu ? "ПОЛЕВЫЕ ПРОВЕРКИ → 1С → БИЛЛИНГ" : "MOBILE CAPTURE → 1C → UTILITY BILLING"}</text>
      </g>
    </svg>`;
};
