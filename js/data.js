// Complete Bilingual Portfolio Data — Alexey Ryzhiy
// Grounded strictly in portfolio-site-structure-2026-11-26.md & Мастер-реестр проектов и эффектов.md
// 13 Full STAR Case Studies + 13 Short Expandable Cards + Applied AI + Recognition

window.PORTFOLIO_DATA = {
  brand: {
    en: "Alexey Ryzhiy",
    ru: "Алексей Рыжий"
  },
  roleShort: {
    en: "Digital Transformation Leader",
    ru: "Лидер цифровой трансформации"
  },
  nav: [
    { id: "about", en: "About", ru: "Обо мне" },
    { id: "cases", en: "Case Studies", ru: "Проекты" },
    { id: "ai", en: "Applied AI", ru: "ИИ на практике" },
    { id: "recognition", en: "Recognition", ru: "Признание" }
  ],
  hero: {
    eyebrow: {
      en: "CIO · IT Director · Enterprise Transformation",
      ru: "CIO · ИТ-директор · Цифровая трансформация"
    },
    title: {
      en: "Digital Transformation Leader",
      ru: "Лидер цифровой трансформации"
    },
    subtitle: {
      en: "I build digital solutions for large organisations and help them achieve measurable business results by automating processes and implementing enterprise systems.",
      ru: "Создаю цифровые решения для крупных компаний и помогаю им получать измеримый бизнес-эффект от автоматизации и внедрения корпоративных систем."
    },
    cta: {
      en: "Explore case studies",
      ru: "Смотреть проекты"
    },
    secondaryCta: {
      en: "Applied AI",
      ru: "ИИ на практике"
    }
  },
  // Approved Variant B (3 clean scale cards highlighting cross-industry breadth)
  scaleStrip: [
    {
      value: "30+",
      en: "Technology projects and initiatives",
      ru: "Технологических проектов и инициатив"
    },
    {
      value: "11+",
      en: "Years leading IT across 7 countries",
      ru: "Лет управления ИТ в 7 странах"
    },
    {
      value: "4",
      en: "Sectors: international retail, e-com, GxP pharma & utilities",
      ru: "Секторы: международный ритейл, e-com, GxP-фарма и ЖКХ"
    }
  ],
  aboutBlock: {
    label: { en: "About & Scope", ru: "Обо мне и масштаб" },
    heading: {
      en: "Connecting technology, teams, and business economics.",
      ru: "Связываю технологии, команды и экономику бизнеса."
    },
    bio: {
      en: "Hands-on IT & transformation leader across international retail, e-commerce, regulated pharmaceuticals, and utilities. Focused on measurable growth, margin protection, resilient enterprise architecture, and governed applied AI.",
      ru: "Практикующий ИТ-лидер и руководитель трансформаций в международном ритейле, e-commerce, регулируемой фармацевтике и инфраструктурных компаниях. Фокус — измеримый рост, защита маржи, устойчивая архитектура и управляемый прикладной ИИ."
    },
    expertiseTitle: { en: "Areas of expertise", ru: "Направления экспертизы" },
    expertiseItems: [
      {
        en: "Enterprise platforms & integrations",
        ru: "Корпоративные платформы и интеграции",
        descEn: "ERP, WMS, POS, LIMS, event-driven Kafka buses, multi-jurisdiction rollouts.",
        descRu: "ERP, WMS, POS, LIMS, потоковые интеграции Kafka, международные запуски."
      },
      {
        en: "Data & governed applied AI",
        ru: "Данные и управляемый ИИ",
        descEn: "Production MCP servers, RAG knowledge bases, AI service desks, legal intake, AI SDLC.",
        descRu: "Продуктивные MCP-серверы, базы знаний RAG, ИИ в поддержке, юроперациях и разработке."
      },
      {
        en: "Operations & margin automation",
        ru: "Автоматизация операций и защита маржи",
        descEn: "Carrier claims recovery, pricing safeguards, loyalty platforms, GxP compliance.",
        descRu: "Возврат претензий перевозчикам, защита от ценовых ошибок, лояльность, GxP-валидация."
      }
    ],
    recognitionTitle: { en: "Recognition", ru: "Признание" },
    recognitionSummary: {
      en: "Top-100 IT Leaders (2022–2026) · #1 Pharma IT Director (Top-1000 Managers, 2022) · Co-author of registered enterprise AI software · BioMedTech accelerator award.",
      ru: "«Топ-100 ИТ-лидеров» (2022–2026) · 1-е место среди ИТ-директоров фармы («Топ-1000 менеджеров», 2022) · Соавтор зарегистрированного ИИ-ПО · Награда BioMedTech."
    }
  },
  domains: [
    {
      id: "growth",
      en: "Growth & Margin",
      ru: "Рост и маржа",
      descEn: "Revenue-generating digital products, margin protection, and automated financial recovery.",
      descRu: "Продукты роста выручки и валовой прибыли, защита маржи и автоматический возврат потерь."
    },
    {
      id: "service",
      en: "Service Operations & Logistics",
      ru: "Сервис и логистика",
      descEn: "High-volume IT service operations, SLA transparency, and end-to-end delivery orchestration.",
      descRu: "Высоконагруженная ИТ-поддержка, прозрачность SLA и сквозная оркестрация логистики и сервиса."
    },
    {
      id: "regulated",
      en: "Regulated & Critical Operations",
      ru: "Регулируемые и критические операции",
      descEn: "GxP-validated pharmaceutical systems, legal workflows, serialization, and utility infrastructure.",
      descRu: "Валидированные GxP-системы в фарме, маркировка лекарств, юридические операции и инфраструктура ЖКХ."
    },
    {
      id: "platforms",
      en: "Enterprise Platforms & Data",
      ru: "Корпоративные платформы и данные",
      descEn: "Governed AI data access (MCP), AI-assisted delivery (SDLC), DWH/BI, and resilient architecture.",
      descRu: "Управляемый доступ ИИ к данным (MCP), разработка с ИИ-агентами, DWH/BI и корпоративная архитектура."
    },
    {
      id: "products",
      en: "New Products & Markets",
      ru: "Новые продукты и рынки",
      descEn: "Multi-jurisdiction retail platforms and zero-to-one technology startups.",
      descRu: "Международные кассовые платформы и технологические стартапы с нуля до пилотов."
    }
  ],
  sectorFilters: [
    { id: "all", en: "All sectors", ru: "Все отрасли" },
    { id: "enterprise", en: "Enterprise & Retail", ru: "Крупный бизнес и ритейл" },
    { id: "pharma", en: "Pharma & Healthcare", ru: "Фарма и здравоохранение" },
    { id: "utilities", en: "Utilities & Infrastructure", ru: "ЖКХ и инфраструктура" },
    { id: "startup", en: "Startups", ru: "Стартапы" },
    { id: "ai", en: "Applied AI", ru: "Прикладной ИИ" }
  ],
  ui: {
    selectedProjects: { en: "Selected case studies", ru: "Избранные проекты" },
    selectedProjectSingular: { en: "Selected project", ru: "Избранный проект" },
    viewAllProjects: { en: "View all 26 projects", ru: "Смотреть все 26 проектов" },
    exploreCase: { en: "Read case", ru: "Читать кейс" },
    backToHome: { en: "Back to overview", ru: "На главную" },
    backToCases: { en: "All case studies", ru: "Все проекты" },
    nextCase: { en: "Next case study", ru: "Следующий кейс" },
    roleLabel: { en: "Role", ru: "Роль" },
    periodLabel: { en: "Period", ru: "Период" },
    domainLabel: { en: "Domain", ru: "Бизнес-домен" },
    stageLabel: { en: "Status", ru: "Стадия" },
    starTitles: {
      situation: { en: "Situation", ru: "Ситуация" },
      task: { en: "Task", ru: "Задача" },
      action: { en: "Action", ru: "Действия" },
      result: { en: "Result", ru: "Результат" }
    },
    execTakeaway: { en: "Executive takeaway", ru: "Вывод для руководителя" },
    architectureTitle: { en: "Architecture & Technology", ru: "Архитектура и технологии" },
    boundariesTitle: { en: "Measurement & Confidentiality", ru: "Методика и конфиденциальность" },
    ndaNote: {
      en: "Architecture simplified for public reading; commercially sensitive employer names are anonymised; monetary figures are presented in USD.",
      ru: "Архитектура адаптирована для публичного формата; названия корпоративных работодателей обезличены там, где это требуется; все денежные значения приведены в USD."
    },
    catalogIntro: {
      eyebrow: { en: "Case Studies · 13 Full Cases + 13 Short Cards", ru: "Проекты · 13 подробных кейсов + 13 карточек" },
      title: { en: "Portfolio by business outcome", ru: "Каталог по бизнес-задачам" },
      subtitle: {
        en: "Thirteen full STAR case studies with system architecture, complemented by thirteen concise project cards across international retail, regulated pharma, enterprise AI, and utilities.",
        ru: "Тринадцать подробных STAR-кейсов с архитектурными схемами и тринадцать компактных карточек из международного ритейла, регулируемой фармацевтики, корпоративного ИИ и ЖКХ."
      },
      shortSectionLabel: { en: "Additional initiatives in this domain", ru: "Короткие карточки в этом домене" },
      fullCountLabel: { en: "full cases", ru: "подробных кейсов" },
      shortCountLabel: { en: "short cards", ru: "коротких карточек" },
      emptyFilter: { en: "No projects match this filter.", ru: "Нет проектов по выбранному фильтру." }
    },
    appliedAi: {
      eyebrow: { en: "Applied AI · Production Systems & Governance", ru: "ИИ на практике · Продуктивные системы и управление" },
      title: { en: "Governed AI in real enterprise operations", ru: "Управляемый ИИ в реальных корпоративных процессах" },
      subtitle: {
        en: "Practical enterprise AI built on explicit access control, living knowledge bases, human-in-the-loop accountability, and honest measurement of what AI actually changes.",
        ru: "Прикладной корпоративный ИИ на базе явного контроля прав, живых баз знаний, финального решения специалиста и честного разделения эффекта ИИ и общей трансформации."
      },
      flagshipLabel: { en: "Flagship AI Architecture", ru: "Ключевая ИИ-платформа" },
      trackHeading: { en: "Production AI tracks & startup R&D", ru: "Направления прикладного ИИ" },
      principlesHeading: { en: "Operating principles for enterprise AI", ru: "Принципы внедрения корпоративного ИИ" },
      principles: [
        {
          code: "01",
          enTitle: "Protocol-level governance first",
          ruTitle: "Управляемый доступ на уровне протокола",
          enBody: "AI tools connect through authenticated MCP resource servers (OAuth/PKCE, JWT, TOTP, audit logs) rather than raw database credentials.",
          ruBody: "ИИ-инструменты работают через авторизованные MCP-серверы (OAuth/PKCE, JWT, TOTP, аудит), а не через прямую раздачу доступов к БД."
        },
        {
          code: "02",
          enTitle: "Human-in-the-loop accountability",
          ruTitle: "Финальное решение за специалистом",
          enBody: "In IT support and legal operations, AI prepares context, classifications, and drafts — trained specialists verify and sign off.",
          ruBody: "В ИТ-поддержке и юридических операциях ИИ готовит контекст, классификацию и черновики, а специалист проверяет и принимает решение."
        },
        {
          code: "03",
          enTitle: "Honest attribution of outcomes",
          ruTitle: "Честное разделение вклада ИИ",
          enBody: "Process redesign, ticketing discipline, and AI agents are measured transparently without attributing entire department gains solely to LLMs.",
          ruBody: "Эффект перестройки процессов и баз знаний не смешивается с изолированным вкладом LLM; прогнозы отделяются от подтверждённых замеров."
        }
      ]
    },
    recognition: {
      eyebrow: { en: "Recognition · Rankings, Awards & Registered Software", ru: "Признание · Рейтинги, награды и зарегистрированное ПО" },
      title: { en: "External validation & industry credentials", ru: "Профессиональное признание и свидетельства" },
      subtitle: {
        en: "Independent executive rankings across five consecutive years, startup accelerator recognition, state-registered software products, and public industry contributions.",
        ru: "Независимые профессиональные рейтинги за пять лет подряд, признание стартап-акселератора, свидетельства о регистрации ПО и отраслевые выступления."
      },
      rankingsTitle: { en: "Executive rankings & awards", ru: "Профессиональные рейтинги и награды" },
      ipTitle: { en: "Registered software & IP", ru: "Свидетельства о регистрации ПО" },
      talksTitle: { en: "Public speaking, expertise & education", ru: "Выступления, экспертиза и образование" }
    }
  },

  // =========================================================================
  // 13 FULL STAR CASE STUDIES
  // =========================================================================
  cases: [
    // 1. FEATURED #1
    {
      id: "carrier-claims",
      featured: true,
      appliedAi: false,
      order: 1,
      year: "2025",
      domainId: "growth",
      sectors: ["enterprise"],
      group: { en: "Growth & Margin", ru: "Рост и маржа" },
      sector: { en: "Large Enterprise · Operations", ru: "Крупная компания · Операции" },
      image: "assets/images/case-carrier-claims.jpg",
      title: {
        en: "Automating Carrier Claims",
        ru: "Автоматизация претензий к перевозчикам"
      },
      shortTitle: { en: "Carrier Claims", ru: "Претензии перевозчикам" },
      tagline: {
        en: "From delivery incident to automated claim submission and compensation accounting.",
        ru: "Сквозной поток от инцидента при доставке до предъявления претензии и учёта компенсации."
      },
      heroMetric: {
        value: "600–720K",
        unit: { en: "USD in compensated claims (2025)", ru: "USD компенсаций в пересчёте (2025)" }
      },
      role: {
        en: "IT Director · Programme Sponsor & Architecture Lead",
        ru: "ИТ-директор · Спонсор программы и руководитель архитектуры"
      },
      period: { en: "2024 – 2025", ru: "2024 – 2025" },
      stage: { en: "Production", ru: "Промышленная эксплуатация" },
      metrics: [
        { value: "600–720K USD", label: { en: "Compensated carrier claims (2025)", ru: "Компенсации от перевозчиков (2025)" } },
        { value: "2,500+ hrs", label: { en: "Manual preparation replaced annually", ru: "Часов ручной работы высвобождено" } },
        { value: "11,500+", label: { en: "Claims tracked end-to-end", ru: "Претензий проведено сквозным потоком" } }
      ],
      star: {
        situation: {
          en: "High-volume retail and logistics operations generated thousands of delivery incidents, damaged items, and transit discrepancies each year. Operations teams prepared carrier claims manually across spreadsheets, emails, and accounting systems, causing delays, missed filing windows, and revenue leakage.",
          ru: "В масштабных операциях розницы и логистики ежегодно возникали тысячи инцидентов при доставке, повреждений и расхождений. Сотрудники вручную собирали документы, оформляли претензии перевозчикам и сверяли выплаты, что приводило к просрочкам и прямым потерям маржи."
        },
        task: {
          en: "Connect warehouse, delivery incident reporting, automated claim generation, and financial settlement tracking into one auditable workflow with minimal manual intervention.",
          ru: "Связать регистрацию складских и доставочных инцидентов, автоматическое формирование претензий и учёт финансовых возмещений в единый прозрачный контур."
        },
        action: {
          en: "Redesigned the return and incident routing flow across WMS, ERP, and logistics systems. Built automated rules that assemble evidence packages and generate formal carrier claims immediately upon incident confirmation, linking every claim ID directly to settlement reconciliation.",
          ru: "Перестроили маршрут возвратного товара и инцидентов между WMS, ERP и логистическими сервисами. Настроили автоматическую сборку пакета документов и генерацию претензии сразу при фиксации инцидента со сквозной привязкой к фактической оплате."
        },
        result: {
          en: "In 2025, the automated pipeline handled over 11,500 carrier claims, supporting 600–720K USD equivalent in recovered compensation while replacing 2,500+ hours of repetitive manual preparation.",
          ru: "За 2025 год контур провёл более 11 500 претензий, обеспечив эквивалент 600–720 тыс. USD фактических компенсаций и заменив свыше 2 500 часов ручной работы."
        }
      },
      takeaway: {
        en: "Margin protection rarely requires exotic technology — connecting existing operational events directly to financial accounting turns chronic leakage into repeatable cash recovery.",
        ru: "Защита маржи чаще всего строится не на сложной экзотике, а на жёсткой связке операционных событий с финансовым учётом: хронические потери превращаются в управляемый возврат денег."
      },
      boundaries: {
        en: "Monetary figures reflect 2025 operational reporting converted to USD using annual average FX rates. Deterministic logistics workflow automation — separated from AI initiatives.",
        ru: "Денежный эквивалент приведён по данным отчёта 2025 года в USD по среднегодовому курсу. Это детерминированная автоматизация логистических операций, не относящаяся к эффекту ИИ."
      },
      techStack: [
        { name: "WMS & Logistics Events", role: { en: "Captures transit discrepancies, defect evidence, and parcel state", ru: "Фиксация инцидентов, дефектов и статусов отправлений" } },
        { name: "Event Bus (Kafka)", role: { en: "Real-time event synchronization across inventory and claims", ru: "Потоковая синхронизация событий склада и претензий" } },
        { name: "Claims Automation Engine", role: { en: "Rule-based document assembly and carrier submission", ru: "Автогенерация претензий и пакетов подтверждающих документов" } },
        { name: "ERP Settlement Ledger", role: { en: "Tracks billed claims against actual compensation received", ru: "Сквозной учёт предъявленных сумм и фактических выплат" } }
      ]
    },

    // 2. FEATURED #2
    {
      id: "ai-service",
      featured: true,
      appliedAi: true,
      aiOrder: 4,
      order: 2,
      year: "2023–2025",
      domainId: "service",
      sectors: ["enterprise", "ai"],
      group: { en: "IT Service Operations", ru: "ИТ-поддержка и сервис" },
      sector: { en: "Enterprise IT · Applied AI", ru: "Корпоративный ИТ · ИИ" },
      image: "assets/images/case-ai-service.jpg?v=10",
      title: {
        en: "AI-Enabled IT Service Transformation",
        ru: "Трансформация ИТ-поддержки с ИИ"
      },
      shortTitle: { en: "AI Service Desk", ru: "ИИ в ИТ-поддержке" },
      tagline: {
        en: "Redesigning queues, knowledge indexing, and AI ticket preparation across 86,000+ annual requests.",
        ru: "Перестройка очередей, индексация базы знаний и ИИ-подготовка заявок на потоке 86 000+ обращений в год."
      },
      heroMetric: {
        value: "90%+",
        unit: { en: "tickets resolved without L3 escalation", ru: "обращений решено без эскалации на 3-ю линию" }
      },
      role: {
        en: "IT Director · Transformation Owner",
        ru: "ИТ-директор · Владелец трансформации"
      },
      period: { en: "2023 – 2025", ru: "2023 – 2025" },
      stage: { en: "Production · Ongoing", ru: "Промышленная эксплуатация" },
      metrics: [
        { value: "90%+", label: { en: "Resolved without L3 escalation (2025)", ru: "Решено без эскалации на 3-ю линию (2025)" } },
        { value: "86K+ / yr", label: { en: "Annual service-desk ticket volume", ru: "Годовой поток обращений в поддержку" } },
        { value: "7 agents", label: { en: "Production AI services + 11K KB docs", ru: "ИИ-сервисов в работе + 11 тыс. инструкций" } }
      ],
      star: {
        situation: {
          en: "First- and second-line IT support processed tens of thousands of tickets across 50+ enterprise systems and 297 integrations. Unstructured descriptions, scattered instructions, and manual triage caused slow initial responses and frequent escalations to expensive L3 engineering teams.",
          ru: "Первая и вторая линии ИТ-поддержки обрабатывали десятки тысяч обращений по 50+ системам и почти 300 интеграциям. Неструктурированные описания, разрозненные инструкции и ручная маршрутизация тормозили реакцию и перегружали разработчиков 3-й линии."
        },
        task: {
          en: "Enable L1/L2 specialists to resolve the vast majority of requests autonomously without proportional headcount growth, while keeping human accountability for final resolution.",
          ru: "Дать 1-й и 2-й линиям возможность самостоятельно решать подавляющее большинство обращений без пропорционального роста штата, сохранив принятие финального решения за специалистом."
        },
        action: {
          en: "Rebuilt service queues, shift assignment rules, and ticketing infrastructure first. Indexed ~11,000 operational instructions into a continuously refreshed Qdrant vector knowledge base, then introduced 7 loosely coupled AI services: text cleanup, classification, knowledge retrieval, screenshot analysis, alert filtering, operator feedback, and weekly analytics.",
          ru: "Сначала перестроили очереди, правила назначения по сменам и трекер задач. Затем проиндексировали ~11 000 инструкций в обновляемую векторную базу знаний на Qdrant и встроили 7 слабосвязанных ИИ-сервисов: очистку текста, классификацию, подбор инструкции, анализ скриншотов, фильтрацию алертов, сбор обратной связи и еженедельную аналитику."
        },
        result: {
          en: "By 2025, over 90% of 86,000+ annual tickets were resolved within L1/L2 without escalating to engineering, reaction time dropped sharply versus 2023, and shift staffing was optimised by 3 positions (redeploying talent into automation).",
          ru: "По итогам 2025 года более 90% из 86 000+ обращений решались на 1–2-й линиях без эскалации в разработку, время первичной реакции кратно сократилось к 2023 году, а смена стала на 3 человека компактнее с переводом ресурса в автоматизацию."
        }
      },
      takeaway: {
        en: "AI amplifies operational discipline — it does not substitute for it. Putting clean queues, living knowledge, and human-in-the-loop verification ahead of models is what made the gain durable.",
        ru: "ИИ усиливает операционную дисциплину, но не заменяет её. Устойчивый эффект дали именно порядок в очередях, живая база знаний и финальная проверка человеком, а не просто подключение модели."
      },
      boundaries: {
        en: "Reported resolution share and speed gains reflect the combined multi-year programme (process redesign, Tracker migration, KB indexing, and AI agents). Causal AI-only uplift is intentionally not overstated.",
        ru: "Доля решений без 3-й линии и ускорение реакции отражают совокупный эффект многолетней программы (процессы, переход в Tracker, база знаний и ИИ). Изолированный вклад только LLM намеренно не завышается."
      },
      techStack: [
        { name: "LLM Pipeline (Qwen / Python)", role: { en: "Normalises incoming requests, classifies type/priority, parses screenshots", ru: "Очистка текста заявки, классификация типа/приоритета, разбор скриншотов" } },
        { name: "Qdrant Vector Store", role: { en: "Semantic retrieval across ~11,000 continuously indexed IT instructions", ru: "Семантический поиск по ~11 000 обновляемых ИТ-инструкций" } },
        { name: "PostgreSQL & Tracker API", role: { en: "Service state, shift schedules, SLA analytics, and operator feedback", ru: "Состояние сервисов, графики смен, аналитика SLA и обратная связь" } },
        { name: "Alert Pre-Filter Branch", role: { en: "Filters automated monitoring alerts before creating support tickets", ru: "Фильтрация автоматических оповещений до создания заявки" } }
      ]
    },

    // 3. FEATURED #3
    {
      id: "labware-lims",
      featured: true,
      appliedAi: false,
      order: 3,
      year: "2021–2023",
      domainId: "regulated",
      sectors: ["pharma"],
      group: { en: "Regulated Operations", ru: "Регулируемые операции" },
      sector: { en: "Pharmaceuticals · GxP", ru: "Фармацевтика · GxP" },
      image: "assets/images/case-labware-lims.jpg",
      title: {
        en: "LabWare LIMS for Pharmaceutical Quality Control",
        ru: "LabWare LIMS для контроля качества в фармпроизводстве"
      },
      shortTitle: { en: "LabWare LIMS", ru: "LabWare LIMS" },
      tagline: {
        en: "GAMP 5 validated laboratory automation connecting instruments, QC workflows, and SAP ERP.",
        ru: "Валидированная по GAMP 5 автоматизация лабораторий с интеграцией оборудования и SAP ERP."
      },
      heroMetric: {
        value: "114",
        unit: { en: "QC specialists · 74 hrs/day freed · −45% paper", ru: "сотрудников КК · 74 ч/день · −45% бумаги" }
      },
      role: {
        en: "IT Director · Executive Owner & Audit Sponsor",
        ru: "ИТ-директор · Руководитель внедрения и спонсор аудита"
      },
      period: { en: "2021 – 2023", ru: "2021 – 2023" },
      stage: { en: "Validated Production", ru: "Валидированная эксплуатация" },
      metrics: [
        { value: "114 staff", label: { en: "Quality-control specialists covered", ru: "Сотрудников контроля качества в системе" } },
        { value: "74 hrs / day", label: { en: "Manual transcription effort saved", ru: "Человеко-часов в день высвобождено" } },
        { value: "−45% paper", label: { en: "Across 65 controlled document types", ru: "Расхода бумаги по 65 типам документов" } }
      ],
      star: {
        situation: {
          en: "Quality-control laboratories in pharmaceutical manufacturing relied heavily on paper records and manual data transcription between analytical instruments and ERP, creating high administrative load and audit-readiness pressure under international GMP standards.",
          ru: "Лаборатории контроля качества фармпроизводства вели значительную часть записей на бумаге с ручным переносом данных между аналитическим оборудованием и ERP, что создавало высокую трудоёмкость и риски при GMP-аудитах."
        },
        task: {
          en: "Deploy and validate an enterprise LIMS platform integrated directly with laboratory equipment and SAP ERP while passing rigorous GAMP 5 Computerized System Validation (CSV).",
          ru: "Внедрить и валидировать корпоративную LIMS-систему с прямой интеграцией с приборами и SAP ERP в полном соответствии с требованиями GAMP 5 (CSV)."
        },
        action: {
          en: "Led gap analysis, functional specification, SAP ERP integration, and instrument connectivity. Executed full IQ/OQ/PQ qualification protocols and requirements traceability matrices in close alignment with quality assurance and global pharma partner requirements.",
          ru: "Провели анализ разрывов, проектирование, интеграцию с SAP ERP и подключение лабораторных приборов. Выполнили полный цикл квалификации IQ/OQ/PQ и матрицу прослеживаемости требований совместно со службой качества и международными партнёрами."
        },
        result: {
          en: "Brought 114 quality-control employees onto a single validated LabWare LIMS platform, eliminating manual entry across 65 document types, saving an estimated 74 person-hours per day, and reducing paper usage by 45%.",
          ru: "114 сотрудников контроля качества перешли на единую валидированную платформу LabWare LIMS: устранён ручной ввод по 65 типам документов, высвобождено 74 человеко-часа в день, расход бумаги снижен на 45%."
        }
      },
      takeaway: {
        en: "In regulated industries, compliance is not a late-stage checklist — embedding GAMP 5 traceability from day one accelerates approval and strengthens data integrity.",
        ru: "В регулируемых отраслях комплаенс — не финальная галочка, а часть архитектуры: встроенная с первого дня прослеживаемость GAMP 5 ускоряет валидацию и повышает целостность данных."
      },
      boundaries: {
        en: "User scope (114 QC employees) is confirmed in CV records; time and paper savings (74 hrs/day, −45%, 65 document types) derive from internal project documentation.",
        ru: "Охват (114 сотрудников КК) подтверждён в CV; показатели экономии времени и бумаги (74 ч/день, −45%, 65 типов документов) взяты из проектной документации."
      },
      techStack: [
        { name: "LabWare LIMS", role: { en: "Core sample lifecycle, test workflows, and electronic audit trails", ru: "Жизненный цикл проб, методики испытаний и электронный аудит" } },
        { name: "Analytical Instruments", role: { en: "Direct digital capture of measurement results without transcription", ru: "Прямой съём результатов измерений без ручного ввода" } },
        { name: "SAP ERP Integration", role: { en: "Batch release synchronization, inventory status, and production orders", ru: "Синхронизация статусов серий, запасов и производственных заказов" } },
        { name: "GAMP 5 CSV (IQ/OQ/PQ)", role: { en: "Requirements traceability matrix, installation & operational qualification", ru: "Матрица прослеживаемости и протоколы квалификации IQ/OQ/PQ" } }
      ]
    },

    // 4. FEATURED #4 (Opens Applied AI!)
    {
      id: "enterprise-mcp",
      featured: true,
      appliedAi: true,
      aiOrder: 1,
      order: 4,
      year: "2026",
      domainId: "platforms",
      sectors: ["enterprise", "ai"],
      group: { en: "Enterprise Platforms & Data", ru: "Корпоративные платформы и данные" },
      sector: { en: "Large Enterprise · Applied AI", ru: "Крупная компания · ИИ на практике" },
      image: "assets/images/case-enterprise-mcp.jpg?v=9",
      title: {
        en: "Enterprise MCP Platform for Governed AI Access",
        ru: "MCP-платформа для управляемого доступа ИИ к данным"
      },
      shortTitle: { en: "Enterprise MCP", ru: "MCP-платформа" },
      tagline: {
        en: "One authenticated, auditable data-access layer connecting AI tools to enterprise marts and knowledge.",
        ru: "Единый авторизованный и аудируемый слой доступа ИИ-инструментов к витринам данных и базе знаний."
      },
      heroMetric: {
        value: "3",
        unit: { en: "production MCP services · 20 data marts", ru: "MCP-сервиса в эксплуатации · 20 витрин данных" }
      },
      role: {
        en: "Product Owner & Platform Architect",
        ru: "Владелец продукта и архитектор платформы"
      },
      period: { en: "2026", ru: "2026" },
      stage: { en: "Production (3 Resource Servers)", ru: "Промышленная эксплуатация (3 сервера)" },
      metrics: [
        { value: "3 servers", label: { en: "MCP resource servers in production", ru: "MCP resource-сервера в продуктиве" } },
        { value: "20 marts", label: { en: "Approved analytical data marts", ru: "Разрешённых аналитических витрин" } },
        { value: "12K+ docs", label: { en: "Corporate IT instructions accessible", ru: "Корпоративных ИТ-инструкций в доступе" } }
      ],
      star: {
        situation: {
          en: "Business and engineering teams increasingly wanted AI assistants to query sales analytics, operational trackers, and internal IT documentation — but ad-hoc database credentials and uncontrolled connectors created unacceptable security and governance risks.",
          ru: "Бизнес и ИТ-команды хотели подключать ИИ-ассистентов к аналитике продаж, трекеру задач и базе инструкций, однако раздача прямых учётных данных и стихийные коннекторы создавали неприемлемые риски ИБ."
        },
        task: {
          en: "Define and deliver a governed Model Context Protocol (MCP) platform with explicit authentication, scoped read permissions, isolated toolsets, and full request auditing.",
          ru: "Спроектировать и запустить управляемую MCP-платформу с явной аутентификацией, разграничением прав, изолированными наборами инструментов и полным аудитом запросов."
        },
        action: {
          en: "As product owner, specified the access model, security boundaries, and domain tool contracts. Built three production resource servers using FastMCP and Starlette with OAuth/PKCE, JWT, and TOTP controls, exposing 20 approved ClickHouse/Postgres analytical marts, Tracker operational records, and ~12,000 Qdrant-indexed instructions.",
          ru: "В роли владельца продукта определил модель прав, границы изоляции и контракты инструментов. Команда запустила три продуктивных resource-сервера на FastMCP и Starlette с OAuth/PKCE, JWT и TOTP, открыв управляемый доступ к 20 витринам ClickHouse/Postgres, данным Tracker и ~12 000 инструкций в Qdrant."
        },
        result: {
          en: "Three MCP resource servers entered production in 2026, providing a single controlled interface for AI analytics and support workflows while eliminating raw credential sharing and reducing the cost of each new AI integration.",
          ru: "В 2026 году три MCP-сервера выведены в промышленную эксплуатацию: появился единый контролируемый интерфейс для ИИ-аналитики и поддержки без утечки учётных данных и с кратным снижением стоимости новых интеграций."
        }
      },
      takeaway: {
        en: "Enterprise AI scales safely only when data access is treated as platform infrastructure — governed once at the protocol layer instead of re-invented per prompt or app.",
        ru: "Корпоративный ИИ масштабируется безопасно только тогда, когда доступ к данным становится платформенной инфраструктурой с единым контуром прав и аудита."
      },
      boundaries: {
        en: "Production status covers 3 resource servers as documented in August 2026. Fine-grained row/column isolation and legacy 1C proxy access remain staged roadmap items.",
        ru: "Статус эксплуатации подтверждён для 3 resource-серверов на август 2026. Детальная изоляция строк/колонок и прокси-доступ к 1С относятся к следующим этапам."
      },
      techStack: [
        { name: "FastMCP & Starlette", role: { en: "Isolated domain tool servers with strict input/operation contracts", ru: "Изолированные серверы инструментов со строгими контрактами операций" } },
        { name: "OAuth 2.0 / PKCE / JWT / TOTP", role: { en: "Explicit user authentication, scoped tokens, and session controls", ru: "Явная аутентификация, ограниченные токены и контроль сессий" } },
        { name: "ClickHouse & PostgreSQL", role: { en: "20 curated read-only analytical marts and operational service data", ru: "20 утверждённых аналитических витрин и операционные данные" } },
        { name: "Qdrant & Audit Log", role: { en: "12K+ IT instructions retrieval and complete query auditability", ru: "Поиск по 12 тыс. инструкций и сквозной журнал аудита запросов" } }
      ]
    },

    // 5. FEATURED #5
    {
      id: "ai-sdlc",
      featured: true,
      appliedAi: true,
      aiOrder: 2,
      order: 5,
      year: "2026",
      domainId: "platforms",
      sectors: ["enterprise", "ai"],
      group: { en: "Enterprise Platforms & Data", ru: "Корпоративные платформы и данные" },
      sector: { en: "Large Enterprise · Applied AI", ru: "Крупная компания · ИИ на практике" },
      image: "assets/images/case-ai-sdlc.jpg",
      title: {
        en: "Building an Enterprise Web Application with AI Agents",
        ru: "Разработка корпоративной веб-системы с ИИ-агентами"
      },
      shortTitle: { en: "AI SDLC Web App", ru: "Веб-система с ИИ-агентами" },
      tagline: {
        en: "Two core builders took a loyalty-management web system from concept to working customer demo in ~6 months.",
        ru: "Ядро из двух человек довело корпоративную веб-систему управления лояльностью до рабочего демо за ~6 месяцев."
      },
      heroMetric: {
        value: "~6 mo",
        unit: { en: "to working demo · 2 core builders · ~2K USD tokens", ru: "до рабочего демо · 2 человека · ~2 тыс. USD токены" }
      },
      role: {
        en: "Product & Delivery Lead · Hands-on AI Builder",
        ru: "Руководитель продукта и разработки · Hands-on AI Builder"
      },
      period: { en: "2026 (~6 months)", ru: "2026 (~6 месяцев)" },
      stage: { en: "Customer Demo → MVP Testing", ru: "Демо заказчику → Тестирование MVP" },
      metrics: [
        { value: "~6 months", label: { en: "From requirements to customer demo", ru: "От постановки до демо заказчику" } },
        { value: "2 people", label: { en: "Core team + specialist reviews", ru: "Ядро команды + профильные ревью" } },
        { value: "~2,000 USD", label: { en: "Estimated AI token consumption", ru: "Расход на токены за весь период" } }
      ],
      star: {
        situation: {
          en: "Managing loyalty campaign settings, customer rules, and role-based permissions required a dedicated web tool with a clean UI, backend APIs, authentication, and automated tests — without spinning up a full conventional 4–5 person squad.",
          ru: "Для управления настройками и кампаниями программы лояльности требовался полноценный веб-инструмент с интерфейсом, API, правами доступа и автотестами без выделения отдельной классической продуктовой команды."
        },
        task: {
          en: "Build the system and establish a repeatable AI-assisted software delivery process where AI agents accelerate every phase, with Alexey and one developer forming the core team and domain specialists joining for reviews and infrastructure.",
          ru: "Создать систему и выстроить воспроизводимый процесс AI SDLC, в котором ИИ-агенты ускоряют каждый этап: ядро команды — Алексей и один разработчик, профильные инженеры подключаются на инфраструктуру и ревью."
        },
        action: {
          en: "Adopted an agentic IDE workflow across interface design, React frontend engineering, ASP.NET Core APIs, SQL Server integration, authorization setup, and automated test authoring. Every change went through Git review and permission verification on a staging environment.",
          ru: "Перешли на IDE с ИИ-агентами для проектирования интерфейса, разработки React-фронтенда и API на ASP.NET Core, интеграции авторизации и подготовки автотестов. Все изменения проверялись в Git, а права доступа отлаживались на тестовом стенде."
        },
        result: {
          en: "In roughly six months, the two-person core delivered a working enterprise web application and demonstrated it to the business stakeholder, transitioning directly into MVP bug-fixing and acceptance testing with ~2,000 USD in total token spend.",
          ru: "Примерно за шесть месяцев ядро из двух человек создало и показало заказчику рабочую веб-систему, перейдя к тестированию и доводке MVP при суммарном расходе на токены около 2 000 USD."
        }
      },
      takeaway: {
        en: "AI agents compress full-stack delivery dramatically when paired with disciplined engineering guardrails — clear architecture, Git code reviews, staging permission checks, and automated tests.",
        ru: "ИИ-агенты кратно сжимают цикл разработки при условии жёсткой инженерной дисциплины: чёткая архитектура, ревью в Git, проверка прав на стенде и автотесты."
      },
      boundaries: {
        en: "Core timeline (~6 months), team size (2 core + specialist support), and token spend (~2,000 USD) are operational records. Hypothetical 4-FTE benchmark comparisons (~72,000 USD) are kept separate from confirmed net savings.",
        ru: "Срок (~6 месяцев), состав ядра (2 человека + ревью специалистов) и расход на токены (~2 000 USD) подтверждены. Условный бенчмарк ФОТ классической команды (~72 000 USD) отделён от чистой экономии."
      },
      techStack: [
        { name: "Agentic IDE (Claude / Codex)", role: { en: "UI prototyping, full-stack code generation, refactoring, and test authoring", ru: "Проектирование UI, генерация кода, рефакторинг и автотесты" } },
        { name: "React + TypeScript", role: { en: "Campaign administration UI, role views, and interactive workflows", ru: "Веб-интерфейс управления кампаниями и ролевым доступом" } },
        { name: "ASP.NET Core & SQL Server", role: { en: "Enterprise REST APIs, authorization rules, and loyalty data persistence", ru: "Корпоративные API, контур авторизации и хранение данных" } },
        { name: "Git Review & Staging QA", role: { en: "Human code review, RBAC validation, and automated regression checks", ru: "Код-ревью, проверка прав на стенде и автотестирование" } }
      ]
    },

    // 6. FEATURED #6
    {
      id: "legal-ai",
      featured: true,
      appliedAi: true,
      aiOrder: 3,
      order: 6,
      year: "2025–2026",
      domainId: "regulated",
      sectors: ["enterprise", "ai"],
      group: { en: "Regulated Operations", ru: "Регулируемые операции" },
      sector: { en: "Large Enterprise · Applied AI", ru: "Крупная компания · ИИ на практике" },
      image: "assets/images/case-legal-ai.jpg",
      title: {
        en: "AI for Legal Operations",
        ru: "ИИ для юридических операций"
      },
      shortTitle: { en: "Legal AI", ru: "ИИ для юристов" },
      tagline: {
        en: "Automated intake, classification, and draft preparation for contracts, claims, and regulatory requests.",
        ru: "Автоматический первичный разбор, классификация и черновики по договорам, претензиям и запросам."
      },
      heroMetric: {
        value: "7–10 min",
        unit: { en: "per claim (down from 25–30 min) · 30–40 hrs/mo", ru: "на претензию вместо 25–30 мин · 30–40 ч/мес" }
      },
      role: {
        en: "IT Director · AI Initiative Sponsor",
        ru: "ИТ-директор · Спонсор AI-инициативы"
      },
      period: { en: "2025 – 2026", ru: "2025 – 2026" },
      stage: { en: "Handed Over to Legal Team", ru: "Передано юридической команде" },
      metrics: [
        { value: "7–10 min", label: { en: "Claim intake (vs. 25–30 min prior)", ru: "Разбор претензии (ранее 25–30 мин)" } },
        { value: "30–40 hrs/mo", label: { en: "Measured time freed in claims flow", ru: "Высвобождённого времени в месяц" } },
        { value: "3 doc flows", label: { en: "Contracts, claims & regulatory requests", ru: "Договоры, претензии и госзапросы" } }
      ],
      star: {
        situation: {
          en: "Corporate lawyers spent substantial time manually copying metadata from incoming documents into case-management systems, drafting standard responses, and performing repetitive first-pass contract checks.",
          ru: "Корпоративные юристы тратили значительное время на ручной перенос реквизитов из входящих документов в дела, подготовку типовых ответов и первичный разбор договоров."
        },
        task: {
          en: "Reduce manual document intake overhead and pre-assemble structured case materials while keeping full legal judgement and sign-off strictly with the lawyer.",
          ru: "Сократить ручную рутину при приёме и первичном анализе документов, сохранив полную юридическую ответственность и принятие решения за специалистом."
        },
        action: {
          en: "Built an automated intake workflow with document classification, data masking, and LLM-assisted drafting integrated with the legal case system. Incoming items are routed by type to return either a marked-up contract summary, a pre-filled claim case with draft reply, or a structured regulatory request file.",
          ru: "Создали единый контур приёма документов с классификацией, маскировкой чувствительных данных, LLM-анализом и интеграцией с системой ведения дел. Входящий документ автоматически превращается в договор с замечаниями, карточку претензии с черновиком ответа или структурированное дело по госзапросу."
        },
        result: {
          en: "In the 2025 annual report, the initial claims workflow cut handling time from 25–30 minutes down to 7–10 minutes per claim, freeing 30–40 lawyer hours per month. In October 2026, the expanded suite covering contracts and regulatory requests was handed over to the legal team.",
          ru: "По годовому отчёту 2025 года в первом претензионном сценарии обработка сократилась с 25–30 до 7–10 минут, высвободив 30–40 часов в месяц. В октябре 2026 года юристам передан расширенный инструмент для договоров, претензий и запросов госорганов."
        }
      },
      takeaway: {
        en: "High-trust professional teams adopt AI fastest when the tool removes administrative friction and prepares evidence — never pretending to replace professional sign-off.",
        ru: "Профессиональные команды с высокой ценой ошибки быстрее всего принимают ИИ, когда инструмент убирает рутину подготовки и подсвечивает риски, не подменяя решение эксперта."
      },
      boundaries: {
        en: "Time-reduction metrics (25–30 → 7–10 min, 30–40 hrs/month) are documented specifically for the 2025 claims scenario; contract review and regulatory request flows were handed over in October 2026.",
        ru: "Замеры ускорения (25–30 → 7–10 мин, 30–40 ч/мес) относятся строго к претензионному сценарию по отчёту 2025 года. Сценарии договоров и госзапросов переданы в октябре 2026 года."
      },
      techStack: [
        { name: "Document Classifier & LLM", role: { en: "Detects document type, extracts key terms, flags risks, drafts replies", ru: "Определение типа документа, извлечение реквизитов, замечания и черновики" } },
        { name: "Data Masking Layer", role: { en: "Sanitises sensitive entities before model inference", ru: "Маскировка чувствительных данных до обработки моделью" } },
        { name: "Case System Integration", role: { en: "Creates structured case records automatically in legal tracker", ru: "Автоматическое создание структурированных карточек дел" } },
        { name: "Human-in-the-Loop Review", role: { en: "Lawyer inspects highlighted clauses and approves final response", ru: "Финальная проверка правок и утверждение ответа юристом" } }
      ]
    },

    // 7. CATALOG FULL CASE #7
    {
      id: "retail-pos",
      featured: false,
      appliedAi: false,
      order: 7,
      year: "2024–2025",
      domainId: "products",
      sectors: ["enterprise"],
      group: { en: "New Products & Markets", ru: "Новые продукты и рынки" },
      sector: { en: "International Retail · MENA & CIS", ru: "Международный ритейл · MENA и СНГ" },
      image: null,
      title: {
        en: "International Retail POS Platform",
        ru: "Международная кассовая платформа"
      },
      shortTitle: { en: "Retail POS Platform", ru: "Кассовая платформа" },
      tagline: {
        en: "Reusable multi-jurisdiction checkout platform adapted to local payments, Tax Free, and accounting across MENA and CIS.",
        ru: "Воспроизводимый кассовый контур для запуска бутиков в нескольких юрисдикциях с локальными платежами, Tax Free и учётом."
      },
      heroMetric: {
        value: "10+",
        unit: { en: "payment methods · multi-country launch template", ru: "платёжных интеграций · шаблон международных запусков" }
      },
      role: {
        en: "IT Director · Delivery & Rollout Owner",
        ru: "ИТ-директор · Руководитель разработки и тиражирования"
      },
      period: { en: "2024 – 2025", ru: "2024 – 2025" },
      stage: { en: "Production across multiple jurisdictions", ru: "Промышленная эксплуатация в нескольких странах" },
      metrics: [
        { value: "10+ gateways", label: { en: "Local payment & acquiring integrations", ru: "Локальных платёжных и эквайринговых интеграций" } },
        { value: "Multi-market", label: { en: "MENA & CIS jurisdictions launched", ru: "Запуски в юрисдикциях MENA и СНГ" } },
        { value: "Kafka-synced", label: { en: "Unified event exchange with ERP/CRM", ru: "Единый событийный обмен с ERP и CRM" } }
      ],
      star: {
        situation: {
          en: "Rapid international boutique expansion across MENA and CIS required modern point-of-sale checkout that could adapt quickly to country-specific fiscal receipts, Tax Free rules, mall sales reporting, and local acquiring banks without building a bespoke POS for every opening.",
          ru: "Международное расширение бутиковой сети в MENA и СНГ требовало современной кассовой платформы, способной быстро адаптироваться под локальные чеки, Tax Free, отчётность ТЦ и эквайринг без разработки с нуля для каждого открытия."
        },
        task: {
          en: "Build and scale a reusable web POS platform with modular payment, accounting, and compliance adapters so every new country launch follows a repeatable playbook.",
          ru: "Создать и масштабировать единую Web POS-платформу с модульными адаптерами под локальные платежи, учёт и фискальные требования для повторяемых запусков."
        },
        action: {
          en: "Launched the first international web POS contour in Dubai (integrating local accounting, inventory, acquiring, mall sales reporting, and Tax Free), then rolled out localised configurations across additional CIS and MENA markets connected via Kafka.",
          ru: "Запустили первый зарубежный контур Web POS в Дубае (локальный учёт, склад, эквайринг, передача продаж в ТЦ и Tax Free), а затем масштабировали локализованные конфигурации на рынки СНГ и MENA с подключением к шине Kafka."
        },
        result: {
          en: "Replaced one-off store builds with a standardised international POS template integrating 10+ payment methods, cutting launch risk and establishing a unified retail platform across markets.",
          ru: "Заменили разовые кастомные запуски воспроизводимым международным шаблоном кассы с 10+ платёжными интеграциями, снизив риски и сроки открытия новых точек."
        }
      },
      takeaway: {
        en: "Separating the core checkout platform from country-specific fiscal and payment adapters turns international retail expansion from an IT bottleneck into a predictable rollout checklist.",
        ru: "Разделение единого ядра кассы и страновых платёжно-фискальных адаптеров превращает международные открытия из ИТ-риска в предсказуемый чек-лист."
      },
      boundaries: {
        en: "Acquirer names and internal boutique turnover breakdowns are generalised for public presentation.",
        ru: "Названия банков-эквайеров и внутренние обороты конкретных бутиков обобщены для публичной версии."
      },
      techStack: [
        { name: "Web POS Core", role: { en: "Unified boutique checkout UI, promotions, and customer lookup", ru: "Единый веб-интерфейс кассы, скидок и клиентских сценариев" } },
        { name: "Payment & Tax Free Adapters", role: { en: "10+ local acquiring gateways, fiscal receipts, and mall feeds", ru: "10+ платёжных шлюзов, локальные чеки, Tax Free и отчётность ТЦ" } },
        { name: "1C Local Accounting & Stock", role: { en: "Country-specific inventory, staff, and statutory bookkeeping", ru: "Локальный товарный, кадровый и бухгалтерский учёт" } },
        { name: "Kafka Integration Layer", role: { en: "Standardised event streaming to central ERP, loyalty, and BI", ru: "Потоковая синхронизация продаж с центральной ERP, ПЛ и BI" } }
      ]
    },

    // 8. CATALOG FULL CASE #8 (Reference 2 Project!)
    {
      id: "drug-serialization",
      featured: false,
      appliedAi: false,
      order: 8,
      year: "2019",
      domainId: "regulated",
      sectors: ["pharma"],
      group: { en: "Regulated Operations", ru: "Регулируемые операции" },
      sector: { en: "Pharmaceuticals · Track & Trace", ru: "Фармацевтика · Маркировка" },
      image: null,
      title: {
        en: "Launching Drug Serialization in Production",
        ru: "Запуск маркировки лекарств в производстве"
      },
      shortTitle: { en: "Drug Serialization", ru: "Маркировка лекарств" },
      tagline: {
        en: "Tracking medicines end-to-end from packaging lines through SAP ERP, 1C, and TraceLink into national monitoring.",
        ru: "Сквозная прослеживаемость от упаковочных линий через SAP ERP, 1С и TraceLink до системы мониторинга МДЛП."
      },
      heroMetric: {
        value: "1,664",
        unit: { en: "packs in the first commercial batch (2019)", ru: "упаковки в первой коммерческой партии (2019)" }
      },
      role: {
        en: "IT Director · Integration & Regulatory Delivery Lead",
        ru: "ИТ-директор · Руководитель интеграции и запуска"
      },
      period: { en: "2019 – 2021", ru: "2019 – 2021" },
      stage: { en: "Industrial Production", ru: "Промышленная эксплуатация" },
      metrics: [
        { value: "1,664 packs", label: { en: "First marked commercial batch (2019)", ru: "Первая маркированная коммерческая партия (2019)" } },
        { value: "30M+ packs", label: { en: "Annual manufacturing scale context (2021)", ru: "Годовой масштаб выпуска компании (2021)" } },
        { value: "5 systems", label: { en: "Lines, SAP ERP, 1C, TraceLink & MDLP", ru: "Линии, SAP ERP, 1С, TraceLink и МДЛП" } }
      ],
      star: {
        situation: {
          en: "Mandatory national pharmaceutical serialization required every individual medicine pack to carry a unique cryptographic DataMatrix code tracked continuously from packaging lines and warehouse aggregation to national regulatory reporting.",
          ru: "Обязательная маркировка лекарств требовала присвоения каждой упаковке криптографического кода DataMatrix и непрерывной передачи событий от упаковочных линий и склада в национальную систему мониторинга (МДЛП)."
        },
        task: {
          en: "Integrate shop-floor packaging lines, warehouse scanning, ERP/accounting systems, and global serialization infrastructure in time for commercial release without halting production.",
          ru: "Связать производственные линии, складской учёт, ERP и платформу прослеживаемости для выпуска коммерческих партий без остановки производства."
        },
        action: {
          en: "Orchestrated end-to-end data exchange across packaging lines, warehouse operations, SAP ERP, 1C, TraceLink, and the national MDLP monitoring contour — linking production orders directly to pack serialization codes and shipment events.",
          ru: "Выстроили сквозной обмен между упаковочными линиями, складом, SAP ERP, 1С, TraceLink и продуктивным контуром МДЛП, связав производственный заказ с кодами на упаковках и регуляторными событиями отгрузки."
        },
        result: {
          en: "In 2019, the manufacturer released its first serialized commercial batch (1,664 packs) with verified reporting into the production monitoring contour, establishing the operational foundation for a plant producing over 30 million packs annually by 2021.",
          ru: "В 2019 году выпущена первая маркированная коммерческая партия из 1 664 упаковок с передачей данных в продуктивный контур мониторинга, что заложило основу для производства масштабом свыше 30 млн упаковок в год (по итогам 2021 года)."
        }
      },
      takeaway: {
        en: "Regulatory serialization succeeds when shop-floor hardware, ERP orders, and compliance reporting share one unambiguous event model rather than manual reconciliation bridges.",
        ru: "Регуляторная маркировка работает стабильно только тогда, когда линии, ERP-заказы и отчётность объединены единой событийной моделью без ручных перекладок."
      },
      boundaries: {
        en: "First batch size (1,664 packs, 2019) and company production scale (30M+ packs, 2021) are based on published company press releases and public industry conference materials.",
        ru: "Объём первой партии (1 664 упаковки, 2019) и масштаб выпуска компании (30+ млн упаковок, 2021) подтверждены публичными пресс-релизами и материалами отраслевых конференций."
      },
      techStack: [
        { name: "Packaging Lines & Aggregation", role: { en: "High-speed DataMatrix printing, optical verification, and box aggregation", ru: "Печать DataMatrix, оптическая верификация и агрегация коробов" } },
        { name: "SAP ERP & 1C", role: { en: "Production orders, batch management, warehouse & commercial movements", ru: "Производственные заказы, партии, склад и коммерческий учёт" } },
        { name: "TraceLink Platform", role: { en: "Global serialization code management and partner compliance exchange", ru: "Управление кодами сериализации и обмен с фармпартнёрами" } },
        { name: "National MDLP Contour", role: { en: "Production regulatory event reporting from factory to market", ru: "Продуктивная передача регуляторных событий от завода до рынка" } }
      ]
    },

    // 9. CATALOG FULL CASE #9 (Applied AI #5)
    {
      id: "meanch-ai",
      featured: false,
      appliedAi: true,
      aiOrder: 5,
      order: 9,
      year: "2023",
      domainId: "products",
      sectors: ["startup", "ai"],
      group: { en: "New Products & Markets", ru: "Новые продукты и рынки" },
      sector: { en: "AI Startup · Enterprise Search", ru: "AI-стартап · Корпоративный поиск" },
      image: null,
      title: {
        en: "Meanch AI · Enterprise Search",
        ru: "Meanch AI · Поиск по корпоративной документации"
      },
      shortTitle: { en: "Meanch AI", ru: "Meanch AI" },
      tagline: {
        en: "Hybrid full-text and BERT semantic search locating exact answers across dense corporate document archives.",
        ru: "Гибридный полнотекстовый и семантический поиск на базе BERT для быстрого нахождения нужных фрагментов в документах."
      },
      heroMetric: {
        value: "~25K",
        unit: { en: "pages piloted · Registered software #2023660092", ru: "страниц в пилоте · Свидетельство ПО № 2023660092" }
      },
      role: {
        en: "Co-Author & Technology Leader (Startup)",
        ru: "Соавтор продукта и технологический лидер (стартап)"
      },
      period: { en: "2022 – 2023", ru: "2022 – 2023" },
      stage: { en: "Registered Software & Enterprise Pilot", ru: "Регистрация ПО и корпоративный пилот" },
      metrics: [
        { value: "#2023660092", label: { en: "Official software registration (2023)", ru: "Свидетельство о регистрации ПО (2023)" } },
        { value: "~2,000 docs", label: { en: "Enterprise pilot corpus (~25,000 pages)", ru: "Документов в пилоте (~25 000 страниц)" } },
        { value: "Hybrid NLP", label: { en: "Full-text + BERT semantic passage retrieval", ru: "Полнотекстовый + семантический поиск BERT" } }
      ],
      star: {
        situation: {
          en: "Employees in large regulated organisations struggled to locate exact clauses, procedures, and instructions buried inside thousands of PDFs, SOPs, and scanned policies using basic filename or keyword search.",
          ru: "Сотрудники крупных компаний тратили много времени на поиск конкретных пунктов, регламентов и инструкций в тысячах PDF-файлов и СОПов, где обычный поиск по именам файлов не работал."
        },
        task: {
          en: "Create a single enterprise search interface capable of understanding natural-language questions and surfacing the exact relevant document passage with source citations.",
          ru: "Создать единый поисковый интерфейс, понимающий запросы на естественном языке и возвращающий точный фрагмент документа со ссылкой на источник."
        },
        action: {
          en: "Combined classic full-text retrieval with BERT-based semantic indexing and passage ranking, building ingestion pipelines for corporate document repositories and running an enterprise pilot across ~2,000 documents (~25,000 pages).",
          ru: "Объединили полнотекстовый поиск с семантической индексацией и ранжированием фрагментов на базе BERT, выстроили конвейер загрузки корпоративных документов и провели пилот на корпусе около 2 000 документов (~25 000 страниц)."
        },
        result: {
          en: "Delivered a working corporate AI search product, validated passage retrieval on real enterprise documentation, and officially registered the software in 2023 (Certificate #2023660092, Alexey listed as co-author).",
          ru: "Создали рабочий корпоративный AI-поисковик, проверили точность выдачи фрагментов в пилоте и оформили государственную регистрацию программы в 2023 году (свидетельство № 2023660092, Алексей в числе соавторов)."
        }
      },
      takeaway: {
        en: "Combining deterministic full-text matching with semantic embeddings solves enterprise search far more reliably than either approach alone — especially for regulatory acronyms and exact IDs.",
        ru: "Гибрид точного полнотекстового поиска и семантики решает корпоративные задачи намного надёжнее каждого метода по отдельности, особенно при поиске кодов, терминов и регламентов."
      },
      boundaries: {
        en: "Software registration (#2023660092, 2023) is documented by official certificate; pilot corpus size (~2,000 documents / ~25,000 pages) comes from project pilot materials.",
        ru: "Регистрация ПО (№ 2023660092, 2023) подтверждена свидетельством; масштаб пилотного корпуса (~2 000 документов / ~25 000 страниц) приведён по материалам пилота."
      },
      techStack: [
        { name: "BERT Semantic Embeddings", role: { en: "Captures meaning and paraphrases across Russian/English technical text", ru: "Понимание смысла и перефразировок в корпоративных документах" } },
        { name: "Full-Text Search Index", role: { en: "Exact matching for SOP codes, product SKUs, and legal references", ru: "Точный поиск по номерам СОП, артикулам и ссылкам" } },
        { name: "Document Ingestion Pipeline", role: { en: "Parsing, chunking, and source-page linking for ~25K pages", ru: "Разбор, сегментация и привязка фрагментов к страницам" } },
        { name: "Search & QA Web UI", role: { en: "Single query bar returning ranked passages with document previews", ru: "Единый интерфейс с ранжированными фрагментами и источниками" } }
      ]
    },

    // 10. CATALOG FULL CASE #10
    {
      id: "immunify",
      featured: false,
      appliedAi: false,
      order: 10,
      year: "2020–2021",
      domainId: "products",
      sectors: ["pharma", "startup"],
      group: { en: "New Products & Markets", ru: "Новые продукты и рынки" },
      sector: { en: "Healthtech Startup · CIO", ru: "Стартап в здравоохранении · CIO" },
      image: null,
      title: {
        en: "Immunify · Digital Vaccination Planning",
        ru: "Immunify · Цифровое планирование вакцинации"
      },
      shortTitle: { en: "Immunify", ru: "Immunify" },
      tagline: {
        en: "A web beta for vaccination planning and clinic discovery, offered pilot support through the BioMedTech accelerator.",
        ru: "Веб-бета для планирования вакцинации и поиска клиник с предложением поддержки пилота в треке BioMedTech."
      },
      heroMetric: {
        value: "~14K USD",
        unit: { en: "pilot support offer · BioMedTech accelerator", ru: "лимит поддержки пилота · акселератор BioMedTech" }
      },
      role: {
        en: "CIO (Healthtech Startup)",
        ru: "CIO (стартап в цифровом здравоохранении)"
      },
      period: { en: "2020 – 2021", ru: "2020 – 2021" },
      stage: { en: "Web Beta · Accelerator Pilot Offer", ru: "Веб-бета · Предложение пилота" },
      metrics: [
        { value: "~14K USD", label: { en: "Offered pilot support cap (2020 FX)", ru: "Лимит предложенной поддержки пилота" } },
        { value: "Web Beta", label: { en: "Patient calendar & clinic discovery", ru: "Календарь прививок и поиск клиник" } },
        { value: "BioMedTech", label: { en: "Accelerator Demo Day recognition", ru: "Признание на Demo Day акселератора" } }
      ],
      star: {
        situation: {
          en: "Patients and families lacked a simple digital way to track personalised vaccination schedules, understand age/clinical recommendations, and find nearby clinics with available vaccines.",
          ru: "Пациентам и семьям не хватало удобного цифрового сервиса для ведения персонального календаря прививок и поиска клиник с нужной вакциной."
        },
        task: {
          en: "As startup CIO, shape the product architecture, bring the service to a testable web beta, and prepare pilot scenarios with clinics and healthcare accelerators.",
          ru: "В роли CIO стартапа сформировать архитектуру продукта, довести сервис до рабочей веб-беты и подготовить сценарии пилотов с клиниками и акселератором."
        },
        action: {
          en: "Designed core user journeys for vaccination calendar management, clinic search, and appointment booking; coordinated web-beta delivery, unit-economics requirements, and accelerator pitch presentation at BioMedTech Demo Day.",
          ru: "Спроектировали ключевые сценарии календаря прививок, поиска клиник и записи; организовали выпуск веб-беты, проработку юнит-экономики и защиту проекта на Demo Day BioMedTech."
        },
        result: {
          en: "Delivered a working web beta and earned recognition in the BioMedTech accelerator track, receiving an offer of pilot support capped at the equivalent of ~14,000 USD.",
          ru: "Запустили рабочую веб-бету и получили признание в треке BioMedTech с предложением поддержки пилота с лимитом, эквивалентным примерно 14 тыс. USD."
        }
      },
      takeaway: {
        en: "Early-stage healthtech products earn partner trust by showing a clear clinical workflow and realistic pilot scope rather than over-engineering before clinic validation.",
        ru: "В цифровом здравоохранении доверие партнёров на ранней стадии строится вокруг понятного клинического сценария и реалистичного пилота, а не избыточной разработки до проверки гипотез."
      },
      boundaries: {
        en: "Product stage is explicitly marked as Web Beta / pilot preparation. Support cap (~14,000 USD) is converted using 2020 annual average FX rates per project guidelines.",
        ru: "Стадия продукта явно указана как веб-бета и подготовка пилотов. Эквивалент поддержки (~14 тыс. USD) рассчитан по среднегодовому курсу 2020 года."
      },
      techStack: [
        { name: "Vaccination Schedule Engine", role: { en: "Personalised timeline logic based on age and clinical guidelines", ru: "Логика персонального календаря прививок по рекомендациям" } },
        { name: "Web Beta Application", role: { en: "Patient onboarding, vaccination record, and clinic discovery UI", ru: "Веб-интерфейс пациента, карта прививок и подбор клиник" } },
        { name: "Clinic & Booking Workflows", role: { en: "Pilot integration scenarios for partner medical clinics", ru: "Пилотные сценарии записи и обмена с медицинскими клиниками" } },
        { name: "Bot & Notification Prototypes", role: { en: "Automated reminder concepts for upcoming vaccination windows", ru: "Прототипы напоминаний о сроках вакцинации" } }
      ]
    },

    // 11. CATALOG FULL CASE #11
    {
      id: "track-trace",
      featured: false,
      appliedAi: false,
      order: 11,
      year: "2022–2023",
      domainId: "growth",
      sectors: ["pharma"],
      group: { en: "Growth & Margin", ru: "Рост и маржа" },
      sector: { en: "Pharmaceuticals · Commercial SaaS", ru: "Фармацевтика · Коммерческий SaaS" },
      image: null,
      title: {
        en: "Track & Trace Analytics SaaS",
        ru: "SaaS для аналитики маркировки лекарств"
      },
      shortTitle: { en: "Track & Trace SaaS", ru: "Track & Trace SaaS" },
      tagline: {
        en: "Turning regulatory serialization data into a revenue-generating regional inventory and withdrawal analytics service.",
        ru: "Превращение регуляторных данных маркировки в доходный аналитический SaaS-сервис для фармпартнёров."
      },
      heroMetric: {
        value: "50K USD",
        unit: { en: "new commercial revenue from regulatory data", ru: "новой выручки на данных маркировки" }
      },
      role: {
        en: "IT Director · Product Launcher & Owner",
        ru: "ИТ-директор · Инициатор и владелец продукта"
      },
      period: { en: "2022 – 2023", ru: "2022 – 2023" },
      stage: { en: "Commercial Production Service", ru: "Коммерческая промышленная эксплуатация" },
      metrics: [
        { value: "50K USD", label: { en: "Direct new SaaS revenue generated", ru: "Новой коммерческой выручки сервиса" } },
        { value: "Azure + BI", label: { en: "Cloud DWH & Power BI partner portals", ru: "Облачное DWH и витрины Power BI" } },
        { value: "Global B2B", label: { en: "Adopted by global pharma partners", ru: "Используется международными фармпартнёрами" } }
      ],
      star: {
        situation: {
          en: "Mandatory drug serialization generated rich real-time market movement data, yet most manufacturers treated it strictly as a compliance cost center — while international contract-manufacturing partners lacked clear visibility into regional stocks and withdrawal dynamics.",
          ru: "Обязательная маркировка лекарств накапливала ценные данные о движении препаратов на рынке, но обычно воспринималась только как регуляторная затрата — при этом международным партнёрам по контрактному производству не хватало прозрачности по региональным остаткам и выбытию."
        },
        task: {
          en: "Package serialization data into a commercial B2B analytics SaaS product that contract-manufacturing partners would subscribe to for market visibility.",
          ru: "Упаковать данные маркировки в коммерческий аналитический B2B SaaS-сервис для партнёров по контрактному производству."
        },
        action: {
          en: "Built an automated ingestion pipeline from national serialization (MDLP) feeds into a Microsoft Azure data warehouse and launched interactive Power BI partner dashboards covering regional stock balances, sell-out trends, and withdrawal reasons.",
          ru: "Выстроили загрузку данных МДЛП в облачное хранилище Microsoft Azure и запустили интерактивные партнёрские дашборды в Power BI с картой региональных остатков, динамикой и причинами выбытия препаратов."
        },
        result: {
          en: "The analytics SaaS entered industrial production, was adopted by major global pharmaceutical contract partners, and generated 50,000 USD in new direct revenue — turning an IT compliance obligation into a profit-contributing service.",
          ru: "Сервис принят в промышленную эксплуатацию, используется крупными международными фармацевтическими партнёрами и принёс 50 тыс. USD новой выручки, превратив комплаенс-затраты ИТ в коммерческий продукт."
        }
      },
      takeaway: {
        en: "An IT organisation shifts from cost center to strategic partner the moment it monetises operational data assets that compliance already requires collecting.",
        ru: "ИТ-функция переходит из центра затрат в бизнес-партнёра, когда начинает создавать коммерческую ценность на данных, которые компания всё равно обязана собирать по закону."
      },
      boundaries: {
        en: "Global partner names are generalised pending disclosure approval; commercial production status and 50K USD revenue are documented in IT strategy outcomes.",
        ru: "Названия конкретных глобальных партнёров обобщены до согласования публикации; промышленная эксплуатация и выручка 50 тыс. USD подтверждены в итогах ИТ-стратегии."
      },
      techStack: [
        { name: "MDLP Serialization Feeds", role: { en: "Pack-level circulation, regional stocks, and pharmacy withdrawal events", ru: "Данные о движении упаковок, остатках и выбытии в регионах" } },
        { name: "Microsoft Azure DWH", role: { en: "Automated cloud ETL, historical aggregation, and partner isolation", ru: "Облачное хранилище, агрегация и изоляция данных партнёров" } },
        { name: "Power BI Dashboards", role: { en: "Interactive regional heatmaps, sell-out velocity, and trend drilldowns", ru: "Интерактивные карты остатков, динамика и причины выбытия" } },
        { name: "B2B Access Controls", role: { en: "Scoped multi-partner reporting views per contract portfolio", ru: "Разграниченный доступ партнёров к своим портфелям препаратов" } }
      ]
    },

    // 12. CATALOG FULL CASE #12 (Utilities)
    {
      id: "digital-water",
      featured: false,
      appliedAi: false,
      order: 12,
      year: "2015–2018",
      domainId: "regulated",
      sectors: ["utilities"],
      group: { en: "Regulated Operations", ru: "Регулируемые операции" },
      sector: { en: "Utilities · Asset Infrastructure", ru: "ЖКХ · Инфраструктурные активы" },
      image: null,
      title: {
        en: "Digital Water Utility",
        ru: "Цифровой водоканал"
      },
      shortTitle: { en: "Digital Water Utility", ru: "Цифровой водоканал" },
      tagline: {
        en: "Combining hydraulic network modelling with field telemetry to modernise municipal water utility dispatch.",
        ru: "Объединение гидравлической модели сетей и телеизмерений для диспетчерского управления водоканалом."
      },
      heroMetric: {
        value: "1,184",
        unit: { en: "network assets modelled · 20 telemetry sites", ru: "объекта в гидравлической модели · 20 узлов телеметрии" }
      },
      role: {
        en: "IT Products Head · Programme Coordinator",
        ru: "Руководитель ИТ-продуктов · Координатор программы"
      },
      period: { en: "2015 – 2018", ru: "2015 – 2018" },
      stage: { en: "Concession Programme Delivered", ru: "Реализовано в рамках концессии" },
      metrics: [
        { value: "1,184 assets", label: { en: "Infrastructure objects in hydraulic model", ru: "Объектов инфраструктуры в гидравлической модели" } },
        { value: "20 sites", label: { en: "Key network nodes connected to telemetry", ru: "Ключевых объектов подключены к телеметрии" } },
        { value: "Dispatch", label: { en: "Unified operational visibility for crews", ru: "Единая картина сети для диспетчерской" } }
      ],
      star: {
        situation: {
          en: "Municipal water utility concessions operated vast distributed pipe networks with fragmented engineering schematics and limited real-time pressure/flow visibility, complicating incident response and capital planning.",
          ru: "Концессионные водоканалы управляли протяжёнными распределёнными сетями с разрозненными схемами и нехваткой оперативных данных о давлении и расходах, что затрудняло диспетчеризацию и планирование ремонтов."
        },
        task: {
          en: "Align concession stakeholders, technical requirements, and programme financing to unite hydraulic modelling with live telemetry for dispatch operations.",
          ru: "Согласовать требования участников концессии, архитектуру и финансирование для объединения гидравлического моделирования и телеизмерений в работе диспетчерской."
        },
        action: {
          en: "Coordinated engineering vendors, concession operators, and software teams to establish a four-stage digital contour: network asset inventory → live field telemetry → hydraulic simulation model → dispatch decision workflows.",
          ru: "Скоординировали подрядчиков, операторов концессии и команды разработки, выстроив четырёхзвенный контур: паспортизация объектов → полевые телеизмерения → гидравлическая модель → диспетчеризация."
        },
        result: {
          en: "Per the 2015 public concession report, the hydraulic model encompassed 1,184 infrastructure assets with 20 critical sites connected to live telemetry, establishing a repeatable digital-utility blueprint across concession companies.",
          ru: "По публичному отчёту концессии за 2015 год гидравлическая модель охватила 1 184 объекта, к телеизмерениям подключено 20 ключевых узлов, сформировав основу для тиражирования цифровых решений в ЖКХ."
        }
      },
      takeaway: {
        en: "Large infrastructure transformations hinge as much on aligning multi-party governance and funding milestones as on the underlying telemetry and modelling stack.",
        ru: "В масштабных инфраструктурных программах согласование требований и финансирования между всеми участниками так же критично, как и сама технологическая платформа."
      },
      boundaries: {
        en: "Asset count (1,184) and connected telemetry sites (20) are cited directly from the 2015 public concession report.",
        ru: "Число объектов модели (1 184) и подключённых узлов телеметрии (20) приведены строго по публичному отчёту концессии за 2015 год."
      },
      techStack: [
        { name: "Network Asset Registry", role: { en: "Structured digital inventory of 1,184 water utility facilities", ru: "Структурированный цифровой реестр 1 184 объектов сети" } },
        { name: "IIoT / Field Telemetry", role: { en: "Automated pressure and flow signals from 20 key sites", ru: "Передача показаний давления и расхода с 20 ключевых точек" } },
        { name: "Hydraulic Model", role: { en: "Network balance simulation and anomaly detection", ru: "Моделирование гидравлических режимов и поиск отклонений" } },
        { name: "Dispatch Operations UI", role: { en: "Operational monitoring and incident coordination for crews", ru: "Оперативный контроль состояния и координация бригад" } }
      ]
    },

    // 13. CATALOG FULL CASE #13 (Utilities)
    {
      id: "mobile-inspections",
      featured: false,
      appliedAi: false,
      order: 13,
      year: "2017–2018",
      domainId: "regulated",
      sectors: ["utilities"],
      group: { en: "Regulated Operations", ru: "Регулируемые операции" },
      sector: { en: "Utilities · Mobile Field Product", ru: "ЖКХ · Мобильный продукт" },
      image: null,
      title: {
        en: "Mobile Field Inspections",
        ru: "Мобильный контролёр"
      },
      shortTitle: { en: "Mobile Inspections", ru: "Мобильный контролёр" },
      tagline: {
        en: "Connecting field inspection routes, meter readings, and photo evidence directly into utility billing.",
        ru: "Выездные обследования, показания приборов и фотофиксация в прямой связке с биллинговой системой."
      },
      heroMetric: {
        value: "100%",
        unit: { en: "corporate subscribers inspected in 1 year · same team", ru: "абонентов-юрлиц обследовано за год прежним штатом" }
      },
      role: {
        en: "IT Products Head / Product Delivery Lead",
        ru: "Руководитель ИТ-продуктов"
      },
      period: { en: "2017 – 2018", ru: "2017 – 2018" },
      stage: { en: "Production & Registered Software", ru: "Эксплуатация и регистрация ПО" },
      metrics: [
        { value: "100% B2B", label: { en: "Business subscribers inspected in 1 year", ru: "Юрлиц-абонентов обследовано за год" } },
        { value: "1.7M+ USD", label: { en: "Billed unauthorised-use assessments (2017 FX)", ru: "Начислений за бездоговорное потребление" } },
        { value: "#2018612366", label: { en: "Registered software product (2018)", ru: "Свидетельство о регистрации ПО (2018)" } }
      ],
      star: {
        situation: {
          en: "Utility field inspectors recorded meter readings and site violations on paper forms, returning to the office to manually re-enter results into subscriber billing — slowing inspection coverage and creating disputes over evidence.",
          ru: "Инспекторы фиксировали показания и нарушения на бумажных бланках с последующим ручным вводом в биллинг, что ограничивало охват проверок и порождало споры по доказательной базе."
        },
        task: {
          en: "Deliver a single mobile-to-billing workflow uniting route assignments, meter capture, timestamped photo evidence, and automated accounting handoff.",
          ru: "Создать единый цифровой контур от маршрутного задания и мобильной фотофиксации на объекте до автоматического отражения в 1С и биллинге."
        },
        action: {
          en: "Built and deployed a mobile field application integrated directly with 1C and utility billing: inspectors received mapped daily visits, captured meter readings and photo proof on site, and synced verified inspection acts straight into subscriber accounts.",
          ru: "Разработали и внедрили мобильное приложение в связке с 1С и биллингом: контролёры получали карту выездов, фиксировали показания и фото на месте, а акты обследований напрямую попадали в расчёты абонентов."
        },
        result: {
          en: "Per company presentation materials, the inspection service covered all corporate subscribers within one year without expanding headcount, supporting over 1.7M USD equivalent in billed unauthorised-consumption assessments.",
          ru: "По презентации компании служба за год обследовала 100% абонентов-юрлиц при прежней численности, обеспечив свыше 1,7 млн USD в пересчёте начислений за бездоговорное потребление."
        }
      },
      takeaway: {
        en: "Putting structured digital capture directly in the hands of field staff eliminates double entry and immediately expands operational capacity without adding headcount.",
        ru: "Перенос цифровой фиксации непосредственно в руки полевых сотрудников устраняет двойной ввод и кратно повышает пропускную способность службы без расширения штата."
      },
      boundaries: {
        en: "1.7M+ USD reflects billed assessments converted at 2017 average FX rates (actual cash collections are distinct from billed accruals). Software registered under corporate rightsholder (#2018612366).",
        ru: "Свыше 1,7 млн USD отражают сумму начислений в пересчёте по курсу 2017 года (фактические поступления учитываются отдельно). ПО зарегистрировано на корпоративного правообладателя (№ 2018612366)."
      },
      techStack: [
        { name: "Mobile Field App", role: { en: "Route maps, visit checklists, meter capture, and geo-tagged photos", ru: "Карта выездов, карточка заявки, показания и фотофиксация" } },
        { name: "1C Enterprise Backend", role: { en: "Assignment dispatch, act validation, and subscriber master data", ru: "Выдача заданий, проверка актов и справочник абонентов" } },
        { name: "Utility Billing System", role: { en: "Automated accruals and unauthorised-consumption adjustments", ru: "Автоматическое отражение показаний и начислений в биллинге" } },
        { name: "Offline Sync Protocol", role: { en: "Reliable field operation in basements and low-signal utility sites", ru: "Устойчивая работа в подвалах и зонах слабого сигнала" } }
      ]
    }
  ],

  // =========================================================================
  // 13 SHORT EXPANDABLE CATALOG CARDS (4 compact fields + expandable detail)
  // =========================================================================
  shorts: [
    // Growth & Margin (3)
    {
      id: "s-loyalty",
      domainId: "growth",
      sectors: ["enterprise"],
      title: { en: "Loyalty Campaigns & Gross Margin Growth", ru: "Кампании лояльности и рост валовой прибыли" },
      outcome: { en: "High-load platform · up to 1M req/day", ru: "До 1 млн запросов/день · рост среднего чека" },
      role: { en: "IT Director · Platform Owner", ru: "ИТ-директор · Владелец платформы" },
      summary: {
        en: "Delivered progressive discount mechanics and multi-brand promotional campaigns across retail and e-commerce channels, accelerating gift-card availability from next-day to under 2 hours.",
        ru: "Реализованы прогрессивные скидочные механики и партнёрские кампании на платформе лояльности (до 1 млн запросов/день), сокращена доступность подарочных карт с суток до 1–2 часов."
      }
    },
    {
      id: "s-markdown",
      domainId: "growth",
      sectors: ["enterprise"],
      title: { en: "Returning Marked-Down Stock to Sale", ru: "Возврат уценённого товара в продажу" },
      outcome: { en: "11,000+ units returned to sale", ru: "11 тыс. единиц возвращено в продажу" },
      role: { en: "IT Director · Programme Sponsor", ru: "ИТ-директор · Спонсор программы" },
      summary: {
        en: "Automated the full lifecycle of returned and defective stock across warehouse and ERP — routing each item to resale, carrier claim, repair, or write-off with unit-level tracking.",
        ru: "Автоматизирован полный маршрут возвратного товара в связке склада и учёта: оценка состояния, возврат в продажу, претензия перевозчику или утилизация с поштучным контролем."
      }
    },
    {
      id: "s-pricing",
      domainId: "growth",
      sectors: ["enterprise"],
      title: { en: "Automated Pricing Safeguards", ru: "Защита от ценовых ошибок" },
      outcome: { en: "Real-time anomaly blocking · 0.015s reserve check", ru: "Блокировка аномальных скидок в реальном времени" },
      role: { en: "IT Director · Architecture Sponsor", ru: "ИТ-директор · Спонсор решения" },
      summary: {
        en: "Implemented automated price-quarantine guards flagging abnormal discounts (>40%) and stopping mass erroneous checkouts, backed by real-time Kafka inventory reserve controls.",
        ru: "Внедрены автоматические фильтры ценовых аномалий (блокировка ошибочных снижений >40% и аномальных скупок) в связке с контролем резервов через Kafka с откликом 0,015 с."
      }
    },
    // Service Operations & Logistics (2)
    {
      id: "s-sla",
      domainId: "service",
      sectors: ["enterprise"],
      title: { en: "Unified Service Requests & SLA Tracking", ru: "Единый контур обращений и SLA" },
      outcome: { en: "151K+ analytical ticket records", ru: "151 тыс.+ записей в аналитике SLA" },
      role: { en: "IT Director · Service Owner", ru: "ИТ-директор · Владелец сервиса" },
      summary: {
        en: "Consolidated HelpDesk and project workflows into a unified tracker with transparent queues, SLA dashboards, and DWH exports giving leadership evidence-based workload visibility.",
        ru: "Объединили поддержку и проектные задачи в едином трекере с прозрачными статусами, очередями, выгрузкой в хранилище данных и доказательной аналитикой SLA и нагрузки."
      }
    },
    {
      id: "s-orchestration",
      domainId: "service",
      sectors: ["enterprise"],
      title: { en: "Delivery, Warehouse & Service Orchestration", ru: "Оркестрация доставки, склада и сервиса" },
      outcome: { en: "Repair turnaround 4 → 2 days · 365K orders/yr", ru: "Срок ремонта 4 → 2 дня · 365 тыс. заказов/год" },
      role: { en: "IT Director · Logistics IT Owner", ru: "ИТ-директор · Владелец логистического контура" },
      summary: {
        en: "Connected delivery routing, WMS service-transit tasks, and repair-center operations — eliminating lost customer items at handoff, halving repair time, and reducing excess spare-parts stock by 15%.",
        ru: "Связали маршрутизацию доставки, складской контур WMS «Сервис транзит» и сервисный центр: исключены потери клиентского товара на передаче, срок ремонта сокращён вдвое, избыток запчастей −15%."
      }
    },
    // Regulated & Critical Operations (4)
    {
      id: "s-sap-wms",
      domainId: "regulated",
      sectors: ["pharma"],
      title: { en: "Warehouse Logistics in SAP ERP", ru: "Складская логистика в SAP ERP" },
      outcome: { en: "SAP warehouse modernisation · pharma GMP", ru: "Модернизация складского контура в SAP ERP" },
      role: { en: "IT Director · Project Owner", ru: "ИТ-директор · Руководитель проекта" },
      summary: {
        en: "Modernised regulated pharmaceutical warehouse logistics and goods-handling zones inside SAP ERP, aligning physical stock movements with batch control and GMP traceability.",
        ru: "Проведена модернизация складской логистики и зоны обработки товаров в SAP ERP в соответствии с требованиями посерийного учёта и GMP-прослеживаемости."
      }
    },
    {
      id: "s-pharma-edo",
      domainId: "regulated",
      sectors: ["pharma"],
      title: { en: "Electronic Document Workflows in Pharma", ru: "Электронный документооборот в фарме" },
      outcome: { en: "40%+ primary documents signed digitally", ru: "40%+ первичных документов с цифровой подписью" },
      role: { en: "IT Director · Compliance Sponsor", ru: "ИТ-директор · Спонсор внедрения" },
      summary: {
        en: "Rolled out legally binding electronic document routing and digital signatures across finance and operations (66+ signature holders, 5,500+ signed documents and 2,000+ expense reports).",
        ru: "Внедрены маршрутизация первичных документов и ЭЦП (66+ пользователей с ЭЦП, свыше 5,5 тыс. подписанных документов и 2 000+ авансовых отчётов)."
      }
    },
    {
      id: "s-utility-billing",
      domainId: "regulated",
      sectors: ["utilities"],
      title: { en: "Water & Heating Subscriber Billing", ru: "Биллинг для водоснабжения и теплоснабжения" },
      outcome: { en: "1,500+ enterprise users across 6 utilities", ru: "1 500+ пользователей в 6 компаниях ЖКХ" },
      role: { en: "IT Products Head", ru: "Руководитель ИТ-продуктов" },
      summary: {
        en: "Led B2B product delivery for water and heat subscriber accounting, tariff calculations, and claims workflows deployed across multiple municipal utility organisations.",
        ru: "Руководил развитием продуктов учёта абонентов, расчётов за водо- и теплоснабжение и претензионной работы для шести коммунальных организаций."
      }
    },
    {
      id: "s-utility-incidents",
      domainId: "regulated",
      sectors: ["utilities"],
      title: { en: "Utility Incident Management", ru: "Управление коммунальными инцидентами" },
      outcome: { en: "Registered dispatch workflow (#2018612146)", ru: "Зарегистрированный контур диспетчеризации (№ 2018612146)" },
      role: { en: "IT Products Head", ru: "Руководитель ИТ-продуктов" },
      summary: {
        en: "Formalised emergency dispatch workflows from citizen/sensor alert through crew assignment, escalation control, and restoration logging across municipal utility networks.",
        ru: "Выстроены диспетчерские сценарии аварийных заявок: от регистрации сигнала до назначения бригады, контроля сроков и фиксации устранения инцидента."
      }
    },
    // Enterprise Platforms & Data (4)
    {
      id: "s-pharma-dwh",
      domainId: "platforms",
      sectors: ["pharma"],
      title: { en: "Pharmaceutical DWH & BI", ru: "Хранилище данных и BI в фарме" },
      outcome: { en: "22 executive reports · Azure & Power BI", ru: "22 управленческих отчёта · Azure и Power BI" },
      role: { en: "IT Director · Data Platform Owner", ru: "ИТ-директор · Владелец аналитики" },
      summary: {
        en: "Unified SAP ERP, 1C, and MDLP serialization feeds into an Azure/on-prem analytical layer delivering 22 automated Power BI dashboards across finance, manufacturing, sales, and IT.",
        ru: "Объединили данные SAP ERP, 1С и МДЛП в едином аналитическом слое на Microsoft Azure и Power BI: 22 регулярных отчёта по финансам, производству, продажам и ИТ."
      }
    },
    {
      id: "s-arch-map",
      domainId: "platforms",
      sectors: ["enterprise"],
      title: { en: "Enterprise IT Architecture Map", ru: "Карта корпоративной ИТ-архитектуры" },
      outcome: { en: "50+ systems & 297 integrations mapped", ru: "50+ систем и 297 интеграций на единой карте" },
      role: { en: "IT Director · Architecture Lead", ru: "ИТ-директор · Руководитель архитектуры" },
      summary: {
        en: "Created the holding's first complete AS-IS enterprise architecture blueprint documenting core domains, data flows, critical dependencies, and duplication risks for strategic planning.",
        ru: "Впервые собрали целостную AS-IS карту ИТ-ландшафта холдинга: все системы, точки обмена данными, критические зависимости и зоны дублирования для оценки рисков."
      }
    },
    {
      id: "s-kafka-migration",
      domainId: "platforms",
      sectors: ["enterprise"],
      title: { en: "Streaming Integration Platform Migration", ru: "Миграция платформы потоковых интеграций" },
      outcome: { en: "Zero-downtime event bus & business monitoring", ru: "Перенос шины событий и бизнес-мониторинг" },
      role: { en: "IT Director · Platform Sponsor", ru: "ИТ-директор · Спонсор миграции" },
      summary: {
        en: "Migrated the core event-streaming backbone supporting retail checkouts, real-time inventory reserves, and loyalty flows, pairing it with business-readable Grafana status views.",
        ru: "Выполнен перенос ключевой шины потокового обмена событиями между кассами, резервами и лояльностью с проектированием бизнес-понятного мониторинга в Grafana."
      }
    },
    {
      id: "s-2fa",
      domainId: "platforms",
      sectors: ["enterprise"],
      title: { en: "In-House Two-Factor Authentication & SSO", ru: "Собственная двухфакторная аутентификация и SSO" },
      outcome: { en: "Unified access for ~2,500 employees", ru: "Единый защищённый доступ для ~2 500 сотрудников" },
      role: { en: "IT Director · Security & Access Sponsor", ru: "ИТ-директор · Спонсор контура доступа" },
      summary: {
        en: "Strengthened enterprise access security by deploying in-house second-factor authentication and centralized Keycloak SSO across internal corporate services.",
        ru: "Усилили безопасность доступа к корпоративным сервисам за счёт внедрения второго фактора аутентификации и единого входа (Keycloak SSO)."
      }
    }
  ],

  // =========================================================================
  // RECOGNITION PAGE DATA
  // =========================================================================
  recognition: {
    rankings: [
      {
        badge: "2022 – 2026",
        metric: "5×",
        title: { en: "Top-100 IT Leaders", ru: "«Топ-100 ИТ-лидеров»" },
        org: { en: "GlobalCIO / Industry Executive Ranking", ru: "Профессиональный рейтинг ИТ-руководителей" },
        desc: {
          en: "Recognised across five consecutive annual editions (2022–2026) for enterprise IT leadership spanning regulated pharmaceuticals, international retail, and applied AI.",
          ru: "Пять выпусков подряд (2022–2026) за руководство корпоративными ИТ-трансформациями в регулируемой фармацевтике, международном ритейле и прикладном ИИ."
        }
      },
      {
        badge: "2022",
        metric: "#1",
        title: { en: "Top-1000 Russian Managers · Pharma IT", ru: "«Топ-1000 российских менеджеров» · Фарма" },
        org: { en: "Association of Managers & Kommersant", ru: "Ассоциация менеджеров и «Коммерсантъ»" },
        desc: {
          en: "Ranked 1st among IT Directors in the Pharmaceuticals category for end-to-end digitalisation of manufacturing, GxP quality control (LIMS), serialization, and commercial data services.",
          ru: "Первое место среди ИТ-директоров фармацевтической отрасли за цифровизацию производства, GxP-валидацию (LIMS), маркировку и запуск коммерческого аналитического сервиса."
        }
      },
      {
        badge: "2020",
        metric: "~14K USD",
        title: { en: "BioMedTech Accelerator & Demo Day", ru: "Акселератор BioMedTech · Demo Day" },
        org: { en: "Healthtech Startup Recognition · Immunify", ru: "Признание healthtech-стартапа · Immunify" },
        desc: {
          en: "Digital vaccination planning web beta (role: CIO) received an offer of pilot support capped at the equivalent of ~14,000 USD following Demo Day evaluation.",
          ru: "Веб-бета сервиса цифрового планирования вакцинации (роль: CIO) получила предложение поддержки пилота с лимитом, эквивалентным примерно 14 тыс. USD."
        }
      }
    ],
    certificates: [
      {
        number: "№ 2023660092",
        year: "2023",
        title: { en: "Meanch AI · Corporate Semantic Search Engine", ru: "Meanch AI · Корпоративный ИИ-поисковик" },
        role: { en: "Co-author · Registered computer software", ru: "Соавтор · Свидетельство о государственной регистрации ПО" },
        caseId: "meanch-ai"
      },
      {
        number: "№ 2018612366",
        year: "2018",
        title: { en: "Mobile Field Inspections (Utilities)", ru: "«Мобильный контролёр» (ЖКХ)" },
        role: { en: "Product leadership role · Corporate rightsholder", ru: "Руководство продуктом · Корпоративный правообладатель" },
        caseId: "mobile-inspections"
      },
      {
        number: "№ 2018612146 · № 2017615185",
        year: "2017–2018",
        title: { en: "Utility Dispatch & Sales Management Suite", ru: "«Управление заявками» и «Управление сбытом» (ЖКХ)" },
        role: { en: "IT Products Head · Corporate rightsholder", ru: "Руководитель ИТ-продуктов · Корпоративный правообладатель" },
        caseId: "digital-water"
      }
    ],
    talksAndCredentials: [
      {
        tag: { en: "Conference Talk", ru: "Выступление" },
        title: {
          en: "Digitalisation of Pharmaceutical Manufacturing & Drug Serialization",
          ru: "Цифровизация фармпроизводства и запуск маркировки лекарств"
        },
        detail: {
          en: "Public speaker at industry forums (“IT in Healthcare 2019”, “IT in Pharma: Digital Transformation”, Open Innovations Forum) covering SAP, TraceLink, and industrial serialization rollout.",
          ru: "Спикер отраслевых конференций («ИТ в здравоохранении 2019», «ИТ в фармацевтике», форум «Открытые инновации») с кейсами внедрения маркировки и интеграции SAP/TraceLink."
        }
      },
      {
        tag: { en: "Industry Expert", ru: "Отраслевой эксперт" },
        title: {
          en: "Pharma Industrial Competence Center (ICC Pharma)",
          ru: "Эксперт ИЦК «Фармацевтика»"
        },
        detail: {
          en: "Invited technology expert conducting independent architecture and feasibility audits of enterprise digitalisation projects for major pharmaceutical manufacturers.",
          ru: "Приглашённый эксперт по аудиту технологических и инфраструктурных проектов цифровой трансформации для крупных фармацевтических производителей."
        }
      },
      {
        tag: { en: "Education & Certifications", ru: "Образование и сертификации" },
        title: {
          en: "Economics, Finance & Modern AI Leadership",
          ru: "Экономика, финансы и прикладной ИИ"
        },
        detail: {
          en: "B.Sc. Economics (Finance & Control), HAN University of Applied Sciences (Netherlands) · Economics & Audit, SUSU · Google AI Professional (2026) · Google Project Management · SAP & Power BI.",
          ru: "Бакалавр экономики (Finance & Control), HAN University of Applied Sciences (Нидерланды) · Экономика и аудит, ЮУрГУ · Google AI Professional (2026) · Google Project Management · SAP и Power BI."
        }
      }
    ]
  }
};
