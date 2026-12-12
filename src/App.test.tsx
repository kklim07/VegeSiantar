import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { siteContent } from './content/site';

describe('App', () => {
  it('introduces Vegesiantar and all three ways customers can buy or partner', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: siteContent.hero.title }),
    ).toBeInTheDocument();

    for (const offer of siteContent.offers) {
      expect(screen.getByRole('heading', { name: offer.title })).toBeInTheDocument();
    }
  });

  it('uses the owner-supplied Maps destination safely', () => {
    render(<App />);

    const mapsLink = screen.getByRole('link', { name: 'Buka lokasi di Google Maps' });
    expect(mapsLink).toHaveAttribute('href', siteContent.locationUrl);
    expect(mapsLink).toHaveAttribute('target', '_blank');
    expect(mapsLink).toHaveAttribute('rel', 'noreferrer');
  });

  it('sends the catering call to the catering section instead of a fake submission', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: 'Lihat layanan katering' })).toHaveAttribute(
      'href',
      '#katering',
    );
    expect(screen.queryByRole('form')).not.toBeInTheDocument();
  });

  it('gives each navigation destination one unique section target', () => {
    render(<App />);

    for (const link of siteContent.navigation) {
      const targetId = link.href.slice(1);
      expect(document.querySelectorAll(`#${targetId}`)).toHaveLength(1);
    }
  });

  it('links each service card to its own detail section', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: 'Lihat prasmanan' })).toHaveAttribute('href', '#prasmanan');
    expect(screen.getByRole('link', { name: 'Lihat detail katering' })).toHaveAttribute(
      'href',
      '#katering',
    );
    expect(screen.getByRole('link', { name: 'Pelajari kemitraan usaha' })).toHaveAttribute(
      'href',
      '#kemitraan',
    );
  });
});
