// Clean bilingual SVG architecture & operating-model diagrams for all 13 full case studies.

window.renderCaseDiagram = function renderCaseDiagram(caseId, lang, theme = "dark") {
  const isRu = lang === "ru";
  const fg = theme === "dark" ? "#F4F4F0" : "#111317";
  const muted = theme === "dark" ? "#9BA3B4" : "#565D6D";
  const cardBg = theme === "dark" ? "#11141C" : "#FFFFFF";
  const border = theme === "dark" ? "#262C3B" : "#D6DAE2";
  const accentSoft = theme === "dark" ? "rgba(59,130,246,0.16)" : "rgba(59,130,246,0.10)";
  const accentStroke = theme === "dark" ? "#60A5FA" : "#2563EB";

  const arrowDef = `
    <defs>
      <marker id="arr-${caseId}-${theme}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="${accentStroke}"/>
      </marker>
      <marker id="arr-m-${caseId}-${theme}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="${muted}"/>
      </marker>
    </defs>`;

  const box = (x, y, w, h, title, sub, highlight = false) => {
    const multiline = Array.isArray(sub);
    const subLabel = multiline
      ? sub.map((line, index) => `<tspan x="${x + 14}" dy="${index === 0 ? 0 : 13}">${line}</tspan>`).join("\n")
      : sub;

    return `
    <g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"
        fill="${highlight ? accentSoft : cardBg}"
        stroke="${highlight ? accentStroke : border}"
        stroke-width="${highlight ? 1.5 : 1}"/>
      <text x="${x + 14}" y="${y + 26}" fill="${fg}" font-size="12.5" font-weight="600" font-family="Onest, -apple-system, sans-serif">${title}</text>
      ${subLabel ? `<text x="${x + 14}" y="${y + (multiline ? 42 : 45)}" fill="${highlight ? accentStroke : muted}" font-size="10.2" font-family="IBM Plex Mono, monospace">${subLabel}</text>` : ""}
    </g>`;
  };

  const line = (x1, y1, x2, y2, primary = true, dashed = false) => `
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
      stroke="${primary ? accentStroke : muted}"
      stroke-width="${primary ? 1.5 : 1.1}"
      ${dashed ? 'stroke-dasharray="4 4"' : ""}
      marker-end="url(#${primary ? `arr-${caseId}-${theme}` : `arr-m-${caseId}-${theme}`})"/>`;

  if (caseId === "ai-service") {
    return `
      <svg class="arch-svg" viewBox="0 0 920 265" role="img" aria-label="${isRu ? "Схема подготовки заявки ИИ-агентами" : "How AI agents prepare a support ticket"}">
        ${arrowDef}
        ${box(16, 16, 175, 58, isRu ? "Авто-оповещения" : "Monitoring alerts", isRu ? "Инфраструктура и Kafka" : "Infra & Kafka signals", false)}
        ${line(191, 45, 240, 45, false, true)}
        ${box(244, 16, 195, 58, isRu ? "Фильтр алертов" : "Alert pre-filter", isRu ? "Отсечение шума до заявки" : "Noise filter before ticket", false)}
        <path d="M 340 74 L 340 96 L 104 96 L 104 110" fill="none" stroke="${muted}" stroke-width="1.1" stroke-dasharray="4 4" marker-end="url(#arr-m-${caseId}-${theme})"/>

        ${box(16, 114, 152, 66, isRu ? "1. Заявка" : "1. Support ticket", isRu ? "Почта, портал, чат" : "Email, portal, chat", false)}
        ${line(168, 147, 194, 147, true)}
        ${box(198, 114, 176, 66, isRu ? "2. LLM-разбор" : "2. Cleanup & classify", isRu ? "Нормализация + 5 полей" : ["Text cleanup &amp;", "type/priority"], false)}
        ${line(374, 147, 400, 147, true)}
        ${box(404, 114, 168, 66, isRu ? "3. Поиск в БЗ" : "3. KB guidance", isRu ? "Qdrant · 11 тыс. инструкций" : "Qdrant · 11K+ articles", false)}
        ${line(572, 147, 598, 147, true)}
        ${box(602, 114, 140, 66, isRu ? "4. Назначение" : "4. Routing", isRu ? "По графику смен" : "Shift schedules", false)}
        ${line(742, 147, 766, 147, true)}
        ${box(770, 114, 136, 66, isRu ? "5. Специалист" : "5. Specialist", isRu ? "Финальное решение" : "Human decision", true)}

        ${box(404, 202, 232, 48, isRu ? "Обратная связь и аналитика" : "Feedback & weekly analytics", isRu ? "PostgreSQL · контроль ИИ" : "PostgreSQL · quality loop", false)}
        <path d="M 838 180 L 838 226 L 640 226" fill="none" stroke="${muted}" stroke-width="1.1" stroke-dasharray="4 4" marker-end="url(#arr-m-${caseId}-${theme})"/>
        <path d="M 404 226 L 286 226 L 286 184" fill="none" stroke="${muted}" stroke-width="1.1" stroke-dasharray="4 4" marker-end="url(#arr-m-${caseId}-${theme})"/>
      </svg>`;
  }

  if (caseId === "enterprise-mcp") {
    return `
      <svg class="arch-svg" viewBox="0 0 920 230" role="img" aria-label="${isRu ? "Архитектура MCP-платформы" : "Enterprise MCP Platform Architecture"}">
        ${arrowDef}
        ${box(16, 78, 165, 70, isRu ? "ИИ-клиенты" : "AI Clients", isRu ? "Аналитика, IDE, чаты" : "Analytics, IDE, assistants", false)}
        ${line(181, 113, 212, 113, true)}
        ${box(216, 64, 198, 98, isRu ? "Контур безопасности" : "Auth & Policy Gate", isRu ? "OAuth/PKCE · JWT · TOTP" : "OAuth/PKCE · JWT · TOTP", true)}
        ${line(414, 113, 446, 113, true)}
        ${box(450, 64, 192, 98, isRu ? "3 MCP-сервера" : "3 MCP Resource Servers", isRu ? "FastMCP · scoped tools" : "FastMCP · scoped read tools", false)}
        ${line(642, 86, 686, 44, true)}
        ${line(642, 113, 686, 113, true)}
        ${line(642, 140, 686, 182, true)}
        ${box(690, 16, 214, 54, "ClickHouse / Postgres", isRu ? "20 утверждённых витрин" : "20 approved data marts", false)}
        ${box(690, 86, 214, 54, "Qdrant Knowledge Base", isRu ? "~12 000 ИТ-инструкций" : "~12,000 IT instructions", false)}
        ${box(690, 156, 214, 54, isRu ? "Tracker и Аудит" : "Tracker & Audit Trail", isRu ? "Задачи и журнал запросов" : "Tickets & full audit log", false)}
      </svg>`;
  }

  if (caseId === "labware-lims") {
    return `
      <svg class="arch-svg" viewBox="0 0 920 235" role="img" aria-label="LabWare LIMS & GAMP 5">
        ${arrowDef}
        ${box(16, 24, 200, 68, isRu ? "Лабораторные приборы" : "Analytical Instruments", isRu ? "Прямой цифровой съём" : "Direct measurement capture", false)}
        ${line(216, 58, 260, 58, true)}
        ${box(264, 24, 232, 68, "LabWare LIMS", isRu ? "114 сотрудников КК · 65 док." : "114 QC staff · 65 doc types", true)}
        ${line(496, 58, 540, 58, true)}
        ${box(544, 24, 170, 68, "SAP ERP", isRu ? "Серии, запасы, заказы" : "Batches, stock, orders", false)}
        ${line(714, 58, 744, 58, true)}
        ${box(748, 24, 156, 68, isRu ? "Выпуск серии" : "Batch Release", isRu ? "Целостность GMP" : "GMP data integrity", false)}
        <text x="16" y="132" fill="${muted}" font-size="10.5" font-weight="500" letter-spacing="0.08em" font-family="IBM Plex Mono, monospace">${isRu ? "ПОСЛЕДОВАТЕЛЬНОСТЬ ВАЛИДАЦИИ GAMP 5 (CSV)" : "GAMP 5 VALIDATION SEQUENCE (CSV)"}</text>
        ${box(16, 146, 198, 60, isRu ? "Gap-анализ и URS" : "Gap Analysis & URS", isRu ? "Матрица прослеживаемости" : "Traceability matrix", false)}
        ${line(214, 176, 246, 176, false)}
        ${box(250, 146, 198, 60, "IQ · Installation", isRu ? "Квалификация установки" : "Infrastructure & setup", false)}
        ${line(448, 176, 480, 176, false)}
        ${box(484, 146, 198, 60, "OQ · Operational", isRu ? "Проверка функций и прав" : "Functional & RBAC tests", false)}
        ${line(682, 176, 714, 176, false)}
        ${box(718, 146, 186, 60, "PQ · Performance", isRu ? "Эксплуатационная приёмка" : "Real-process acceptance", true)}
      </svg>`;
  }

  if (caseId === "carrier-claims") {
    return `
      <svg class="arch-svg" viewBox="0 0 920 190" role="img" aria-label="Carrier Claims Flow">
        ${arrowDef}
        ${box(16, 56, 185, 76, isRu ? "1. Инцидент доставки" : "1. Delivery incident", isRu ? "WMS, брак, расхождение" : "WMS, damage, transit gap", false)}
        ${line(201, 94, 238, 94, true)}
        ${box(242, 56, 196, 76, isRu ? "2. Сбор доказательств" : "2. Evidence assembly", isRu ? "Фото, акты, Kafka" : "Photos, acts, Kafka events", false)}
        ${line(438, 94, 475, 94, true)}
        ${box(479, 56, 196, 76, isRu ? "3. Авто-претензия" : "3. Automated claim", isRu ? "11 500+ претензий за год" : "11,500+ claims generated", true)}
        ${line(675, 94, 712, 94, true)}
        ${box(716, 56, 188, 76, isRu ? "4. Учёт компенсации" : "4. ERP settlement", isRu ? "600–720 тыс. USD в 2025" : "600–720K USD in 2025", false)}
      </svg>`;
  }

  if (caseId === "ai-sdlc") {
    return `
      <svg class="arch-svg" viewBox="0 0 920 190" role="img" aria-label="AI SDLC Pipeline">
        ${arrowDef}
        ${box(16, 56, 190, 76, isRu ? "1. Проектирование UI" : "1. Design & Specs", isRu ? "Прототипы + ИИ-агенты" : "Agent-assisted UI specs", false)}
        ${line(206, 94, 240, 94, true)}
        ${box(244, 56, 206, 76, isRu ? "2. Реализация стека" : "2. Full-Stack Build", "React + ASP.NET Core + SQL", false)}
        ${line(450, 94, 484, 94, true)}
        ${box(488, 56, 200, 76, isRu ? "3. Ревью и стенд" : "3. Review & Staging", isRu ? "Git, права, автотесты" : "Git review, RBAC, tests", false)}
        ${line(688, 94, 722, 94, true)}
        ${box(726, 56, 178, 76, isRu ? "4. Демо MVP" : "4. Customer Demo", isRu ? "~6 мес · 2 человека" : "~6 mo · 2 core builders", true)}
      </svg>`;
  }

  if (caseId === "legal-ai") {
    return `
      <svg class="arch-svg" viewBox="0 0 920 190" role="img" aria-label="Legal AI Pipeline">
        ${arrowDef}
        ${box(16, 56, 185, 76, isRu ? "1. Входящий документ" : "1. Incoming document", isRu ? "Договор, претензия, запрос" : "Contract, claim, request", false)}
        ${line(201, 94, 238, 94, true)}
        ${box(242, 56, 198, 76, isRu ? "2. Маскировка и LLM" : "2. Masking & LLM", isRu ? "Классификация + разбор" : "PII masking + extraction", false)}
        ${line(440, 94, 477, 94, true)}
        ${box(481, 56, 202, 76, isRu ? "3. Карточка и черновик" : "3. Case file & draft", isRu ? "Дело в трекере + правки" : "Auto case record + redlines", false)}
        ${line(683, 94, 720, 94, true)}
        ${box(724, 56, 180, 76, isRu ? "4. Проверка юристом" : "4. Lawyer decision", isRu ? "7–10 мин вместо 25–30" : "7–10 min vs. 25–30 prior", true)}
      </svg>`;
  }

  if (caseId === "retail-pos") {
    return `
      <svg class="arch-svg" viewBox="0 0 920 190" role="img" aria-label="International Retail POS">
        ${arrowDef}
        ${box(16, 56, 190, 76, "Web POS Core", isRu ? "Единая касса бутиков" : "Shared checkout core", true)}
        ${line(206, 94, 240, 94, true)}
        ${box(244, 56, 206, 76, isRu ? "Страновые адаптеры" : "Country Adapters", isRu ? "10+ платежей · Tax Free" : "10+ gateways · Tax Free", false)}
        ${line(450, 94, 484, 94, true)}
        ${box(488, 56, 196, 76, isRu ? "Локальный учёт 1С" : "Local 1C & Stock", isRu ? "Склад, кадры, чеки" : "Stock, staff, fiscal", false)}
        ${line(684, 94, 718, 94, true)}
        ${box(722, 56, 182, 76, "Kafka → Central ERP", isRu ? "MENA и СНГ в контуре" : "MENA & CIS unified sync", false)}
      </svg>`;
  }

  if (caseId === "drug-serialization") {
    return `
      <svg class="arch-svg" viewBox="0 0 920 190" role="img" aria-label="Drug Serialization Flow">
        ${arrowDef}
        ${box(16, 56, 180, 76, isRu ? "Упаковочные линии" : "Packaging Lines", "DataMatrix + Aggregation", false)}
        ${line(196, 94, 232, 94, true)}
        ${box(236, 56, 196, 76, "SAP ERP & 1C", isRu ? "Заказы, склад, отгрузки" : "Orders, stock, shipments", false)}
        ${line(432, 94, 468, 94, true)}
        ${box(472, 56, 192, 76, "TraceLink", isRu ? "Реестр кодов и партнёры" : "Code exchange & partners", false)}
        ${line(664, 94, 700, 94, true)}
        ${box(704, 56, 200, 76, isRu ? "Контур МДЛП" : "National MDLP", isRu ? "1 664 уп. (2019) → 30M+" : "1,664 packs → 30M+/yr", true)}
      </svg>`;
  }

  if (caseId === "meanch-ai") {
    return `
      <svg class="arch-svg" viewBox="0 0 920 190" role="img" aria-label="Meanch AI Search">
        ${arrowDef}
        ${box(16, 56, 192, 76, isRu ? "Корпус документов" : "Document Archive", isRu ? "~2 000 док. / 25K стр." : "~2,000 docs / 25K pages", false)}
        ${line(208, 94, 242, 94, true)}
        ${box(246, 56, 206, 76, isRu ? "Гибридный индекс" : "Hybrid Index", "Full-Text + BERT Vectors", true)}
        ${line(452, 94, 486, 94, true)}
        ${box(490, 56, 196, 76, isRu ? "Ранжирование" : "Passage Ranking", isRu ? "Точные цитаты и коды" : "Exact clauses & IDs", false)}
        ${line(686, 94, 720, 94, true)}
        ${box(724, 56, 180, 76, isRu ? "Единый поиск" : "Search UI", "Reg. #2023660092", false)}
      </svg>`;
  }

  if (caseId === "immunify") {
    return `
      <svg class="arch-svg" viewBox="0 0 920 190" role="img" aria-label="Immunify Web Beta">
        ${arrowDef}
        ${box(16, 56, 192, 76, isRu ? "Профиль пациента" : "Patient Profile", isRu ? "Возраст и история прививок" : "Age & vaccine history", false)}
        ${line(208, 94, 242, 94, true)}
        ${box(246, 56, 206, 76, isRu ? "Движок календаря" : "Schedule Engine", isRu ? "Рекомендации и сроки" : "Clinical timeline rules", true)}
        ${line(452, 94, 486, 94, true)}
        ${box(490, 56, 196, 76, isRu ? "Поиск клиник" : "Clinic Discovery", isRu ? "Наличие вакцин и запись" : "Availability & booking", false)}
        ${line(686, 94, 720, 94, true)}
        ${box(724, 56, 180, 76, "Web Beta", "BioMedTech · ~14K USD", false)}
      </svg>`;
  }

  if (caseId === "track-trace") {
    return `
      <svg class="arch-svg" viewBox="0 0 920 190" role="img" aria-label="Track and Trace Analytics SaaS">
        ${arrowDef}
        ${box(16, 56, 192, 76, isRu ? "Данные МДЛП" : "MDLP Feeds", isRu ? "Движение и выбытие" : "Circulation & sell-out", false)}
        ${line(208, 94, 242, 94, true)}
        ${box(246, 56, 206, 76, "Microsoft Azure DWH", isRu ? "ETL и изоляция партнёров" : "Cloud ETL & isolation", true)}
        ${line(452, 94, 486, 94, true)}
        ${box(490, 56, 196, 76, "Power BI SaaS", isRu ? "Карта остатков и тренды" : "Regional stock & trends", false)}
        ${line(686, 94, 720, 94, true)}
        ${box(724, 56, 180, 76, isRu ? "Фармпартнёры" : "Pharma Partners", "50K USD Revenue", false)}
      </svg>`;
  }

  if (caseId === "digital-water") {
    return `
      <svg class="arch-svg" viewBox="0 0 920 190" role="img" aria-label="Digital Water Utility">
        ${arrowDef}
        ${box(16, 56, 192, 76, isRu ? "Реестр объектов" : "Asset Inventory", isRu ? "1 184 объекта сети" : "1,184 network assets", false)}
        ${line(208, 94, 242, 94, true)}
        ${box(246, 56, 206, 76, isRu ? "Телеизмерения IIoT" : "Field Telemetry", isRu ? "20 ключевых узлов" : "20 connected sites", false)}
        ${line(452, 94, 486, 94, true)}
        ${box(490, 56, 196, 76, isRu ? "Гидравлическая модель" : "Hydraulic Model", isRu ? "Расчёт режимов и потерь" : "Flow & pressure balance", true)}
        ${line(686, 94, 720, 94, true)}
        ${box(724, 56, 180, 76, isRu ? "Диспетчерская" : "Dispatch Ops", isRu ? "Управление бригадами" : "Crew coordination", false)}
      </svg>`;
  }

  // mobile-inspections
  return `
    <svg class="arch-svg" viewBox="0 0 920 190" role="img" aria-label="Mobile Field Inspections">
      ${arrowDef}
      ${box(16, 56, 192, 76, isRu ? "Задание на выезд" : "Route Assignment", isRu ? "Карта абонентов-юрлиц" : "B2B inspection map", false)}
      ${line(208, 94, 242, 94, true)}
      ${box(246, 56, 206, 76, isRu ? "Мобильное приложение" : "Mobile Field App", isRu ? "Показания + фотофиксация" : "Readings + photo proof", true)}
      ${line(452, 94, 486, 94, true)}
      ${box(490, 56, 196, 76, isRu ? "1С и проверка акта" : "1C & Validation", isRu ? "Офлайн-синхронизация" : "Offline sync & review", false)}
      ${line(686, 94, 720, 94, true)}
      ${box(724, 56, 180, 76, isRu ? "Биллинг ЖКХ" : "Utility Billing", isRu ? "100% юрлиц за 1 год" : "100% B2B in 1 year", false)}
    </svg>`;
};
