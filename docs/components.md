# Component Reference

Every component ships as a CSS class API and a React component. Import the styles once (`tokens.css` then `nimbus.css`); import React components from `nimbus-ds/react`.

Legend: **V** = variants · **S** = states · **A11y** = accessibility notes.

## Inputs

### Button
`<Button variant tone size loading disabled type>` · classes `.btn .btn-{primary|accent|secondary|ghost|danger|danger-quiet} .btn-inverse .btn-{sm|lg} .btn-kbd`
- **Look**: monochrome pills (`--radius-full`), 1px edges, no gradients. Heights 28 / 32 / 40px from `--control-sm|md|lg`.
- **V**: primary (theme colour fill: `--btn-bg` with `--btn-fg` text; one per view) / accent (theme colour outline: `--btn-soft-text` text, `--btn-edge` at 55%) / secondary (theme soft tint: `--btn-soft` fill, `--btn-soft-text` text, no edge) / ghost (`--btn-soft-text` text, `--btn-soft` on hover) / danger-quiet (red text and red-tinted edge, for toolbar and row actions) / danger (solid red, for the confirm button of a destructive dialog) · `tone` default / inverse (`.btn-inverse`: light foreground for dark scrims, `--inverse-*` tokens) · sizes sm / md / lg (heights from `--control-sm|md|lg`) · **S**: default, hover, active, disabled (a faint `--btn-soft` tint with faded text), loading, focus-visible. The whole set follows the theme colour, so switching theme recolours every button; danger stays red. Each theme sets the `--btn-*` tokens: most map them to `--primary-bg`, `--primary-hover`, `--primary-active`, `--on-primary`, `--primary-soft`, `--primary-soft-text` and `--primary`; Stripe (one step darker indigo), Neutral (warm charcoal) and Oat (cocoa) use calmer colours of their own.
- **Disabled**: an empty pill with a `--border` edge and `--subtle` text instead of fading the button (ghost has no edge). A `loading` button is disabled too but keeps its colours.
- **Shortcut hint**: `<span class="btn-kbd">⌘N</span>` inside a button renders a mono hint at reduced opacity. SVG icons as direct children are sized to `--icon-sm`.
- `type` defaults to `"button"`, so a Button inside a `<form>` does not submit it; pass `type="submit"` for a submit button. `ref` lands on the native `<button>`.
- **A11y**: native `<button>`, visible focus ring, `disabled` blocks interaction.

### Input / Textarea
`<Input label required hint error size fieldClassName leading>` · `<Textarea label required hint error fieldClassName …>` · classes `.field .input .input-sm .input-affix .input-affix-sm .input-leading` / `.textarea`
- **V**: `size` md (default, `--control-md`) / sm (`.input-sm`, `--control-sm`); `size` is not forwarded to the native `<input>` · **S**: default, hover, focus, disabled, error (`.is-error`)
- `ref` lands on the native `<input>` / `<textarea>`, not on the `.field` wrapper. `className` goes on the `<input>` / `<textarea>`; `fieldClassName` is appended to the outer `.field`.
- **Label & required**: the label text is exactly `label` (no trailing space); with `required` it renders `{label} <span class="req">*</span>` and `required` is also set on the native element, so browser form validation applies (use `<form noValidate>` to opt out).
- **Input `leading`**: an icon inside the field before the text. The `<input>` is wrapped in `.input-affix` (`.input-affix-sm` with `size="sm"`) and the icon sits in `.input-leading` (`aria-hidden`, `--icon-sm`, `--subtle`); the input's left padding makes room for it. Without `leading` there is no wrapper.
- **A11y**: `<label>` linked by `useId()`; `aria-invalid="true"` and `aria-describedby` set only while `error` is set (or `aria-describedby` to hint when `hint` is set). Native `type="time"` and `type="datetime-local"` inherit `--color-scheme` per theme.

### Select
`<Select options value defaultValue onChange placeholder size className>` · classes `.select .select-sm .select-trigger .select-value .select-menu .select-option .select-option.is-disabled .select-ic .select-label .select-desc`
- **V**: `size` md (default, trigger `--control-md`) / sm (`.select-sm`, trigger `--control-sm`, `--fs-sm` text). `options` are strings or `{value, label, icon?, description?, disabled?}`; each option renders `.select-ic` (icon, `aria-hidden`) + `.select-label` + `.select-desc` (description), and the trigger shows the selected option's icon and label. Values are compared with `===` and `onChange` gets the option's original value (a number stays a number). · **S**: default, hover, keyboard highlight, selected (`.is-selected`), disabled (`.is-disabled`: dimmed, not selectable, skipped by the keyboard, no hover highlight).
- **A11y**: `role="listbox/option"`, keyboard: Enter/Space/↓ open, ↑↓ move, Enter select, Esc/Tab close, Home/End jump (↑↓/Home/End skip disabled options), `aria-selected`, `aria-disabled` on disabled options, focus ring on trigger.

### Combobox
`<Combobox options value onChange placeholder>` · classes `.combobox .combobox-menu .combobox-option`
- Filterable autocomplete with match highlighting. **A11y**: `role="combobox/listbox/option"`, `aria-autocomplete="list"`, ↑↓ move, Enter select, Esc close.

### DatePicker
`<DatePicker value defaultValue onChange placeholder min max label disabled error locale id className>` · classes `.datepicker .calendar .cal-grid .cal-day`
- Full-width block input + calendar popover, month navigation, today/selected/other-month/out-of-range (`min`/`max`) states, `Intl.DateTimeFormat` localized month & weekday headers (`locale` defaults to `navigator.language`). `onChange(isoDate, date)`. `ref` and extra props (`onBlur`, `onFocus`, `name`, `aria-*`, `data-*`) forward to the native `<input>`. **A11y**: `role="dialog"`, focusable day cells with focus rings, `aria-invalid`/`aria-describedby` on error, Esc + outside-click close.

### Checkbox / Radio / RadioGroup / CheckboxGroup / Switch / Slider
`<Checkbox label variant description error> <Radio label name variant description> <RadioGroup name label options value defaultValue onChange variant direction error disabled> <CheckboxGroup label options value defaultValue onChange error disabled direction variant> <Switch checked onChange disabled> <Slider label value onChange showValue error>` · classes `.check .check-{button|card} .check-text .check-label .check-desc .radio-group .radio-group-{vertical|horizontal|default|button|card} .checkbox-group .checkbox-group-{vertical|horizontal|card} .switch .slider`
- **V**: Checkbox / Radio `variant` default / button (bordered, `--control-md` high) / card (bordered block, label + `description`); checked, hover, focus-visible and disabled states on button / card use `:has()`. With `description` the text renders as `.check-text > .check-label + .check-desc`.
- **RadioGroup / CheckboxGroup**: `options` are strings or `{value, label, description?, disabled?}`; controlled via `value` or uncontrolled via `defaultValue`; values compared with `===`, `onChange` gets the original value (array for CheckboxGroup). Optional `label` and `error` wrap the group in `.field`. Both support `disabled` (disables the entire group, in addition to per-option `disabled`) and `direction` `"vertical" | "horizontal"` across `default`, `button`, and `card` variants (RadioGroup defaults to `"vertical"` for `default` and `"horizontal"` for `button`/`card`; CheckboxGroup defaults to `"vertical"`). `ref` and extra props forward to the group container (`role="radiogroup"` / `role="group"`).
- **A11y**: RadioGroup is `role="radiogroup"`, CheckboxGroup is `role="group"`, both with `aria-labelledby` when `label` is set and `aria-invalid`/`aria-describedby` when `error` is set. Checkbox and Slider forward `ref` and extra props to their native `<input>`, and link `error` via `aria-invalid` and `aria-describedby`. Switch has `role="switch"`, `aria-checked`, keyboard Enter/Space, focus ring on track; `disabled` sets `aria-disabled`, dims it and takes it out of the tab order. Slider uses native range + `aria-valuenow/min/max`.
- **Slider look**: the track is `--bg-muted` with a `--primary` fill up to the thumb; the fill reads the `--val` custom property (0%–100%) on the `<input>`, which the React `Slider` sets from `value`, `min` and `max`. Plain HTML users set `style="--val: 40%"` themselves. Thumb: `--bg-elev` with a 2px `--primary` ring (WebKit and Firefox).

