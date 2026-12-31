import Photo from "@/components/ui/Photo";
import TextLink from "@/components/ui/TextLink";
import { links } from "@/config/site";
import { cn } from "@/utils/cn";

/**
 * A guide: a large photo with a small one overlapping its edge, then title, text and link.
 * The photos are simply there: no entrance or hover motion. Only the small one drifts up as you scroll.
 *   photoClassName   height of the large photo
 *   detailClassName  place and size of the small one
 */
export default function GuideCard({ guide, className, photoClassName, detailClassName, textClassName, sizes }) {
  const { title, text, image, alt, detail, slug } = guide;

  return (
    <article className={cn("group relative", className)}>
      <div className="relative">
        <div className={cn("relative overflow-hidden rounded-photo", photoClassName)}>
          <Photo tone="green" src={image} alt={alt} width={1320} height={1040} sizes={sizes} className="cover" />
        </div>
        <div className={cn("absolute overflow-hidden rounded-xs", detailClassName)} data-drift="7">
          <Photo
            tone="green"
            src={detail}
            alt=""
            width={432}
            height={288}
            sizes="(width >= 37.5rem) 18vw, 32vw"
            className="cover"
          />
        </div>
      </div>

      <div className={cn("relative mt-5 md:mt-5.5", textClassName)}>
        <h3 className="text-h4 md:text-h3" data-heading-effect>
          {title}
        </h3>
        <p className="mt-1.75 text-body-lg md:mt-2.75" data-para-effect>
          {text}
        </p>
        <div className="mt-4 md:mt-5" data-reveal="fade">
          <TextLink href={`${links.guides}/${slug}`}>
            Read the guide<span className="sr-only">: {title}</span>
          </TextLink>
        </div>
      </div>
    </article>
  );
}
