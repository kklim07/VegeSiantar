import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { siteContent } from '../content/site';
import { ContactSection } from './ContactSection';

describe('ContactSection', () => {
  it('uses the owner-provided phone, WhatsApp, Instagram, and Maps destinations safely', () => {
    render(<ContactSection contact={siteContent.contact} locationUrl={siteContent.locationUrl} />);

    expect(screen.getByRole('link', { name: `Telepon ${siteContent.contact.phoneLabel}` })).toHaveAttribute(
      'href',
      siteContent.contact.telephoneUrl,
    );

    for (const [name, href] of [
      ['Hubungi via WhatsApp', siteContent.contact.whatsappUrl],
      ['Instagram Vegesiantar', siteContent.contact.instagramUrl],
      ['Buka lokasi di Google Maps', siteContent.locationUrl],
    ]) {
      const link = screen.getByRole('link', { name });
      expect(link).toHaveAttribute('href', href);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noreferrer');
    }
  });
});
