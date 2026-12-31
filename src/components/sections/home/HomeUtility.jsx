import GuideCard from "@/components/cards/GuideCard";
import GuideSearch from "@/components/forms/GuideSearch";
import SectionHeading from "@/components/ui/SectionHeading";
import { links } from "@/config/site";
import { guides } from "@/data/guides";

/** Where each guide sits along the yellow line: staggered on phones, placed on desktop */
const PLACES = [
  {
    className: "mt-24 w-[89%] md:mt-0 md:left-gutter md:top-[37.5rem] md:w-[45.8%]",
    photoClassName: "h-60.5 md:h-93",
    detailClassName: "left-[66.8%] -top-8.5 h-21 w-31.5 md:left-[84.2%] md:-top-15 md:h-36 md:w-54",
    textClassName: "md:max-w-145",
    sizes: "(width >= 64rem) 46vw, 82vw",
  },
  {
    className: "mt-41 ml-auto w-[89%] md:mt-0 md:right-gutter md:top-[55.875rem] md:w-[28.8%]",
    photoClassName: "h-60.5 md:h-130",
    detailClassName: "-bottom-6 -left-5 h-21 w-31.5 md:top-16 md:bottom-auto md:-left-29 md:h-34 md:w-51",
    textClassName: "max-md:mt-9",
    sizes: "(width >= 64rem) 29vw, 82vw",
  },
  {
    className: "mt-41 w-[89%] md:mt-0 md:left-[11.1%] md:top-[93.875rem] md:w-[22.9%]",
    photoClassName: "h-60.5 md:h-82.5",
    detailClassName: "left-[66.8%] -top-8.5 h-21 w-31.5 md:left-[86.7%] md:top-11 md:h-30 md:w-39",
    sizes: "(width >= 64rem) 23vw, 82vw",
  },
];

export default function HomeUtility() {
  return (
    <section className="relative px-gutter pt-15.5 pb-16 md:h-[133.75rem] md:pt-29.75 md:pb-0">
      <SectionHeading
        id="utility"
        title="Utility"
        text="Short, practical guides from people who have been there. Ask your question and get going."
        link={{ label: "All guides", href: links.guides }}
        align="left"
        className="relative z-10 md:[&>p]:max-w-150"
      >
        <div className="relative z-10 mt-3.25 w-full md:mt-5 md:w-[45.8vw]" data-reveal>
          <GuideSearch />
        </div>
      </SectionHeading>

      {guides.map((guide, index) => {
        const { className, ...place } = PLACES[index];
        return <GuideCard key={guide.slug} guide={guide} className={`${className} md:absolute`} {...place} />;
      })}
    </section>
  );
}
