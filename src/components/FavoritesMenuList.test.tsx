import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { FavoriteMenu } from '../content/site';
import { FavoritesMenuList } from './FavoritesMenuList';

describe('FavoritesMenuList', () => {
  it('keeps a blank menu entry photo-only until its public copy is ready', () => {
    const blankFavorite: FavoriteMenu = {
      id: 'favorite-00',
      title: '',
      description: '',
      photo: {
        id: 'menu-00',
        alt: 'Foto menu vegetarian Vegesiantar 01',
        label: 'Foto menu 01',
      },
    };

    render(<FavoritesMenuList favorites={[blankFavorite]} />);

    const row = screen.getByRole('listitem');

    expect(row).toHaveAttribute('data-has-copy', 'false');
    expect(within(row).getByRole('img', { name: blankFavorite.photo.label })).toBeInTheDocument();
    expect(within(row).queryByRole('heading')).not.toBeInTheDocument();
    expect(within(row).queryByText(/Menu contoh|Keterangan contoh/)).not.toBeInTheDocument();
  });

  it('renders available title and description copy without changing the photo', () => {
    const namedFavorite: FavoriteMenu = {
      id: 'favorite-01',
      title: 'Menu contoh',
      description: 'Keterangan contoh',
      photo: {
        id: 'menu-01',
        alt: 'Foto menu vegetarian Vegesiantar 02',
        label: 'Foto menu 02',
      },
    };

    render(<FavoritesMenuList favorites={[namedFavorite]} />);

    const row = screen.getByRole('listitem');

    expect(row).toHaveAttribute('data-has-copy', 'true');
    expect(within(row).getByRole('img', { name: namedFavorite.photo.label })).toBeInTheDocument();
    expect(within(row).getByRole('heading', { name: namedFavorite.title })).toBeInTheDocument();
    expect(within(row).getByText(namedFavorite.description)).toBeInTheDocument();
  });
});
