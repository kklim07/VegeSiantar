import type { ContactDetails } from '../content/site';

type ContactSectionProps = {
  contact: Readonly<ContactDetails>;
  locationUrl: string;
  id?: string;
};

export function ContactSection({ contact, locationUrl, id = 'kontak' }: ContactSectionProps) {
  return (
    <section className="contact-section" id={id} aria-labelledby="contact-heading">
      <div className="page-width contact-section__layout">
        <div>
          <h2 id="contact-heading">Hubungi Kami</h2>
          <p>Untuk pertanyaan, pesanan, atau informasi kunjungan, silakan hubungi Vegesiantar.</p>
        </div>
        <div className="contact-section__links" aria-label="Cara menghubungi Vegesiantar">
          <a href={contact.telephoneUrl}>Telepon {contact.phoneLabel}</a>
          <a href={contact.whatsappUrl} target="_blank" rel="noreferrer">
            Hubungi via WhatsApp
          </a>
          <a href={contact.instagramUrl} target="_blank" rel="noreferrer">
            Instagram Vegesiantar
          </a>
          <a href={locationUrl} target="_blank" rel="noreferrer">
            Buka lokasi di Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
