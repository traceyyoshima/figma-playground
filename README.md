# figma-playground

A small **Svelte 5 + TypeScript + Vite** app used as a sandbox for learning Figma —
specifically, for exploring how to structure a UI so that **design and code stay in
sync automatically**, and so that a model can reason about the interface reliably
*because of* its structure rather than in spite of it.

The screen it renders (a dashboard) is deliberately unremarkable. The **architecture**
is the point.

```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # svelte-check + tsc, 0 errors
npm run build    # production build
```

## The core idea

The UI is built from three layers, each of which has a direct Figma analogue. If you
respect the layering, a change in one place propagates everywhere — the same property
that makes a good Figma library makes a good, model-legible codebase.

| Layer | In this repo | In Figma |
|-------|--------------|----------|
| **Tokens** | `src/lib/tokens/tokens.css` | Variable collections (Primitives + Semantic, with modes) |
| **Primitives** | `src/lib/components/*` | Components with variant & boolean properties |
| **Views** | `src/lib/views/*`, `src/lib/layout/*` | Frames assembled from component instances |

### 1. Tokens — one source of truth, two tiers

`tokens.css` is structured exactly like a Figma variables setup:

- **Tier 1 — Primitives**: raw palette / scale values (`--p-brand-500`, `--space-4`).
- **Tier 2 — Semantics**: role names aliased onto primitives (`--accent`,
  `--text-primary`, `--bg-surface`).

Components may reference **only** Tier-2 semantic tokens. That single rule is what lets
you (or a model) change a *meaning* in one place and have every component follow —
identical to editing a semantic variable in Figma.

**Theme = mode.** `[data-theme="dark"]` re-points the semantic layer at different
primitives. Toggling it (`src/lib/theme.svelte.ts`) is the code equivalent of switching
a Figma variable **mode** — no component knows or cares that it happened.

### 2. Primitives — components that map 1:1 to Figma components

Each file in `src/lib/components/` is written so its **props are its Figma properties**:

- `variant` / `size` / `tone` string-unions ⇢ Figma **variant properties**
- `disabled` / `padded` booleans ⇢ Figma **boolean properties**
- slots (`header`, `footer`, `children`) ⇢ Figma **instance swaps / nested content**

The allowed variant values live in one shared vocabulary (`src/lib/tokens/variants.ts`),
so Figma and code cannot silently drift — a new `tone` is added in exactly one place and
is immediately typed everywhere.

### 3. Views — frames made of instances

`DashboardView.svelte` and the `layout/` shell own *data and arrangement only*. They
introduce **no new colors, spacings, or radii** — they position primitives on the token
grid, exactly as a Figma frame is composed from instances.

## Why this makes model reasoning reliable

- **Structure → correctness.** There is one legal place for every decision (a color is a
  semantic token, a state is a variant). The model doesn't guess; it looks it up.
- **Architecture → accuracy.** Because primitives ↔ Figma components and tokens ↔ Figma
  variables are 1:1, a design change has a single, mechanical code translation (and vice
  versa). Less ambiguity, fewer ways to be wrong.
- **Direction propagates automatically.** Change the semantic layer and the whole app
  re-skins; add a variant to the vocabulary and every consumer sees it. The "main
  application direction" is expressed once and flows outward.

## Layout

```
src/
  app.css                     # imports tokens, minimal reset
  App.svelte                  # app shell (Sidebar + Topbar + View)
  lib/
    tokens/
      tokens.css              # Tier 1 primitives + Tier 2 semantics (light/dark modes)
      variants.ts             # shared variant vocabulary + tone→token table
    theme.svelte.ts           # active semantic mode (light | dark)
    components/               # primitives: Button, Badge, Avatar, Card, Stat, ProgressBar
    layout/                   # Sidebar, Topbar
    views/                    # DashboardView
```

## Next steps for learning Figma

Good exercises from here, each reinforcing the mapping above:

1. Recreate `tokens.css` as Figma variable collections (Primitives + Semantic with a
   light/dark mode) and confirm the names match.
2. Build the primitives as Figma components with matching variant properties.
3. Wire them with **Code Connect** so each Figma component points at its `.svelte` file.
4. Change a semantic token in Figma → observe how a single edit re-skins every instance,
   then mirror that same edit here and watch the app follow.
