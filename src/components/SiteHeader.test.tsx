import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SiteHeader } from './SiteHeader';

const links = [
  { href: '#prasmanan', label: 'Prasmanan' },
  { href: '#katering', label: 'Katering & Acara' },
];

describe('SiteHeader', () => {
  it('opens the mobile menu, exposes a contact action, and closes after navigation', () => {
    render(
      <SiteHeader
        brandName="Vegesiantar"
        homeHref="/"
        links={links}
        action={{ href: '#kontak', label: 'Hubungi Kami' }}
      />,
    );

    expect(screen.getByRole('link', { name: 'Vegesiantar beranda' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Hubungi Kami' })).toHaveAttribute('href', '#kontak');

    const menuButton = screen.getByRole('button', { name: 'Buka menu' });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(screen.getByRole('link', { name: 'Vegesiantar beranda' }));
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(menuButton);
    fireEvent.click(screen.getByRole('link', { name: 'Katering & Acara' }));
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });
});
