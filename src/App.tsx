import { PhotoSlot } from './components/PhotoSlot';
import { SiteHeader } from './components/SiteHeader';
import { siteContent } from './content/site';

const [heroPhoto, buffetPhoto, cateringPhoto] = siteContent.photos;

const offerSymbols = ['☀', '✦', '↗'] as const;

export function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#utama">
        Langsung ke isi utama
      </a>
      <SiteHeader brandName={siteContent.brandName} links={siteContent.navigation} />

      <main>
        <section className="hero" id="utama" aria-labelledby="hero-title">
          <div className="hero__glow" aria-hidden="true" />
          <div className="hero__content page-width">
            <div className="hero__copy">
              <p className="hero__intro">Prasmanan vegetarian untuk dinikmati bersama</p>
              <h1 id="hero-title">{siteContent.hero.title}</h1>
              <p className="hero__description">{siteContent.hero.description}</p>
              <div className="button-row">
                <a className="button button--primary" href="#prasmanan">
                  Jelajahi prasmanan
                </a>
                <a className="button button--secondary" href="#katering">
                  Lihat layanan katering
                </a>
              </div>
            </div>
            <PhotoSlot className="hero__photo" photo={heroPhoto} priority />
          </div>
        </section>

        <section className="promise-strip" aria-label="Janji Vegesiantar">
          <div className="page-width promise-strip__grid">
            {siteContent.promise.map((item) => (
              <article className="promise" key={item.title}>
                <span className="promise__check" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section--buffet" id="prasmanan" aria-labelledby="buffet-heading">
          <div className="page-width split-layout">
            <div className="section__copy">
              <p className="section-label">Makan sehari-hari, tanpa rasa ragu</p>
              <h2 id="buffet-heading">Datang, pilih, dan nikmati sesuai selera Anda.</h2>
              <p>
                Di Vegesiantar, makanan vegetarian terasa hangat, akrab, dan mudah dinikmati.
                Ambil pilihan yang Anda suka dari prasmanan, lalu nikmati waktu makan dengan tenang.
              </p>
              <ul className="feature-list">
                <li>
                  <span aria-hidden="true">01</span>
                  <div>
                    <strong>Pilih sendiri</strong>
                    <p>Susun piring Anda sesuai selera dan kebutuhan hari itu.</p>
                  </div>
                </li>
                <li>
                  <span aria-hidden="true">02</span>
                  <div>
                    <strong>Semua vegetarian</strong>
                    <p>Pilihan makanan dibuat untuk pecinta makanan vegetarian.</p>
                  </div>
                </li>
              </ul>
            </div>
            <PhotoSlot className="section__photo section__photo--buffet" photo={buffetPhoto} />
          </div>
        </section>

        <section className="section section--services" aria-labelledby="services-heading">
          <div className="page-width">
            <div className="section-heading">
              <p className="section-label">Untuk setiap kebutuhan</p>
              <h2 id="services-heading">Satu dapur vegetarian, banyak cara untuk menikmatinya.</h2>
            </div>
            <div className="offer-grid">
              {siteContent.offers.map((offer, index) => (
                <article className="offer-card" data-offer={offer.id} key={offer.id}>
                  <span className="offer-card__symbol" aria-hidden="true">
                    {offerSymbols[index]}
                  </span>
                  <h3>{offer.title}</h3>
                  <p>{offer.description}</p>
                  {offer.id === 'katering' ? (
                    <a href="#lokasi">Temukan kami di lokasi</a>
                  ) : offer.id === 'kemitraan' ? (
                    <a href="#lokasi">Pelajari cara berdiskusi</a>
                  ) : (
                    <a href="#utama">Kembali ke atas</a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--catering" id="katering" aria-labelledby="catering-heading">
          <div className="page-width split-layout split-layout--reverse">
            <PhotoSlot className="section__photo section__photo--catering" photo={cateringPhoto} />
            <div className="section__copy">
              <p className="section-label">Katering dan acara</p>
              <h2 id="catering-heading">Hidangan vegetarian yang membuat acara terasa diperhatikan.</h2>
              <p>
                Untuk pertemuan, perayaan keluarga, atau acara komunitas, Vegesiantar siap menjadi
                bagian dari meja makan Anda. Diskusikan kebutuhan acara Anda langsung di lokasi.
              </p>
              <a className="text-link" href="#lokasi">
                Lihat lokasi Vegesiantar <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="partner" id="kemitraan" aria-labelledby="partner-heading">
          <div className="page-width partner__layout">
            <div>
              <p className="section-label section-label--light">Mau mulai usaha makanan?</p>
              <h2 id="partner-heading">Jual makanan vegetarian dengan merek Anda sendiri.</h2>
              <p>
                Kami siapkan makanan siap jual; Anda dapat menyajikannya dengan identitas usaha Anda
                sendiri. Mari mulai percakapan untuk melihat apakah kemitraan ini cocok.
              </p>
            </div>
            <a className="button button--light" href="#lokasi">
              Bahas kemitraan di lokasi
            </a>
          </div>
        </section>

        <section className="location" id="lokasi" aria-labelledby="location-heading">
          <div className="page-width location__layout">
            <div>
              <p className="section-label">Kunjungi Vegesiantar</p>
              <h2 id="location-heading">Temukan kami di Pematangsiantar.</h2>
              <p>
                Buka peta untuk melihat lokasi, mendapatkan petunjuk arah, dan merencanakan
                kunjungan Anda.
              </p>
            </div>
            <a
              className="button button--primary"
              href={siteContent.locationUrl}
              target="_blank"
              rel="noreferrer"
            >
              Buka lokasi di Google Maps <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width site-footer__inner">
          <a className="site-footer__brand" href="#utama">
            <span aria-hidden="true">◖</span> {siteContent.brandName}
          </a>
          <p>Semua vegetarian · Pematangsiantar</p>
        </div>
      </footer>
    </div>
  );
}
