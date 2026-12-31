import { HomeHero, HomeIntro, HomeNewsletter, HomePicks, HomeUtility, HomeVodcast } from "@/components/sections/home";
import JsonLd from "@/components/seo/JsonLd";
import Panel from "@/components/ui/Panel";
import { greenLine, yellowLine } from "@/data/lines";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/");

export default function HomePage() {
  return (
    <>
      <JsonLd data={pageSchema("/")} />
      <HomeHero />

      <Panel tone="cream" line={greenLine} lineClassName="text-green">
        <HomeIntro />
        <HomeVodcast />
        <HomeNewsletter />
      </Panel>

      <Panel tone="green" line={yellowLine} lineClassName="text-yellow" className="-mt-(--radius-panel)">
        <HomeUtility />
        <HomePicks />
      </Panel>
    </>
  );
}
