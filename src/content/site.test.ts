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

  it('does not promise unverified delivery arrangements to partners', () => {
    const partnership = siteContent.offers.find((offer) => offer.id === 'kemitraan');

    expect(partnership?.description).toContain('Kami menyediakan makanan siap jual');
    expect(partnership?.description).not.toContain('Kami kirim');
  });

  it('keeps four photo-ready favorite menu entries available for the menu list', () => {
    const favorites = siteContent.favorites;

    expect(favorites).toHaveLength(4);

    for (const favorite of favorites) {
      expect(favorite.title.trim()).not.toBe('');
      expect(favorite.description.trim()).not.toBe('');
      expect(favorite.photo.alt.trim()).not.toBe('');
      expect(`${favorite.title} ${favorite.description}`).not.toMatch(/reseller|franchise/i);
    }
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
