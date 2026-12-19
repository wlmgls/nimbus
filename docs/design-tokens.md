# Design Tokens — reference, layering & Figma sync

## Token categories

| Category | Where | Examples |
|----------|-------|----------|
| Color (per theme) | `[data-theme]` (light also on `:root`, so it is the default) | `--bg`, `--bg-overlay`, `--text-strong`, `--primary`, `--on-primary`, `--on-danger`, `--on-status-*`, `--success`, `*-soft` |
| State & surfaces (per theme) | `[data-theme]` | `--status-*` (incl. halos `--status-done-halo`, `--status-error-halo`), `--divider`, `--bg-hover`, `--bg-selected`, `--bg-inset`, `--seg-on`, `--text-prose`, `--timeline-tick`, `--send-disabled` |
| Typography | `:root` | `--font-sans/mono`, `--fs-2xs…3xl`, `--fw-*`, `--lh-xs…3xl` (rem) and `--lh-none/tight/normal/prose` (ratios), `--tracking-tight`, `--type-*` roles |
| Spacing | `:root` | `--sp-1 … --sp-12` (4pt grid, rem) |
| Font scale | `:root[data-font-scale]` | `md` 16px / `lg` 18px / `xl` 20px root size |
| Radius / Shadow (per theme) | `[data-theme]` | `--radius-xs`, `--radius(-lg/-xl)`, `--radius-full`, `--shadow-card/pop/input/seg/composer`, `--shadow-focus(-sm)` (focus rings) |
| Overlay | `:root` | `--scrim` |
| Motion | `:root` | `--ease`, `--dur` |
| Layout | `:root` | `--bp-*`, `--container-*`, `--z-*`, `--control-sm/md/lg` (button / input / select height), `--modal-sm/md/lg` (dialog width), `--dot-sm/md/lg` (status dot size) |
| Icon | `:root` | `--icon-sm/md/lg/xl` |
| Window controls | `:root` | `--mac-controls-w` 60px (macOS 26 traffic lights: 3 × 14px, 9px apart), `--win-controls-w` 138px (caption buttons); used with `data-platform` |
| Big rail | `:root` | `--rail-lg-w` 80px, `--rail-lg-item` 52px, `--rail-lg-icon` 32px, `--rail-lg-gap` 8px, `--rail-lg-pad` 12px (fixed px, so the macOS 26 window buttons stay centred with 10px each side at any font size) |
| Big rail labels | `:root` | `--rail-lg-label-item-w` 72px, `--rail-lg-label-icon` 26px, `--rail-lg-label-stroke` 1.5 (24-grid units), `--rail-lg-item-h` 56px, `--rail-lg-label-gap` 4px, `--rail-lg-label-size` 12px, `--rail-lg-label-line` 16px, `--rail-lg-label-item-gap` 8px, `--rail-lg-label-inset` 2px; badge `--rail-lg-badge-size` 18px, `--rail-lg-badge-offset` 6px, `--rail-lg-badge-pad` 5px (all fixed px) |
| Data-viz | `:root` (`dark` theme overrides `--chart-1…4` and `--chart-ink-1…4`) | `--chart-1 … --chart-8`, `--chart-ink-1 … --chart-ink-4` |

## Type roles

