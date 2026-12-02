# Design Tokens — reference, layering & Figma sync

## Token categories

| Category | Where | Examples |
|----------|-------|----------|
| Color (per theme) | `[data-theme]` | `--bg`, `--text-strong`, `--primary`, `--success`, `*-soft` |
| State & surfaces (per theme) | `[data-theme]` | `--status-*` (incl. halos `--status-done-halo`, `--status-error-halo`), `--divider`, `--bg-hover`, `--bg-selected`, `--bg-inset`, `--seg-on`, `--text-prose`, `--timeline-tick`, `--send-disabled` |
| Typography | `:root` | `--font-sans/mono`, `--fs-2xs`, `--fs-xs…2xl`, `--fw-*`, `--lh-none`, `--lh-*` |
| Spacing | `:root` | `--sp-1 … --sp-12` (4pt grid) |
| Radius / Shadow (per theme) | `[data-theme]` | `--radius-xs`, `--radius(-lg/-xl)`, `--radius-full`, `--shadow-card/pop/input/seg/composer`, `--shadow-focus(-sm)` (focus rings) |
| Overlay | `:root` | `--scrim` |
| Motion | `:root` | `--ease`, `--dur` |
| Layout | `:root` | `--bp-*`, `--container-*`, `--z-*`, `--control-sm/md/lg` (button / input / select height), `--modal-sm/md/lg` (dialog width), `--dot-sm/md/lg` (status dot size) |
| Icon | `:root` | `--icon-sm/md/lg` |
| Data-viz | `:root` (`dark` theme overrides `--chart-1…4` and `--chart-ink-1…4`) | `--chart-1 … --chart-8`, `--chart-ink-1 … --chart-ink-4` |

Source of truth: `tokens/tokens.css` (consumed by CSS) mirrored in `tokens/tokens.json` (machine-readable). Keep them in sync.

## Token layering (philosophy)

Nimbus tokens are **semantic by name** — components read intent (`--bg-elev`, `--primary`, `--border`), not raw values. This means a component never needs to know a hex code, and re-theming = swapping the value behind the name.

For larger orgs you can add a **primitive layer** underneath (optional, non-breaking):

```css
:root {                      /* primitives — raw scale */
  --indigo-500: #635bff;
  --indigo-600: #5249e0;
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
3. Import `tokens.json`. The `global` group maps to global tokens; each key under `themes` becomes a **token set** (light / dark / pink / neutral) → wire them to Figma **Variable modes** so designers switch theme the same way `data-theme` does in code.
4. Round-trip: edits in Figma export back to the same JSON shape → commit → CSS regenerates. Designers and engineers stay on one source.

> Colors, spacing, radius, and shadows map cleanly to Figma variables. Gradients (`primaryGradient`) and shadow strings are stored as raw values Figma reads as strings.

## Contrast

Text contrast is checked against WCAG AA for normal text (4.5:1); see the README paragraph starting「文字对比度按 WCAG AA 普通字号 4.5:1 核算」for results and the combinations that fall below it.

Re-run the contrast check after changing any color token (see `CONTRIBUTING.md`). A reference audit script is kept with the project.
