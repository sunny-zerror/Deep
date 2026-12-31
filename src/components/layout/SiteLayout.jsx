import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Loader from "@/components/layout/Loader";
import Main from "@/components/layout/Main";
import Providers from "@/components/providers/Providers";

/** The frame around every page: providers, skip link, loader, header, main and footer */
export default function SiteLayout({ children }) {
  return (
    <Providers>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>
      <Loader />
      <Header />
      <Main>{children}</Main>
      <Footer />
    </Providers>
  );
}
