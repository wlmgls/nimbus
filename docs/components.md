# Component Reference

Every component ships as a CSS class API and a React component. Import the styles once (`tokens.css` then `nimbus.css`); import React components from `nimbus-ds/react`.

Legend: **V** = variants · **S** = states · **A11y** = accessibility notes.

## Inputs

### Button
`<Button variant size loading disabled>` · classes `.btn .btn-{primary|secondary|ghost|danger} .btn-{sm|lg}`
- **V**: primary / secondary / ghost / danger · sizes sm / md / lg (heights from `--control-sm|md|lg`) · **S**: default, hover, active, disabled, loading, focus-visible
- **A11y**: native `<button>`, visible focus ring, `disabled` blocks interaction.

### Input / Textarea
`<Input label required hint error size>` · `<Textarea …>` · classes `.field .input .input-sm` / `.textarea`
- **V**: `size` md (default, `--control-md`) / sm (`.input-sm`, `--control-sm`); `size` is not forwarded to the native `<input>` · **S**: default, hover, focus, disabled, error (`.is-error`)
- **A11y**: `<label>` linked by id, `aria-invalid` on error.

### Select
`<Select options value defaultValue onChange placeholder size className>` · classes `.select .select-sm .select-trigger .select-value .select-menu .select-option .select-option.is-disabled .select-ic .select-label .select-desc`
- **V**: `size` md (default, trigger `--control-md`) / sm (`.select-sm`, trigger `--control-sm`, `--fs-sm` text). `options` are strings or `{value, label, icon?, description?, disabled?}`; each option renders `.select-ic` (icon, `aria-hidden`) + `.select-label` + `.select-desc` (description), and the trigger shows the selected option's icon and label. Values are compared with `===` and `onChange` gets the option's original value (a number stays a number). · **S**: default, hover, keyboard highlight, selected (`.is-selected`), disabled (`.is-disabled`: dimmed, not selectable, skipped by the keyboard, no hover highlight).
- **A11y**: `role="listbox/option"`, keyboard: Enter/Space/↓ open, ↑↓ move, Enter select, Esc/Tab close, Home/End jump (↑↓/Home/End skip disabled options), `aria-selected`, `aria-disabled` on disabled options, focus ring on trigger.

### Combobox
`<Combobox options value onChange placeholder>` · classes `.combobox .combobox-menu .combobox-option`
- Filterable autocomplete with match highlighting. **A11y**: `role="combobox/listbox/option"`, `aria-autocomplete="list"`, ↑↓ move, Enter select, Esc close.

### DatePicker
`<DatePicker value onChange placeholder>` · classes `.datepicker .calendar .cal-grid .cal-day`
- Calendar popover, month navigation, today/selected/other-month states. `onChange(isoDate, date)`. **A11y**: `role="dialog"`, focusable day cells with focus rings, Esc + outside-click close.

### Checkbox / Radio / RadioGroup / Switch / Slider
`<Checkbox label variant description> <Radio label name variant description> <RadioGroup name options value defaultValue onChange variant> <Switch checked onChange> <Slider value onChange showValue>` · classes `.check .check-{button|card} .check-text .check-label .check-desc .radio-group .radio-group-{default|button|card} .switch .slider`
- **V**: Checkbox / Radio `variant` default / button (bordered, `--control-md` high) / card (bordered block, label + `description`); checked, hover, focus-visible and disabled states on button / card use `:has()`. With `description` the text renders as `.check-text > .check-label + .check-desc`.
- **RadioGroup**: `options` are strings or `{value, label, description?, disabled?}`; controlled via `value` or uncontrolled via `defaultValue`; values compared with `===`, `onChange` gets the original value, the input submits `String(value)`. `name` is optional — omitted, a module-unique `nb-radio-N` is generated (not `useId`, so with SSR + hydration pass `name`). Layout: default stacks vertically, button wraps in a row, card is an auto-fit grid (`--grid-min`).
- **A11y**: RadioGroup is `role="radiogroup"` (pass `aria-label`) over native radios, so arrow-key movement is native. Switch has `role="switch"`, `aria-checked`, keyboard Enter/Space, focus ring on track. Slider uses native range + `aria-valuenow/min/max`.

## Display

### Badge / Avatar / Table / Pagination
`<Badge tone dot shape size icon>` · `<Avatar initials src size>` `<AvatarGroup>` · `<Table columns rows variant>` · `<Pagination total page onChange>` · classes `.badge .badge-{neutral|primary|success|warning|danger|info} .badge-rect .badge-sm .badge-ic` · `.table-wrap(-plain) table.data(.data-plain)`
- **V**: Badge tone neutral / primary / success / warning / danger / info; `shape` pill (default) / rect (`.badge-rect`); `size` md / sm (`.badge-sm`); `icon` renders in `.badge-ic` after the dot (`aria-hidden`).
- Table: primary-colored header, zebra rows, row hover. `variant="plain"`: transparent header in `--subtle`, `--divider` row lines, no zebra / hover fill, no shadow. Pagination collapses with `…`.
- **A11y**: Pagination buttons are native `<button>` with focus rings; disabled prev/next.

### DataTable
`<DataTable columns rows searchable pageSize variant>` · classes `.datatable table.data th.sortable` (+ `.table-wrap-plain table.data-plain` when `variant="plain"`, same look as Table plain)
- Column sorting (click sortable header → asc/desc, `aria-sort`), global filter input, optional pagination (`pageSize`). Columns: `{key, header, sortable?, render?}`.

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
`<Icon name size>` · class `.icon .icon-{sm|lg}` · sizes from `--icon-sm|md|lg`
- Names: check, close, chevron-down, chevron-right, search, plus, info, warning, menu, external. `aria-hidden` by default.

