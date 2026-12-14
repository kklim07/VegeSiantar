import { ContactSection } from '../components/ContactSection';
import { FavoritesMenuList } from '../components/FavoritesMenuList';
import { SiteHeader } from '../components/SiteHeader';
import { siteContent } from '../content/site';

export function FavoritesMenuPage() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#utama">
        Langsung ke isi utama
      </a>
      <SiteHeader
        brandName={siteContent.brandName}
        homeHref="/"
        links={siteContent.favoritesNavigation}
        action={siteContent.favoritesHeaderAction}
      />

      <main>
        <section className="favorites-hero" id="utama" aria-labelledby="favorites-title">
          <div className="page-width">
            <h1 id="favorites-title">Menu Favorit</h1>
            <p>Koleksi menu vegetarian Vegesiantar.</p>
          </div>
        </section>

        <section className="favorites-menu" aria-label="Daftar menu favorit">
          <div className="page-width">
            <FavoritesMenuList favorites={siteContent.favorites} />
          </div>
        </section>

        <ContactSection contact={siteContent.contact} locationUrl={siteContent.locationUrl} />
      </main>

      <footer className="site-footer">
        <div className="page-width site-footer__inner">
          <a className="site-footer__brand" href="/">
            {siteContent.brandName}
          </a>
          <p>Semua vegetarian · Pematangsiantar</p>
        </div>
      </footer>
    </div>
  );
}
