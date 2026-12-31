import StoryCard from "@/components/cards/StoryCard";
import NewsletterForm from "@/components/forms/NewsletterForm";
import PaperPlane from "@/components/illustrations/PaperPlane";
import SectionHeading from "@/components/ui/SectionHeading";
import { links } from "@/config/site";
import { stories } from "@/data/stories";

export default function HomeNewsletter() {
  return (
    <section className="pt-49 pb-28 md:pt-[19.5rem] md:pb-61 tablet:pt-46 tablet:pb-36">
      <div className="relative container">
        <PaperPlane className="absolute -top-13 left-0 max-md:w-18 md:-top-12 md:left-[calc(50%-26rem)] tablet:-top-10 tablet:left-[max(0.5rem,calc(50%-20.5rem))] tablet:w-20" />
        <SectionHeading
          id="newsletter"
          title="Newsletter"
          text="Stories from the road, sent to your inbox."
          link={{ label: "All stories", href: links.stories }}
        />

        <div className="mt-13 grid gap-3.75 md:mt-22 md:grid-cols-3 md:gap-x-[4.47rem] md:gap-y-24 tablet:mt-14 tablet:grid-cols-2 tablet:gap-6">
          {stories.map((story, index) => (
            <div key={story.slug} className={index === 0 ? "tablet:col-span-2" : undefined} data-reveal>
              <StoryCard story={story} featured={index === 0} />
            </div>
          ))}

          <div className="tablet:col-span-2" data-reveal>
            <div className="flex h-full flex-col rounded-card bg-yellow p-6 md:min-h-137 tablet:flex-row tablet:items-center tablet:gap-8 tablet:p-8">
              <div className="tablet:flex-1">
                <h3 className="text-callout leading-[1.12]">Get the next story in your inbox</h3>
                <p className="mt-2.5 mb-4 text-[1.125rem] leading-6.5 md:text-[1.25rem] md:leading-7 tablet:mb-0">
                  One good read from the road. Unsubscribe whenever you like.
                </p>
              </div>
              <div className="mt-auto tablet:mt-0 tablet:flex-1">
                <NewsletterForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
