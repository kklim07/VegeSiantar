import { ContactSection } from '../components/ContactSection';
import { PhotoSlot } from '../components/PhotoSlot';
import { SiteHeader } from '../components/SiteHeader';
import { siteContent } from '../content/site';

const [heroPhoto, buffetPhoto, cateringPhoto] = siteContent.photos;

export function HomePage() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#utama">
        Langsung ke isi utama
      </a>
      <SiteHeader
        brandName={siteContent.brandName}
        homeHref="#utama"
        links={siteContent.navigation}
        action={siteContent.headerAction}
      />

      <main>
        <section className="hero" id="utama" aria-labelledby="hero-title">
          <div className="page-width hero__layout">
            <div className="hero__copy">
              <p className="hero__context">Rumah makan vegetarian di Pematangsiantar</p>
              <h1 id="hero-title">{siteContent.hero.title}</h1>
              <p className="hero__description">{siteContent.hero.description}</p>
              <div className="button-row">
                <a className="button button--primary" href={siteContent.heroActions.menu.href}>
                  {siteContent.heroActions.menu.label}
                </a>
                <a className="button button--secondary" href={siteContent.heroActions.contact.href}>
                  {siteContent.heroActions.contact.label}
                </a>
              </div>
            </div>
            <PhotoSlot className="hero__photo" photo={heroPhoto} priority />
          </div>
        </section>

        <section className="content-section" id="prasmanan" aria-labelledby="buffet-heading">
          <div className="page-width content-section__layout">
            <div className="content-section__copy">
              <p className="section-context">Prasmanan harian</p>
              <h2 id="buffet-heading">Datang, pilih, dan nikmati sesuai selera Anda.</h2>
              <p>
                Tersedia pilihan prasmanan vegetarian untuk kebutuhan makan sehari-hari. Lihat pilihan
                yang tersedia saat berkunjung.
              </p>
            </div>
            <PhotoSlot className="content-section__photo" photo={buffetPhoto} />
          </div>
        </section>

        <section className="home-services" id="katering" aria-labelledby="services-heading">
          <div className="page-width">
            <div className="home-services__heading">
              <p className="section-context">Untuk berbagai kebutuhan</p>
              <h2 id="services-heading">Pilihan vegetarian untuk berbagai kebutuhan.</h2>
            </div>
            <div className="home-services__list">
              {siteContent.offers.map((offer, index) => (
                <article className="home-services__item" key={offer.id}>
                  <span className="home-services__number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3>{offer.title}</h3>
                    <p>{offer.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section content-section--reverse" aria-labelledby="catering-heading">
          <div className="page-width content-section__layout">
            <PhotoSlot className="content-section__photo" photo={cateringPhoto} />
            <div className="content-section__copy">
              <p className="section-context">Katering dan acara</p>
              <h2 id="catering-heading">Hidangan vegetarian untuk momen yang ingin dibagikan.</h2>
              <p>
                Untuk pertemuan, perayaan keluarga, atau acara komunitas, hubungi Vegesiantar untuk
                mendiskusikan kebutuhan acara Anda.
              </p>
              <a className="text-link" href={siteContent.cateringAction.href}>
                {siteContent.cateringAction.label}
              </a>
            </div>
          </div>
        </section>

        <ContactSection contact={siteContent.contact} locationUrl={siteContent.locationUrl} />
      </main>

      <footer className="site-footer">
        <div className="page-width site-footer__inner">
          <a className="site-footer__brand" href="#utama">
            {siteContent.brandName}
          </a>
          <p>Semua vegetarian · Pematangsiantar</p>
        </div>
      </footer>
    </div>
  );
}
