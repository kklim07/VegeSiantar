import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { siteContent } from '../content/site';
import { FavoritesMenuList } from './FavoritesMenuList';

describe('FavoritesMenuList', () => {
  it('renders every configured favorite with its image label and description', () => {
    render(<FavoritesMenuList favorites={siteContent.favorites} />);

    for (const favorite of siteContent.favorites) {
      expect(screen.getByRole('heading', { name: favorite.title })).toBeInTheDocument();
      expect(screen.getByRole('img', { name: favorite.photo.label })).toBeInTheDocument();
    }

    expect(screen.getAllByText(siteContent.favorites[0].description)).toHaveLength(
      siteContent.favorites.length,
    );
  });
});
