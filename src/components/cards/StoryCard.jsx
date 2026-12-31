import Image from "next/image";
import ArrowIcon from "@/components/icons/ArrowIcon";
import NavLink from "@/components/ui/NavLink";
import Tags from "@/components/ui/Tags";
import { links } from "@/config/site";
import { cn } from "@/utils/cn";

/** Looks like a button; the whole card is the link, through the title */
function ReadStory({ className }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex h-10 items-center gap-3.5 self-start rounded-l-sm rounded-r-3xl bg-cream pr-5 pl-4.5 text-[0.9375rem] font-semibold transition-[padding] duration-500 ease-out-expo group-hover:pr-7 md:h-12",
        className,
      )}
    >
      Read the story
      <ArrowIcon className="w-6 transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5" />
    </span>
  );
}

function Photo({ story, className, sizes }) {
  return (
    <div className={cn("overflow-hidden rounded-sm", className)}>
      <Image
        src={story.image}
        alt={story.alt}
        width={736}
        height={552}
        sizes={sizes}
        className="cover transition-transform duration-1500 ease-out-expo group-hover:scale-106"
      />
    </div>
  );
}

const cardLink = "after:absolute after:inset-0 after:rounded-card";

/** The blue card with a sticker: the same layout on every screen */
function FeaturedStory({ story }) {
  return (
    <article className="group relative flex h-full flex-col rounded-card bg-blue p-4 md:min-h-137">
      <div className="relative">
        <Photo story={story} className="h-62 md:h-69" sizes="(width >= 64rem) 26vw, 90vw" />
        <Tags category={story.category} minutes={story.minutes} className="absolute bottom-3 left-3" />
      </div>
      <h3 className="mt-5 px-1">
        <NavLink href={`${links.stories}/${story.slug}`} className={cardLink}>
          {story.title}
        </NavLink>
      </h3>
      <ReadStory className="mt-9 md:mt-auto" />

      {story.sticker && (
        <p className="absolute -top-7.5 -left-5 grid size-23 animate-sway place-items-center rounded-full bg-yellow text-center leading-5 uppercase transition-[scale,rotate] duration-1000 ease-out-expo group-hover:scale-110 group-hover:rotate-360">
          <span className="w-min">{story.sticker}</span>
        </p>
      )}
    </article>
  );
}

/** A white card on desktop, a compact row on phones */
export default function StoryCard({ story, featured }) {
  if (featured) return <FeaturedStory story={story} />;

  return (
    <article className="group relative flex h-full gap-3.5 rounded-card bg-paper p-3 md:min-h-137 md:flex-col md:gap-0 md:p-4">
      <Photo story={story} className="h-32 w-29 shrink-0 md:h-69 md:w-full" sizes="(width >= 64rem) 26vw, 30vw" />
      <div className="flex flex-col justify-center max-md:items-start md:mt-5 md:px-1">
        <Tags
          category={story.category}
          minutes={story.minutes}
          timeClassName="bg-cream md:bg-paper"
          className="md:absolute md:top-7 md:left-7"
        />
        <h3 className="mt-2 text-h6 leading-[1.17] md:mt-0 md:text-h4 md:leading-[1.125]">
          <NavLink href={`${links.stories}/${story.slug}`} className={cardLink}>
            {story.title}
          </NavLink>
        </h3>
        <p className="mt-2 max-md:hidden">{story.text}</p>
      </div>
      <ReadStory className="mt-auto max-md:hidden" />
    </article>
  );
}
