import { afterEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from './App';
import { siteContent } from './content/site';

function renderAt(pathname: string) {
  window.history.replaceState({}, '', pathname);
  return render(<App />);
}

describe('App', () => {
  afterEach(() => {
    window.history.replaceState({}, '', '/');
  });

  it('links the home page hero to the dedicated favorites menu route', () => {
    renderAt('/');

    expect(
      screen.getByRole('heading', { level: 1, name: siteContent.hero.title }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Lihat menu favorit' })).toHaveAttribute(
      'href',
      '/favoritesmenu',
    );
  });

  it('renders the general favorites menu only at the dedicated route', () => {
    renderAt('/favoritesmenu');

    expect(screen.getByRole('heading', { level: 1, name: 'Menu Favorit' })).toBeInTheDocument();
    expect(screen.getByText('Koleksi menu vegetarian Vegesiantar.')).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent(/reseller|franchise/i);

    for (const favorite of siteContent.favorites) {
      expect(screen.getByRole('heading', { name: favorite.title })).toBeInTheDocument();
    }
  });

  it('keeps the home page available for unrecognized paths', () => {
    renderAt('/not-found');

    expect(
      screen.getByRole('heading', { level: 1, name: siteContent.hero.title }),
    ).toBeInTheDocument();
  });
});
