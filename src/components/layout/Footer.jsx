import Logo from "@/components/layout/Logo";
import Button from "@/components/ui/Button";
import NavLink from "@/components/ui/NavLink";
import { links, navigation, siteConfig } from "@/config/site";

/** Slides over the end of the page, which SiteLayout holds still */
export default function Footer() {
  return (
    <footer className="relative z-10 -mt-(--radius-panel) rounded-t-panel bg-cream">
      <div className="container pt-9 pb-8 md:pt-36 md:pb-10">
        <div className="mb-29 flex flex-col items-start max-md:hidden">
          <h2 data-heading-effect>
            Where to
            <br />
            next?
          </h2>
          <p className="mt-6.75 text-lead" data-para-effect>
            Follow a sign, or start with a country.
          </p>
          <div className="mt-5.75" data-reveal>
            <Button href={links.countries} star>
              Explore by country
            </Button>
          </div>
        </div>

        <div className="md:flex md:justify-between md:border-t-3 md:border-lime md:pt-12">
          <div>
            <Logo className="w-24 md:w-56.25" />
            <p className="mt-4 max-md:hidden">By the creators of Peking Express</p>
          </div>

          {/* Desktop: titled columns */}
          <nav aria-label="Footer" className="flex gap-16 max-md:hidden">
            {navigation.footer.map((column) => (
              <div key={column.title}>
                <p className="heading text-h5">{column.title}</p>
                <ul className="mt-3.5 space-y-5 text-body-lg">
                  {column.items.map((item) => (
                    <li key={item.label}>
                      <NavLink href={item.href} className="link-line" style={{ backgroundSize: "0 0.125rem" }}>
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Phones: one list in two columns */}
          <nav aria-label="Footer" className="mt-4 md:hidden">
            <ul className="columns-2 gap-4">
              {navigation.footerMobile.map((item) => (
                <li key={item.label}>
                  <NavLink href={item.href} className="flex h-11 items-center">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center justify-between gap-4 max-md:mt-4 max-md:border-t max-md:border-maroon max-md:pt-6.5 md:mt-13">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}
          </p>
          <ul className="flex gap-4 md:gap-8">
            {navigation.legal.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} className="link-line" style={{ backgroundSize: "0 0.125rem" }}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
