# Visual Style & Photography Guide — Alexey Ryzhiy Portfolio

Руководство по визуальному стилю сайта (**Obsidian Studio · Midnight Indigo · Systems Lattice**) и арт-дирекшну фотографий для карточек проектов. Файл предназначен для генерации новых изображений в едином стиле (в Gemini, Midjourney, ChatGPT / GPT Image, Flux) и дальнейшего развития сайта.

---

## 1. Визуальная система сайта

### 1.1 Палитра (Unified Dark Canvas)
Весь сайт строится на едином тёмном фоне в тон Hero-блока, чтобы не было резких разрывов и чтобы холодный кобальтово-индиго свет на фотографиях карточек мягко «светился» из глубины.

| Роль | HEX / RGBA | Применение |
|---|---|---|
| **Hero / Pitch Black** | `#000000` | Фон заглавного экрана с 3D-абстракцией *Systems Lattice*, фон обложек карточек |
| **Page Canvas (Midnight Indigo)** | `#070B16` | Основной фон страниц (*About*, *Case Studies*, *Applied AI*, *Recognition*, *Case*) |
| **Card Surface** | `#0C1222` | Поверхность карточек проектов, блок «Обо мне», панель архитектуры |
| **Elevated Surface** | `#11192E` | Плашка метрик под флагманским кейсом, блок «Вывод для руководителя» |
| **Primary Text** | `#F4F5F7` / `#FFFFFF` | Заголовки, ключевые цифры, акцентный текст |
| **Secondary Text** | `#98A1B3` | Подзаголовки, описания, подписи метрик |
| **Hairline Border** | `rgba(148, 175, 235, 0.16)` | Тонкие `1px` разделители и контуры карточек |
| **Optical Accent (Cobalt / Indigo)** | `#3B82F6` / `#60A5FA` | Световые акценты, годы, стрелки `↗`, активные узлы SVG-схем, hover-подсветка |

*(Дополнительные проверенные тёмные основы: **Pure Black** `#000000` с карточками `#08090D` и **Deep Obsidian** `#06080D` с карточками `#0C0F17`.)*

### 1.2 Типографика (EN + RU, нативная кириллица)
- **Основной шрифт:** **`Onest`** (Weights `400`, `500`, `600`) — современный геометричный технологический гротеск с открытыми апертурами и заметным воздухом между знаками.
  - Заголовок `H1`: weight `500`, `letter-spacing: -0.014em`, `line-height: 1.06`.
  - Заголовки `H2 / H3`: weight `500`, `letter-spacing: -0.012em`.
  - Наборный текст: weight `400`, `letter-spacing: +0.006em`, `line-height: 1.64`.
  - Цифры: `font-variant-numeric: tabular-nums lining-nums`.
- **Технический акцентный шрифт:** **`IBM Plex Mono`** (Weights `400`, `500`) — используется для скобочных меток `[ DIGITAL TRANSFORMATION ]`, индексов карточек `01 /03`, переключателя `EN / RU`, годов (`2025`), бейджей отраслей и подписей в архитектурных диаграммах.

### 1.3 Главный экран (Hero — Systems Lattice)
- **Справа:** живая 3D-абстракция из ~3 800 светящихся микрочастиц (`js/abstractions.js`, режим `lattice`) на чистом `#000000` — плавная сборка разрозненных точек в **3 изометрических архитектурных слоя** (*Данные → Платформа → ИИ*) вокруг вертикальной кобальтовой оси.
- **Снизу:** 3 компактные тёмные карточки масштаба с индексами `01 /03` — `03 /03` (`30+` проектов, `11+` лет в 7 странах, `4` сектора: международный ритейл, e-com, GxP-фарма и ЖКХ).

---

## 2. Арт-дирекшн фотографий проектов

### 2.1 Ключевые принципы («Grounded Dark-Slate Architectural Macro»)
Все заставки проектов должны ощущаться как **единая дорогая студийная предметная макро-съёмка** в эстетике BORK / Apple Pro / Swiss Industrial Minimalism:

