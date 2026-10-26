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
- Visual motifs are SVG/CSS only (no 3D/animation libraries); motion classes live in `src/styles.css` and are disabled under prefers-reduced-motion.
- Forms live in `src/components/site/Forms.tsx`, validate with zod and only show a success state; no backend until submission recipients are confirmed.
- Optional sections are gated by flags in `features` (`src/content/site.ts`); a flagged route throws notFound and every link, card and sitemap entry checks the same flag.
- Preserve the portfolio dome vendor module byte-for-byte and lazy-load it client-only through DomeShowcase with idle desktop or near-viewport touch mounting and a fixed-size skeleton, so its interaction logic stays isolated from initial rendering. Always render the dome rather than an alternate gallery view.
- Gallery reference status is derived from content clearance flags and missing media is replaced after mounted Image probes, so uploads and clearance changes require content updates only.
- Map connections are defined between region clusters in content data without a central hub, so the illustration cannot imply a company location.
- Legal entity details use typed placeholder content and the shared legal page's placeholder flag, so management can confirm them without presentation changes.
- Mount the mouse-only cursor once in the root layout and use data-cursor labels, so pointer behavior stays consistent across pages.
- Keep strict TypeScript enabled but disable noUncheckedIndexedAccess and noPropertyAccessFromIndexSignature for compatibility with the immutable upstream dome module, which cannot receive local type corrections.
- Keep task eligibility, category keywords and inquiry slug resolution together in typed category content; validate the buyer query string before selecting a form option so external links cannot inject categories.
- Homepage task and stage interactions are client-side presentation only; interface examples are flagged typed content, never actual partner or delivery claims.
- Use shared editorial type and layout roles from the global stylesheet, text rows and open FAQ answers across public pages so art direction remains consistent.
