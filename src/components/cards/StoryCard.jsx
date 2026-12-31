import ArrowIcon from "@/components/icons/ArrowIcon";
import NavLink from "@/components/ui/NavLink";
import Photo from "@/components/ui/Photo";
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

function StoryPhoto({ story, className, sizes }) {
  return (
    <div className={cn("relative overflow-hidden rounded-sm", className)}>
      <Photo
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

/** The blue card with a sticker. On tablets it lies across the whole row, photo on the left. */
function FeaturedStory({ story }) {
  return (
    <article className="group relative flex h-full flex-col rounded-card bg-blue p-4 md:min-h-137 tablet:flex-row tablet:gap-6">
      <div className="relative tablet:w-1/2">
        <StoryPhoto
          story={story}
          className="h-62 md:h-69 tablet:h-76"
          sizes="(width >= 64rem) 26vw, (width >= 37.5rem) 45vw, 90vw"
        />
        <Tags category={story.category} minutes={story.minutes} className="absolute bottom-3 left-3" />
      </div>
      <div className="flex flex-1 flex-col">
        <h3 className="mt-5 px-1 tablet:mt-3">
          <NavLink href={`${links.stories}/${story.slug}`} className={cardLink}>
            {story.title}
          </NavLink>
        </h3>
        <ReadStory className="mt-9 md:mt-auto tablet:mt-auto" />
      </div>

      {story.sticker && (
        <p className="absolute -top-7.5 -left-5 grid size-23 animate-sway place-items-center rounded-full bg-yellow text-center leading-5 uppercase transition-[scale,rotate] duration-1000 ease-out-expo group-hover:scale-110 group-hover:rotate-360">
          <span className="w-min">{story.sticker}</span>
        </p>
      )}
    </article>
  );
}

/** A white card on tablets and desktop, a compact row on phones */
export default function StoryCard({ story, featured }) {
  if (featured) return <FeaturedStory story={story} />;

  return (
    <article className="group relative flex h-full gap-3.5 rounded-card bg-paper p-3 sm:flex-col sm:gap-0 sm:p-4 md:min-h-137">
      <StoryPhoto
        story={story}
        className="h-32 w-29 shrink-0 sm:w-full md:h-69 tablet:h-58"
        sizes="(width >= 64rem) 26vw, (width >= 37.5rem) 44vw, 30vw"
      />
      <div className="flex flex-col justify-center max-sm:items-start sm:mt-5 sm:px-1 tablet:mb-6">
        <Tags
          category={story.category}
          minutes={story.minutes}
          timeClassName="bg-cream sm:bg-paper"
          className="sm:absolute sm:top-7 sm:left-7"
        />
        <h3 className="mt-2 text-h6 leading-[1.17] sm:mt-0 sm:text-h4 sm:leading-[1.125]">
          <NavLink href={`${links.stories}/${story.slug}`} className={cardLink}>
            {story.title}
          </NavLink>
        </h3>
        <p className="mt-2 max-sm:hidden">{story.text}</p>
      </div>
      <ReadStory className="mt-auto max-sm:hidden" />
    </article>
  );
}
