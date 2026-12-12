import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SiteHeader } from './SiteHeader';

const links = [
  { href: '#prasmanan', label: 'Prasmanan' },
  { href: '#katering', label: 'Katering & Acara' },
];

describe('SiteHeader', () => {
  it('opens the mobile menu and closes it after a navigation link is selected', () => {
    render(<SiteHeader brandName="Vegesiantar" links={links} />);

    const menuButton = screen.getByRole('button', { name: 'Buka menu' });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(screen.getByRole('link', { name: 'Katering & Acara' }));
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });
});