1. **Осязаемые, реальные материалы** — матовый белый/графитовый картон, кристально-чистое и матовое архитектурное стекло, калька (vellum), шлифованный алюминий, тёмный матовый сланец или обсидиановая поверхность. Предметы **устойчиво стоят на поверхности** (избегать ощущения «3D-деталей, парящих в пустом космосе»).
2. **Глубокий тёмный фон с воздухом** — тёмный матовый обсидиан/сланец (`#02040A` – `#080C16`), мягкие натуральные отражения и тени на горизонтальной поверхности, 35–45% кадра остаётся чистым тёмным пространством.
3. **Фирменный световой акцент** — один сфокусированный **мягкий кобальтово-синий / холодный индиго-фиолетовый оптический луч или световой скан** (как на референсе с белыми фарм-коробками и кодом DataMatrix). Свет не должен выглядеть как дешёвый кислотный «киберпанк-неон» — он работает как точный оптический сканер или отражение студийного света.
4. **Цветокоррекция на сайте** — ко всем карточкам применяется лёгкая приглушённая цветокоррекция `filter: saturate(0.84) contrast(1.03) brightness(1.03)`, чтобы фото мягко ложились в тёмный индиго-фон и не «кричали».
5. **Жёсткие запреты (Negative Prompt):**
   - **Никакого читаемого текста, букв, цифр, логотипов и брендов** (NDA и чистота композиции).
   - **Никаких людей, рук, лиц** и клише вроде наушников колл-центра, глобусов, голограмм мозга или зелёного кода «Матрицы».
   - **Никаких массивных «игровых» чёрных техно-коробов** с винтами и агрессивным футуризмом.

### 2.2 Базовый мастер-шаблон промпта (EN)
Используйте этот шаблон для генерации любого нового фото в серии (заменяйте только блок `[SCENE]`):

```text
16:9 ultra-minimalist dark luxury editorial macro studio photograph for an executive digital transformation case study.
Scene: [SCENE — concrete tactile minimalist objects resting cleanly on a dark matte obsidian slate surface, expressing the project's transformation metaphor].
Lighting & Palette: deep pitch-black and dark slate shadows, crisp natural studio rim lighting on matte white, frosted glass, and brushed silver textures, accented by one focused soft diffused electric cobalt-blue and cool violet-indigo optical scanning light beam creating delicate specular reflections on the surface.
Composition: clean architectural perspective, generous dark negative space (35-40%), shallow depth of field, razor-sharp focus on the foreground subject, Swiss industrial design precision (Apple / Braun / BORK editorial photography style).
Strictly NO readable text, NO letters, NO numbers, NO logos, NO people, NO hands, NO headphones, NO floating sci-fi holograms.
```

---

## 3. Описание сгенерированных фото (6 главных кейсов)

### 3.1 Утверждённые фото (используются на сайте)

| № | Кейс | Файл в проекте | Что изображено и почему работает |
|---|---|---|---|
| **1** | **Automating Carrier Claims** *(Автоматизация претензий к перевозчикам)* | `assets/images/case-carrier-claims.jpg` | Ряд матовых белых и графитовых коробок на чёрном глянцевом конвейере в диагональной перспективе; резкий сине-фиолетовый луч сканирует абстрактный геометрический штрих-код на передней коробке. Прямой визуальный мост к исходному референсу № 2 и точная метафора сквозного учёта отправлений. |
| **3** | **LabWare LIMS for Pharmaceutical Quality Control** | `assets/images/case-labware-lims.jpg` | Пять кристально-чистых стерильных фармацевтических флаконов без этикеток с матовыми серебряными колпачками на тёмном сланце, объединённые тонкой кобальтовой линией оптической верификации. Идеальный баланс клинической точности GxP и тёмной эстетики. |
| **5** | **Building an Enterprise Web Application with AI Agents (AI SDLC)** | `assets/images/case-ai-sdlc.jpg` | Студийное макро: одна чистая фрезерованная алюминиевая клавиша (без букв) рядом со слоями тёмного матового архитектурного стекла на чёрной поверхности, подсвеченная мягким сине-фиолетовым лучом по граням. Передаёт инженерную разработку и слои интерфейса без клише «кода на экране». |
| **6** | **AI for Legal Operations** | `assets/images/case-legal-ai.jpg` | Стопка полупрозрачных матовых листов архитектурной кальки, скреплённых минималистичным стальным зажимом на тёмной обсидиановой поверхности; диагональный мягкий сине-фиолетовый луч сканирует верхний лист. Точно передаёт юридические документы и ИИ-разбор. |

