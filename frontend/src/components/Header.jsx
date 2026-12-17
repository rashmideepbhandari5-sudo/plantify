import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/chat', label: 'Plant doctor' },
  { to: '/contact', label: 'Contact' },
  { to: '/admin', label: 'Admin' },
];

const mobileItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/chat', label: 'Plant doctor' },
  { to: '/contact', label: 'Contact' },
  { to: '/admin', label: 'Admin' },
];

const leafPath =
  'M12 2C7 7 5 11 6 16c1 4 5 6 6 6s5-2 6-6c1-5-1-9-6-14Zm0 18c-1 0-3-1-4-4 1 0 3 1 4 3 1-2 3-3 4-3-1 3-3 4-4 4Z';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-sand/80 bg-cream/85 backdrop-blur-xl shadow-[0_10px_35px_-28px_rgba(31,44,28,.55)]">
      <div className="h-[3px] bg-gradient-to-r from-moss-700 via-moss-400 to-clay" />

      <nav className="relative max-w-7xl mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-2.5 shrink-0">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-moss-700 to-moss-900 text-moss-100 shadow-sm transition duration-300 group-hover:-rotate-6">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d={leafPath} />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.55rem] tracking-tight text-ink">
              Plantify
            </span>
            <span className="hidden sm:block mt-1 text-[9px] uppercase tracking-[.24em] text-moss-600">
              Greenhouse &amp; co.
            </span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1 rounded-full border border-sand/80 bg-white/45 p-1 shadow-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-sm transition-colors ${
                  isActive
                    ? 'bg-moss-800 text-cream shadow-sm'
                    : 'text-ink/65 hover:bg-moss-50 hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/login"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-transparent px-3.5 py-2 text-sm text-ink/70 transition hover:border-sand hover:bg-white/70 hover:text-ink"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
            Log in
          </Link>

          <Link
            to="/cart"
            className="relative grid h-10 w-10 place-items-center rounded-full bg-moss-800 text-cream shadow-sm transition hover:bg-ink"
            aria-label={`Basket${count ? `, ${count} items` : ''}`}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              viewBox="0 0 24 24"
            >
              <path d="M3 9h18l-1.5 11h-15L3 9Zm5 0a4 4 0 0 1 8 0" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid min-h-[19px] min-w-[19px] place-items-center rounded-full bg-clay px-1 text-[10px] font-semibold text-white ring-2 ring-cream">
                {count}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-sand bg-white/60 text-ink transition hover:border-moss-300 hover:bg-white"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="lg:hidden absolute inset-x-0 top-full max-h-[calc(100svh-71px)] overflow-y-auto border-b border-sand bg-cream shadow-[0_24px_40px_-30px_rgba(31,44,28,.5)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
            <p className="px-4 pb-2 text-[10px] uppercase tracking-[.22em] text-moss-600">
              Menu
            </p>
            {mobileItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-2xl px-4 py-3 text-sm transition ${
                    isActive
                      ? 'bg-moss-800 text-cream font-medium'
                      : 'text-ink/75 hover:bg-white hover:text-ink'
                  }`
                }
              >
                {item.label}
                <svg
                  className="w-4 h-4 opacity-50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </NavLink>
            ))}
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-clay px-4 py-3 text-sm font-medium text-white transition hover:bg-ink"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21a8 8 0 0 1 16 0" />
              </svg>
              Log in
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
