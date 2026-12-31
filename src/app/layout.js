import "lenis/dist/lenis.css";
import "@/styles/globals.css"; // pulls in fonts.css
import { preload } from "react-dom";
import SiteLayout from "@/components/layout/SiteLayout";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { siteSchema } from "@/lib/schema";
import { createRootMetadata, createViewport } from "@/lib/seo";

export const metadata = createRootMetadata();
export const viewport = createViewport();

/** The brand fonts, fetched before the CSS asks for them, so text doesn't swap on load */
const FONTS = [
  "/fonts/zalando-sans-expanded/ZalandoSansExpanded-ExtraBold.woff2",
  "/fonts/zalando-sans/ZalandoSans-Medium.woff2",
  "/fonts/zalando-sans/ZalandoSans-SemiBold.woff2",
];

export default function RootLayout({ children }) {
  FONTS.forEach((font) => preload(font, { as: "font", type: "font/woff2", crossOrigin: "anonymous" }));

  return (
    <html lang={siteConfig.language}>
      <body suppressHydrationWarning>
        <JsonLd data={siteSchema()} />
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
