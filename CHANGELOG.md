# Changelog

All notable changes to the Nimbus Design System. Follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- **Switch `disabled`**: dimmed, not focusable, ignores clicks and keys (`aria-disabled="true"` on `.switch`).
- **Modal `description`**: one muted line under the title (`.modal-head p`).
- **Busy rail items**: `<AppRailItem busy>` (`.app-rail-icon.is-busy` + `.app-rail-busy`) shows a running spinner in the badge's place, for an entry with work going on behind another page. A shown `badge` wins. The icon is masked with a round cut-out behind the spinner instead of a backing disc, so it fits every item background and theme.
- **`money-bag` icon**: a tied, round-bellied money bag with ¥ on it, drawn on both grids (16-grid `PATHS` and 24-grid `PATHS_24` for `size="xl"`), for a usage / points entry. In `IconName`, `ICON_NAMES` and `iconSvg()`; the docs show it in the icon set, the big icon row and the labelled rail (用量). 155 icons in all.
- **Outline** (`<Outline>`, `.outline`): a document table of contents for long content. A narrow tick rail (one tick per heading, longer for higher levels, the current section highlighted) opens a card with the heading list on hover or keyboard focus: left track with a marker beside the current heading, hover rows, one-line ellipsis, indent by level, inner scroll that opens on the current heading. Props `items`, `activeId`, `onSelect`, `label`, `density` (`compact`), `sticky`, `closeOnSelect`, `openDelay`, `closeDelay`. Ticks squeeze to fit `--outline-max-h`, then the rail scrolls. The card is `position: fixed` inside the viewport, so a parent's `overflow: hidden` does not clip it and it fits a 400px side pane. Keyboard: Tab, ↓ / ↑, Home / End, Enter, Esc. Docs: a long-document example in a 400px pane.

- **Docs page navigation**: `docs/index.html` gets a sticky left table of contents (built with `.sidenav` / `.nav-item`) generated from the section headings, with each example under "More components" listed on its own. The current section is highlighted while scrolling; every section has a stable anchor (`#button`, `#feedback`, `#outline`…). Hidden below 56rem width. The intro now describes Oat as beige + cocoa.

### Changed

- **Modal sizes have a defined use**: `sm` confirms one thing, `md` is for filling in or choosing, `lg` is for long content. Widths are now 420 / 520 / 720 (were 360 / 420 / 600), padding is 24px on every side, the footer divider is gone, and `.modal-body` spaces its direct children (md / lg 20px, sm 12px), so consumers no longer add their own wrapper or gap. A dialog taller than the window scrolls with the overlay. Migration: dialogs with inputs move from `sm` to `md`.

### Fixed

- **Escape inside a dialog**: with a `Select` or `Combobox` list open in a Modal or Drawer, Escape closed the whole dialog. It now closes the list only; a second Escape closes the dialog.
- **List row actions stuck after a click**: a clicked row keeps focus, and `:focus-within` kept its actions shown and its trailing text or status hidden after the pointer had left. Actions now show on hover and on keyboard focus only (`:has(:focus-visible)`).
- **Icon-only items in a labelled big rail**: in a rail with `.app-rail-labels`, an item without a label (`showLabel={false}`) used the unlabeled 32px icon, 1.75 line and 52px button, so it looked bigger and bolder than the labelled items. It now uses the same 26px icon and 1.5 line, in a 72 × 44 button (new token `--rail-lg-label-solo-h`) whose fill lines up with the labelled items; the badge follows the icon. A rail with no labels at all is unchanged.
- **Outline cancelled smooth scrolling in `onSelect`**: after a heading was chosen the Outline moved focus back to the rail with a plain `focus()`, which made Chrome stop a smooth `scrollTo` the consumer had just started, so the page did not move. All focus moves inside the Outline (back to the rail, arrow keys in the list, Esc) now use `preventScroll`, and the card keeps the focused row in view itself. The docs and Storybook examples now jump with `behavior: "smooth"` as a regression case.
- **Outline card covered by positioned content**: a sticky Outline is its own stacking context, so its card could not rise above later siblings with `position: relative` (such as docx preview pages) and their right half covered it. `.outline.is-open` now takes `z-index: var(--z-dropdown)`. The docs example has positioned blocks as a regression case.

## [1.10.0] — 2026-12-21

### Added

- **Alert pill** (`<Alert shape="pill">`, `.alert-pill`): a one-line floating status as tall as a chip, with fully rounded ends. It sizes to its content (no wrapping inside a `max-content` overlay), ends long text with an ellipsis once the consumer's `max-width` is reached, and keeps one small ghost action (such as Retry) inside the pill without making it taller. `icon={<Spinner size="xs" />}` lines up with the pill and takes the tone colour. New `bodyTitle` prop for a native tooltip on the body; a pill with plain-text children sets it automatically. Docs: Feedback section examples for all five tones, spinner, action, ellipsis and a dark title bar.


