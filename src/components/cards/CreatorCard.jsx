import NavLink from "@/components/ui/NavLink";
import Photo from "@/components/ui/Photo";
import { links } from "@/config/site";

/** A travel creator; the whole card links to their own channel */
export default function CreatorCard({ creator, tabIndex }) {
  const { name, text, image, channel } = creator;

  return (
    <NavLink
      href={channel || links.videos}
      tabIndex={tabIndex}
      draggable={false}
      className="group block w-48 text-center"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl notched">
        <Photo
          tone="green"
          src={image}
          alt=""
          width={384}
          height={384}
          sizes="(width >= 64rem) 14vw, (width >= 37.5rem) 24vw, 48vw"
          draggable={false}
          className="cover transition-[scale] duration-1000 ease-out-expo group-hover:scale-108"
        />
      </div>
      <h3 className="mt-3.5 text-h5">
        <span className="link-bar">{name}</span>
      </h3>
      <p className="mt-1.5 text-balance">{text}</p>
    </NavLink>
  );
}