### 3.2 Обновляемые фото (согласованные концепты на замену «парящей» графики)

#### № 2 · AI-Enabled IT Service Transformation — *«Очередь из хаоса в порядок» (Glass Queue Alignment)*
- **Смысл:** автоматизация техподдержки, перестройка очередей (86K+ заявок/год), база знаний на 11 000 инструкций и 7 ИИ-агентов (90%+ решений на L1/L2).
- **Готовый промпт:**
```text
16:9 ultra-minimalist dark luxury editorial macro studio photograph representing IT service desk transformation and intelligent queue organization. Scene: a long neat row of thin translucent frosted architectural glass plates standing upright on a dark matte obsidian slate surface; on the left side the glass plates are angled chaotically and unevenly spaced (representing messy incoming support tickets), then they pass through a soft diffused cobalt-blue and cool violet-indigo vertical optical light wash in the center (AI triage and knowledge base), and emerge on the right side perfectly aligned in razor-sharp parallel equidistant order. Grounded tangible studio macro photography, soft natural shadows and subtle slate reflections, generous dark negative space, shallow depth of field, Swiss architectural precision. Strictly NO readable text, NO letters, NO numbers, NO logos, NO headsets, NO people, NO floating objects.
```

#### № 4 · Enterprise MCP Platform for Governed AI Access — *«Управляемые стеклянные шлюзы»*
- **Текущий временный кадр:** `assets/images/case-enterprise-mcp.jpg` (3 выровненных куба из дымчатого стекла и чёрного анодированного алюминия с кобальтовым лучом).
- **Облегчённый промпт на тёмном сланце (без тяжёлых корпусов и без «полёта в воздухе»):**
```text
16:9 ultra-minimalist dark luxury editorial macro studio photograph representing governed enterprise AI data access (MCP platform). Scene: three minimalist thin translucent frosted architectural glass gate plates seated cleanly upright inside a recessed dark matte obsidian slate channel (grounded, not floating), aligned in clean diagonal perspective; each frosted glass plate has a precision circular polished clear aperture at its center, and a single soft diffused cobalt-blue and cool indigo optical beam passes cleanly straight through all three aligned apertures. Subtle dark slate reflections, crisp rim lighting on polished glass edges, generous dark negative space, shallow depth of field, Swiss architectural minimalism. Strictly NO text, NO numbers, NO logos, NO bulky metal boxes, NO people.
```

---

## 4. Готовые промпты в том же стиле для остальных кейсов каталога (№ 7–13)

Если захотите заменить векторные тёмные обложки кейсов каталога (№ 7–13) на студийные фотографии в той же единой серии:

- **№ 7 · International Retail POS Platform (Кассовая платформа):**
  > `16:9 ultra-minimalist dark luxury editorial macro studio photograph. Scene: a sleek matte black and brushed silver minimalist contactless checkout terminal slab resting on dark obsidian slate beside three thin translucent frosted glass cards arranged neatly in perspective, illuminated by a soft diffused cobalt-blue and cool violet optical confirmation beam along the reader edge. Grounded studio photography, shallow depth of field, generous dark space. Strictly NO text, NO numbers, NO brand logos, NO screens with words.`