- **`StatusIcon` and the run-state set**: 12 states (idle, queued, running, loading, background, pending, warning, failed, paused, limit, stopped, done), each one circle-framed icon in one status colour (`.status-icon-{state}`). New icons `circle-bolt`, `circle-dashed`, `circle-pause`, `circle-stop`, `circle-limit`; the rest reuse `circle`, `clock`, `loader`, `error`, `warning`, `circle-x`, `circle-check`. `statusIconSvg()`, `STATUS_ICONS` and `STATUS_NAMES` give the same for string-built HTML (also from `nimbus-ds/icons`). Actions stay plain icons (`play`, `pause`, `stop`, `refresh`, `close`). 154 icons in all.
- **`canvas` at xl**: a 24-grid drawing (a board with three linked nodes, stroke 1.75 like the other big nav icons), so a big rail's canvas entry matches home, chat and the rest. The 16-grid `canvas` is unchanged.
- **Lighter line on labeled big rail icons**: new token `--rail-lg-label-stroke` (1.5 on the 24 grid, about 1.6px at 26px; was 1.75, about 1.9px). The icon size stays 26px; only the line is thinner, so the icons no longer look heavier than the 12px labels. 16-grid icons in the labeled rail get the same px width. The unlabeled big rail keeps 1.75.
- **6 icons**: `file-sheet`, `file-text`, `file-pdf`, `file-slides` (file types, same outline as `file`) and `volume`, `volume-off` (mute and unmute). 149 icons in all.
- **`iconSvg(name, options)`**: returns the `<svg>` that `<Icon />` renders as an HTML string, for markdown renderers and other string-built HTML. Same classes, `aria-hidden`, size and tone; throws on an unknown name. No React, so `nimbus-ds/icons` (new export) runs in plain Node. Also exports `ICON_NAMES`. The icon drawings moved from `Icon.jsx` to `react/icons.js`, which both use.
- **`CardActions reveal`**: `"card"` (default, unchanged) shows the bar when the host is hovered; `"corner"` (`.card-actions-corner`) only when the top right corner around the buttons is hovered, with a small rounded fill behind the buttons instead of a full-width fade; `"none"` (`.card-actions-none`) never on hover, only with `visible` or keyboard focus. Keyboard focus on a button now shows the bar in every mode.
- **Four font levels**: `sm` 14px is back, so the levels are `sm` 14 / `md` 16 / `lg` 18 / `xl` 20px (小 / 中 / 大 / 特大). Icons at `sm` snap to whole px (10/12/14/18/20). The docs page and Storybook start on `md` (中), and that is the suggested app default (was `lg`).
- **Windows support**: `setPlatform()` / `getPlatform()` / `detectPlatform()` set `data-platform` (`mac` | `win` | `linux`) on `<html>`. On `win` the App shell runs flush to the top and right window edges and keeps `--win-controls-w` (138px) free in the main title bar for the caption buttons; on `mac` the rail starts below the title bar for the traffic lights; `win` and `linux` get thin scrollbars in the theme's colours. New tokens `--win-controls-w`, `--mac-controls-w`.
- **Whole-pixel icon sizes**: at `lg` and `xl` the `--icon-*` tokens snap to whole px (lg 14/16/18/22/24, xl 15/18/20/24/28), so icons stay sharp on 1× and 1.25× screens.

