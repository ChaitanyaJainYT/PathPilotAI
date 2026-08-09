# Next.js App Router: layout.tsx vs page.tsx

## How they're connected

Next.js uses the **file system as the router**. Files inside `app/` map to
URLs:

- `app/layout.tsx` → the **root layout** (applies to every route)
- `app/page.tsx` → the route `/` (the home page)

The layout renders first and the page is injected into its `{children}` slot.
Layout = outer shell, page = inner content.

```tsx
// app/layout.tsx (conceptually)
<html>
  <body>
    <nav>Search · Flights · Trains</nav>   {/* chrome, constant */}
    {children}                              {/* <- page.tsx lands here */}
    <nav>bottom nav</nav>
  </body>
</html>
```

## How they're loaded

1. Request for `/` → Next finds the layout + page for that route.
2. It renders the **layout tree first** (metadata, `<html>`, `<body>`,
   globals.css import, chrome), then renders the **page** and places it in
   `{children}`.
3. Because `<html>`/`<body>` live in the layout, they render **once** — they
   never remount. Navigating between pages only swaps the `{children}` part,
   so sidebar scroll position, states, and styles persist, and navigation is
   fast (most of the tree is untouched).
4. New route → add a folder: `app/flights/page.tsx` becomes `/flights` and
   automatically inherits the root layout (and can declare its own nested
   `layout.tsx` too).

## Why the split is better (in this project)

- **Chrome defined once** — sidebar, mobile top bar, bottom nav in
  `layout.tsx`. Add a page tomorrow and it gets the chrome for free; no
  copy-pasting, no chance of forgetting it on one page.
- **Content is swappable** — `page.tsx` holds only the search/results/AI chat
  UI. When live data arrives, we replace page content without touching the
  chrome. Later `/flights`, `/trips`, `/account` pages reuse the same shell.
- **Faster dev + cleaner diffs** — the two files change for different
  reasons (chrome vs. content), so changes stay isolated and readable.
- **Metadata lives once** in the layout (`title`, fonts, links) — pages just
  render content.

## Mental model

> Layout = the store building (load-bearing, constant).
> Page = the product displays swapped seasonally.

## Key rule

Only `layout.tsx` may define `<html>` and `<body>` (Next requires this — the
root layout is the only place these tags go). Pages must NOT re-declare them.