Sizes below are px at the default 16px root; the tokens themselves are rem (see [Font scale](#font-scale)). Components and pages pick a role, not a raw size. Each role is a size with its own line height on the 4px grid, so text never lands on half pixels. Use them as `font: var(--type-*)` or through `<Text variant>`.

| Role | Size / line height | Weight | Use for |
|------|--------------------|--------|---------|
| `--type-display` | 28 / 36 | semibold | KPI numbers (`.stat-value`); tabular figures, `--tracking-tight` |
| `--type-page` | 22 / 30 | semibold | page titles |
| `--type-heading` | 18 / 26 | semibold | section headings |
| `--type-title-lg` | 16 / 24 | semibold | modal and drawer titles |
| `--type-title` | 15 / 22 | semibold | card and list titles |
| `--type-body` | 15 / 24 | regular | reading text |
| `--type-label` | 14 / 22 | medium | field labels, buttons |
| `--type-ui` | 14 / 22 | regular | controls, menus, table cells, card text |
| `--type-caption` | 12 / 16 | regular | hints, meta, timestamps |

Buttons, inputs, selects and textareas all use 14px text (15px for `.btn-lg`). `--fs-2xs` (11px) is only for digits, Latin and mono text such as keyboard keys; Chinese at 11px blurs. Negative letter-spacing is only for display numbers: on Chinese it squeezes the characters together.

## Font scale

Every size token (text, line heights, spacing, control heights, icons, modal and container widths) is in rem, so the root font size scales the whole UI together. 1px borders, focus rings and shadows stay in px so they stay crisp.

Four levels. Apps usually label them 小 / 中 / 大 / 特大 and start on `md` (中); the docs page does the same. With no attribute the root follows the browser (normally 16px, same as `md`).

| Level | Root size | Controls / body text | Icons xs / sm / md / lg / xl |
|-------|-----------|----------------------|------------------------------|
| `sm` | 14px | about 12 / 13px | 10 / 12 / 14 / 18 / 20 |
| `md` | 16px | 14 / 15px | 12 / 14 / 16 / 20 / 22 |
| `lg` | 18px | about 16 / 17px | 14 / 16 / 18 / 22 / 24 |
| `xl` | 20px | about 18 / 19px | 15 / 18 / 20 / 24 / 28 |

Set `<html data-font-scale="lg">`, or call `setFontScale("lg")` from `nimbus-ds`. `setFontScale(1.1)` takes any multiplier from 0.75 to 1.5; `setFontScale(null)` returns to the browser default (16px unless the user changed it). Like `setTheme`, it does not persist: store the user's choice in the app's settings and apply it at startup, before the first render, to avoid a jump.

Rules for app code that sits on Nimbus:

- Write sizes as tokens or rem, never px, or they will not follow the setting. 1px lines are the exception.
- Sizes passed to JS as numbers are screen px. Convert design px with `remToPx(44)` (or multiply by `getFontScale()`), for example a fixed `VirtualList` `itemHeight`.
- Use this instead of page zoom when only the UI should grow. Page zoom (CEF `SetZoomLevel`, Electron `setZoomFactor`) also enlarges images and screenshots.
- Retina and standard screens need no separate values: CSS px are logical pixels. Standard (1×) and 1.25× Windows screens show fractional sizes less sharply, so icon sizes snap to whole px at every level (see the table) and borders stay 1px; avoid sub-pixel values such as 0.5px.
- `sm` is for people who want more on screen. Its captions come out at about 10.5px, where Chinese gets soft on 1× screens, so keep `md` as the default.
- Windows: Microsoft YaHei looks larger and heavier than PingFang at the same size, so `sm` is usually readable there, though small. Set the platform with `setPlatform()` so the shell makes room for the window controls and uses thin scrollbars (see App shell in components.md).

The font stack lists Latin faces first, then Chinese faces for each platform: PingFang SC and Hiragino Sans GB (Apple), Microsoft YaHei (Windows), Noto Sans SC (Linux and Android).

Source of truth: `tokens/tokens.css` (consumed by CSS) mirrored in `tokens/tokens.json` (machine-readable). Keep them in sync.

## Consistency rules

Every component follows the same three colour roles and four shapes. Check new components against this table.

| Role | Token | Used for |
|---|---|---|
| Button | `--btn-*` (`--btn-bg`, `--btn-soft`, `--btn-soft-text`, …) | Buttons and primary icon buttons: theme colour fill, soft tint, outline and text. Each theme sets these, usually to its `--primary-*` colours |
| Ink | `--text-strong` fill, `--bg-elev` text | Solid "chosen" fills: current page, selected calendar day, active tab underline |
| Brand | `--primary`, `--primary-soft` | Small on / checked indicators: checkbox, radio, switch, selected chip, checked check-button and check-card, toggled icon button, focus ring, progress, slider, active nav icon, the ✓ in a select |
| Neutral | `--bg-hover`, `--bg-selected` | Hover and keyboard highlight everywhere use `--bg-hover`; the current item in a list (menu, select, tree, side nav) uses `--bg-selected` with `--text-strong` |

| Shape | Radius | Components |
|---|---|---|
| Standalone control | `--radius-full` | Buttons, icon buttons, chips, badges, segmented, pill tabs, pagination, check-button, calendar days |
| Field | `--radius` | Input, select, textarea, combobox |
| Item inside a list | `--radius` | Menu, select and combobox options, list items, tree rows, command palette items |
| Container | `--radius-lg` | Cards, tables, alerts, check-cards, accordion, modals |

Text roles come from [Type roles](#type-roles): controls and list items 14px, body 15px, captions 12px. Disabled controls use `opacity: .45` where they have no drawn disabled look of their own.

Spacing follows the same 4px grid (px at the default 16px root):

| Thing | Rule |
|---|---|
| Rows inside a list | 32px, `min-height: var(--control-md)` with `--sp-1` top and bottom padding: menu, select and combobox options, list items, tree rows, side nav items, command palette items. A row that wraps grows instead of clipping. |
| Bars and headers | Underline tabs and table headers 40px, accordion headers 48px, card headers 56px, table rows 44px. |
| Line height | Always a `--lh-*` token that matches the size, never a ratio: 12px text with `--lh-xs` (16), 14px with `--lh-sm` (22), 15px body with `--lh-md` (24). |
| Field help | Label 8px above the input, hint or error 4px below it. |
| Small gaps | Badge, tooltip and icon gaps use `--sp-1` or `--sp-2`, not 5, 6 or 10px. |

## Token layering (philosophy)

Nimbus tokens are **semantic by name** — components read intent (`--bg-elev`, `--primary`, `--border`), not raw values. This means a component never needs to know a hex code, and re-theming = swapping the value behind the name.

For larger orgs you can add a **primitive layer** underneath (optional, non-breaking):

```css
:root {                      /* primitives — raw scale */
  --indigo-500: #5146e5;
  --indigo-600: #4138c4;
}
[data-theme="light"] {       /* semantic — alias to primitives */
  --primary: var(--indigo-500);
  --primary-hover: var(--indigo-600);
}
```

Components keep using `--primary`; only the semantic layer references primitives. Add this when multiple brands/themes share one palette. Until then, the current single semantic layer is intentionally simpler.

## Figma / Tokens Studio sync

`tokens/tokens.json` follows a nested structure compatible with the **Tokens Studio for Figma** plugin:

1. In Figma, install *Tokens Studio for Figma*.
2. Settings → Sync → choose a provider (GitHub/URL/JSONBin) or paste the file.
3. Import `tokens.json`. The `global` group maps to global tokens; each key under `themes` becomes a **token set** (light / dark / pink / neutral / oat / clay / mint) → wire them to Figma **Variable modes** so designers switch theme the same way `data-theme` does in code.
4. Round-trip: edits in Figma export back to the same JSON shape → commit → CSS regenerates. Designers and engineers stay on one source.

> Colors, spacing, radius, and shadows map cleanly to Figma variables. `primaryGradient` (now a solid fill in every theme) and shadow strings are stored as raw values Figma reads as strings.

## Surfaces

| Token | Used by | Notes |
|-------|---------|-------|
| `--bg` | page canvas | one step darker than cards in every theme (dark `#141414`, neutral `#f2f2f0`, pink `#fbeff3`), so cards read without heavy borders or shadows |
| `--bg-elev` | cards, inputs, tables, accordions | white in the light themes, `#1e1e1d` in dark |
| `--bg-overlay` | menus, popovers, combobox, calendar, command palette, modal, drawer | equals `--bg-elev` in the light themes; `#262624` in dark so floating layers read as raised |
| `--bg-subtle` / `--bg-muted` / `--bg-inset` | headers, footers, hover, segmented track | |

## Contrast & self-check

`npm run audit` (no dependencies) checks three things and exits non-zero on a problem:

1. every `var(--x)` in `css/nimbus.css` resolves in all seven themes;
2. every theme token in `tokens.css` has the same value in `tokens.json`, and the JSON version matches `package.json`;
3. WCAG AA contrast for the foreground/background pairs the components render (text 4.5:1, UI 3:1). Translucent fills are composited over the page, and gradients are judged by their weakest stop.

All pairs pass today. To accept a known shortfall temporarily, add it to `PENDING` in `scripts/audit.mjs`; it then prints as a warning instead of failing. `npm run audit -- --report` prints any failing or pending pairs as a Markdown table.