- **Big rail labels**: `<AppShell railSize="lg" railLabels>` (or `showLabel` on one `AppRailItem`) shows each item's label under its icon: 72 × 60 buttons, 32px icon, 4px gap, 12px / 16px text, items 4px apart, all fixed px. One hover / active fill covers icon and text. Labels longer than 68px end in an ellipsis (full text in the tooltip). New `badge` / `badgeTone` props put a count badge on the icon's top right corner (fixed 18px in the big rail). New `.app-rail-labels`, `.has-label`, `.app-rail-icon`, `.app-rail-label` classes, `RailLabelsContext`, and tokens `--rail-lg-label-item-w`, `--rail-lg-item-h`, `--rail-lg-label-gap`, `--rail-lg-label-size`, `--rail-lg-label-line`, `--rail-lg-label-item-gap`, `--rail-lg-label-inset`, `--rail-lg-badge-size`, `--rail-lg-badge-offset`, `--rail-lg-badge-pad`.
- **Big rail alignment guides** in components.md (App shell): a measured drawing of the two alignment axes (yellow light centre = rail centre = icon centre; traffic lights centre = title text centre) with every size marked.
- **Big rail sized for macOS 26**: `railSize="lg"` is now 80px wide (was 72px). The macOS 26 window buttons measure 3 × 14px, 9px apart, 60px in all (old macOS: 3 × 12px, 52px), so 80px keeps 10px each side. The 52px buttons now sit 14px from each side. `--mac-controls-w` is 60px. The rail's gap and padding are fixed px too (new tokens `--rail-lg-gap` 8px, `--rail-lg-pad` 12px), so the rail looks the same at every font size.
- **Big rail sized for macOS window buttons**: `railSize="lg"` is now a fixed 72px rail with 52px buttons and 32px icons (`--rail-lg-w`, `--rail-lg-item`, `--rail-lg-icon`), so the window buttons stay centred with 10px each side at any font size. Was 4rem / 2.5rem / `--icon-xl`.
- **Big rail and xl icons**: `<AppShell railSize="lg">` (`.app-rail-lg`) gives a 4rem rail with 2.5rem buttons and `--icon-xl` (1.375rem) icons; icons inside default to `size="xl"`. New token `--icon-xl` and class `.icon-xl`. 16 nav icons are redrawn on a 24 grid for xl (home, chat, clock, workflow, bolt, files, settings, tasks, folder, search, grid, bell, person, calendar, sparkles, plus); other icons scale with a matching thinner stroke instead of getting thicker.
- Docs icon wall now shows all 143 icons (check, close, chevron-down, chevron-right, search, plus, info, warning, menu and external were missing); components.md notes which similar icons to use when.
- **30 action icons**: `sort`, `sort-asc`, `sort-desc`, `arrow-up`, `arrow-down`, `forward`, `reply`, `share`, `toggle-on`, `toggle-off`, `minus`, `undo`, `redo`, `refresh`, `save`, `eye-off`, `dots-vertical`, `grip`, `pin`, `bookmark`, `tag`, `archive`, `log-in`, `log-out`, `zoom-in`, `zoom-out`, `list`, `grid`, `clipboard`, `move`. Same 16px line style as the rest.
- **24 hardware, network and device icons**: `monitor`, `laptop`, `smartphone`, `tablet`, `keyboard`, `mouse`, `printer`, `hard-drive`, `memory`, `usb`, `headphones`, `mic`, `battery`, `power`, `wifi`, `wifi-off`, `bluetooth`, `signal`, `router`, `network`, `browser`, `activity`, `qr-code`, `gauge`. Same 16px line style as the rest.
- **24 developer icons**: `code`, `git-branch`, `git-commit`, `git-merge`, `git-pull-request`, `diff`, `bug`, `database`, `server`, `cloud`, `package`, `cpu`, `play`, `pause`, `stop`, `upload`, `filter`, `lock`, `key`, `shield`, `bell`, `sparkles`, `layers`, `hash`. Same 16px line style as the rest.
- **4 icons**: `terminal` (tool calls, commands), `plug` (background subtasks, plug-ins), `canvas` (node-graph canvas), `flow` (vertical flow).
- **`--on-status-*` tokens** (running / unread / attention / error / paused / done): the text colour for a solid status background, in every theme, each at 4.5:1 or better. Replaces `--on-primary` on status colours, which read at about 2.4:1 on Dark's amber.
- **Count badge** (`.count-badge`, `.count-badge-{running|attention|error|paused|done}`): a solid status pill for unread and attention counts.
- **`mint` theme** (薄荷, from the robot app icon): cool mint-white canvas, white cards, navy text; primary buttons are mint `#4ddfb8` with navy `#1b1e3a` text, and links, focus and switches use the deeper `#0f9a7a`. Blue info and amber warning echo the icon. Passes every audit pair.
- **23 icons**: home, chat, tasks, workflow, bolt, files, settings, sliders, sidebar, panel-right, panel-right-open, panel-right-close, arrow-left, chevron-left, chevron-up, pen, link, folder-open, circle-check, circle-x, circle, loader, globe. `Icon spin` (`.icon-spin`) rotates one, e.g. the loader.
- **`Card actions`**: renders a `<CardActions>` as the card's first child, outside `.card-body`.
- **`--surface-bg`**: set by `.card`, `.app-main`, dialogs, drawers, popovers and menus; `CardActions surface="page"` fades from it, so frameless content inside the App shell's main card fades from `--bg-elev`, not the window colour.
- **`Toolbar` / `CardActions`** (`.toolbar`, `.toolbar-end`, `.card-actions`, `.card-actions-{elev|table|page}`, `.card-actions-host`): a `role="toolbar"` row with arrow-key focus, and a hover / focus action bar that floats over the top of a card, table or figure, fading from the host's top colour.
- **14 icons**: download, copy, trash, eye, folder, file, image, video, clock, send, fork, regenerate, rewind, dots, in the same 16px line style.
- **App shell** (`AppShell`, `AppRailItem`, `AppRailSpacer`; `.app-shell .app-rail .app-rail-item .app-sidebar .app-main .app-head .app-body`): icon rail and sidebar sit on the page background and the main area is one card with a hairline edge and a soft shadow, so the window has no grey frame. New token `--shadow-panel` in every theme.
- **`--table-head-bg`**: a faint header fill one shade off the card, in every theme.
- **Two warm light themes**: `oat` (燕麦: beige canvas, cream cards, warm near-black text, soft violet `#6c5ce0`) and `clay` (陶土: the same neutrals with a terracotta brand colour `#b04f29`). Both pass every audit pair; `setTheme`, the `ThemeName` type, Storybook and the docs page switcher know them.
- **Font scale**: every size token (`--fs-*`, `--lh-*`, `--sp-*`, `--control-*`, `--icon-*`, `--dot-*`, `--modal-*`, `--container-*`) is now rem, so the root font size scales text, controls and spacing together. Levels via `<html data-font-scale="sm|md|lg|xl">` (15 / 16 / 18 / 20px root); `setFontScale(level | multiplier | null)`, `getFontScale()`, `remToPx()` and `FONT_SCALES` in `nimbus-ds`. Storybook and the docs page get a size switcher.
- **`npm run audit` units check**: fails on px sizes above 2px in `nimbus.css` outside borders, outlines and shadows.
- **`Button` `variant="accent"`** (`.btn-accent`): the brand-colour fill, now that primary is monochrome.
- **`Button` `variant="danger-quiet"`** (`.btn-danger-quiet`): red text and edge for toolbar and row actions; `danger` stays solid for confirm dialogs.
- **`.btn-kbd`**: shortcut hint inside a button.
- **Type roles** (`--type-caption|ui|label|body|title|title-lg|heading|page|display`): each is a size with a matching px line height on the 4px grid, used as `font: var(--type-*)`. Matching `.text-*` classes and `Text variant` values; `label`, `ui`, `title-lg`, `heading`, `page` and `display` are new.
- **Line-height scale** `--lh-xs…3xl` (16 / 20 / 22 / 24 / 26 / 30 / 36px), `--fs-3xl` (28px) and `--tracking-tight`.
- **Chinese font fallbacks**: Hiragino Sans GB, Microsoft YaHei and Noto Sans SC after the Latin faces.
- **Table helpers**: `.data-striped` (opt-in zebra), `.data-compact` (36px rows), `.cell-person`, `.meter` with `.progress-xs` and `.bar-{success|warning|danger}`; `.avatar-sm` (20px, `Avatar size="sm"`).
- **`SideNav` / `SideNavSection` / `NavItem`**: left-rail navigation with icon, count and an active state (`.sidenav`, `.nav-item`).
- **`Steps` / `Step`**: vertical run timeline with done / running / waiting / error / todo states (`.steps`, `.step`).
- **`Stat`**: KPI tile with label, value and an up / down delta (`.stat`).
- **`SettingRow`**: title + description with a control on the right, rows divide themselves (`.setting-row`).
- **`Kbd`**: keyboard key, or a group via `keys` (`.kbd`, `.kbd-group`).
- **`Avatar` `tone`**: primary / success / warning / danger / info / neutral tinted fills (`.avatar-{tone}`).
- **`Table` / `DataTable` `variant="brand"`** (`.data-brand`): the primary-filled header, kept as an option.
- **`.sr-only`** utility.
- **`npm run audit`** (`scripts/audit.mjs`, no dependencies): checks variable coverage in all four themes, `tokens.css` ↔ `tokens.json` sync, and WCAG AA contrast for 132 foreground/background pairs (all pass). `--report` prints any pairs below AA.
- **`--bg-overlay`**: surface for floating layers (Menu, Popover, Combobox, DatePicker calendar, CommandPalette, Modal, Drawer). Equal to `--bg-elev` in light / pink / neutral; `#262624` in dark, so floating layers no longer blend into the page.
- **`--on-danger`** / **`--danger-bg`**: text and fill for danger buttons (`.btn-danger` no longer hardcodes `#fff`; dark uses a deeper red so white text passes AA).
- **`setTheme("system")`**: follows `prefers-color-scheme` (light / dark) and keeps following it until another theme is set; `isFollowingSystem()` reports it.
- **`Spinner`**: `label` prop as a shorthand for `aria-label`.

### Changed

- **One brand colour per theme**: Oat and Neutral now use their button colour as the theme colour too, so checkboxes, switches, focus rings, selected chips, links and the active nav icon match the buttons. Oat: `--primary` #8a6a4f, `--primary-bg` #6b4f3a, `--primary-soft` #f1e9e1 (was violet #6c5ce0). Neutral: `--primary` #4a4540, `--primary-bg` #302b27, `--primary-soft` #f0ece7 (was blue #2f6beb); Neutral's running status stays blue. The brand table header (`table.data-brand`) and the progress bar now use `--btn-bg`, so in every theme they match the buttons. The theme dots on the docs page show each theme's button colour.
- **Misty light themes, less glare (Stripe, Pink, Neutral, Mint)**: each light theme is one step dimmer. The page `--bg` and sidebar `--bg-subtle` keep a light tint of the theme colour, the main area and cards (`--bg-elev`) move from pure white to a misty white, and borders, dividers, hover, selection, inset, table head and segmented fills follow.
  - Stripe: `--bg` #e6e6ee, `--bg-elev` #f5f5f9; buttons keep #463dc7.
  - Pink: `--bg` #f1e3e8, `--bg-elev` #faf5f7; buttons slightly less saturated (`--btn-bg` #b2477a, was #c03a75).
  - Neutral: `--bg` #e6e6e3, `--bg-elev` #f6f6f4; buttons keep warm charcoal.
  - Mint: `--bg` #e4ebe8, `--bg-elev` #f4f7f6; button mint less saturated (`--btn-bg` #3cc7a3, was #4ddfb8).
  Links, focus rings and other `--primary` uses are unchanged. Oat, Clay and Dark are unchanged.
