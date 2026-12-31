# DEEP Traveler

Homepage for DEEP Traveler, built on Next.js (App Router), JavaScript, Tailwind CSS v4, GSAP, Lenis and Three.js. Front-end only: no database, no server code to maintain.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build — run it before every deploy
npm run check    # lint + formatting
```

Copy `.env.example` to `.env.local` and fill in what you have:

| Key | What it does | Left empty |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | canonical links, sitemap, social card | falls back to the Vercel domain |
| `NEXT_PUBLIC_SHOP_URL` | every Shop link (the separate Shopify site) | goes to `/shop`, which isn't built |
| `NEXT_PUBLIC_NEWSLETTER_URL` | receives sign-ups as `{ "email": "…" }` | the form says sign-up opens soon |

## Folder structure

```
public/
  fonts/<family>/            Zalando Sans and Zalando Sans Expanded (.woff2, open licence in OFL.txt)
  icons/                     app icon for the web manifest
  illustrations/travelers/   the travelers, one SVG per moving part
  images/home/               photos, by section: globe/, vodcast/, newsletter/, utility/, picks/
  videos/home/               the short clips on the globe and the episode preview
  logo.svg, og.jpg           logo and the card shown when the site is shared
src/
  app/                       routes: layout, page (home), not-found, error, icons, sitemap, robots, llms.txt
  components/
    layout/                  SiteLayout, Loader, Header, MobileMenu, Main, Footer, Logo
    sections/home/           HomeHero, HomeIntro, HomeVodcast, HomeNewsletter, HomeUtility, HomePicks
    cards/                   EpisodeCard, EpisodePlayer, StoryCard, GuideCard, CreatorCard
    forms/                   NewsletterForm, GuideSearch
    globe/                   the Three.js globe: HeroGlobe (React), createGlobe (scene), shaders
    illustrations/           Travelers, PaperPlane
    animation/               GlobalAnimations (data attributes), ScrollLine (lines drawn by scrolling)
    icons/                   StarIcon, ArrowIcon, SearchIcon
    ui/                      Button, NavLink, TextLink, SectionHeading, Tags, Panel, Photo, Skeleton
    providers/, seo/         smooth scroll, JSON-LD
  config/site.js             ← the brand, every link and the menus
  data/                      ← the content: episodes, stories, guides, creators, globe photos, line paths
  hooks/                     useMarquee
  lib/                       seo.js, schema.js, gsap.js, loader.js and loaderRoute.js (the opening)
  styles/                    globals.css (colours, spacing, layout) and fonts.css (typography)
  utils/                     url.js, format.js, cn.js
```

## Change the content

- **Brand, links, menus, footer:** `src/config/site.js`. It also feeds titles, structured data, sitemap, robots.txt, llms.txt, manifest and social card.
- **Episodes, stories, guides, creators:** the lists in `src/data/`. Add an item and the cards, search and structured data follow.
- **Globe photos:** `src/data/globe.js`, with the files in `public/images/home/globe/`.
- **Green and yellow lines:** the SVG paths in `src/data/lines.js`, one per layout (desktop, tablet, mobile).

## Design system

Everything is measured from the two frames: 1440px (desktop) and 402px (mobile). The root font size follows the screen width, so `1rem` is always 16px of the frame. There are three layouts: phone, tablet from 600px (`sm`) and desktop from 1024px (`md`). Tablets have their own sizes, places and lines, drawn on 820px; classes starting with `tablet:` apply to them alone.

- **Colours:** `ink`, `paper`, `cream`, `green`, `lime`, `yellow`, `blue`, `coral`, `maroon`, `muted` — as `text-*`, `bg-*`, `border-*`. Text on green, yellow and blue is always ink.
- **Headings:** `h1`–`h6` in Zalando Sans Expanded ExtraBold (one `h1` per page). `heading` gives other elements the same look.
- **Text:** `text-statement`, `text-lead`, `text-body-lg`, `text-body`, `text-link`, `text-cta`, `text-ui` in Zalando Sans.
- **Layout:** `container`, `cover`, `no-scrollbar`, `notched` (the creators' ticket shape), `link-line` (text links), `link-bar` (menu and footer links); `px-gutter`, `pt-header`; corners `rounded-panel`, `rounded-card`, `rounded-photo`, `rounded-episode`.

## Animations

| Where | What moves |
| --- | --- |
| Loader | 2 seconds when the site opens on the homepage: a line loops around the logo behind the paper plane, turns the screen green, and the logo flies into the header. Timing in `globals.css` ("The loader"), its line in `src/data/lines.js`, the logo parts in `src/data/logo.js` |
| Hero | Three.js globe of photos and clips; drag to turn, "Dive into the globe" zooms in (Escape or the globe button goes back) |
| Intro | the travelers point, wave and blink in a loop, and do something bigger on hover or tap |
| Behind the sections | the green and yellow lines draw themselves as you scroll |
| Vodcast | cards open on hover, click or with the arrows |
| Newsletter | the paper plane floats, and loops when touched |
| Travel Picks | an endless row that can be dragged or flicked |

For text and images, add a data attribute; no animation code needed in the section (`GlobalAnimations.jsx`):

- `data-heading-effect`, `data-para-effect` — lines rise out of a mask
- `data-img-effect` — the frame opens while the image settles from a zoom
- `data-reveal` — fades up; `="stagger"` does its children one by one; `="fade"` is opacity only
- `data-parallax="0.15"` — an image drifts inside its frame; `data-drift="3"` — the element itself drifts, by that many rem

Photos show a skeleton in the brand colours until they have loaded: use `Photo` instead of `next/image`. After the page has opened, the remaining photos are fetched ahead of the scroll.

Visitors who ask their device for less motion get a still page with everything visible.

## Add a page

The menus already link to pages that don't exist yet; until they are built, visitors see "This road isn't open yet".

1. Add the page to `siteRoutes` in `src/config/site.js` (title, description).
2. Create `src/components/sections/<page>/` with one file per section and an `index.js`.
3. Create `src/app/<page>/page.js`:

```jsx
import { CountriesHero, CountriesList } from "@/components/sections/countries";
import JsonLd from "@/components/seo/JsonLd";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/countries");

export default function CountriesPage() {
  return (
    <>
      <JsonLd data={pageSchema("/countries")} />
      <CountriesHero />
      <CountriesList />
    </>
  );
}
```

## Before launch

- [ ] `.env` keys on the host: site, shop and newsletter addresses
- [ ] `src/config/site.js`: DEEP's own Instagram and YouTube addresses
- [ ] `src/data/episodes.js`: the real episodes, lengths and videos (all play the same preview now)
- [ ] `src/data/creators.js`: the creators' real names and channel links
- [ ] Usage rights for the photos and clips
- [ ] The inner pages, or hide their menu links
- [ ] Google Search Console and Bing Webmaster Tools: verify and submit `/sitemap.xml`
