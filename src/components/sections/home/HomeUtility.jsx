import GuideCard from "@/components/cards/GuideCard";
import GuideSearch from "@/components/forms/GuideSearch";
import SectionHeading from "@/components/ui/SectionHeading";
import { links } from "@/config/site";
import { guides } from "@/data/guides";

/** Where each guide sits along the yellow line: staggered on phones, placed on tablets and desktop */
const PLACES = [
  {
    className:
      "mt-24 w-[89%] md:mt-0 md:left-gutter md:top-[37.5rem] md:w-[45.8%] tablet:mt-0 tablet:left-gutter tablet:top-[27rem] tablet:w-[54%]",
    photoClassName: "h-60.5 md:h-93 tablet:h-72",
    detailClassName:
      "left-[66.8%] -top-8.5 h-21 w-31.5 md:left-[84.2%] md:-top-15 md:h-36 md:w-54 tablet:left-[84%] tablet:-top-10 tablet:h-26 tablet:w-39",
    textClassName: "md:max-w-145 tablet:max-w-[72%]",
    sizes: "(width >= 64rem) 46vw, (width >= 37.5rem) 54vw, 82vw",
  },
  {
    className:
      "mt-41 ml-auto w-[89%] md:mt-0 md:right-gutter md:top-[55.875rem] md:w-[28.8%] tablet:mt-0 tablet:right-gutter tablet:top-[44rem] tablet:w-[37%]",
    photoClassName: "h-60.5 md:h-130 tablet:h-92",
    detailClassName:
      "-bottom-4 -left-5 h-21 w-31.5 md:top-16 md:bottom-auto md:-left-29 md:h-34 md:w-51 tablet:top-12 tablet:bottom-auto tablet:-left-[26%] tablet:h-24 tablet:w-36",
    textClassName: "max-sm:mt-9",
    sizes: "(width >= 64rem) 29vw, (width >= 37.5rem) 37vw, 82vw",
  },
  {
    className:
      "mt-41 w-[89%] md:mt-0 md:left-[11.1%] md:top-[93.875rem] md:w-[22.9%] tablet:mt-0 tablet:left-[8%] tablet:top-[66rem] tablet:w-[40%]",
    photoClassName: "h-60.5 md:h-82.5 tablet:h-64",
    detailClassName:
      "left-[66.8%] -top-8.5 h-21 w-31.5 md:left-[86.7%] md:top-11 md:h-30 md:w-39 tablet:left-[72%] tablet:top-9 tablet:aspect-4/3 tablet:h-auto tablet:w-[44%]",
    sizes: "(width >= 64rem) 23vw, (width >= 37.5rem) 40vw, 82vw",
  },
];

export default function HomeUtility() {
  return (
    <section className="relative px-gutter pt-15.5 pb-16 md:h-[133.75rem] md:pt-29.75 md:pb-0 tablet:h-[96rem] tablet:pt-22 tablet:pb-0">
      <SectionHeading
        id="utility"
        title="Utility"
        text="Short, practical guides from people who have been there. Ask your question and get going."
        link={{ label: "All guides", href: links.guides }}
        align="left"
        className="relative z-10 md:[&>p]:max-w-150 tablet:[&>p]:max-w-[64%]"
      >
        <div className="relative z-10 mt-3.25 w-full md:mt-5 md:w-[45.8vw] tablet:mt-5 tablet:w-[64%]" data-reveal>
          <GuideSearch />
        </div>
      </SectionHeading>

      {guides.map((guide, index) => {
        const { className, ...place } = PLACES[index];
        return (
          <GuideCard key={guide.slug} guide={guide} className={`${className} md:absolute tablet:absolute`} {...place} />
        );
      })}
    </section>
  );
}
