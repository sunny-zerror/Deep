/*
 * site.js — the one file to edit for a new brand.
 *
 * Everything here feeds the whole site: page titles and descriptions, social cards, the
 * JSON-LD structured data Google and AI assistants read about the brand, sitemap.xml,
 * robots.txt, llms.txt, the web manifest, the generated favicon and OG image, the header
 * and footer menus, and every contact detail shown on the pages.
 *
 * Empty values are fine: they're left out of the markup and hidden on the live site
 * (in development they show as a dashed "add this" hint).
 */

// Production URL: NEXT_PUBLIC_SITE_URL, else the Vercel production domain, else local dev
const vercelUrl = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");

export const siteConfig = {
  // ---------- Brand ---------------------------------------------------------------
  name: "DEEP Traveler",
  /** Registered company name, when it differs from the brand name */
  legalName: "Eccholine",
  /** Other names people search for — short forms, old names, "Brand Studio" — so Google ties them to this site */
  alternateNames: ["DEEP", "DEEP Traveler by Peking Express"],
  tagline: "Keep your exploration going",
  /**
   * ~150 characters: what the brand is, what it offers, where. The default meta description,
   * social card text and schema description.
   */
  description:
    "DEEP Traveler shares vodcasts, stories, practical guides and creator videos from real trips in 56 countries, by the makers of Peking Express.",
  /**
   * The answer you want Google's AI Overview (or ChatGPT) to give for "what is <brand>":
   * who, what, for whom, where, since when. Plain facts, 2–4 sentences, no slogans.
   * Shown on the home and about pages and in llms.txt.
   */
  summary:
    "DEEP Traveler shares vodcasts, stories, practical guides and creator videos from real trips in 56 countries, by the makers of Peking Express.",

  url: siteUrl,
  locale: "en_US", // Open Graph locale
  language: "en", // <html lang> and schema inLanguage

  // ---------- Assets --------------------------------------------------------------
  /** Header, footer and the logo Google shows in the brand's knowledge panel */
  logo: "/logo.svg",
  /** The 1200×630 card shown when a page is shared: public/og.jpg */
  ogImage: "/og.jpg",
  /** For the generated favicon, apple icon and social card, and the browser bar — match globals.css */
  colors: {
    background: "#f6f3ec", // --color-cream
    foreground: "#000000", // --color-ink
    accent: "#6aa83d", // --color-green
  },

  // ---------- SEO -----------------------------------------------------------------
  keywords: ["DEEP Traveler", "Peking Express", "travel vodcast", "travel stories", "travel guides"],
  /** "@handle" for X / Twitter cards */
  twitterHandle: "",

  // ---------- Entity: what search engines and AI assistants learn about the brand ----
  entity: {
    /**
     * schema.org type:
     *   "Organization"        a company or brand
     *   "LocalBusiness"       a place customers visit — or a subtype: "ProfessionalService",
     *                         "Restaurant", "Store", "HealthAndBeautyBusiness", "RealEstateAgent"…
     *   "OnlineStore"         sells online
     *   "Person"              a personal portfolio (name = the person)
     */
    type: "Organization",
    /** Person: their role, e.g. "Product designer" */
    jobTitle: "",
    /** Person: where they work — ties the person to the company in Google's eyes */
    worksFor: { name: "", url: "" },
    /** A photo for the brand — Person: a portrait; LocalBusiness: the storefront. e.g. "/images/about/portrait.jpg" */
    image: "",
    foundingDate: "", // "2021" or "2021-04-15"
    /** [{ name: "Jane Doe", jobTitle: "Founder", sameAs: ["https://www.linkedin.com/in/…"] }] */
    founders: [],
    areaServed: [], // ["Mumbai", "India"] or ["Worldwide"]
    /** Topics the brand is an authority on: ["Interior design", "Residential architecture"] */
    knowsAbout: ["Travel stories", "Travel guides", "Travel vodcasts", "Peking Express"],
    // LocalBusiness only
    priceRange: "", // "₹₹"
    openingHours: [], // ["Mo-Fr 10:00-19:00", "Sa 10:00-14:00"]
    geo: { latitude: "", longitude: "" },
    /**
     * Other profiles of the same brand: Google Business Profile, Wikipedia, Wikidata,
     * Crunchbase, Behance… (the social links below are added automatically)
     */
    sameAs: [],
  },

  // ---------- Contact -------------------------------------------------------------
  contact: {
    email: "hello@deeptraveler.com",
    phone: "", // international format: "+91 98765 43210"
    whatsapp: "", // digits with country code: "919876543210"
    hours: "", // "Mon–Sat, 10:00–19:00 IST"
  },
  address: {
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "", // ISO code
  },
  /** Google Maps link to the address */
  mapUrl: "",

  socials: {
    instagram: "",
    linkedin: "",
    facebook: "",
    x: "",
    youtube: "",
    behance: "",
    dribbble: "",
    pinterest: "",
    github: "",
  },
};

