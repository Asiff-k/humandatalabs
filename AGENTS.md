<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- All unconfirmed business content (numbers, locations, clips, emails, team) lives in typed files under `src/content/` with a `placeholder` flag; components render `<PlaceholderPill show={item.placeholder} />` so removal is a data change, not a code change.
- Per-page SEO goes through `pageHead()` in `src/lib/seo.ts` (adds canonical, OG/Twitter and Organization JSON-LD); add new public paths to `publicRoutes` there and to `pages` in `vite.config.ts` for prerendering and the sitemap.
- `pageHead()` derives WebSite or absolute BreadcrumbList JSON-LD from the owning route; FAQ schema uses the rendered FAQ array to prevent structured data drift.
- Fonts are self-hosted with swap and only above-fold weights preloaded; priority page photos use responsive variants to reduce mobile transfer without changing presentation.
- Hero wall renders its poster in SSR and only attaches video on eligible desktop clients; clip sources attach only in viewport and dome probes wait for lazy mounting to avoid competing with initial content.
- Build both static and served sitemaps from the public route list and configured site URL, with a parity test, so neither domains nor discoverable paths can drift. Omit lastmod without authoritative page-specific content timestamps.
- Visual motifs are SVG/CSS only (no 3D/animation libraries); motion classes live in `src/styles.css` and are disabled under prefers-reduced-motion.
- Forms live in `src/components/site/Forms.tsx`, validate with zod and open a prefilled mailto with an inline fallback note, never a fake sent state, until a backend stores submissions.
- Optional sections are gated by flags in `features` (`src/content/site.ts`); a flagged route throws notFound and every link, card and sitemap entry checks the same flag.
- Preserve the portfolio dome vendor module byte-for-byte and lazy-load it client-only through DomeShowcase with idle desktop or near-viewport touch mounting and a fixed-size skeleton, so its interaction logic stays isolated from initial rendering. Always render the dome rather than an alternate gallery view.
- Media lives under public/media with typed video rows and photo manifests in src/content; gallery items derive from the photo manifest and mounted Image probes retain missing-media fallbacks, so media and credits updates remain data changes.
- Shared SitePhoto handles page and service image dimensions, priority and captions; /credits lists displayed credited images and respects optional-section flags, so attribution stays consistent across pages.
- Map arcs run from one unnamed coordinate hub to each region node; the hub carries no place name, label or location claim. Map geometry and seeded dots live in a pure helper, while one visibility-paused animation loop drives packets and ripples; shared region state links map and cards without location claims.
- Footage rows use one visibility-paused requestAnimationFrame loop per row and a duplicated cycle with pointer, wheel and keyboard input, so manual movement blends into auto-scroll without seam jumps.
- Legal entity details use typed placeholder content and the shared legal page's placeholder flag, so management can confirm them without presentation changes.
- Mount the mouse-only cursor once in the root layout and use data-cursor labels, so pointer behavior stays consistent across pages.
- Keep strict TypeScript enabled but disable noUncheckedIndexedAccess and noPropertyAccessFromIndexSignature for compatibility with the immutable upstream dome module, which cannot receive local type corrections.
