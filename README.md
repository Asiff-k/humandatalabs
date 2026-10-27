# Humandatalabs

Build the marketing website for HumanData Labs, a company that collects egocentric (first-person / POV) video datasets for robotics, embodied AI and video model teams, using a vetted global network of contributors and capture vendors. Every hour of footage goes through human QA before delivery. The site has two audiences: (1) AI lab and robotics buyers who want datasets, (2) capture teams/vendors who want to record for us and get paid per approved hour.

Write all copy in English, original, concise, confident, technical-buyer tone. Never use em dashes anywhere in the copy (use commas, colons or periods instead).

## Brand and visual style

Light theme. Clean, premium, technical, lots of whitespace.

Colors (define as CSS variables / Tailwind tokens):
- Navy (primary, headings, primary buttons): #001D47
- Navy-700 (body text): #1B2F55
- Muted text: #5B6B85
- Teal bright (accent fills, dots, glows, highlights on navy only): #11E1BF
- Teal dark (any teal text or icon on white, links, numbers): #0A9E86
- Background: #F7F9FC, surfaces/cards: #FFFFFF, borders: #E3E8F0
- Footer: navy #001D47 background with white text
Never place #11E1BF text on a white background (fails contrast). Use #0A9E86 for teal text on light surfaces.

Fonts: "Sora" (700/600) for headings, "Inter" for body, "JetBrains Mono" for small uppercase meta labels (like "01", "TASK ID", "PLACEHOLDER", dates). Headlines large and tight: hero 64 to 72px desktop, 40px mobile, letter-spacing -0.02em.

Style signatures:
- Floating pill navbar: centered, max width ~960px, 16px from top, white at 80% opacity with backdrop blur, 1px border #E3E8F0, soft shadow, fully rounded. Left: logo. Middle: Samples, How it works, Network, About. Right: "Partner with us" text link and a navy pill "Book a call" button with a phone icon. Sticky on scroll.
- MOBILE: the nav must collapse into a hamburger button that opens a full sheet menu with every link plus both CTAs. No links may be hidden on mobile.
- Buttons are fully rounded pills. Primary: navy bg, white text, icon on the right. Secondary: white bg, navy 1px border, arrow icon.
- Cards: white, rounded-3xl, 1px border, very soft shadow, subtle lift and border-color shift to teal on hover.
- Section labels: small mono uppercase eyebrow in teal dark (e.g. "SAMPLES", "HOW IT WORKS").
- Background texture: very faint dot grid on #F7F9FC, and soft blurred teal/navy radial glows behind key sections (low opacity, light theme).
- Motif: "the bridge". The logo is a cable-stayed bridge with connected data nodes. Reuse that idea as line-art SVG illustrations: thin navy cables, teal nodes, dotted arcs connecting points. No stock photos, no statues, no 3D libraries (no three.js, no Spline).
- Motion: subtle fade-up on scroll, a rotating word in the hero, slow marquee in the samples wall, gently pulsing nodes. Respect prefers-reduced-motion (disable all of it).

## Logo

Create a single <Logo variant="light" | "dark" /> component.
- variant light (navbar, light backgrounds) loads /brand/logo-horizontal-light.png
- variant dark (footer) loads /brand/logo-horizontal-dark.png
- Until those files exist, fall back (onError) to a text wordmark: "HumanData" in Sora 700 navy (white for dark) followed by "LABS" in teal (teal dark on light, teal bright on dark), preceded by a small inline SVG bridge icon (one tall pylon with fanning cables and three teal dots on an arc).
- Favicon path: /brand/favicon-512.png (also add an SVG favicon fallback of the bridge icon).
I will upload the real logo PNGs separately.

## Placeholder system (important)

We do not have real numbers, clips, locations or clients yet. Put ALL such content in typed config files under src/content/ (site.ts, samples.ts, stats.ts, network.ts, faq.ts) with a `placeholder: true` flag on each item. Anywhere a placeholder item renders, show a small mono pill "PLACEHOLDER" (dashed teal-dark border). This must be easy to remove later by flipping the flag. Do not invent client names, logos, testimonials or certifications anywhere.

## Pages and routes

Use client routing with these routes: / , /samples , /partners , /about , /privacy , /terms , and a branded 404.
Each route must set its own <title>, meta description, canonical URL, and Open Graph/Twitter tags. Add JSON-LD: Organization on every page, FAQPage on the home page. Add robots.txt (allow all) and sitemap.xml listing all public routes. If the stack supports prerendering or SSR, prerender all public routes so the raw HTML contains the page content and meta tags.