## Containers & navigation

### Card / Tabs / Accordion
`<Card title headerExtra footer variant>` · `<Tabs items defaultActive value onChange variant size onClose closeLabel overflow renderOverflow leading trailing className>` · `<Accordion items multiple defaultOpen>` · classes `.card .card-flat .card-head .card-body .card-foot` · `.tabs-root .tabs-bar .tabs .tabs-pill .tabs-sm .tabs-overflow .tab .tab-ic .tab-label .tab-close .tab-closable .tab-clipped .tabs-more .tab-panel`
- **V**: Card `variant` default / flat (`.card-flat`: no shadow, `--radius-xl`, compact header and footer, `--divider` rules, transparent footer).
- **Tabs V**: `variant` underline (default) / pill (`.tabs-pill`: `--control-sm` high, max 150px wide, active tab on `--bg-inset`); `size` md / sm (`.tabs-sm`; pill has one size and ignores it). Items are `{key, label, content?, icon?, closable?}`: `icon` renders in `.tab-ic` (`aria-hidden`), the label in `.tab-label` (ellipsis), and a `.tab-panel` is rendered only for items with `content`. `leading` / `trailing` render in `.tabs-bar` before / after the tablist. · **S**: default, hover, active, focus-visible.
- **Tabs selection**: uncontrolled via `defaultActive`, controlled via `value`; `onChange(key)` fires only when the key changes.
- **Tabs closing**: items with `closable` get a `.tab-close` button (label `closeLabel`, default 关闭) when `onClose` is passed; it is visible on hover, on the active tab and while focus is inside the tab. Clicking it or pressing Delete on the tab calls `onClose(key)` and does not change the selection. Tabs does not pick a neighbour after a close — use closable tabs controlled: remove the item and pass the new `value` yourself.
- **Tabs overflow**: `overflow` measures the tablist after every render and on resize (`ResizeObserver`); tabs past its right edge get `.tab-clipped` (hidden, still in layout) and a `+N` button (`.tabs-more`) opens a Menu (`align="end"`) listing all tabs with the current one selected. `renderOverflow({count, hiddenKeys, items, value, select})` replaces that control. Known limits: the active tab can itself be clipped and is then only reachable from the overflow list; tabs cannot be closed from the default list — build that with `renderOverflow`.
- **A11y**: Tabs `role="tablist/tab/tabpanel"`, `aria-selected`, tabIndex + Enter/Space, Delete closes a closable tab, focus ring (inset ring under `overflow`, where an outer ring would be clipped); the close button is a native `<button>` with `aria-label`. Accordion header `aria-expanded`, body `hidden`.

### Layout primitives
`.container(-sm|md|xl)` · `.stack` · `.cluster` · `.grid-auto` (`--grid-min`) · `.grid-2` (collapses ≤768px). Override gap via `style="--gap: var(--sp-2)"`.

## Overlays & feedback

### Modal / Drawer / Popover / Menu
`<Modal open onClose title footer size>` · `<Drawer open onClose side>` · `<Popover trigger align>` · `<Menu trigger items align open onOpenChange anchorPoint className>` · classes `.overlay .modal .modal-{sm|lg}` · `.menu-wrap .menu .menu-end .menu-fixed .menu-item .menu-item.danger .menu-item.is-selected .menu-ic .menu-sep`
- **V**: Modal `size` sm / md (default) / lg → width `--modal-sm|md|lg`.
- **Menu V**: items are `{label, onSelect?, danger?, disabled?, icon?, selected?}` or `{separator: true}` (`.menu-sep`); `icon` renders in `.menu-ic` before the label, `selected` adds `.is-selected`. `align` start (default) / end (`.menu-end`, right edge of the trigger). · **S**: default, hover, focus-visible, disabled, danger, selected.
- **Menu open state**: uncontrolled, or controlled via `open` + `onOpenChange(open)`; trigger click, outside click, Esc and item click all go through `onOpenChange`. The document `click` / `keydown` listeners are attached only while the menu is open.
- **Context menu**: pass `anchorPoint={{x, y}}` (viewport coordinates) with `open` and no `trigger`; the menu becomes `position: fixed` (`.menu-fixed`, `align` ignored) at that point and is shifted to stay 8px inside the viewport. Usage: listen to `contextmenu` yourself, call `preventDefault()`, then set `anchorPoint` from `clientX` / `clientY` and `open={true}`; close via `onOpenChange`. Known limit: inside an ancestor with `transform` (e.g. `.modal`) `position: fixed` is relative to that ancestor, so the point is off.
- **A11y**: Modal & Drawer `role="dialog" aria-modal`, **focus trap + focus restore on close**, Esc + scrim close. Menu `role="menu/menuitem"`, outside-click + Esc close, selected item has `aria-current="true"`, icons are `aria-hidden`. z-index from `--z-overlay` / `--z-dropdown`.

### Alert / Toast / Tooltip / Progress / Skeleton / Empty
`<Alert tone title size icon action>` · `.toast` · `<Tooltip content>` · `<Progress value>` · `<Skeleton>` · `<Empty glyph title description action>` · classes `.alert .alert-{info|success|warning|danger} .alert-sm .ico .alert-action`
- Alert tones: info / success / warning / danger. `size` md / sm (`.alert-sm`, single-line compact). `icon`: omitted shows the tone glyph, `false` hides `.ico`, a node replaces the glyph. `action` renders a right-aligned `.alert-action`. All animations respect `prefers-reduced-motion`.

## Rich text
`.prose` — headings, lists, blockquote, `.code-block`, tables, `<img>/<video>/<audio>`. Used in chat/docs/long content.