- **№ 8 · Launching Drug Serialization in Production (Маркировка лекарств):**
  > `16:9 ultra-minimalist dark luxury editorial macro studio photograph matching high-end pharmaceutical precision. Scene: a neat perspective row of clean unbranded matte white rectangular medicine boxes resting on a dark black conveyor surface, with a soft focused electric cobalt-blue and pale violet optical laser beam illuminating a sharp abstract geometric dot-matrix square printed on the side of the foreground box. Crisp studio shadows, shallow depth of field, generous dark space. Strictly NO readable text, NO brand names, NO numbers.`

- **№ 9 · Meanch AI · Enterprise Search (Корпоративный поиск):**
  > `16:9 ultra-minimalist dark luxury editorial macro studio photograph. Scene: a precision cylindrical crystal-clear optical magnifying lens resting directly on a dark matte obsidian surface over thin layered sheets of frosted translucent architectural glass, focusing a soft cobalt-blue and ice-white light beam onto one illuminated crisp geometric line inside the stack. Swiss editorial minimalism, shallow depth of field. Strictly NO readable text, NO letters, NO logos.`

- **№ 10 · Immunify · Digital Vaccination Planning:**
  > `16:9 ultra-minimalist dark luxury editorial macro studio photograph. Scene: a serene linear sequence of four minimalist frosted crystal glass calendar blocks and one slender unbranded sterile glass vial resting on dark matte slate, connected along a clean horizontal axis by a soft diffused cobalt-blue and pale ice-white optical light line. Clean clinical Swiss minimalism, shallow depth of field, generous dark negative space. Strictly NO text, NO numbers, NO logos, NO needles.`

- **№ 11 · Track & Trace Analytics SaaS (Аналитика маркировки):**
  > `16:9 ultra-minimalist dark luxury editorial macro studio photograph. Scene: five translucent frosted crystal glass rectangular columns of smoothly ascending heights arranged in clean architectural steps on a dark obsidian mirror surface, lit from within and across the top ridge by a soft diffused cobalt-blue and cool violet optical gradient beam. Minimalist data sculpture, shallow depth of field. Strictly NO text, NO numbers, NO charts with labels, NO logos.`

- **№ 12 · Digital Water Utility (Цифровой водоканал):**
  > `16:9 ultra-minimalist dark luxury editorial macro studio photograph. Scene: sleek intersecting crystal-clear borosilicate glass fluid tubes and precision brushed titanium telemetry valve rings resting on a dark wet obsidian slate surface, illuminated softly by a refined cobalt-blue and silver-white optical light line tracing the flow path. Architectural infrastructure minimalism, shallow depth of field. Strictly NO text, NO gauges with numbers, NO logos.`

- **№ 13 · Mobile Field Inspections (Мобильный контролёр):**
  > `16:9 ultra-minimalist dark luxury editorial macro studio photograph. Scene: a minimalist matte black unbranded handheld optical glass slab resting at a clean angle on dark slate beside a precision brushed silver geometric sensor dial, joined by a soft diffused cobalt-blue and cool indigo optical sync beam across the surface. Grounded industrial minimalism, shallow depth of field. Strictly NO text, NO UI icons, NO numbers, NO brand logos.`

---

## 5. Быстрый чек-лист проверки нового фото перед добавлением на сайт

- [ ] **Формат:** `16:9` (ориентир `1408×768` или `1600×900`, JPG quality 88–92).
- [ ] **Фон:** глубокий тёмный `#02040A` – `#080C16` без светлых углов по краям (чтобы карточка бесшовно сидела на фоне `#070B16`).
- [ ] **Опора:** объекты физически стоят на поверхности (сланец / зеркальный обсидиан), не выглядят «игрушечным 3D в воздухе».
- [ ] **Свет:** один мягкий кобальтово-индиго акцент + естественные серебристо-белые грани, без кислотного неона и без жёлтого/красного мусора.
- [ ] **Чистота и NDA:** на изображении нет ни одной читаемой буквы, цифры, чужого логотипа или лица.
