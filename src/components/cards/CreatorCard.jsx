import Image from "next/image";
import NavLink from "@/components/ui/NavLink";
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
      <div className="aspect-square overflow-hidden rounded-xl notched">
        <Image
          src={image}
          alt=""
          width={384}
          height={384}
          sizes="(width >= 64rem) 14vw, 48vw"
          draggable={false}
          className="cover transition-[scale] duration-1000 ease-out-expo group-hover:scale-108"
        />
      </div>
      <h3 className="mt-3.5 text-h5">
        <span className="link-line" style={{ backgroundSize: "0 0.125rem" }}>
          {name}
        </span>
      </h3>
      <p className="mt-1.5 text-balance">{text}</p>
    </NavLink>
  );
}
