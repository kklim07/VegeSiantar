import type { FavoriteMenu } from '../content/site';
import { PhotoSlot } from './PhotoSlot';

type FavoritesMenuListProps = {
  favorites: readonly Readonly<FavoriteMenu>[];
};

export function FavoritesMenuList({ favorites }: FavoritesMenuListProps) {
  return (
    <ol className="favorites-menu__list">
      {favorites.map((favorite, index) => {
        const title = favorite.title.trim();
        const description = favorite.description.trim();
        const hasCopy = Boolean(title || description);

        return (
          <li
            className="favorites-menu__row"
            data-has-copy={hasCopy ? 'true' : 'false'}
            key={favorite.id}
          >
            <span className="favorites-menu__number" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <PhotoSlot className="favorites-menu__photo" photo={favorite.photo} />
            {hasCopy ? (
              <div className="favorites-menu__copy">
                {title ? <h2>{title}</h2> : null}
                {description ? <p>{description}</p> : null}
              </div>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
