import Image from "next/image";
import TextLink from "@/components/ui/TextLink";
import { links } from "@/config/site";
import { cn } from "@/utils/cn";

/**
 * A guide: a large photo with a small one overlapping its edge, then title, text and link.
 *   photoClassName   height of the large photo
 *   detailClassName  place and size of the small one
 */
export default function GuideCard({ guide, className, photoClassName, detailClassName, textClassName, sizes }) {
  const { title, text, image, alt, detail, slug } = guide;

  return (
    <article className={cn("group relative", className)}>
      <div className="relative">
        <div className={cn("overflow-hidden rounded-photo", photoClassName)} data-img-effect>
          <Image
            src={image}
            alt={alt}
            width={1320}
            height={1040}
            sizes={sizes}
            className="cover transition-[scale] duration-1500 ease-out-expo group-hover:scale-106"
          />
        </div>
        <div className={cn("absolute", detailClassName)} data-drift="3">
          <Image
            src={detail}
            alt=""
            width={432}
            height={288}
            sizes="(width >= 64rem) 15vw, 32vw"
            className="cover rounded-xs transition-[rotate,scale] duration-1000 ease-out-expo group-hover:scale-106 group-hover:-rotate-4"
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
