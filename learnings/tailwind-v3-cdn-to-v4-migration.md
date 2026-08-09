# Tailwind v3 (CDN design) → Tailwind v4 (CSS-first) migration

## Problem

The design template (`frontend/stitch_omni_travel_ai_assistant/pathpilotai_desktop/code.html`)
was built with the Tailwind **v3 CDN** script:

```html
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
```

The `?plugins=` part is literally enabling the `forms` and `container-queries`
plugins at runtime. The CDN also compiled font weights (500/600/700) into every
`.text-*` class. Blindly copying the rendered CSS was wrong — that blob is
generated output, not source.

The project (Next 16, create-next-app) uses Tailwind **v4**, which is
CSS-first: no `tailwind.config.js`, no PostCSS config, no CDN. Everything is
declared in `globals.css`. The two stylesheets will never textually match, and
that is fine — we match the *visual design*, not the compiled bytes.

## How it was fixed

1. Install the same two plugins, as npm packages (v4 has `@plugin` support):
   ```
   npm install @tailwindcss/forms @tailwindcss/container-queries
   ```
   (`frontend/package.json` gained `@tailwindcss/forms ^0.5.11`,
   `@tailwindcss/container-queries ^0.1.1`)

2. Register the plugins in `frontend/app/globals.css`:
   ```css
   @import "tailwindcss";
   @plugin "@tailwindcss/forms";
   @plugin "@tailwindcss/container-queries";
   ```

3. Declare the design tokens in `@theme`:
   - `--color-*` — every Material color from the design (surface, primary,
     on-surface-variant, ...), so `bg-primary-container`,
     `border-primary-fixed-dim/30` etc. just work.
   - `--spacing-*` — design rhythm (`--spacing-stack-gap-md: 24px;` etc.)
   - `--font-*` — font families (Geist / JetBrains Mono)
   - `--animate-shimmer: shimmer 1.5s infinite;` **with the `@keyframes`
     inside `@theme`** — v4's way to register a custom animation utility.

4. Typography utilities that carry a font-weight (the design baked weights
   into every text token) are defined with **`@utility`** — this is v4's
   replacement for v3's plugin/config text styles, and they participate in the
   utility layer (so they can be overridden by other utilities):
   ```css
   @utility text-headline-lg {
     font-family: "Geist", sans-serif;
     font-size: 32px;
     line-height: 40px;
     letter-spacing: -0.01em;
     font-weight: 600;
   }
   ```
   These generated explicit `font-weight` was the *one thing* v3 gave for free
   that v4 does not.

5. Custom CSS lives in **layers** (this is the gotcha that broke
   `border-l-primary-fixed-dim`):
   - `@layer base` → `body` reset (background `#050505`, color)
   - `@layer components` → `.glass-panel`, `.glass-panel-active`,
     `.material-symbols-outlined`, `.nav-icon`
   - `@layer utilities` → `.custom-scrollbar`, `.pb-safe`
   - Rule of thumb: **never write un-layered custom CSS**. Plain (unlayered)
     CSS outranks *all* Tailwind utilities, so a `.glass-panel { border: ... }`
     shorthand silently killed `border-l-2 border-l-primary-fixed-dim`,
     `hover:border-white/20`, `focus-within:border-...` on those elements.
     Inside `@layer components` the utilities win again.

6. Fonts are loaded via `<link>` tags in `layout.tsx` head (Google Fonts),
   and `@theme --font-*` use the literal family names (no `next/font` retry
   was needed; the literal names are portable).

## Mental model for future design ports

| v3 CDN concept              | v4 equivalent                     |
| --------------------------- | --------------------------------- |
| `<script src=cdn…>`          | `npm i tailwindcss` + `@import "tailwindcss"` |
| `?plugins=forms,container-queries` | `npm i @tailwindcss/forms …` + `@plugin "…"` |
| `tailwind.config.js` `extend.colors` | `@theme { --color-* }` |
| config `fontWeight` on text tokens | explicit `font-weight` in `@utility` |
| custom classes (`.glass-panel`) | `@layer components { … }` exactly |
| CDN runtime scans the DOM | v4 compiles only classes found in source files (checks `content`, no config needed) |

## Files touched (this migration)

- `frontend/package.json` / `package-lock.json` — two plugin deps
- `frontend/app/globals.css` — full v4 rewrite
- `frontend/app/layout.tsx` — Google Fonts links, UI markup + metadata