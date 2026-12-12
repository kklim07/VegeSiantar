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
});
