import Travelers from "@/components/illustrations/Travelers";
import Button from "@/components/ui/Button";
import { links } from "@/config/site";

export default function HomeIntro() {
  return (
    <section className="relative md:h-[68.75rem]">
      <div className="container pt-14 md:pt-24">
        <p className="text-statement md:max-w-175" data-para-effect>
          Go for the place, stay for the people. DEEP Traveler shares talks, stories, guides and videos from real trips,
          so you know who you’ll meet before you go.
        </p>
        <div className="mt-6.5 md:mt-10" data-reveal>
          <Button href={links.vision} star>
            Read our vision
          </Button>
        </div>
      </div>

      <Travelers className="mx-auto mt-11 w-[97%] max-w-160 md:absolute md:top-[21.75rem] md:left-[35.1%] md:mt-0 md:w-[63.5%] md:max-w-none" />
    </section>
  );
}