### IconButton
`<IconButton size variant tone shape active label type>` · classes `.icon-btn .icon-btn-{xs|sm|lg} .icon-btn-{outline|primary} .icon-btn-inverse .icon-btn-square .icon-btn.active`
- **V**: `size` xs (24px) / sm (`--control-sm`) / md (default, `--control-md`) / lg (`--control-lg`), icon size `--icon-sm|md|lg`; `variant` ghost (default) / outline (transparent, `--border-strong` edge, like a secondary button) / primary (theme colour fill like a primary button); `tone` default / inverse (`.icon-btn-inverse`: light foreground for dark scrims, `--inverse-*` tokens); `shape` circle (default, matches the pill buttons) / square (`.icon-btn-square`, `--radius`, for dense toolbars). `.active` is a toggled-on state and uses the brand soft fill. `children` is the icon. · **S**: default, hover, active (`active`: `.active`, kept on hover), disabled, focus-visible.
- **A11y**: native `<button type="button">` (`ref` lands on it); `label` becomes both `aria-label` and `title`, so always pass it. `active` renders `aria-pressed` only when passed (`true` / `false`), so a plain button has no `aria-pressed`.

### Toolbar / CardActions
`<Toolbar label align gap>` · `<CardActions label surface reveal bg radius theme visible>` · classes `.toolbar` · `.toolbar-end` · `.card-actions` · `.card-actions-{elev|table|page}` · `.card-actions-{corner|none}` · `.card-actions-host` · `.is-visible`
- **Toolbar**: a row of controls with `role="toolbar"` and `aria-label={label}`. Every control stays in the Tab order; Left / Right, Home and End also move focus inside the bar.
- **CardActions**: a Toolbar laid over the top edge of a card, table or figure, controls on the right. Put it as the first child of `.card` (with the `Card` component, pass it as `actions`), `.table-wrap` or any element with `.card-actions-host` (these get `position: relative`). It takes no space and lets clicks through until the host is hovered or holds keyboard focus, then fades in (`--dur`). On touch screens (`hover: none` and `pointer: coarse`) it stays shown.
- **Look**: 48px tall (`--sp-12`), padding `--sp-1 --sp-2 0`, gap `--sp-1`, a fade `linear-gradient(to bottom, <bg> 60%, transparent)`, top corners = host radius − 1px.
- **Background**: `surface="auto"` follows the host (`.card` → `--bg-elev`, `.table-wrap` → `--table-head-bg`); `elev` and `table` force one; `page` is for content with no frame: square corners, and the fade comes from the surface the content sits on (`--surface-bg`: `--bg-elev` inside `.card` or the App shell's `.app-main`, `--bg-overlay` inside a dialog, drawer or popover, `--bg` on the bare window); `bg` takes any colour. In CSS, set `--card-actions-bg` and `--card-actions-radius`.
- **Reveal**: `reveal` picks what shows the bar.
  - `card` (default): hovering anywhere on the host, as above.
  - `corner` (`.card-actions-corner`): only hovering the top right corner. The bar shrinks to the buttons plus `--sp-2` all round, which is also the hover area, and the fill is a rounded block (`--radius`, `--shadow-seg`) behind the buttons instead of a full-width fade, so it never covers a chart's title or the middle of an image. Use it on charts, SVG figures and images people look at with the mouse resting on them.
  - `none` (`.card-actions-none`): never on hover, and not kept shown on touch screens; the app shows it with `visible` (`.is-visible`).
  - In every mode the bar shows while one of its buttons has keyboard focus, and `visible` forces it. On touch screens `card` and `corner` stay shown.
- **Fixed white content** (an SVG on white in every theme): `theme="light"` (`data-theme="light"` on the bar). The fade comes from the light theme's `--bg-elev` (white) and the buttons take light-theme colours, so they stay readable in Dark too, with no hard-coded colour.
- Use `IconButton size="sm"` inside. Pass `visible` while a menu opened from the bar is open, so it doesn't fade away.

### SegmentedControl
`<SegmentedControl options value defaultValue onChange size block iconOnly label className>` · classes `.segmented .segmented-sm .segmented-block .segmented-icon-only .segmented-item .segmented-item.active .segmented-ic`
- **V**: pill track and pill segments; `size` md (default, outer height `--control-md`, same as buttons and inputs) / sm (`.segmented-sm`, outer height `--control-sm`); `block` stretches to full width with equal segments; `iconOnly` hides the labels. Options are `{value, label, icon?, disabled?}` (`label` is a string); `icon` renders in `.segmented-ic` (`aria-hidden`). · **S**: default, hover, selected (`.active`), disabled, focus-visible (also on the selected segment).
- **Selection**: controlled via `value`, uncontrolled via `defaultValue`; with neither nothing is selected. Values are compared with `===`; `onChange` gets the option's original value (a number stays a number) and is not called for a disabled segment or the current one.
- **A11y**: `role="group"` with `aria-label={label}`; each segment is a native `<button>` with `aria-pressed`. With `iconOnly` each button gets its label as `aria-label` and `title`.

### Chip
`<Chip icon meta tone selected onClick onRemove removeLabel removeProps disabled size>` · classes `.chip .chip-sm .chip-{primary|success|warning|danger|info} .chip.is-selected .chip.is-clickable .chip.is-disabled .chip-main .chip-ic .chip-label .chip-meta .chip-remove`
- **V**: `size` md (default, `--control-sm` high) / sm (24px); `tone` primary / success / warning / danger / info (soft fill, no border); `icon` renders in `.chip-ic` (`aria-hidden`); the label ellipsizes. `meta` (e.g. a file size) renders in `.chip-meta` after the label inside `.chip-main` (`--subtle`, tabular numbers, does not shrink — the label ellipsizes first). With `onClick` the body (`.chip-main`) is a button and the chip gets `.is-clickable`; with `onRemove` a `.chip-remove` button with a close icon follows the body. · **S**: default, hover (clickable chips without tone / selection), selected (`.is-selected`), disabled (`.is-disabled`, body and remove button both disabled), focus-visible on body and remove button.
- **A11y**: body and remove button are sibling native `<button>`s (no nesting); `selected` renders `aria-pressed` on the body only when passed; the remove button is labelled `removeLabel` (default 移除). `removeProps` (object) is spread onto the remove button before its own `type`, `className`, `aria-label`, `disabled` and `onClick`, which win — use it for `data-*` or `title`.

### ChipGroup
`<ChipGroup label options value defaultValue onChange multiple error disabled size className>` · classes `.chip-group`
- **V**: `options` are strings or `{value, label, disabled?}`; controlled via `value` (`V[]`) or uncontrolled via `defaultValue` (`V[]`); `multiple` defaults to `true` (when `false`, single-select and clicking an already-selected chip keeps it selected). `size` `"sm" | "md"` forwards to each `Chip`. Optional `label` and `error` wrap the group in `.field`; `disabled` disables the entire group in addition to per-option `disabled`. `ref` and extra props forward to the `role="group"` container.
- **A11y**: `role="group"` with `aria-labelledby` when `label` is set, `aria-invalid`/`aria-describedby` when `error` is set; each option is a `Chip` `<button>` with `aria-pressed` and `.is-selected`.

## Display

### Badge / Avatar / Table / Pagination
`<Badge tone dot shape size icon>` · `<Avatar initials src size tone color>` `<AvatarGroup>` · `<Table columns rows variant>` · `<Pagination total page onChange>` · classes `.badge .badge-{neutral|primary|success|warning|danger|info} .badge-rect .badge-sm .badge-ic` · `.avatar .avatar-sm .avatar-lg .avatar-{success|warning|danger|info|neutral}` · `.table-wrap(-plain) table.data(.data-plain|.data-subtle|.data-brand|.data-striped|.data-compact) .cell-{left|center|right} .cell-nowrap .cell-person` · `.meter .meter-val .progress-xs .bar-{success|warning|danger}`
- **V**: Badge tone neutral / primary / success / warning / danger / info; `shape` pill (default) / rect (`.badge-rect`); `size` md / sm (`.badge-sm`); `icon` renders in `.badge-ic` after the dot (`aria-hidden`).
- Avatar: tinted fill with matching text, `tone` primary (default: `--primary-soft` / `--primary-soft-text`) / success / warning / danger / info / neutral (`.avatar-{tone}`). `color` still works and paints a solid background with white text, overriding `tone`.
- Table: hairline style. The header has a faint fill one shade off the card (`--table-head-bg`) with `--muted` 12px medium text over a `--divider` rule, the header row is 40px, rows are 44px with `--divider` lines, no zebra stripes, `--bg-hover` on hover; `.table-wrap` is a bordered card with no shadow. Add `.data-striped` for zebra stripes on very wide tables, `.data-compact` for 36px rows. `variant="subtle"` (`.data-subtle`): kept for compatibility; the header now looks like the default and only the first column is medium weight. `variant="brand"` (`.data-brand`): the primary-filled uppercase header. `variant="plain"`: no card, flush first and last columns, no hover fill.
- Table cells: `.cell-person` lines up an `.avatar-sm` (20px) and a name; `.meter` shows a number with a 64×4px `.progress-xs` bar (`.bar-success|warning|danger` colour the fill). Columns accept `align` (`"left" | "center" | "right"`), `nowrap` (single-line ellipsis), and `width` (applied to `<th>`). Pagination collapses with `…`; page buttons are round `--control-md` targets with no edge, the current page is an ink fill (same as a primary button).
- **A11y**: Pagination buttons are native `<button>` with focus rings; disabled prev/next.

### DataTable
`<DataTable columns rows searchable pageSize variant>` · classes `.datatable table.data th.sortable` (+ `.table-wrap-plain table.data-plain` / `table.data-subtle` / `table.data-brand` for `variant`)
- Column sorting (click sortable header → asc/desc, `aria-sort`; the `.sort-caret` chevron shows on hover and stays on the sorted column, flipped for ascending), global filter input, optional pagination (`pageSize`). Columns: `{key, header, sortable?, render?, align?, nowrap?, width?}`.

### Tree
`<Tree data defaultExpanded onSelect>` · classes `.tree .tree-row .tree-toggle`
- Expandable hierarchy, folder/file icons, select + expand. Nodes: `{id, label, children?}`. **A11y**: `role="tree/treeitem"`, `aria-expanded/selected`, keyboard Enter/Space, focus ring.

### CommandPalette
`<CommandPalette open onClose onOpen commands>` · classes `.cmdk-overlay .cmdk .cmdk-item`
- ⌘K / Ctrl+K launcher (pass `onOpen` to bind the global hotkey), fuzzy filter, ↑↓ navigate, Enter run, Esc close. Commands: `{label, shortcut?, icon?, onRun?}`. **A11y**: `role="dialog/combobox/listbox/option"`, autofocus input, focus-visible items.

### VirtualList
`<VirtualList items itemHeight | estimateHeight height overscan renderItem>` · classes `.vlist .vlist-item`
- Windowed rendering — only visible rows (+overscan) are in the DOM, so 10k+ items scroll smoothly. **Two modes**: pass `itemHeight` (number) for the fixed-height fast path, or omit it for **measured variable-height** rows (each row is measured, offsets recomputed via binary search). **A11y**: `role="list/listitem"`.

### RichEditor
`<RichEditor defaultValue onChange placeholder>` · classes `.editor .editor-toolbar .editor-content`
- WYSIWYG on the **Tiptap (ProseMirror)** kernel: bold/italic/strike/code, H1/H2, blockquote, code block, ordered/unordered lists, link, undo/redo. Editable area carries `.prose`; `onChange` returns HTML; button states reflect the selection.
- **Peer deps** (only needed if you use RichEditor): `@tiptap/react @tiptap/pm @tiptap/starter-kit @tiptap/extension-link @tiptap/extension-placeholder`. Marked optional so the rest of the library stays dependency-free.

### Icon
`<Icon name size tone>` · class `.icon .icon-{sm|lg|xl} .icon-{muted|primary|attention|success|danger}` · sizes from `--icon-sm|md|lg|xl`
- Names: check, close, chevron-down, chevron-right, search, plus, info, warning, menu, external, help, error, star, heart, calendar, location, person, phone, mail, cart, credit-card, arrow-right, maximize, minimize, download, copy, trash, eye, folder, file, image, video, clock, send, fork, regenerate, rewind, dots, home, chat, tasks, workflow, bolt, files, settings, sliders, sidebar, panel-right, panel-right-open, panel-right-close, arrow-left, chevron-left, chevron-up, pen, link, folder-open, circle-check, circle-x, circle, loader, globe, terminal, plug, canvas, flow, code, git-branch, git-commit, git-merge, git-pull-request, diff, bug, database, server, cloud, package, cpu, play, pause, stop, upload, filter, lock, key, shield, bell, sparkles, layers, hash, monitor, laptop, smartphone, tablet, keyboard, mouse, printer, hard-drive, memory, usb, headphones, mic, battery, power, wifi, wifi-off, bluetooth, signal, router, network, browser, activity, qr-code, gauge, sort, sort-asc, sort-desc, arrow-up, arrow-down, forward, reply, share, toggle-on, toggle-off, minus, undo, redo, refresh, save, eye-off, dots-vertical, grip, pin, bookmark, tag, archive, log-in, log-out, zoom-in, zoom-out, list, grid, clipboard, move, file-sheet, file-text, file-pdf, file-slides, volume, volume-off, circle-bolt, circle-dashed, circle-pause, circle-stop, circle-limit, money-bag. All are 16px line icons (1.5 stroke, round caps). `aria-hidden` by default. `spin` adds `.icon-spin` (continuous rotation, stops under reduced motion), e.g. `<Icon name="loader" spin />`.
- Similar pairs: `regenerate` (redo an AI answer) vs `refresh` (reload data); `fork` (branch a conversation) vs `git-branch` (code branches); `menu` (open navigation) vs `list` (list view); `maximize`/`minimize` (window or panel size) vs `zoom-in`/`zoom-out` (content scale); `send` (send a message) vs `forward` (pass a message on) vs `share` vs `external` (open elsewhere).
- **Big nav icons** (`size="xl"`, `--icon-xl` = 1.375rem, about 25px at an 18px root): for a big rail or other large entry points. Scaling the 16px art up thickens the line and looks soft, so these 17 are redrawn on a 24 grid: home, chat, clock, workflow, bolt, files, settings, tasks, folder, search, grid, bell, person, calendar, sparkles, plus, canvas. Other names still work at xl; they reuse the 16px drawing with a thinner stroke, so the line weight matches. Don't stretch icons with CSS `zoom`, `transform: scale()` or as images; set the size instead.
- **File types**: `file` (any file), `file-text` (docx, md, txt), `file-sheet` (xlsx, xls, csv, tsv), `file-pdf` (pdf), `file-slides` (pptx), plus `image` and `code`. The five file icons share one outline, so they read as a set side by side. `volume` / `volume-off` are mute and unmute.
- **`iconSvg(name, options)`**: the same `<svg>` as `<Icon name=… />`, as an HTML string, for code that builds HTML as text (a marked renderer, a code block's copy button). Options are `size`, `tone`, `spin`, `className` like Icon, plus `attrs` (extra `<svg>` attributes, escaped). The output matches `<Icon />` exactly (classes, `aria-hidden`, size style, stroke), so the same CSS applies to both. No React: `import { iconSvg } from "nimbus-ds/icons"` runs in plain Node (it is also exported from `nimbus-ds`). An unknown name or tone throws. `ICON_NAMES` lists every name.
- `tone`: default (`currentColor`) / muted (`--muted`) / primary (`--primary`) / attention (`--status-attention`) / success (`--status-done`) / danger (`--status-error`).

### Count badge
classes `.count-badge .count-badge-{running|attention|error|paused|done}` (no modifier = unread)
- **V**: a solid status pill for a number, e.g. the unread count on an app-rail icon. Background `--status-*`, text `--on-status-*`, `--fs-2xs` semibold tabular figures, at least 1.125rem wide.
- **A11y**: the number alone says little; give the host an `aria-label` such as "3 条未读".
- **Tokens**: `--on-status-{running|unread|attention|error|paused|done}` are the text colours for any solid `--status-*` background, checked at 4.5:1 in every theme. Use them instead of `--on-primary` there.

### StatusDot
`<StatusDot status variant size halo label>` · classes `.status-dot .status-dot-{running|unread|attention|error|paused|done|neutral} .status-dot-{md|lg} .status-dot-ring .status-dot-spin .status-dot-halo`
- **V**: `status` running / unread / attention / error / paused / done / neutral (default, `--subtle`), colors from `--status-*`; `variant` solid (default) / ring (outlined) / spin (rotating arc, `.status-dot-track` + `.status-dot-arc` svg). `size` sm (default, `--dot-sm`) / md / lg applies to solid only: ring is always `--dot-lg`, spin always `--icon-sm`. `halo` adds a 3px ring of `--status-done-halo` / `--status-attention-halo` / `--status-error-halo` for done / attention / error only, and never for spin.
- **A11y**: with `label` the dot is `role="img"` + `aria-label`; without it, `aria-hidden="true"`. The spin animation stops under `prefers-reduced-motion`.

### StatusIcon
`<StatusIcon status size label>` · `statusIconSvg(status, options)` · classes `.status-icon .status-icon-{idle|queued|running|loading|background|pending|warning|failed|paused|limit|stopped|done}`
- **What it is for**: a run state, "what is the situation now". Each state is one circle-framed mark in one colour, so a list of tasks reads at a glance. Actions ("what happens if I press it") are not states: use plain `play`, `pause`, `stop`, `refresh`, `close` icons in the text colour, inside buttons.

| status | label | icon | colour | matching StatusDot |
|---|---|---|---|---|
| idle | 未开始 | circle | `--subtle` | neutral |
| queued | 排队中 | clock | `--status-paused` | paused |
| running | 运行中 | circle-bolt | `--status-running` | running |
| loading | 加载中 | loader (spins) | `--status-running` | running (spin) |
| background | 后台中 | circle-dashed | `--info` | running |
| pending | 待确认 | error (! in a circle) | `--status-attention` | attention |
| warning | 有异常 | warning | `--status-error` | error |
| failed | 已失败 | circle-x | `--status-error` | error |
| paused | 已暂停 | circle-pause | `--status-paused` | paused |
| limit | 达上限 | circle-limit (top line, arrow up) | `--status-attention` | attention |
| stopped | 已停止 | circle-stop | `--status-paused` | paused |
| done | 已完成 | circle-check | `--status-done` | done |

- **V**: `size` as Icon (default `--icon-md`; `"xl"` for the big rail). `loading` always spins and stops under `prefers-reduced-motion`. An unknown `status` throws.
- **A11y**: with `label` the svg is `role="img"` + `aria-label`; without it, `aria-hidden="true"` (put the state in nearby text instead).
- **String form**: `statusIconSvg(status, { size, label, className, attrs })` returns the same `<svg>` for HTML built as text (also from `nimbus-ds/icons`). `STATUS_ICONS` maps each state to its icon name; `STATUS_NAMES` lists the states.

### Hint
`<Hint icon tone>` · classes `.hint .hint-{warning|danger|success} .hint-ic .hint-text`
- **V**: `tone` default (`--subtle`) / warning / danger / success; `icon` renders in `.hint-ic` (`aria-hidden`, sized 1em). Renders a `<p>`; children sit in `.hint-text`.
- Field labels: secondary text in a `.field label` goes in `<small>` (`.field label small`: `--fs-xs`, regular weight, `--subtle`).

### Text
`<Text variant tone weight as truncate className>` · classes `.text .text-{display|page|heading|title-lg|title|body|label|ui|caption} .text-{inherit|muted|strong|subtle|attention|success|danger} .text-{regular|medium|semibold} .text-truncate`
- **Inside controls**: a Text inside a control that sets its own foreground (`.btn`, `.icon-btn`, `.chip`, `.badge`, `.count-badge`, `.tab`, `.segmented-item`, `.menu-item`, `.select-option`, `.combobox-option`, `.cmdk-item`, `.page-btn`, `.editor-btn`, `.toast`, `.avatar`) takes the control's colour and type (`font: inherit`), so a label stays readable in every theme and follows the disabled state. An explicit `tone` still wins, and `weight` still applies. Elsewhere, `tone="inherit"` (`.text-inherit`) takes the parent's colour.
- **V**: `variant` picks a type role from `--type-*` (size / line height, weight): display 28/36 semibold, tabular numbers / page 22/30 semibold / heading 18/26 semibold / title-lg 16/24 semibold / title 15/22 semibold / body (default) 15/24 / label 14/22 medium / ui 14/22 / caption 12/16 (px at the default 16px root) `--muted`. Headings use `--text-strong`; `tone` overrides variant color (`--warning-text`, `--success-text`, `--danger-text` for status tones); `weight` overrides variant weight; `truncate` applies single-line ellipsis; `as` defaults to `"div"` for display, page, heading, title-lg and title, and `"span"` otherwise.

## Containers & navigation

### Card / Tabs / Accordion
`<Card title headerExtra footer actions variant tone>` · `<Tabs items defaultActive value onChange variant size onClose closeLabel overflow renderOverflow leading trailing className>` · `<Accordion items multiple defaultOpen>` · classes `.card .card-flat .card-{attention|danger} .card-head .card-body .card-foot` · `.tabs-root .tabs-bar .tabs .tabs-pill .tabs-sm .tabs-overflow .tab .tab-ic .tab-marker .tab-label .tab-icon-only .tab-close .tab-closable .tab-clipped .tabs-more .tab-panel`
- **V**: Card `variant` default / flat (`.card-flat`: no shadow, `--radius-lg` like the default card, compact header and footer aligned to `--sp-4` horizontal padding, `--divider` rules, transparent footer); `tone` default / attention / danger (`.card-attention` `--status-attention`, `.card-danger` `--status-error` 1px border only, background unchanged, works on both `default` and `flat`). `title` accepts `ReactNode` (`.card-head h4` flex-aligns icon + text). `actions` renders as the card's first child, outside `.card-body`, for a `<CardActions>`.
- **Tabs V**: `variant` underline (default; 40px high, `--fs-sm` labels, the active tab is `--text-strong` with an ink underline) / pill (`.tabs-pill`: `--control-sm` high pills, max 150px wide, active tab on `--bg-inset`); `size` md / sm (`.tabs-sm`; pill has one size and ignores it). Items are `{key, label?, content?, icon?, closable?, attrs?, className?, closeLabel?, marker?}`: `icon` renders in `.tab-ic` (`aria-hidden`), the label in `.tab-label` (ellipsis), and a `.tab-panel` is rendered only for items with `content`. `leading` / `trailing` render in `.tabs-bar` before / after the tablist. · **S**: default, hover, active, focus-visible.
- **Tabs item fields** (all optional, applied to the `.tab` element only): `attrs` (object) is spread onto `.tab` before the component's own `role` / `aria-selected` / `tabIndex` / `className` / handlers, which win — use it for `data-*`, `title`, `aria-label`; `className` is appended to `.tab`; `closeLabel` is that item's close-button label (falls back to the Tabs `closeLabel`). With `label` `null` / `undefined` / `""` the tab is icon-only: no `.tab-label`, `.tab` gets `.tab-icon-only` (a hook, no CSS of its own); give it a name via `attrs["aria-label"]`, which the default overflow menu also shows. `marker` renders as `.tab-marker` inside `.tab-ic` after the icon (top-right corner), only when `icon` is set; `.tab-ic` is `aria-hidden`, so put the marker's meaning in `attrs.title` or `attrs["aria-label"]`.
- **Tabs width**: inside `.tabs-bar` the underline tablist takes the free width (`flex: 1`, so its bottom rule spans the row); the pill tablist sizes to its content (`flex: 0 1 auto`), so `trailing` follows the last tab, and it still shrinks to 0 when space runs out (overflow behaves the same). For a right-aligned trailing with pills, give it `margin-left: auto`.
- **Tabs selection**: uncontrolled via `defaultActive`, controlled via `value`; `onChange(key)` fires only when the key changes.
- **Tabs closing**: items with `closable` get a `.tab-close` button (label `closeLabel`, default 关闭) when `onClose` is passed; it is visible on hover, on the active tab and while focus is inside the tab. Clicking it or pressing Delete on the tab calls `onClose(key)` and does not change the selection. Tabs does not pick a neighbour after a close — use closable tabs controlled: remove the item and pass the new `value` yourself.
- **Tabs overflow**: `overflow` measures the tablist after every render and on resize (`ResizeObserver`); tabs past its right edge get `.tab-clipped` (hidden, still in layout) and a `+N` button (`.tabs-more`) opens a Menu (`align="end"`) listing all tabs with the current one selected. `renderOverflow({count, hiddenKeys, items, value, select})` replaces that control. Known limits: the active tab can itself be clipped and is then only reachable from the overflow list; tabs cannot be closed from the default list — build that with `renderOverflow`.
- **A11y**: Tabs `role="tablist/tab/tabpanel"`, `aria-selected`, tabIndex + Enter/Space, Delete closes a closable tab, focus ring (inset ring under `overflow`, where an outer ring would be clipped); the close button is a native `<button>` with `aria-label`. Accordion header `aria-expanded`, body `hidden`.

### SideNav / NavItem
`<SideNav aria-label>` `<SideNavSection>` `<NavItem icon active count href onClick>` · classes `.sidenav .sidenav-section .nav-item .nav-item.is-active .nav-label .nav-count .nav-icon`
- **V**: a left-rail list on `--bg-subtle`. `NavItem` renders `<a>` with `href`, otherwise `<button>`; `icon` (16px) sits left in `--muted`, `count` right-aligned. · **S**: default, hover (`--bg-hover`), active (`.is-active`: `--bg-elev` with a 1px `--border` ring, icon in `--primary`), focus-visible. The container has no fixed width; set it on the layout (220px reads well).
- **A11y**: `SideNav` is a `<nav>` (give it `aria-label`); the active item gets `aria-current="page"`.

### Steps / Step
`<Steps>` `<Step status title desc meta mark>` · classes `.steps .step .step.is-{done|running|waiting|error|todo} .step-mark .step-title .step-desc .step-meta`
- **V**: a vertical timeline for a run or a process. `status` done (filled `--status-done` circle with a check, connector line tinted) / running (spinning `--primary` ring) / waiting (`--status-attention` ring) / error (filled `--status-error` with a cross) / todo (grey ring, muted title). `desc` is a second line under the title, `meta` sits right (time, duration). `mark` replaces the circle's content, e.g. a step number.
- **A11y**: `<ol>` / `<li>`; each step carries its status as screen-reader text (`.sr-only`), and the running step has `aria-current="step"`. The running ring stops under `prefers-reduced-motion`.

### Stat
`<Stat label value delta trend>` · classes `.stat .stat-label .stat-value .stat-delta .stat-delta.is-{up|down}`
- **V**: one KPI tile (card surface, `--radius-lg`): small label, `--fs-2xl` tabular number, optional delta. `trend` up (`--success-text`) / down (`--danger-text`) / flat (`--muted`). Lay several out with `.grid-auto`.

### SettingRow
`<SettingRow title description>{control}</SettingRow>` · classes `.setting-row .setting-row-main .setting-row-title .setting-row-desc .setting-row-control`
- **V**: title and description on the left, a control (Switch, Select, Button) on the right. Consecutive rows draw a `--divider` between them; put them in a `Card` (`.card-body` padding 0) for a settings panel.

### Kbd
`<Kbd>K</Kbd>` · `<Kbd keys={["⌘", "K"]} />` · classes `.kbd .kbd-group`
- **V**: a keyboard key in `--font-mono` on `--bg-elev`, with a 2px bottom border. `keys` renders a group of keys.
- **A11y**: renders native `<kbd>`.

### ListItem / SectionLabel
`<ListItem as leading description trailing actions selected disabled onClick mainProps className>` · `<SectionLabel count actions className>` · classes `.list-item .list-item.is-clickable .list-item.is-selected .list-item.is-disabled .list-item.has-actions .list-item-main .list-item-leading .list-item-body .list-item-title .list-item-desc .list-item-end .list-item-trailing .list-item-actions` · `.section-label .section-label-text .section-label-count .section-label-actions`
- **V**: `leading` (icon / avatar), title (`children`) + `description` (second line, ellipsized), `trailing` (meta such as time or count) and `actions` (buttons). `actions` share one cell with `trailing`: they are hidden until the row is hovered or has focus inside, then `trailing` is hidden, and the cell keeps the wider of the two so the row does not jump. · **S**: default, hover, selected (`.is-selected`), disabled (`.is-disabled`: no actions rendered), focus-visible (ring on the whole row).
- **Clicking**: with `onClick` the main part (`.list-item-main`) is a `<button>` stretched over the whole row, so clicking anywhere except `actions` calls `onClick`; `actions` are a sibling of that button, so their clicks never reach `onClick`. Without `onClick` the main part is a `<div>`. `mainProps` (object) is spread onto `.list-item-main` in both cases, before the component's own props (`type`, `className`, `onClick`, `disabled`, `aria-current` on the button; `className`, `aria-current` on the div), which win — use it for `data-*`.
- **Root tag**: `as` `"div"` (default) or `"li"` (use `"li"` inside a `<ul>` / `<ol>`); other props go on the root.
- **Content rule**: `leading`, `children`, `description` and `trailing` must not contain interactive elements — the first three sit inside the main button and `trailing` has `pointer-events: none`. Put anything clickable in `actions`.
- **SectionLabel**: group heading with text, `count` (rendered whenever not `null` / `undefined`, `0` included) and `actions` shown on hover / focus at the right.
- **A11y**: selected rows have `aria-current="true"` on `.list-item-main`; Enter / Space are handled by the native button.

### Layout primitives (`Stack` / `Cluster`)
`<Stack gap align justify as className>` · `<Cluster gap align justify wrap as className>` · classes `.container(-sm|md|xl)` · `.stack` · `.cluster` · `.cluster-nowrap` · `.gap-{1|2|3|4|5|6|8|10|12}` · `.align-{start|center|end|stretch|baseline}` · `.justify-{start|center|end|between|around|evenly}` · `.grid-auto` (`--grid-min`) · `.grid-2` (collapses ≤768px).
- `gap` maps to `--sp-*` tokens via `.gap-*` modifier classes (or override via `style="--gap: var(--sp-2)"`). `Cluster` defaults `wrap` to `true`; pass `wrap={false}` for `.cluster-nowrap`. `as` defaults to `"div"`.

### App shell (`AppShell` / `AppRailItem` / `AppRailSpacer`)
`<AppShell rail sidebar header layout railSize className>` · `<AppRailItem active label as>` · `<AppRailSpacer>` · classes `.app-shell .app-rail(.app-rail-lg) .app-rail-item(.is-active) .app-rail-spacer .app-sidebar .app-main .app-head .app-body`
- **Look**: the icon rail sits on `--bg`; the sidebar and the main area share one white panel (`--bg-elev`, 1px `--border-strong` outer edge, `--radius-xl`, `--shadow-panel`) with a `--divider` hairline between them, and both title bars share one bottom rule. `layout="split"` (`.app-shell-split`) is the older look: sidebar on `--bg`, only the main area is a card.
- **V**: `rail` (icon column, 56px), `sidebar` (280px, scrolls), `header` (title bar of the main card, 56px, divider under it), children go in `.app-body` (scrolls). Active rail item: `--primary-soft` fill with a `--primary` icon. Selected rows in the sidebar use `--bg-selected` with no outline.
- **Big rail** (`railSize="lg"`, `.app-rail-lg`): fixed 80px rail, 52px buttons with `--radius-xl`, 32px icons, 8px gap, 12px top and bottom padding (`--rail-lg-w/item/icon/gap/pad`). These stay in px on purpose: the macOS 26 window buttons are 60px wide (3 × 14px, 9px apart) and don't scale with the font, so the rail keeps them centred with 10px each side; the 52px buttons sit centred with 14px each side. For a hidden title bar, put the window buttons at x 10px, vertically centred on the 3.5rem title bar. Every `<Icon>` inside the rail defaults to `size="xl"` (24-grid art, line about 2.3px at 32px). With raw SVGs, use the 24-grid paths (viewBox `0 0 24 24`, stroke 1.75).
- **Platform** (frameless window): call `setPlatform("mac" | "win" | "linux")` (or `"auto"`) to set `data-platform` on `<html>`. **mac**: the rail starts below the title bar so the traffic lights fit above it; use `railSize="lg"` and put the lights at x 10px, centred on the 3.5rem title bar. **win**: the panel runs flush to the top and right window edges, and the main title bar keeps `--win-controls-w` (138px) free on the right for the caption buttons (minimise, maximise, close; Electron `titleBarOverlay`, 32px tall). **win / linux**: thin scrollbars in the theme's colours.
- **Labels** (big rail only): `railLabels` on `AppShell` turns labels on for every item; `showLabel` on one `AppRailItem` overrides it. The item becomes a 72 × 56 button (4px from each rail edge) with a 26px icon (`--rail-lg-label-icon`; smaller than the 32px icon of the unlabeled rail, so icon and text read as one), drawn with a lighter 1.5 line on the 24 grid (`--rail-lg-label-stroke`, about 1.6px, so it matches the 12px label), a 4px gap and one line of 12px / 16px text, and items sit 8px apart like the unlabeled rail, so each label has room before the next icon (18px). All of it is fixed px like the rail. The hover and active fill covers icon and text together; the active label is semibold. Tokens: `--rail-lg-label-item-w`, `--rail-lg-label-icon`, `--rail-lg-item-h`, `--rail-lg-label-gap`, `--rail-lg-label-size`, `--rail-lg-label-line`, `--rail-lg-label-item-gap`, `--rail-lg-label-inset`.
  - **Long labels**: one line, up to 68px. Text never shrinks; anything longer ends in an ellipsis, and the full label stays in the tooltip and the accessible name. That fits up to 5 Chinese characters or about 11 Latin letters (Capabilities is 67px). Keep labels to one or two words.
  - **Badge**: `badge` (and `badgeTone`) puts a count badge on the icon's top right corner, 6px past it, with or without a label. In the big rail the badge is a fixed 18px (`--rail-lg-badge-size`, `--rail-lg-badge-offset`, `--rail-lg-badge-pad`). With raw HTML, wrap the icon in `.app-rail-icon` and put `.count-badge` inside it.
  - **Busy**: `busy` puts a running spinner (same as `StatusDot` `running` `spin`) in the badge's place while something behind the entry is still working, e.g. a chat that runs on while another page is open. A shown badge wins. The icon gets a round cut-out behind the spinner, so it works on the plain, hover and active backgrounds. With raw HTML, add `.is-busy` to `.app-rail-icon` and put `<span class="app-rail-busy">` with the spin dot inside it.
  - **Icon-only items in a labelled rail**: an item without a label inside a `railLabels` rail (`showLabel={false}`, or a `RailLabelsContext.Provider value={false}` around a group, e.g. usage, company and settings at the bottom) uses the same 26px icon and 1.5 line as the labelled items, in a 72 × 44 button (`--rail-lg-label-solo-h`) so its fill lines up with theirs; its badge follows the icon. A rail with no labels at all keeps 52px buttons and 32px icons.
  - **Raw HTML**: `<nav class="app-rail app-rail-lg app-rail-labels">` and `<a class="app-rail-item has-label"><span class="app-rail-icon"><svg/></span><span class="app-rail-label">首页</span></a>`.
- **Alignment guides** (big rail on macOS, default font size): two axes hold at every font size.
  - **Vertical axis, x 40**: the centre of the yellow traffic light, the rail's centre line and the centre of every rail button and icon are the same line.
  - **Horizontal axis**: the traffic lights' centre and the title text's centre both sit on the centre line of the 3.5rem title bar (y 31.5 / 36 / 40.5 / 45 at the 14 / 16 / 18 / 20px font sizes; the window buttons' top edge goes at y 24 / 29 / 34 / 38).
  - **Sizes** (the drawing shows the labeled rail at the default 16px): traffic lights 10 · 14 · 9 · 14 · 9 · 14 · 10 across the 80px rail; window top margin 0.5rem, title bar 3.5rem, then 8px to the first button. Labeled: 72 × 56 buttons, 4px each side and 8px between, inside 5 · icon 26 · 4 · text 12/16 · 5. Unlabeled: 52px buttons with 14px each side and 8px between, icons 32px.

  ![Big rail alignment guides](images/rail-lg-redline.png)
- **A11y**: rail is a `<nav>`, sidebar an `<aside>`, main a `<main>`; `AppRailItem` needs `label` (becomes `aria-label` and `title`), active item has `aria-current="page"`.

### Divider
`<Divider orientation className>` · classes `.divider .divider-{horizontal|vertical}`
- **V**: `orientation` `"horizontal"` (default, `<hr>`) / `"vertical"` (`<div>`, `align-self: stretch` inside flex rows). 1px `--border` line.
- **A11y**: `role="separator"` and `aria-orientation`.

### DescriptionList
`<DescriptionList items size className>` · classes `.desc-list .desc-list-sm`
- **V**: `items` `[{term, description}]`, `size` md (default) / sm (`.desc-list-sm`). Two-column CSS grid (`auto minmax(0, 1fr)`) with `<dl><dt><dd>`; terms in `--muted`, descriptions wrap cleanly.

## Overlays & feedback

### Modal / Drawer / Popover / Menu
`<Modal open onClose title description footer size>` · `<Drawer open onClose side>` · `<Popover trigger align>` · `<Menu trigger items align open onOpenChange anchorPoint label className>` · classes `.overlay .modal .modal-{sm|lg}` · `.menu-wrap .menu .menu-end .menu-fixed .menu-item .menu-item.danger .menu-item.is-selected .menu-ic .menu-sep`
- **V**: Modal `size` picks both the width and the use. Choose by what the dialog asks, not by how much fits:

  | size | width | use for | content |
  |---|---|---|---|
  | `sm` | 420 | confirming one thing (delete, sign out, discard changes) | the question as title, one or two sentences on what happens; no inputs |
  | `md` (default) | 520 | filling in or choosing (add, rename, change password), even with a single field | fields, one per row |
  | `lg` | 720 | long content that is mainly read (preview, detail) | anything |

- **Layout**: 24px padding on every side, title 16/24, an optional muted `description` line under it, footer right-aligned with cancel first and the main button last, no divider. `.modal-body` spaces its direct children (md / lg 20px, sm 12px): pass fields as direct children and add no wrapper, gap or width of your own. Height follows the content; a dialog taller than the window scrolls with the overlay. A dialog that goes through several steps keeps one size and one height.
- **Menu V**: items are `{label, onSelect?, danger?, disabled?, icon?, selected?}` or `{separator: true}` (`.menu-sep`); `icon` renders in `.menu-ic` before the label, `selected` adds `.is-selected` (neutral `--bg-selected` fill, `--text-strong`). Hover and keyboard focus use `--bg-hover`. `align` start (default) / end (`.menu-end`, right edge of the trigger). · **S**: default, hover, focus-visible, disabled, danger, selected.
- **Menu open state**: uncontrolled, or controlled via `open` + `onOpenChange(open)`; trigger click, outside click, Esc and item click all go through `onOpenChange`. The document `click` / `keydown` listeners are attached only while the menu is open. A closed menu is `visibility: hidden` (switched only after the fade-out, via a delayed `visibility` transition), so its items cannot be reached with Tab.
- **Context menu**: pass `anchorPoint={{x, y}}` (viewport coordinates) with `open` and no `trigger`; the menu becomes `position: fixed` (`.menu-fixed`, `align` ignored) at that point and is shifted to stay 8px inside the viewport. Usage: listen to `contextmenu` yourself, call `preventDefault()`, then set `anchorPoint` from `clientX` / `clientY` and `open={true}`; close via `onOpenChange`. Known limit: inside an ancestor with `transform` (e.g. `.modal`) `position: fixed` is relative to that ancestor, so the point is off.
- **A11y**: Modal & Drawer `role="dialog" aria-modal`, **focus trap + focus restore on close**, Esc + scrim close. Menu `role="menu/menuitem"` (`label` becomes the menu's `aria-label`; items are `type="button"`), outside-click + Esc close, selected item has `aria-current="true"`, icons are `aria-hidden`. z-index from `--z-overlay` / `--z-dropdown`.

### Outline (document table of contents)
`<Outline items activeId onSelect label density sticky closeOnSelect openDelay closeDelay>` · classes `.outline .outline-sticky .outline-compact .outline-rail .outline-tick .outline-card .outline-list .outline-item .outline-link .is-open .is-active`
- **What it is**: a narrow rail (about one icon wide, 1.5rem) beside long content, one tick per heading in document order; it opens a card with the heading list on hover or keyboard focus. The consumer gives `items` (`{id, text, level 1–6}`), `activeId` and `onSelect(id)`, and does the scrolling and scroll-spy itself.
- **Rail**: tick width by level (1: 1rem, 2: .75rem, 3: .5rem, 4–6: .375rem), `--subtle` at reduced opacity, full opacity on hover; the active tick is `--text-strong`. Ticks keep a .375rem gap (.25rem in compact) and squeeze down to 1px so the rail fits `--outline-max-h` (default: viewport height minus 3rem); past that the rail scrolls (no scrollbar shown) and keeps the active tick in view. Set `--outline-max-h` to the visible height of the scroll container.
- **Card**: `--bg-overlay`, `--border`, `--radius-lg`, `--shadow-pop`; opens over the rail at the same top-left, kept 8px inside the viewport, width fits the longest heading between 11rem and 20rem and never wider than the room to the viewport's right edge (so it works in a 400px side pane). Max height 28rem, then it scrolls inside and opens scrolled to the current heading. Left track `--border` with a `--text-strong` marker beside the current heading; current text `--text-strong` semibold, others `--muted`; hover `--bg-hover` with `--radius`; one line with an ellipsis (full text in `title`); indent `--sp-3` per level (levels 4–6 share level 4's indent). `density="compact"` tightens rows and tick pitch. Fades in with `--dur`; under `prefers-reduced-motion` it only fades.
- **Open / close**: opens 60ms after the pointer enters the rail or when the rail gets focus; closes 160ms after the pointer leaves rail and card (not while a heading has focus), when focus leaves, on Esc (focus returns to the rail) and after a heading is chosen (`closeOnSelect`, default true; focus returns to the rail). Touch does not open it on hover; a tap on the rail opens it.
- **Keyboard & a11y**: the rail is `role="button"` with `aria-label={label}`, `aria-expanded`, `aria-controls`; Tab reaches it, ↓ / ↑ / Enter / Space open the card and move focus to the current heading. In the card ↓ / ↑ move, Home / End jump, Enter chooses, Esc closes. The list is a `nav` with the same `aria-label`; headings are buttons with a roving tabindex, the current one has `aria-current="location"`. While closed the card is `inert`. Every focus move inside the Outline uses `focus({ preventScroll: true })` and the card scrolls itself to keep the focused row visible, so a smooth scroll you start in `onSelect` (`scrollTo({ top, behavior: "smooth" })`) is not cancelled.
- **Placement**: recommended, put `<Outline sticky>` and the content side by side inside the scroll container (first flex or grid column); `--outline-top` sets the sticky offset. Or wrap the scroll container in a `position: relative` box and place the Outline with `position: absolute` outside the scroller. The card is `position: fixed`, so `overflow: hidden` on any parent does not clip it, but an ancestor with `transform`, `filter` or `contain: paint` would; avoid those around it. While open, `.outline.is-open` gets `z-index: var(--z-dropdown)`, so the card stays above later positioned content (for example docx pages with `position: relative`) whether or not the Outline is sticky; content with a z-index above `--z-dropdown` would still cover it.

### Alert / Toast / Tooltip / Progress / Skeleton / Empty / Spinner
`<Alert tone title size shape icon action elevated bodyTitle>` · `.toast` · `<Tooltip content>` · `<Progress value>` · `<Skeleton>` · `<Empty glyph title description action className>` · `<Spinner size label aria-label>` · classes `.alert .alert-{info|success|warning|danger|neutral} .alert-sm .alert-pill .alert-elevated .ico .alert-body .alert-action .spinner .spinner-{xs|sm}`
- Alert look: body text stays `--text` and the title `--text-strong`; the tone shows only in the icon, a light tint of the tone's soft colour and an edge mixed toward `--border`. `--radius-lg` like cards; `.alert-sm` uses `--radius`.
- Alert tones: info / success / warning / danger / neutral (`.alert-neutral`: `--bg-elev` surface, `--text`, `--border` outline, no default glyph — `.ico` renders only when `icon` is passed). `elevated` adds `.alert-elevated` (`--shadow-pop`) for an alert floating over content. `size` md / sm (`.alert-sm`, single-line compact). `icon`: omitted shows the tone glyph, `false` hides `.ico`, a node replaces the glyph. `title` and children sit in `.alert-body`. `action` renders a right-aligned `.alert-action`, a flex row with `--sp-2` between buttons (`--sp-1` in `.alert-sm`), centred on its line. The body (`.alert-body`) takes the remaining width, shrinks and wraps long strings such as file paths or URLs (`overflow-wrap: anywhere`); when it cannot keep 12em beside the action, the action moves to its own line, still right-aligned, so buttons never spill out of the frame. All animations respect `prefers-reduced-motion`.
- Floating alerts are opaque: `.alert-elevated` and `.alert-pill` lay the tone tint over a solid `--bg-elev`, so content behind never shows through, in every theme and tone (dark's translucent soft colours included). A flat alert looks exactly as before.
- Alert pill (`shape="pill"`, `.alert-pill`): a one-line floating status, for example a connection notice over a title bar. Chip height (`--control-sm`), `--radius-full`, icon and text `--sp-2` apart, body `white-space: nowrap` with an ellipsis. It sizes to its content, so inside a `width: max-content` overlay it never wraps or leaves empty space; the consumer gives a `max-width` (such as 32rem) and does the positioning. Tones, icon and tint are the same as the regular alert; `icon={<Spinner size="xs" />}` shows work in progress (the spinner takes the tone colour). `action` sits inside the pill on the right: put one `Button variant="ghost" size="sm"`, which the pill trims to `--control-sm` minus `2 × --sp-1` so it never makes the pill taller. Buttons in a pill follow the alert's tone: ghost text (and secondary or accent) takes `--alert-tone`, and hover and press show a 6% / 7% tint of the same colour, light enough that the small label keeps 4.5:1 in every theme; a neutral pill keeps `--text-strong` ink. Disabled and focus look as on any button. Regular (rectangular) alerts keep theme-coloured buttons. `size` is ignored. The `title` prop is the bold heading, so for a native tooltip with the full text use `bodyTitle`; when children is a plain string the pill sets it for you. Use with `elevated` for the popover shadow.
- Empty: `glyph` defaults to 📭; `null` or `false` renders no `.glyph`. `className` is appended to `.empty` and other props (`data-*`, `id`…) go on the root.
- Spinner: standalone indicator (`size` xs / sm / md from `--icon-{xs|sm|md}`; default `role="status"` + `aria-label="加载中"`). Stops spinning under `prefers-reduced-motion`. Inside `.btn` the ring follows the button text colour, so it shows on every variant; `label` is a shorthand for `aria-label`.

## Rich text
`.prose` — headings, lists, blockquote, `.code-block`, tables, `<img>/<video>/<audio>`. Used in chat/docs/long content.
- Inline code (`:not(pre) > code`) uses the body text color (`--text`) on a 5% `currentColor` tint, and keeps its padding and background on every line when it wraps (`box-decoration-break: clone`). Links are `--primary-soft-text` with a 1px underline (`text-underline-offset: 2px`), removed on hover.