- **Calmer button colours, set per theme**: buttons now read new `--btn-*` tokens (`--btn-bg`, `--btn-bg-hover`, `--btn-bg-active`, `--btn-fg`, `--btn-soft`, `--btn-soft-text`, `--btn-edge`) instead of the `--primary-*` set directly, so a theme can give its buttons a calmer colour without changing links, progress bars or selection. Stripe keeps its indigo one step darker (`#463dc7`), Neutral uses a warm charcoal (`#302b27`) and Oat a cocoa brown (`#6b4f3a`), so the three no longer look alike. Pink, Mint, Clay and Dark map the tokens to their primary colours as before. All pairs are in the contrast audit.
- **Buttons follow the theme colour**: `primary` is now the theme colour (`--primary-bg` / `--on-primary`, was the `--text-strong` ink fill), `secondary` the soft theme tint (`--primary-soft` / `--primary-soft-text`, no edge), `accent` a theme-colour outline, `ghost` theme-colour text. Disabled buttons show a faint theme tint with faded text instead of an empty outlined pill. `IconButton variant="primary"` matches. Danger, danger-quiet and inverse are unchanged.

- **Big rail labels are lighter**: labeled items use a 26px icon (new token `--rail-lg-label-icon`) in a 72 × 56 button (`--rail-lg-item-h`, was 60px with the 32px icon). The unlabeled big rail keeps its 32px icon. Labeled items now sit 8px apart (`--rail-lg-label-item-gap`, was 4px), the same as the unlabeled rail. The alignment drawing (docs/images/rail-lg-redline.png) now shows the labeled rail at the 16px default, with the window-button positions for all four font levels.
- **App shell default is now one panel**: the sidebar and the main area share one white panel with an outer edge, a soft shadow and a hairline between them; both title bars line up on one rule. The previous look (sidebar on the page background, only the main area is a card) stays as `AppShell layout="split"` / `.app-shell-split`.
- App shell: the main card edge uses `--border-strong` instead of `--divider`, so it shows against the page (light theme `#d9d9e6`, about 1.3:1, was 1.1:1).
- Step marks (`.step.is-done`, `.step.is-error`) draw their check in `--on-status-done` / `--on-status-error` instead of `--bg-elev`.
- Mint `--status-unread` moves from `#3d6df2` to `#3866ea` so white count text passes 4.5:1.
- **Stripe primary is one step deeper**: `--primary` / `--primary-bg` `#635bff` → `#5146e5` (white text 4.7 → 6.25:1), hover `#4138c4`, press `#3830ab`, `--primary-soft` `#eae8fd`, `--primary-soft-text` `#4238c8`, `--ring` `rgba(81, 70, 229, .28)`. Other themes unchanged.
- **Table header**: the default header now has the `--table-head-bg` fill and a `--divider` rule (was transparent over `--border`). `.data-subtle` / `variant="subtle"` no longer paints a grey header with dark text; it only keeps the medium-weight first column.
- **Stripe (light) theme is softer**: the neutrals moved from cool blue-gray to a light gray with a hint of the brand violet (canvas `#f7f7fb`, sidebar `#f1f1f8`, borders `#e6e6f0`), and text from navy to violet-black (`--text-strong` `#1e1c35`, `--text` `#44425c`, `--muted` `#605d78`). Shadows take the same tint. It no longer reads as a colder Neutral.
- **Spacing pass**: every row inside a list is 32px (`--control-md`): menu, select, combobox and command palette options, list items, tree rows and side nav items (side nav was 28px, options 38px). Underline tabs and table headers are 40px, accordion headers 48px, card headers 56px.
- **Line heights** are tokens everywhere: body text is `--lh-md` (24px) instead of a 1.5 ratio, 14px text in tab panels, accordion bodies and list items uses `--lh-sm`, and 12px descriptions and tooltips use `--lh-xs`.
- **Field hints and errors** sit 4px below the input (label stays 8px above).
- Badge, tooltip, tree row and list item gaps and padding snapped to the 4px grid.
- **Default text is one step larger**: `--fs-sm` 14px (was 13) and `--fs-md` 15px (was 14), with `--lh-sm` 22px and `--lh-md` 24px. Controls, menus and table cells are now 14/22, body text 15/24. `data-font-scale="sm"` gives roughly the old sizes.
- **Hard-coded sizes in `nimbus.css`** are now rem (component widths, paddings, offsets, dropdown widths and so on); only 1–2px lines and nudges stay px. Inline SVG chevrons in Accordion, Select, Tree and DatePicker get CSS sizes so they scale too. The DatePicker month arrows hover with `--bg-hover`.
- **Consistency pass** (see "Consistency rules" in design-tokens.md): one colour role and one shape per kind of element.
- **Hover** is `--bg-hover` everywhere: select, menu, combobox and command palette options, tree rows, virtual list rows, calendar days, icon buttons and pill tabs (they mixed `--bg-muted`, `--bg-subtle` and `--bg-hover`).
- **Selected list items are neutral**: the current menu item, select option and tree row use `--bg-selected` with `--text-strong` (were brand purple); the select ✓ stays brand. The command palette highlight is `--bg-hover`.
- **`IconButton`**: round by default to match the pill buttons (`shape="square"` / `.icon-btn-square` keeps `--radius`); sizes follow the control heights; `primary` is an ink fill like the primary button (was brand); `outline` is transparent with a `--border-strong` edge and no shadow. `.active` keeps the brand soft fill.
- **Tabs**: labels are 13px; the active tab is `--text-strong` with an ink underline (was brand). Pill tabs are pills.
- **Pagination**: round, edgeless `--control-md` page buttons; the current page is an ink fill. Disabled is `opacity: .45`.
- **DatePicker**: round day cells; the selected day is an ink fill.
- **SegmentedControl**: pill track and segments, and the outer height now equals `--control-md` (it was 4px taller than buttons and inputs).
- **Check-button** is a pill; **check-card** uses `--radius-lg` like other containers.
- **Alert**: neutral text with the tone only on the icon, a light tint and a soft edge (body text used to take the tone colour); `--radius-lg`.
- **Card shadow** in light and pink is lighter (`0 1px 2px` at 6–7%), so cards and tables sit at the same depth.
- **`.list-item`** uses `--radius` like other list items; **virtual list** rows are 13px.
- **Brand table header**: sort hover uses `--primary-hover` instead of a brightness filter.
- **Buttons are monochrome pills**: `--radius-full`, 1px edges, no gradients or brightness filters. Primary is an ink fill (`--text-strong` with `--bg-elev` text: near-black in light, near-white in dark); the brand colour moves to `accent`. Secondary is transparent with a `--border-strong` edge, ghost uses `--muted` text. Disabled buttons are empty pills with a hairline edge.
- **Type scale**: `--fs-xl` is 18px (was 20) and `--fs-2xl` 22px (was 26), so the steps above 16 run 18 / 22 / 28. Modal and drawer titles are 16/24, prose headings 22 / 18 / 16, stat values 28/36, prose text 14/24.
- **Control text**: inputs, selects, textareas, checkboxes, menu, select and combobox options use 13px like buttons (were 14px).
- **`Text` caption** is 12/16 (was 13px). Badges get a fixed 16px line height; `.badge-sm` uses 12px (was 11px).
- **Letter-spacing** removed from buttons and prose headings, where it squeezed Chinese text; only display numbers keep it.
- **Hardcoded sizes** in `.btn-kbd`, `.kbd`, `.step-mark` and `.avatar-sm` (10–11px) now use `--fs-2xs`; hardcoded line heights now use `--lh-*`.
- **Control heights** are 28 / 32 / 40px (were 28 / 36 / 44); buttons, inputs and selects share them. Button text is 13px (`--fs-sm`).
- **Primary fill** is solid in light (`#635bff`) and pink (`#c03a75`); the gradients are gone.
- **Tables are hairline**: no header fill, no zebra stripes, 44px rows with `--divider` lines, `--bg-hover` row hover (was `--primary-soft`), no card shadow; the first column is no longer bold (still bold in `subtle`). `.table-wrap-plain` drops the card entirely.
- **Sort indicator**: an SVG chevron that shows on hover and stays on the sorted column, instead of ↕ / ▲ / ▼ text.
- **Table header**: no longer the primary fill; it is now plain `--muted` text over a hairline (see above). Use `variant="brand"` for the old look.
- **Disabled buttons**: drawn as an empty pill with `--subtle` text and a hairline edge instead of `opacity: .45`, which looked muddy on dark. Loading buttons keep their colours.
- **Slider**: themed track (`--bg-muted`) with a `--primary` fill and a custom thumb; the native track was bright white in dark. The fill follows the `--val` custom property, which `Slider` sets.
- **Avatar**: tinted background with matching text by default (was a saturated fill with white text). `color` still gives the solid look.
- **Radius**: dark and neutral now use `--radius` 8 / `--radius-lg` 10 / `--radius-xl` 12 (were 6 / 8 / 16 and 6 / 8 / 12); light and pink unchanged. `.card-flat` uses `--radius-lg` like `.card` (it was `--radius-xl`, so flat and default cards disagreed).
- **Default theme**: the light theme's values also sit on `:root`, so a page without `data-theme` renders as `light` instead of unstyled.
- **Light theme**: `--divider`, `--bg-hover`, `--bg-selected` and `--status-paused` were warm grays copied from neutral; now cool grays from the Stripe palette (`#ebeff5`, `#f1f5f9`, `#e9eff6`, `#8792a2`). The brand fill (`--primary-bg`, now used by `btn-accent`) is solid `#635bff` (the old gradient's light top stop gave white text 3.67:1), with hover `#4a41cc` and press `#4038b8`.
- **Contrast**: `--muted` darkened slightly in light (`#5f6b7f`), pink (`#7d5566`) and neutral (`#646460`) so it passes 4.5:1 on every surface; neutral `--primary-soft-text` is `#2457cc` (was the same as `--primary`, 4.24:1 on `--bg-subtle`); dark `--subtle` is `#8a8a83`.
- **Surface layering** (after the Merchly Desktop board): the page is a canvas one step darker than cards. Dark: canvas `#141414`, cards `#1e1e1d`, floating layers `#262624` (cards used to be the same colour as the page). Neutral: canvas `#f2f2f0`, white cards. Pink: canvas `#fbeff3`, white cards. `.table-wrap` and `.accordion` now paint `--bg-elev` so they stay cards on the canvas; neutral and pink `--bg-inset` darkened to stay visible.
- **Dark theme**: primary button fill `#3d6be0`, hover `#335bc4`, press `#2c50ad` (hover used to get lighter, dropping white text to 2.47:1). Semantic colours aligned with the status palette (`#3fb871` / `#d9a03a` / `#f07068` / `#4c9fd0`) with brighter text variants; softs are 14% tints.
- **Pink theme**: brand fill deepened to a solid `#c03a75` (white text was 2.80:1); semantic colours retuned to sit with the rose accent.
- **Secondary text**: descriptions, counts, shortcuts, empty states, table headers and hints use `--muted` instead of `--subtle`, which was below 4.5:1 in three themes. `--subtle` stays for placeholders, disabled text and decoration.
- **`.spinner`** draws its ring in `currentColor`: `--primary` on its own, the button's text colour inside `.btn`, so the loading spinner shows on secondary / ghost buttons (it was white-only).
- **`Button`**: sets `aria-busy` while `loading`.
- **`Tooltip`**: also opens on keyboard focus (`:focus-within`), and a single element child gets `aria-describedby` pointing at the bubble.
- **Transitions**: `transition: all` replaced by explicit properties (background, border-color, color, box-shadow, filter) on buttons, select trigger, pagination, chips, icon buttons, segmented items and the code-block copy button.
- **`tokens.json`**: version now tracks the package (was `1.1.0`).

### Removed

- **Font scale `sm` 15px**: replaced by `sm` 14px (see Added).

### Fixed

- **Pill alert actions follow the tone**: a ghost (or secondary, accent) button inside `.alert-pill` now takes the alert's tone colour (`--alert-tone`), with a 6% / 7% tint of it on hover and press, instead of the theme's button colour, so a red error pill gets a red Retry. A neutral pill keeps neutral ink. Rectangular alerts are unchanged.
- **Floating alerts no longer see-through in dark**: `.alert-elevated` (and the new pill) now lay the tone tint over a solid `--bg-elev`. Dark's soft colours are 14% translucent, so an elevated tinted alert used to be about half transparent and showed the content behind it. Flat alerts look exactly as before in every theme.
- **Alert with long text and several actions**: the body now shrinks and wraps long strings (paths, URLs), and `.alert-action` is a flex row with a gap (`--sp-2`, `--sp-1` in `.alert-sm`), so buttons no longer touch or spill past the frame. When the body can't keep 12em beside the action, the action moves to its own line.
- **Text inside buttons and other controls**: a default-tone `Text` inside `.btn`, `.chip`, `.tab`, `.menu-item` and other controls that set their own foreground now inherits the control's colour and type, instead of its own `--text` / `--muted`, which was nearly invisible on a dark primary button (and light-on-light in dark themes). The disabled colour reaches it too. New `tone="inherit"` (`.text-inherit`) for other containers.

## [1.9.0] — 2026-12

### Added
- **`ChipGroup`**: new selectable chip group (`label`, `options`, `value`, `defaultValue`, `onChange`, `multiple` defaulting to `true`, `error`, `disabled`, `size`: `"sm" | "md"`), with `.chip-group`, `role="group"`, `aria-labelledby`/`aria-invalid`/`aria-describedby`, `aria-pressed` on each `Chip` button, `forwardRef` and prop forwarding to the group container.
- **Form `forwardRef` & prop forwarding**: `Checkbox`, `Slider`, and `DatePicker` now forward `ref` and extra props (`onBlur`, `onFocus`, `name`, `id`, `aria-*`, `data-*`) to their native `<input>`; `CheckboxGroup` and `RadioGroup` forward `ref` and extra props to their group container (`role="group"` / `role="radiogroup"`).
- **`RadioGroup`**: `disabled` prop to disable the entire group while preserving per-option `disabled`.

### Fixed
- **Form `aria-describedby` & `aria-invalid` consistency**: `Input`, `Textarea`, `Checkbox`, `CheckboxGroup`, `RadioGroup`, `Slider`, `DatePicker`, and `ChipGroup` consistently set `aria-invalid="true"` and merge `error` IDs into `aria-describedby` without clobbering user-passed `aria-describedby`.

## [1.8.0] — 2026-12

### Added
- **`Text`**: new typography primitive (`variant`: `"title" | "body" | "caption"`, `tone`: `"default" | "muted" | "strong" | "subtle" | "attention" | "success" | "danger"`, `weight`: `"regular" | "medium" | "semibold"`, `as`, `truncate`) and `.text` / `.text-{title|body|caption}` / `.text-{muted|strong|subtle|attention|success|danger}` / `.text-{regular|medium|semibold}` / `.text-truncate` classes.
- **`Spinner`**: standalone usage outside `.btn` with `size` (`"xs" | "sm" | "md"` using `--icon-{xs|sm|md}` tokens), `role="status"`, `aria-label` pass-through, and `prefers-reduced-motion` animation stop; `--icon-xs` (`12px`) token added.
- **`RadioGroup`**: `direction` (`"vertical" | "horizontal"`) supporting `default`, `button`, and `card` variants (`.radio-group-vertical`, `.radio-group-horizontal`).
- **`Icon`**: `maximize` and `minimize` 16×16 stroke icons, plus `tone` (`"default" | "muted" | "primary" | "attention" | "success" | "danger"`) with `.icon-{muted|primary|attention|success|danger}` classes.

### Fixed
- **`Card`**: aligned `.card-flat .card-head` and `.card-flat .card-foot` horizontal padding with `.card-body` (`--sp-4`), added `gap` on `.card-head` and flex alignment on `.card-head h4` so `ReactNode` icon + title pairs align cleanly with `headerExtra` badges.

## [1.7.0] — 2026-12

### Added
- **`Card`**: `tone` (`"default" | "attention" | "danger"`), updating only the 1px border (`--status-attention` / `--status-error`) while keeping the card background unchanged; works on both `default` and `flat` variants.
- **`Divider`**: new 1px `--border` separator (`orientation`: `"horizontal" | "vertical"`), stretching height automatically in flex rows when vertical, with `role="separator"` and `aria-orientation`.
- **`DescriptionList`**: new two-column `<dl><dt><dd>` list (`items: { term, description }[]`, `size`: `"sm" | "md"`), with `--muted` terms and wrapping descriptions.
- **`Table` / `DataTable`**: `variant="subtle"` (light neutral `--bg-subtle` header) and column options `align` (`"left" | "center" | "right"`), `nowrap` (single-line ellipsis), and `width`.
- **`CheckboxGroup`**: new controlled/uncontrolled checkbox group (`label`, `options`, `value`, `defaultValue`, `onChange`, `error`, `disabled`, `direction`, `variant`).
- **Form errors & labels**: `error` support (`aria-invalid` + `aria-describedby` + `.error-text`) on `Checkbox`, `RadioGroup`, `Slider`, and `DatePicker`; `label` prop (`role="radiogroup"` + `aria-labelledby`) on `RadioGroup`.
- **`DatePicker`**: `min`, `max`, `label`, `disabled`, `error`, `locale` (`Intl.DateTimeFormat` for localized month/weekday headers, defaulting to `navigator.language`), and full-width block layout (removed fixed 180px width).
- **Native time/date inputs**: `--color-scheme` token (`light` / `dark`) in all four themes so `Input` with `type="time"` / `type="datetime-local"` / `type="date"` matches theme picker icons and popups.
- **`Stack` & `Cluster`**: new layout components built on `.stack` / `.cluster` with token-mapped `gap` (`.gap-*`), `align`, `justify`, `wrap` (`Cluster`), and `as`.
- **`Icon`**: 12 new 16×16 stroke icons (`help`, `error`, `star`, `heart`, `calendar`, `location`, `person`, `phone`, `mail`, `cart`, `credit-card`, `arrow-right`).
- **`Button` & `IconButton`**: `tone="inverse"` for dark scrims/overlays, backed by `--inverse-text`, `--inverse-bg-hover`, `--inverse-bg-active`, `--inverse-border`, and `--inverse-ring` tokens in all four themes.

### Fixed
- **`Input` / `Textarea` / `Checkbox` / `RadioGroup` / `Slider` / `DatePicker`**: replaced `in-${label}` / `ta-${label}` / module-counter fallback IDs with React `useId()` to prevent duplicate ID collisions.

## [1.6.1] — 2026-12

### Fixed
- **`.overlay.open`** and **`.menu-fixed.open`**: declare `-webkit-app-region: no-drag` while open so overlays sitting over a drag region in frameless Electron / CEF windows receive clicks instead of starting a window drag; closed overlays do not claim the region, and browsers ignore the property.

## [1.6.0] — 2026-12

### Added
- **`Button`**, **`IconButton`**, **`Input`** and **`Textarea`** forward `ref` to the native `<button>` / `<button>` / `<input>` / `<textarea>` (not the `.field` wrapper); types are `ForwardRefExoticComponent<Props & RefAttributes<…>>`.
- **`Input`**: `leading` slot — an icon inside the field before the text (`.input-affix` / `.input-affix-sm` / `.input-leading`, `aria-hidden`).
- **`Input`** and **`Textarea`**: `fieldClassName`, appended to the outer `.field` (`className` stays on the native element).
- **`Tabs`** item fields (on the `.tab` element): `attrs` (spread before the component's own props, e.g. `data-*`, `title`, `aria-label`), `className`, per-item `closeLabel`, icon-only items (`label` empty → no `.tab-label`, `.tab-icon-only`; name via `attrs["aria-label"]`, also used by the default overflow menu) and `marker` (`.tab-marker` in the icon's top-right corner, only with `icon`). `TabItem.label` is optional.
- **`Chip`**: `meta` slot after the label (`.chip-meta`: `--subtle`, tabular numbers, does not shrink) and `removeProps`, spread onto the remove button before its own `type` / `className` / `aria-label` / `disabled` / `onClick`.
- **`ListItem`**: `as` (`"div"` default, or `"li"`) for the root tag, and `mainProps`, spread onto `.list-item-main` (button or div) before the component's own props.
- **`Empty`**: `glyph={null}` (or `false`) renders no `.glyph`; `className` is appended to `.empty` and other props go on the root element.
- **`Alert`**: `tone="neutral"` (`.alert-neutral`: `--bg-elev` surface, `--text`, `--border` outline, no default glyph) and `elevated` (`.alert-elevated`, `--shadow-pop`). `AlertTone` gains `"neutral"`.
- **`Menu`**: `label`, rendered as `aria-label` on the `role="menu"` element.

### Changed
- **`Input`** and **`Textarea`** render `aria-invalid` only while `error` is set (previously `aria-invalid="false"` otherwise).
- **`Tabs`**: in `.tabs-bar` the pill tablist sizes to its content (`flex: 0 1 auto`) instead of filling the row, so `trailing` follows the last tab; it still shrinks to 0 and overflow is unchanged. The underline tablist still fills the row.
- **`Alert`**: `title` and children are wrapped in `.alert-body` (previously a bare `<div>`); `.ico` renders only when there is a glyph to show.
- **`Menu`**: a closed `.menu` is `visibility: hidden` (switched after the fade-out via a delayed `visibility` transition; `.menu.open` resets the delay), so its items are no longer reachable with Tab.
- **`.prose`**: inline code (`:not(pre) > code`) uses `--text` on `color-mix(in srgb, currentColor 5%, transparent)` instead of `--primary-soft-text` on `--bg-muted`, and clones its box across line breaks (`box-decoration-break: clone`); links get `text-decoration-thickness: 1px`.

### Fixed
- **`Button`** defaults to `type="button"` (previously no `type`, so it submitted a surrounding `<form>`); pass `type="submit"` to submit. **`Menu`** items render `type="button"` for the same reason.
- **`Input`** and **`Textarea`**: the label no longer has a trailing space when not required (the space now sits only before the `*`), and `required` is passed to the native `<input>` / `<textarea>`.

### Migration
- **`Button` in forms**: a Button that relied on the browser default to submit its `<form>` now renders `type="button"`; add `type="submit"` explicitly.
- **`Input` / `Textarea` with `required`**: the native element now carries `required`, so the browser's form validation runs — an empty value blocks `<form>` submission and shows the browser's prompt. If you do not want native validation, add `noValidate` to the `<form>`, or drop `required` and validate yourself.
- **`aria-invalid`**: `Input` / `Textarea` no longer render `aria-invalid="false"`; styles or tests that depend on it must change (e.g. match `:not([aria-invalid="true"])`).
- **`Alert` body**: `title` and children now sit in `div.alert-body`; selectors that relied on the body being a bare `div` (e.g. `.alert > div:not(.alert-action)`) must change — target `.alert-body`.
- **Pill tabs in `.tabs-bar`**: the pill tablist no longer fills the row; layouts that relied on that to push `trailing` to the right edge should give the trailing element `margin-left: auto`.

## [1.5.0] — 2026-12

### Changed
- **Themes**: `dark`, `pink` and `neutral` have new palettes; new primary colors are `#4c7df5` (`dark`), `#e0528c` (`pink`) and `#2f6beb` (`neutral`).
- **Chart palette**: `:root` `--chart-1…--chart-4` have new values.
- The `dark` theme is now called **Dark** throughout the docs.
- **Control and dialog sizes use tokens**: `Button` heights (`.btn` / `.btn-sm` / `.btn-lg`), `Input` (`.input`) and `Select` (`.select-trigger`) heights read `--control-md` / `--control-sm` / `--control-lg`; `Modal` width reads `--modal-md`. Rendered sizes are unchanged.
- **`nimbus.css` uses tokens** for the previously hardcoded overlay scrim (`--scrim`), focus rings (`--shadow-focus` / `--shadow-focus-sm`), pill radius (`--radius-full`) and button line height (`--lh-none`). The small radius of inline code, the code-block copy button and command-palette shortcut keys is unified from 5px/4px to `--radius-xs`.
- **`Menu`** attaches its document `click` / `keydown` listeners only while open (previously on mount, open or not).
- **Types**: `TabItem.content`, `TabsProps.items`, `MenuProps.trigger`, `MenuProps.items`, `MenuItemDef.label` and `SelectProps.options` are optional; `MenuItemDef` gains `separator`; `Select` is generic (`Select<V = string>`, `SelectProps<V>`) so `value` / `onChange` follow the option value type.
- **`tokens.json`** `version` is now `1.1.0`.
- **`examples/chat.html`** links `tokens/tokens.css` instead of defining its own variables; the light/dark toggle uses `data-theme`, and dark mode uses the **Dark** theme palette.
- **`docs/index.html`** demos the variants and components added in 1.5; the top-bar theme switcher uses `.segmented`.

### Added
- **`IconButton`** — icon-only button: `size` xs/sm/md/lg, `variant` ghost/outline/primary, `shape` square/circle, `active` (`aria-pressed`); `label` is used as both `aria-label` and `title`.
- **`ListItem`** and **`SectionLabel`** — list row with `leading` / `description` / `trailing` slots, hover `actions` sharing the trailing cell (no width jump), `selected`, `disabled`, whole-row `onClick`; section heading with `count` and hover `actions`.
- **`StatusDot`** — seven statuses (running / unread / attention / error / paused / done / neutral), `variant` solid/ring/spin, `size` sm/md/lg, `halo`.
- **`Hint`** — small explanatory line with `icon` and `tone`; `.field label small` styles secondary text in field labels.
- **`Chip`** — clickable (`onClick`) and removable (`onRemove`) chip with `tone`, `selected`, `disabled`, `size="sm"`.
- **`SegmentedControl`** — controlled (`value`) or uncontrolled (`defaultValue`) segmented choice, `size` sm/md, `block`, `iconOnly`.
- **Status dot size tokens** in `:root`: `--dot-sm/md/lg` (6 / 8 / 10px); `tokens.json` gains `global.dotSize`.
- **`--status-error-halo`** in all four themes (`statusErrorHalo` in `tokens.json`).
- **Control height & dialog width tokens** in `:root`: `--control-sm/md/lg` (28 / 36 / 44px, shared by buttons, inputs and selects) and `--modal-sm/md/lg` (360 / 420 / 600px); `tokens.json` gains `global.layout.control` and `global.layout.modal`.
- **Component variants**: `Card variant="flat"`; `Badge` `tone="info"`, `shape="rect"`, `size="sm"`, `icon`; `Alert` `size="sm"`, `icon` (node or `false`), `action`; `Table` / `DataTable` `variant="plain"`; `Modal` `size="sm|lg"`; `Input` `size="sm"`; `Checkbox` / `Radio` `variant="button|card"` and `description`.
- **`RadioGroup`** — controlled (`value`) or uncontrolled (`defaultValue`) radio set with string or `{value, label, description?, disabled?}` options and default / button / card layouts.
- **`Tabs`**: `variant="pill"`, `size="sm"`, item `icon`, closable items (`closable` + `onClose`, `closeLabel`), controlled `value` / `onChange`, `overflow` with a `+N` menu of all tabs (replaceable via `renderOverflow`), `leading` / `trailing` slots, `className`.
- **`Menu`**: item `icon` and `selected`, `align="start|end"`, controlled `open` / `onOpenChange`, `anchorPoint` for context menus at a point (kept inside the viewport), `className`.
- **`Select`**: object options `{value, label, icon?, description?, disabled?}` (`onChange` gets the original value), `size="sm"`, `className`.
- **State & surface tokens** (all four themes): `--shadow-seg`, `--shadow-composer`, `--status-running`, `--status-unread`, `--status-attention`, `--status-attention-halo`, `--status-error`, `--status-paused`, `--status-done`, `--status-done-halo`, `--divider`, `--bg-hover`, `--bg-selected`, `--text-prose`, `--bg-inset`, `--seg-on`, `--timeline-tick`, `--send-disabled`.
- **Chart ink tokens**: `--chart-ink-1…--chart-ink-4` in `:root`.
- **Dark chart overrides**: the `dark` theme defines its own `--chart-1…--chart-4` and `--chart-ink-1…--chart-ink-4`.
- **Overlay, focus, radius & type tokens**: `--scrim` and `--fs-2xs` (11px) and `--lh-none` (1) in `:root`; `--shadow-focus`, `--shadow-focus-sm`, `--radius-xs` (4px; `pink` 6px) and `--radius-full` (999px) in all four themes. `tokens.json` gains the matching keys plus the `btnSecondaryBg`, `btnSecondaryBorder` and `*Soft` colors that `tokens.css` already had.

### Fixed
- **`setTheme`** now accepts all four themes (`light`, `dark`, `pink`, `neutral`); any other name still falls back to `light`.

## [1.4.0] — 2026-07

### Changed
- **`RichEditor`** now runs on the **Tiptap (ProseMirror)** kernel instead of `execCommand` — robust selection/undo/paste, strike + code + code-block added. Tiptap packages are optional peer deps.
- **`VirtualList`** now supports **variable-height rows** (measured mode via binary-search offsets) in addition to the fixed-height fast path.

## [1.3.0] — 2026-07

### Added
- **`VirtualList`** — windowed rendering for very long lists (10k+ rows).
- **`RichEditor`** — dependency-free WYSIWYG editor (toolbar + contentEditable, `.prose` output).

## [1.2.0] — 2026-07

### Added
- **Storybook** playground with a 4-theme toolbar and stories for Foundations / Inputs / Data / Overlays / Advanced.
- **Heavy components**: `DatePicker`, `Combobox`, `DataTable` (sort + filter + paginate), `Tree`, `CommandPalette` (⌘K).

## [1.1.0] — 2026-07

### Added
- **Packaging**: `package.json` with `exports` map, publishable as `nimbus-ds`; TypeScript declarations in `types/index.d.ts`.
- **Layout tokens**: breakpoints (`--bp-*`), container widths (`--container-*`), z-index scale (`--z-*`).
- **Layout primitives**: `.container`, `.stack`, `.cluster`, `.grid-auto`, `.grid-2`.
- **New components**: `Textarea`, `Drawer`, `Popover`, `Menu`, `Accordion`, `Slider`, `Icon`.
- **Chart palette**: 8 categorical colors (`--chart-1…--chart-8`) + icon size tokens (`--icon-sm|md|lg`).
- **Accessibility**: `prefers-reduced-motion` support, Modal focus trap + focus restore, Select keyboard navigation, visible focus rings on all interactive elements.
- **Docs**: per-component reference (`docs/components.md`), Figma / Tokens Studio sync guide (`docs/figma-sync.md`), `CONTRIBUTING.md`.

### Changed
- Tokenized all hardcoded `z-index` values.
- Switch knob color moved to `--switch-thumb` token.

## [1.0.0] — 2026-07

### Added
- Token layer (`tokens.css` + `tokens.json`) with 4 themes: light (Stripe), dark (Notion), pink, neutral.
- Component library (`css/nimbus.css`): 20+ components + rich-text `.prose`.
- React components (`react/`).
- Documentation site, chat example app, installable skill.