## Home page sections (in this order)

1) HERO
- Eyebrow: "EGOCENTRIC VIDEO DATASETS"
- Headline: "Real-world POV data for" + rotating word on its own line, cycling every 2.2s: Robotics / Embodied AI / Humanoids / World Models / Video Models. The rotating word is teal dark with a soft teal highlight underline.
- Subheadline: "First-person video of real people doing real work, captured by a vetted global network and checked by human QA before it reaches your model."
- CTAs: primary "Book a call" (scrolls to #contact), secondary "Become a capture partner" (goes to /partners).
- Three proof rows with lucide icons: "Real tasks in real homes, kitchens, shops and workplaces" / "Contributors and capture vendors across multiple countries" / "Human QA on every delivered hour".
- Right side visual (desktop) / below (mobile): a portrait smartphone frame showing a POV clip (use the sample media component, placeholder for now) with 3 floating glass chips around it: "1080p · 30 fps", "Hands in frame", "QA approved", connected to the phone by thin dotted lines with teal nodes, echoing the bridge motif.

2) SAMPLES WALL (id="samples-preview")
- Eyebrow "SAMPLES", title "POV footage across real-world tasks", subtitle "Representative task types we capture. Full-resolution clips are shared under NDA."
- Two rows of cards in an infinite horizontal marquee moving in opposite directions, pause on hover. Each card: 16:10 media area, a location chip top-left (pin icon + "City, Country"), task name below.
- Use 12 placeholder samples from samples.ts: Kitchen prep, Laundry folding, Warehouse picking, Shelf restocking, Garment sewing, Street food cooking, Home cleaning, Motorbike repair, Packaging line, Grocery checkout, Tool use (workshop), Dishwashing. Locations are placeholders.
- Media component: if a sample has a video src, render <video muted loop playsInline preload="none" poster=...> and only play while in the viewport (IntersectionObserver). If no src (current state), render a styled placeholder tile: soft navy-to-teal gradient, faint grid, centered play icon, task icon, and the PLACEHOLDER pill.
- Link below: "Browse the sample library" -> /samples.

3) WHAT WE DELIVER (id="services")
- Eyebrow "WHAT WE DELIVER", title "Egocentric video, built to your brief". 
- 2-column grid of 6 numbered cards (01 to 06, mono, teal dark). Each card has a small line-art SVG illustration in the bridge/node style on the right:
  01 Custom POV capture: Head or chest mounted smartphone capture of the tasks, environments and durations you specify.
  02 Task and environment sourcing: We find the homes, kitchens, workshops, stores and workers your dataset needs.
  03 Capture spec control: Resolution, frame rate, mount position, hands-in-frame and clip length set per project.
  04 Human QA on every hour: Each clip is reviewed for framing, blur, task completion and privacy before it counts as delivered.
  05 Consent first: Every contributor gives informed, documented consent for their footage to be used in AI training.
  06 Organized delivery: Clips delivered with task, environment, device and duration details in the folder structure you choose.

4) HOW IT WORKS (id="how-it-works")
- Eyebrow "HOW IT WORKS", title "From brief to delivered hours".
- Horizontal 4-step timeline on desktop connected by a thin cable line with teal nodes (vertical on mobile):
  1 Share your brief: tasks, environments, regions, volume, specs.
  2 Pilot batch: a small paid pilot so you can check quality before scaling. (pilot turnaround time is a placeholder: "[X] days")
  3 Scale capture: we distribute tasks across our contributor and vendor network.
  4 QA and delivery: rolling deliveries of approved hours, with QA notes.

5) SPEC SHEET
- Title "What a delivered clip looks like", subtitle "Example spec. Every value is configurable per project."
- A clean two-column spec table in a white card with mono labels: Capture method: Head-mounted smartphone / Perspective: First-person (egocentric) / Resolution: 1920 x 1080 / Frame rate: 30 fps constant / Codec: H.264 MP4 / Orientation: Landscape / Audio: On or removed, per project / Hands visible: Required / Clip details: Task, environment, device, duration / Review: Human QA approved. Mark the card with the PLACEHOLDER pill.

6) GLOBAL NETWORK (id="network")
- Eyebrow "NETWORK", title "Captured locally, delivered globally", subtitle "A distributed network of contributors and capture vendors lets us record the environments and tasks your model has not seen yet."
- Right side: a light dotted world map (SVG dots, no heavy library) with teal pulsing nodes on the countries from network.ts and thin curved dotted arcs connecting them toward a central hub node, like data flowing across a bridge.
- Left side under the text: country chips from network.ts (placeholders: Bangladesh, Pakistan, India, Indonesia, Brazil, Mexico, Nigeria, Kenya) and a "Book a call" button.