/**
 * Every page that exists. Drives each page's <title> and meta description (createPageMetadata),
 * sitemap.xml, llms.txt and breadcrumbs. Add a page here once src/app/<path>/page.js is built.
 *   schemaType  WebPage type for structured data: "AboutPage", "ContactPage", "CollectionPage"…
 *   noIndex     kept out of search results and the sitemap
 */
export const siteRoutes = [
  {
    path: "/",
    label: "Home",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    priority: 1,
    changeFrequency: "weekly",
  },
];

/** Never crawled (robots.txt) */
export const privatePaths = ["/api/"];

/**
 * Every link of the site, in one place. "/#…" glides to a section of the homepage; the other
 * paths follow the sitemap and show the "not open yet" page until they are built.
 * The webshop is a separate Shopify site: set NEXT_PUBLIC_SHOP_URL to its address.
 */
export const links = {
  shop: process.env.NEXT_PUBLIC_SHOP_URL || "/shop",
  vision: "/our-vision",
  countries: "/countries",
  pekingExpress: "/peking-express",
  episodes: "/vodcast",
  stories: "/newsletter",
  guides: "/utility",
  videos: "/travel-picks",
};

const instagram = { label: "Instagram", href: siteConfig.socials.instagram || "https://www.instagram.com/" };
const youtube = { label: "YouTube", href: siteConfig.socials.youtube || "https://www.youtube.com/" };

export const navigation = {
  /** Header: left and right of the logo. The mobile menu lists both. */
  left: [
    { label: "Vodcast", href: "/#vodcast" },
    { label: "Newsletter", href: "/#newsletter" },
    { label: "Utility", href: "/#utility" },
    { label: "Travel Picks", href: "/#travel-picks" },
  ],
  right: [
    { label: "Countries", href: links.countries },
    { label: "Peking Express", href: links.pekingExpress },
  ],
  /** Footer columns, desktop */
  footer: [
    {
      title: "DEEP",
      items: [
        { label: "Our vision", href: links.vision },
        { label: "About us", href: "/about" },
      ],
    },
    {
      title: "Peking Express",
      items: [
        { label: "Behind the scenes", href: "/peking-express/behind-the-scenes" },
        { label: "The crew", href: "/peking-express/crew" },
      ],
    },
    { title: "Shop", items: [{ label: "DEEP webshop", href: links.shop }] },
    { title: "Follow us", items: [instagram, youtube] },
  ],
  /** Footer list, mobile: two columns, read top to bottom */
  footerMobile: [
    { label: "Our vision", href: links.vision },
    { label: "About us", href: "/about" },
    { label: "Countries", href: links.countries },
    { label: "Peking Express", href: links.pekingExpress },
    instagram,
    youtube,
  ],
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Cookies", href: "/cookies" },
    { label: "Terms", href: "/terms" },
  ],
};
