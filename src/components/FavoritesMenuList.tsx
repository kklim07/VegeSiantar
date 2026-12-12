import type { FavoriteMenu } from '../content/site';
import { PhotoSlot } from './PhotoSlot';

type FavoritesMenuListProps = {
  favorites: readonly Readonly<FavoriteMenu>[];
};

export function FavoritesMenuList({ favorites }: FavoritesMenuListProps) {
  return (
    <ol className="favorites-menu__list">
      {favorites.map((favorite, index) => (
        <li className="favorites-menu__row" key={favorite.id}>
          <span className="favorites-menu__number" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <PhotoSlot className="favorites-menu__photo" photo={favorite.photo} />
          <div className="favorites-menu__copy">
            <h2>{favorite.title}</h2>
            <p>{favorite.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