7) STATS BAND
- 4 stats in a row with thin dividers, values from stats.ts, all placeholder: "[X]+ hours captured", "[X] countries", "[X]+ contributors", "[X]% QA pass rate". Big Sora numbers in navy, mono uppercase labels. PLACEHOLDER pill on the band.

8) PARTNER BAND
- Full-width navy rounded-3xl card inside the page (navy bg, white text, teal glow): eyebrow "FOR CAPTURE TEAMS", title "Run a team that can record? Partner with us.", text "Smartphone capture, clear task briefs, and payment per approved hour.", button "Apply as a capture partner" -> /partners.

9) FAQ
- Title "Questions buyers ask first". Two-column accordion on desktop, one column on mobile, 6 items from faq.ts:
  What kind of data do you collect? / Which countries can you capture in? / Can you capture a specific task or environment? / How do you check quality? / How do contributors give consent? / How fast can a pilot start?
  Write short, honest answers; any number is a placeholder like "[X] days".

10) CONTACT (id="contact")
- Left: title "Tell us what you need captured", text "We scope every project with you before capture starts.", a mono line "REPLY TIME: [X] BUSINESS DAY" (placeholder), and contact email from site.ts (placeholder "hello@yourdomain.com").
- Right: form card: Name*, Work email*, Company*, What do you need captured?* (textarea), Estimated volume (select: Under 100 hours, 100 to 1,000 hours, 1,000 to 10,000 hours, 10,000+ hours, Not sure yet), How did you hear about us? (select). Zod validation, inline errors, success state "Thanks, we will be in touch." Store submissions in a database table "leads" if a backend is available; otherwise show the success state only.

11) FOOTER (navy)
- Logo dark variant, one-line description, columns: Company (About, Partners, Contact), Data (Samples, How it works, Network), Legal (Privacy, Terms). Email and a LinkedIn icon link (placeholder href). Bottom row: "© 2026 HumanData Labs".

## Other pages

/samples: Sample library. Header with title "Sample library" and note "Previews are short excerpts. Full-resolution footage is delivered with the dataset under NDA." Filter chips by category (All, Kitchen, Home, Retail, Warehouse, Factory, Workshop, Food service). Grid of sample cards (same media component). Clicking a card opens a side drawer with a spec list (Task ID, Environment, Capture method, Perspective, Duration, Resolution, Frame rate, Codec, Audio, Hands visible) and a "Request this sample" button that scrolls to a request form at the bottom. All placeholder data from samples.ts.

/partners: For capture teams and vendors. Hero "Record real-world tasks. Get paid per approved hour." Sections: Who we work with (capture teams, small agencies, community organizers, individual contributors), What you need (a recent smartphone, a head or chest mount, access to real environments, ability to follow a task brief), How it works (apply, test task, onboarding, paid per approved hour after QA), and an application form: Organization or full name*, Contact person*, Email*, WhatsApp number, Country*, Team size (select: Just me, 2 to 10, 11 to 50, 50+), Devices you use, Environments you can access (multi-select chips: Homes, Kitchens, Restaurants, Retail stores, Warehouses, Factories, Workshops, Outdoor), Previous data collection experience (textarea). Store in a "partner_applications" table if a backend is available. Do not show any pay rates.

/about: Hero "The bridge between human skill and machine learning" with the bridge line-art illustration. Short story section (placeholder paragraph, marked PLACEHOLDER), three principles cards: Consent first, Fair pay for real work, Quality you can audit. A team section with 3 placeholder avatar cards (initials only, PLACEHOLDER). CTA to contact.

/privacy and /terms: well-structured legal page templates (data we collect via forms, how we use it, contributor footage handling, contact for requests). Show a clear banner at the top: "Draft. Needs legal review before launch."

## Performance and quality

- No three.js, Spline, Lottie or other heavy animation libraries. SVG and CSS only.
- Videos: preload="none", always a poster, play only in viewport, lazy-load everything below the fold.
- Lighthouse targets: performance 90+, accessibility 95+. All images and icons need alt text or aria-labels. Visible focus states. Semantic headings: one h1 per page.
- Fully responsive at 360px, 768px, 1024px, 1440px with no horizontal scroll.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://humandatalabs.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e9886ea2-bdb8-407e-9bc7-2aedee311416).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
