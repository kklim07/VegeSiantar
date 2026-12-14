import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { siteContent } from './site';

describe('siteContent', () => {
  it('keeps the owner-supplied Maps destination', () => {
    expect(siteContent.locationUrl).toBe('https://maps.app.goo.gl/cz4yLx5sRDxZMQPJ6');
  });

  it('describes every Vegesiantar offer', () => {
    expect(siteContent.offers).toHaveLength(3);

    for (const offer of siteContent.offers) {
      expect(offer.title.trim()).not.toBe('');
      expect(offer.description.trim()).not.toBe('');
    }
  });

  it('gives every planned photo slot descriptive alt text', () => {
    for (const photo of siteContent.photos) {
      expect(photo.alt.trim()).not.toBe('');
    }
  });

  it('keeps public offer copy general rather than making resale claims', () => {
    const offerCopy = siteContent.offers.map((offer) => `${offer.title} ${offer.description}`).join(' ');

    expect(offerCopy).not.toMatch(/reseller|franchise|merek usaha sendiri|siap jual/i);
  });

  it('keeps public copy and hero actions editable without qualitative food claims', () => {
    expect(JSON.stringify(siteContent)).not.toMatch(
      /hangat|akrab|mudah|lezat|mengenyangkan|memuaskan|tanpa daging|tanpa ikan/i,
    );
    expect(siteContent.heroActions).toEqual({
      menu: { href: '/favoritesmenu', label: 'Lihat menu favorit' },
      contact: { href: '#kontak', label: 'Hubungi kami' },
    });
    expect(siteContent.headerAction).toEqual({ href: '/favoritesmenu', label: 'Menu Favorit' });
    expect(siteContent.favoritesHeaderAction).toEqual({ href: '#kontak', label: 'Hubungi Kami' });
    expect(siteContent.navigation.map((link) => link.href)).not.toContain('/favoritesmenu');
  });

  it('maps every supplied menu photo while leaving public menu copy blank', () => {
    const suppliedImageSources = [
      '/images/menu/image-0.webp',
      '/images/menu/image-1.webp',
      '/images/menu/image-2.webp',
      '/images/menu/image-3.webp',
      '/images/menu/image-4.webp',
      '/images/menu/image-5.webp',
      '/images/menu/image-6.webp',
      '/images/menu/image-7.webp',
      '/images/menu/image-8.webp',
      '/images/menu/image-9.webp',
      '/images/menu/image-10.webp',
      '/images/menu/image-11.webp',
      '/images/menu/image-12.webp',
      '/images/menu/image-13.webp',
      '/images/menu/image-14.webp',
      '/images/menu/image-15.webp',
      '/images/menu/image-16.webp',
      '/images/menu/image-17.webp',
      '/images/menu/image-18.webp',
      '/images/menu/image-19.webp',
      '/images/menu/image-20.webp',
    ];

    expect(siteContent.favorites).toHaveLength(21);
    expect(siteContent.favorites.map((favorite) => favorite.photo.src)).toEqual(suppliedImageSources);
    expect(siteContent.favorites.map((favorite) => favorite.title)).toEqual(Array(21).fill(''));
    expect(siteContent.favorites.map((favorite) => favorite.description)).toEqual(Array(21).fill(''));

    for (const imageIndex of Array.from({ length: 21 }, (_, index) => index)) {
      expect(
        existsSync(resolve(process.cwd(), `public/images/menu/image-${imageIndex}.webp`)),
      ).toBe(true);
    }

    for (const favorite of siteContent.favorites) {
      expect(favorite.photo.alt.trim()).not.toBe('');
      expect(`${favorite.title} ${favorite.description} ${favorite.photo.alt}`).not.toMatch(
        /reseller|franchise/i,
      );
    }
  });

  it('uses the first three supplied photos across the landing page', () => {
    expect(siteContent.photos.map((photo) => photo.src)).toEqual([
      '/images/menu/image-0.webp',
      '/images/menu/image-1.webp',
      '/images/menu/image-2.webp',
    ]);
  });

  it('keeps the owner-provided contact destinations normalized', () => {
    expect(siteContent.contact).toEqual({
      phoneLabel: '+62 821-7804-7070',
      telephoneUrl: 'tel:+6282178047070',
      whatsappUrl: 'https://wa.me/6282178047070',
      instagramUrl: 'https://www.instagram.com/rmsiantarvegetarian/',
    });
  });
});
