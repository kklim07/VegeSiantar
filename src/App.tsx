import { FavoritesMenuPage } from './pages/FavoritesMenuPage';
import { HomePage } from './pages/HomePage';

export function App() {
  return window.location.pathname === '/favoritesmenu' ? <FavoritesMenuPage /> : <HomePage />;
}
