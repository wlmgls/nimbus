# Contributing to Nimbus

## Golden rules

1. **Never hardcode values.** Colors, spacing, radii, shadows, z-index — always `var(--token)`. If a value you need has no token, add the token first.
2. **One source of truth.** Every visual value lives in `tokens/tokens.css` (+ mirrored in `tokens/tokens.json`). Components consume; they don't define.
3. **Reuse before invent.** Check existing components/primitives before adding markup.
4. **Every component ships complete.** Variants + states (default/hover/active/disabled/focus/loading where relevant) + keyboard + ARIA + docs entry.

## Adding a component

1. **CSS** — add classes to `css/nimbus.css`, consuming tokens only. Include a visible `:focus-visible` state for anything interactive.
2. **React** — add `react/<Name>.jsx` (functional, default export, no required props), export it from `react/index.js`.
3. **Types** — add its props interface to `types/index.d.ts`.
4. **Docs** — add a row/section to `docs/components.md` and a live demo to `docs/index.html`.
5. **Changelog** — note it under the next version in `CHANGELOG.md`.

## Adding / changing a token

- Edit both `tokens/tokens.css` and `tokens/tokens.json` (they must stay in sync).
- Theme-specific values go in each `[data-theme="…"]` block; theme-agnostic values go in `:root`.
- Run `npm run audit` to confirm every theme still resolves all variables, the JSON mirrors the CSS, and contrast still holds.

## Accessibility bar (WCAG 2.1 AA)

- Text contrast ≥ 4.5:1 (≥ 3:1 for large text) in every theme.
- All interactive elements keyboard-operable with a visible focus ring.
- Modals/drawers trap focus and restore it on close.
- Respect `prefers-reduced-motion`.

## Self-check

Before shipping, run `npm run audit`. It verifies (a) every `var(--x)` used in `nimbus.css` is defined in all four themes, (b) `tokens.json` matches `tokens.css` and the package version, (c) WCAG AA contrast for the pairs components render. Also check by hand that there is no hardcoded hex/z-index outside intentional neutrals and that the React barrel exports resolve.

## Versioning

Semantic Versioning. Breaking token renames or class removals = major. New components/tokens = minor. Fixes = patch. Document migrations in `CHANGELOG.md`.
