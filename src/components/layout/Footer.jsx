import Logo from "@/components/layout/Logo";
import Button from "@/components/ui/Button";
import NavLink from "@/components/ui/NavLink";
import { links, navigation, siteConfig } from "@/config/site";

/** Slides over the end of the page, which SiteLayout holds still */
export default function Footer() {
  return (
    <footer className="relative z-10 -mt-(--radius-panel) rounded-t-panel bg-cream">
      <div className="container pt-9 pb-8 sm:pb-10 md:pt-36 tablet:pt-22">
        <div className="mb-29 flex flex-col items-start max-sm:hidden tablet:mb-16">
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

        <div className="sm:border-t-3 sm:border-lime sm:pt-12 md:flex md:justify-between">
          <div>
            <Logo className="w-24 md:w-56.25 tablet:w-44" />
            <p className="mt-4 max-sm:hidden">By the creators of Peking Express</p>
          </div>

          {/* Tablet and desktop: titled columns */}
          <nav
            aria-label="Footer"
            className="flex gap-16 max-sm:hidden tablet:mt-12 tablet:justify-between tablet:gap-6"
          >
            {navigation.footer.map((column) => (
              <div key={column.title}>
                <p className="heading text-h5">{column.title}</p>
                <ul className="mt-3.5 space-y-5 text-body-lg">
                  {column.items.map((item) => (
                    <li key={item.label}>
                      <NavLink href={item.href} className="link-bar">
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Phones: one list in two columns */}
          <nav aria-label="Footer" className="mt-4 sm:hidden">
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

        <div className="flex items-center justify-between gap-4 max-sm:mt-4 max-sm:border-t max-sm:border-maroon max-sm:pt-6.5 sm:mt-13">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}
          </p>
          <ul className="flex gap-4 sm:gap-8">
            {navigation.legal.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} className="link-bar">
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
