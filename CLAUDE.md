# DEEP Traveler — working notes for Claude

Next.js App Router · JavaScript (no TypeScript) · Tailwind CSS v4 · Lenis · GSAP · Three.js. Homepage only, front-end only. Created from Zerror's frontend-project-setup starter; `README.md` maps the folders.

## Rules

- **Brand data lives in `src/config/site.js`.** Never hard-code the brand name, contact details, URLs or social links in components — read `siteConfig`. Every link and the menus are in `links` and `navigation` there. A new page goes into `siteRoutes`, which feeds its metadata, the sitemap, llms.txt and breadcrumbs.
- **Pages stay thin.** `src/app/**/page.js` exports `metadata` (`createPageMetadata(path)`, or `createMetadata({ … })` from `generateMetadata` on dynamic routes), renders `<JsonLd data={pageSchema(path)} />` and lists its sections. Markup lives in `src/components/sections/<page>/<Page><Section>.jsx`, exported from that folder's `index.js`. Shared pieces go in `components/ui/`.
- **Server Components by default.** Add `"use client"` only for state, effects or browser APIs — never just to animate.
- **Styling.** Use the tokens and classes from `globals.css` and `fonts.css`: `container`, `px-gutter`, `pt-header`, `bg-cream`, `text-ink`, `rounded-panel`, `text-lead`, `text-body`, `text-cta`, `heading`… Don't hard-code colours, font sizes or one-off spacing — add a token. Text on green, yellow and blue is ink. One `h1` per page and headings in order. No new CSS files.
- **Three layouts, two breakpoints.** Phone up to 600px, tablet from `sm` = 37.5rem (600px), desktop from `md` = 64rem (1024px). `tablet:` styles tablets alone, so it can never change the phone or desktop design; `sm:` is for what tablets share with desktop. The hero goes by shape: `beside:` (wide screens) and `stacked:` (upright ones, iPad Pro included); `heroLayout()` in `createGlobe.js` repeats those conditions.
- **Sizes come from the frames.** `1rem` = 16px of the frame (402px mobile, 1440px desktop; tablets are drawn on 820px); the root font size scales with the screen. Between 1024 and 1170px the root stops shrinking at 13px, so check that range when something is sized to the screen width.
- **Fonts.** woff2 files in `public/fonts/<family>/`, declared once in `fonts.css` (one family name, a block per weight, `font-display: swap`).
- **Animation.** Prefer the data attributes: `data-heading-effect`, `data-para-effect`, `data-img-effect`, `data-reveal` (`="stagger"`, `="fade"`), `data-parallax`, `data-drift`. Custom GSAP: import from `@/lib/gsap` only, inside `useGSAP` with a `scope`, wrapped in `gsap.matchMedia()` for `prefers-reduced-motion: no-preference`. Lenis is `window.lenis`: overlays that scroll need `data-lenis-prevent` and should `stop()` it while open. Route-change scrolling and `ScrollTrigger.refresh()` already happen in `LenisScroll` — don't add more.
- **React Compiler is on.** Don't pass refs into functions during render (so no `contextSafe`); use plain event handlers.
- **Globe.** `createGlobe.js` owns the Three.js scene and cleans up after itself; React only mounts it and passes `dived`. Photos and clips are listed in `src/data/globe.js`. Cards are skeletons (in the shader) until their photo is in.
- **Loader.** `Loader.jsx` is markup; its motion and timing are CSS in `globals.css`, its line comes from `src/lib/loaderRoute.js`. Animate only `transform` and `opacity` there: anything else stutters while the page starts up. Entrances on the first screen wait for `pageUncovered()` (`src/lib/loader.js`). It copies the header's layout to land the logo: change the header's height, padding or logo size in both.
- **Links.** Internal: `Link` from `next-view-transitions` (page transitions). External: `<a target="_blank" rel="noopener noreferrer">`. `Button` picks the right one from `href`; menus use `NavLink`, which also glides to `#section` anchors on the current page.
- **Media.** Images in `public/images/<page>/`, videos in `public/videos/<page>/`. Render photos with `Photo` (`components/ui/Photo.jsx`: `next/image` plus the skeleton while it loads) in a `relative overflow-hidden` frame, with a meaningful `alt` and honest `sizes`; `tone="green"` on green or dark. A replaced photo needs a new file name: the optimizer caches for a month.
- **Content lists** (episodes, stories, guides, creators, line paths) go in `src/data/`, not in components or `store/`.
- **SEO.** Whatever the structured data says must also be visible on the page — pass on-page FAQs to `pageSchema(path, { faqs })`. Dynamic routes add their URLs to `src/app/sitemap.js` and call `pageSchema(path, { title, description, crumbs })`. Hidden pages: `noIndex: true`.
- **Secrets.** There is no server code here: never put a private API key in this repo, and nothing secret in a `NEXT_PUBLIC_` variable.

## Before finishing a change

Run `npm run lint` and `npm run build` and fix what they report; `npm run format` tidies the code.
