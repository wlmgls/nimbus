# Design Tokens — reference, layering & Figma sync

## Token categories

| Category | Where | Examples |
|----------|-------|----------|
| Color (per theme) | `[data-theme]` | `--bg`, `--text-strong`, `--primary`, `--success`, `*-soft` |
| Typography | `:root` | `--font-sans/mono`, `--fs-xs…2xl`, `--fw-*`, `--lh-*` |
| Spacing | `:root` | `--sp-1 … --sp-12` (4pt grid) |
| Radius / Shadow (per theme) | `[data-theme]` | `--radius(-lg/-xl)`, `--shadow-card/pop/input` |
| Motion | `:root` | `--ease`, `--dur` |
| Layout | `:root` | `--bp-*`, `--container-*`, `--z-*` |
| Icon | `:root` | `--icon-sm/md/lg` |
| Data-viz | `:root` | `--chart-1 … --chart-8` |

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

## Contrast (verified)

Checked across all four themes:

- **Reading text passes AA (≥ 4.5:1)** — body (`--text`), headings (`--text-strong`), secondary (`--muted`) on all surfaces.
- **Status labels pass AA** — badge/alert text uses dedicated darker `--{tone}-text` tokens (not the vivid `--{tone}` fill color), so success/warning/danger/info labels on their soft tints all measure ≥ 4.9:1. The vivid `--{tone}` is reserved for fills, dots, and borders.
- **Colored primary buttons**: white-on-`--primary` meets AA in `light` (4.7) and `neutral` (17.7); in `dark` (3.9) and `pink` (3.6) it clears the **WCAG 1.4.11 non-text UI threshold (≥ 3:1)** but is just under the 4.5 text bar — an intentional brand trade-off. For strict AA text on primary actions, use the `neutral` or `light` theme, or darken the theme's `--primary`.

Re-run the contrast check after changing any color token (see `CONTRIBUTING.md`). A reference audit script is kept with the project.
