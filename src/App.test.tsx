import { afterEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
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

  it('keeps the favorites menu reachable from both the persistent header action and hero', () => {
    renderAt('/');

    expect(
      screen.getByRole('heading', { level: 1, name: siteContent.hero.title }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Menu Favorit' })).toHaveAttribute(
      'href',
      '/favoritesmenu',
    );
    expect(
      within(screen.getByRole('navigation', { name: 'Navigasi utama' })).queryByRole('link', {
        name: 'Menu Favorit',
      }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: siteContent.heroActions.menu.label })).toHaveAttribute(
      'href',
      siteContent.heroActions.menu.href,
    );
  });

  it('keeps rendered public copy free from unverified qualitative food claims', () => {
    renderAt('/');

    expect(document.body).not.toHaveTextContent(
      /hangat|akrab|mudah|lezat|mengenyangkan|memuaskan|tanpa daging|tanpa ikan/i,
    );
  });

  it('renders the general favorites menu only at the dedicated route', () => {
    renderAt('/favoritesmenu');

    expect(screen.getByRole('heading', { level: 1, name: 'Menu Favorit' })).toBeInTheDocument();
    expect(screen.getByText('Koleksi menu vegetarian Vegesiantar.')).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent(/reseller|franchise/i);
    expect(screen.getByRole('link', { name: 'Hubungi Kami' })).toHaveAttribute('href', '#kontak');

    const renderedMenuImages = screen.getAllByRole('img');

    expect(renderedMenuImages).toHaveLength(21);
    expect(renderedMenuImages.map((image) => image.getAttribute('src'))).toEqual(
      siteContent.favorites.map((favorite) => favorite.photo.src),
    );
  });

  it('keeps the home page available for unrecognized paths', () => {
    renderAt('/not-found');

    expect(
      screen.getByRole('heading', { level: 1, name: siteContent.hero.title }),
    ).toBeInTheDocument();
  });
});
