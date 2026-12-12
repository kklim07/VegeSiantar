import { useState } from 'react';

export type NavigationLink = {
  href: string;
  label: string;
};

type SiteHeaderProps = {
  brandName: string;
  links: readonly Readonly<NavigationLink>[];
  homeHref?: string;
  action?: Readonly<NavigationLink>;
};

export function SiteHeader({
  brandName,
  links,
  homeHref = '#utama',
  action,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigationId = 'site-navigation';

  return (
    <header className="site-header">
      <a
        className="site-header__brand"
        href={homeHref}
        aria-label={`${brandName} beranda`}
        onClick={() => setMenuOpen(false)}
      >
        <span className="site-header__leaf" aria-hidden="true" />
        <span>{brandName}</span>
      </a>
      <button
        className="site-header__menu-button"
        type="button"
        aria-controls={navigationId}
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="site-header__menu-icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
      <nav
        id={navigationId}
        className="site-header__navigation"
        data-open={menuOpen}
        aria-label="Navigasi utama"
      >
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {action ? (
        <a className="site-header__action" href={action.href} onClick={() => setMenuOpen(false)}>
          {action.label}
        </a>
      ) : null}
    </header>
  );
}
