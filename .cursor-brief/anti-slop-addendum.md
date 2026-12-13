# Дополнение anti-slop к стандарту premium-web-design

Не меняет сам скилл. Читать вместе с ним. Полные тексты: `anti-slop-pack/` и `/workspace/repos/design-skills/`. Список: [пост Dionisselamii](https://x.com/Dionisselamii/status/2123641234082455860). Бриф клиента и правила Гаджи важнее любого навыка (реальные контакты, «вы», без emoji, их фото, ничего не слать без «ок»).

## Типографика
Источники: [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design), [Vercel guidelines](https://github.com/vercel-labs/web-interface-guidelines), [Hallmark](https://github.com/Nutlope/hallmark), [Make Interfaces](https://github.com/jakubkrehel/make-interfaces-feel-better)
- 1–2 семейства, выбранные под бриф, не «дефолт на любой сайт»; шкала и веса заданы заранее.
- Строка < 80 знаков; заголовки — `text-wrap: balance`, текст — `pretty`; числа в колонках — `tabular-nums`.
- Не красить/курсивить одно слово в заголовке; не ALL-CAPS eyebrow и не мелкие caps с трекингом.
- Многоточие `…`; в русском — «ёлочки»; неразрывный пробел в единицах (`10 MB`). Тело ≥ 16px, интерлиньяж ~1.5, контраст 4.5:1 (крупный 3:1).
- Для русского копирайта — sentence case, не Title Case из гайдлайнов Vercel.

## Цвет
Источники: [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design), [Hallmark](https://github.com/Nutlope/hallmark), [Uizze craft](https://github.com/uizze/uizze), [Taste](https://github.com/Leonxlnx/taste-skill)
- 4–6 именованных токенов в `:root`; в компонентах не писать сырой hex (Hallmark Floor 1).
- Не брать дефолты ИИ: крем `#F4F1EA` + терракота `#D97757`; чёрный + кислотный зелёный/вермильон; фиолетово-синий градиент; сирень как акцент.
- Цвет сам по себе не означает ошибку/выбор/статус — нужен ещё текст или иконка. `color-scheme` и `theme-color` совпадают с фоном.

## Сетка и воздух
Источники: [Taste](https://github.com/Leonxlnx/taste-skill), [Hallmark](https://github.com/Nutlope/hallmark), [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design), [Make Interfaces](https://github.com/jakubkrehel/make-interfaces-feel-better)
- Контейнер ограничен и по центру; на 1920 растут поля, не ширина полосы. Левый и правый края контента совпадают.
- `overflow-x: clip` на `html, body`; не `100vw`. В сетке с картинками — `minmax(0, 1fr)`; длинные заголовки — `min-width: 0` и `overflow-wrap: break-word`.
- Внешний радиус = внутренний + padding. Смелость в одном месте, остальное спокойно; не нарезать всё в одинаковые карточки с одной тенью.
- Первый экран — характер предмета, не шаблон «большое число + подпись + градиент». На 1280×800 заголовок, одна фраза и главное действие видны без прокрутки; ориентир — около 80 слов на экран.

## Движение
Источник: [Emil Design Engineering](https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng); также [Vercel](https://github.com/vercel-labs/web-interface-guidelines), [Make Interfaces](https://github.com/jakubkrehel/make-interfaces-feel-better)
- Сначала решить, нужна ли анимация: частое действие (клавиатура, сотни раз в день) — без неё. Одна сильная оркестровка лучше, чем fade-up у каждой секции и hover у каждой карточки.
- Кривые: вход/выход UI — `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`; движение по экрану — `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`; ящики — `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`. Никогда `ease-in` для UI.
- Длительности: нажатие 100–160 мс; тултипы 125–200; дропдауны 150–250; модалки/ящики 200–500. Прочий UI < 300 мс. Выход быстрее входа (например 250 / 200).
- Только `transform` и `opacity`. Никогда `transition: all` и анимация `width`/`height`/`top`/`left`.
- Прерываемость: повторные действия — CSS `transition` или spring, не `@keyframes` (старт с нуля). Клик и Escape должны перехватывать анимацию на середине.
- Не появляться из `scale(0)` — старт `scale(0.95)` + opacity. Кнопка: `:active { transform: scale(0.96–0.97) }`. Поповер растёт от триггера, модалка — из центра.
- Hover только в `@media (hover: hover) and (pointer: fine)`. Обязателен `prefers-reduced-motion` (контент остаётся видимым). Цикл > 5 с — кнопка паузы.

## Взаимодействие и доступность
Источник: [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines)
- Всё доступно с клавиатуры; видимый `:focus-visible` (не `outline: none` без замены); шапка и оверлей не закрывают фокус.
- `<button>` — действие, `<a>` — переход; иконкам-кнопкам `aria-label`; декоративным иконкам `aria-hidden`.
- Подпись у поля, ошибка у поля, фокус на первой ошибке; не блокировать вставку. Не отключать зум (`user-scalable=no`).
- У картинок `width`/`height` и `alt`; ниже сгиба — `loading="lazy"`. Hit area 44×44 (плотный десктоп — 40×40). `touch-action: manipulation`. В модалках `overscroll-behavior: contain`; сейф-зоны — `env(safe-area-inset-*)`.

## Запрещённые AI-slop паттерны
Источники: [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design), [Hallmark](https://github.com/Nutlope/hallmark), [Taste](https://github.com/Leonxlnx/taste-skill), [Uizze](https://github.com/uizze/uizze), [Stageshow](https://github.com/benjitaylor/skills)
- Одинаковые rounded-карточки, одна тень `rgba(0,0,0,.1)`, декоративные градиенты, карточка в карточке, стекло без нужды, все элементы-пилюли.
- ALL-CAPS eyebrow, мета через «·», конструкция «СЛОВО — обрывок», «→» у каждой ссылки, моноширинные лейблы данных, emoji вместо иконки, нарисованное окно браузера.
- Крем + серриф + терракота; тёмный фон + кислотный акцент; «газетная» вёрстка из коробки — только если бриф это просит.
- Выдуманные отзывы, метрики, логостены; сток, выданный за продукт клиента.
- Fade-in каждой секции по скроллу, параллакс текста, scroll-jacking, `transition: all`, `ease-in`, вход из `scale(0)`.

## Чеклист перед сдачей
- Живые скриншоты телефона и десктопа; 0 ошибок консоли; нет горизонтального переполнения и наложений, в том числе на 320 px.
- Проверен `prefers-reduced-motion`; фокус виден; кнопки и формы работают; пустые и длинные состояния не ломают макет.
- Анимации: свойства перечислены явно, длительности в норме, прерываются, без тяжёлого blur/drop-shadow на движущемся слое.
- Сверка с запретами выше и с The Floor Hallmark. Если есть Node: `node 06-hallmark/scripts/sloplint.mjs <выход> --render` — исправить FAIL.
- «Код без ошибок» без проверки живого экрана — не сдача.

## Как применять все навыки

Полные клоны: `/workspace/repos/design-skills/<имя>/` (только чтение). Пакет для Cursor: `/workspace/turtles-playbook/design-library/anti-slop-pack/` (скиллы без фотобиблиотек и `node_modules`). ThinkUI — платный MCP, в пакет не входит; без оплаты Гаджи не подключать. Платный Uizze MCP не нужен: свободный скилл работает сам.

| Навык | Локальный путь → папка в пакете | Когда в работе | Инструкция Cursor |
|---|---|---|---|
| Anti UI Slop | `/workspace/repos/design-skills/uizze/skills/anti-ui-slop/` → `01-anti-ui-slop/` | Старт концепции и финальный gate | Прочитай `SKILL.md` и `reference/new-work.md` (или `polish.md`/`audit.md`), затем `reference/craft.md`. Сверь живой экран с выбранным направлением (finish gate). |
| ThinkUI | нет репозитория ([thinkui.xyz](https://thinkui.xyz/), от $7.99/мес) | Не использовать без оплаты | — |
| Taste Skill | `/workspace/repos/design-skills/taste-skill/skills/taste-skill/` → `02-taste-skill/` | План страницы и проверка раскладки | Прочитай `SKILL.md` целиком. Правило 9 (прятать телефон и номер дома) не применять: контакты клиента оставлять как в брифе. |
| Emil Design Engineering | `/workspace/repos/design-skills/emilkowalski-skills/skills/` → `03-emilkowalski/` | Любая анимация и микроинтеракция | Прочитай `emil-design-eng/SKILL.md` целиком и следуй кривым, длительностям и прерываемости. Для ревью — `review-animations` и `animation-performance`. |
| Vercel Web Design Guidelines | `/workspace/repos/design-skills/vercel-labs-web-interface-guidelines/` и скилл в `vercel-labs-agent-skills/skills/web-design-guidelines/` → `04-vercel-guidelines/` | Ревью доступности и UX перед сдачей | Прочитай `command.md` и `AGENTS.md`, проверь весь UI. Находки списком `file:line`. |
| Frontend Design (Anthropic) | `/workspace/repos/design-skills/anthropics-skills/skills/frontend-design/` → `05-frontend-design/` | До кода: палитра, шрифты, сетка | Прочитай `SKILL.md` целиком. Сначала короткий design plan (4–6 цветов, шрифты, сетка, принципы), сверь, что это не дефолт ИИ, потом верстай. |
| Hallmark | `/workspace/repos/design-skills/hallmark/skills/hallmark/` → `06-hallmark/` | Жёсткий пол против штампов, финальный lint | Прочитай `SKILL.md`, соблюдай The Floor. Если есть Node — запусти `scripts/sloplint.mjs` и исправь FAIL. |
| Make Interfaces Feel Better | `/workspace/repos/design-skills/make-interfaces-feel-better/skills/make-interfaces-feel-better/` → `07-make-interfaces-feel-better/` | Полировка компонентов | Прочитай `SKILL.md`, `typography.md`, `surfaces.md`, `animations.md`. Примени все 19 принципов. |
| UI UX Pro Max | `/workspace/repos/design-skills/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/` → `08-ui-ux-pro-max/` | Дизайн-система и проверка UX | Прочитай `SKILL.md` и `references/`. Подбери систему под тип бизнеса, не смешивай стили. Перед сдачей — pre-delivery checklist. |
| Stageshow | `/workspace/repos/design-skills/benjitaylor-skills/stageshow/` → `09-stageshow/` | Только если нужен макет/демо UI продукта | Прочитай `SKILL.md` и `references/craft.md`. Макет должен читаться как реальный продукт, без лишнего и без «окна в рамке». |
| Scroll World | `/workspace/repos/design-skills/scroll-world/` → `10-scroll-world/` | Премиальный 3D-скролл-герой (Муслим Прокат и подобные) | Прочитай `skills/scroll-world/SKILL.md`. Бери приём «скролл = время камеры» и `references/scrub-engine.js`. Платный рендер Monid/Higgsfield не запускать без ОК Гаджи. |
| AI Website Cloner | `/workspace/repos/design-skills/ai-website-cloner-template/` → `11-ai-website-cloner/` | Разбор референса: структура и движение | Прочитай `.agents/skills/clone-website/SKILL.md`. Снять каркас и характер анимации, не копировать чужой сайт целиком и не ставить чужой бренд клиенту. |
| Jakub Krehel Skills | `/workspace/repos/design-skills/jakubkrehel-skills/` → `12-jakubkrehel-skills/` | Типографика, цвет, сетка, a11y, полировка, ревью | Папка `07` остаётся. Дополнительно читай `skills/better-typography`, `better-colors`, `better-layout`, `better-ui`, `better-motion`, `better-accessibility`. Перед сдачей — `better-interface`. Бриф Гаджи важнее. |

Готовый абзац в задание Cursor (приложить zip пакета, этот addendum и `premium-web-design`):

Прочитай и строго следуй всем файлам anti-slop-pack и anti-slop-addendum.md. SKILL.md не сокращать — читать целиком. Порядок: (1) 05-frontend-design и 01-anti-ui-slop new-work — план и направление; (2) 02-taste-skill и 06-hallmark The Floor — структура и запреты, но контакты клиента не прятать; (3) вёрстка и детали — 07, 08 и 12-jakubkrehel-skills; (4) движение — 03 emil-design-eng, 12 better-motion и при 3D-скролл-герое 10-scroll-world без платного рендера; (5) разбор референса — 11-ai-website-cloner, сайт целиком не копировать; (6) макет продукта, если есть — 09; (7) перед сдачей — 04 Vercel command.md, 12 better-interface и чеклист addendum. Правила Гаджи (feedback/GADZHI_TASTE_BRIEF.md) важнее. Ничего не публиковать и не подключать платные сервисы.
