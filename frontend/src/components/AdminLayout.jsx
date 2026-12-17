import { Link, NavLink, Outlet } from 'react-router-dom';

const links = [
  {
    to: '/admin',
    label: 'Dashboard',
    end: true,
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <rect x="3" y="3" width="8" height="8" rx="2" />
        <rect x="13" y="3" width="8" height="8" rx="2" />
        <rect x="3" y="13" width="8" height="8" rx="2" />
        <rect x="13" y="13" width="8" height="8" rx="2" />
      </svg>
    ),
  },
  {
    to: '/admin/orders',
    label: 'Orders',
    badge: 7,
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path d="M3 9h18l-1.5 11h-15L3 9Zm5 0a4 4 0 0 1 8 0" />
      </svg>
    ),
  },
  {
    to: '/admin/users',
    label: 'Users',
    icon: (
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
    ),
  },
  {
    to: '/admin/add-plant',
    label: 'Add plant',
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path d="M12 5v14m-7-7h14" />
      </svg>
    ),
  },
];

const desktopClass = ({ isActive }) =>
  `group flex items-center gap-3 rounded-xl px-3.5 py-3 transition ${
    isActive
      ? 'bg-moss-700 text-cream shadow-sm ring-1 ring-cream/10'
      : 'text-cream/65 hover:bg-moss-800 hover:text-cream'
  }`;

const mobileClass = ({ isActive }) =>
  `whitespace-nowrap rounded-full px-3.5 py-2 transition ${
    isActive
      ? 'bg-cream text-moss-900 font-medium shadow-sm'
      : 'text-cream/65 hover:bg-moss-800 hover:text-cream'
  }`;

export default function AdminLayout() {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[248px_1fr]">
      <aside className="border-b border-moss-800 bg-moss-900 text-cream lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <div className="flex h-16 items-center justify-between border-b border-moss-800 px-4 sm:px-5">
          <Link to="/" className="group flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-moss-700 text-moss-100 transition group-hover:bg-moss-600">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C7 7 5 11 6 16c1 4 5 6 6 6s5-2 6-6c1-5-1-9-6-14Zm0 18c-1 0-3-1-4-4 1 0 3 1 4 3 1-2 3-3 4-3-1 3-3 4-4 4Z" />
              </svg>
            </span>
            <span className="flex items-center gap-2 font-display text-xl">
              Plantify
              <span className="rounded-full border border-cream/10 bg-cream/5 px-2 py-0.5 font-sans text-[9px] font-medium uppercase tracking-[.16em] text-moss-300">
                staff
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2 lg:hidden">
            <img
              className="h-8 w-8 rounded-full object-cover ring-2 ring-moss-700"
              src="https://i.pravatar.cc/64?img=5"
              alt="Maya Okafor"
            />
            <Link
              to="/login"
              className="rounded-full border border-cream/15 px-3 py-1.5 text-[11px] text-cream/65 transition hover:bg-cream/10 hover:text-cream"
            >
              Log out
            </Link>
          </div>
        </div>

        <nav className="flex gap-1.5 overflow-x-auto whitespace-nowrap border-b border-moss-800 px-4 py-2.5 text-xs [scrollbar-width:none] lg:hidden">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={mobileClass}
            >
              {link.label}
              {link.badge && (
                <span className="ml-1.5 rounded-full bg-clay px-1.5 py-0.5 text-[10px] font-semibold text-white">
                  {link.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden p-3 text-sm lg:flex lg:min-h-[calc(100vh-4rem)] lg:flex-col">
          <nav className="space-y-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={desktopClass}
              >
                {link.icon}
                {link.label}
                {link.badge && (
                  <span className="ml-auto min-w-[20px] rounded-full bg-clay px-1.5 py-0.5 text-center text-[10px] font-semibold text-white">
                    {link.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto pt-6">
            <div className="rounded-2xl border border-cream/10 bg-cream/[0.06] p-3.5">
              <div className="flex items-center gap-3">
                <div className="relative shrink-0">
                  <img
                    className="h-11 w-11 rounded-full object-cover ring-2 ring-moss-600"
                    src="https://i.pravatar.cc/64?img=5"
                    alt="Maya Okafor"
                  />
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-moss-300 ring-2 ring-moss-900" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">Maya Okafor</p>
                  <p className="mt-0.5 truncate text-[10px] uppercase tracking-[.14em] text-moss-300">
                    Greenhouse lead
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-1.5">
                <Link
                  to="/"
                  className="flex items-center justify-between rounded-xl bg-moss-800 px-3 py-2 text-xs text-cream/85 transition hover:bg-moss-700 hover:text-cream"
                >
                  View storefront
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14m-5-5 5 5-5 5" />
                  </svg>
                </Link>
                <Link
                  to="/login"
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-cream/55 transition hover:bg-cream/5 hover:text-cream"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path d="M10 17l5-5-5-5M15 12H3m9-9h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
                  </svg>
                  Log out
                </Link>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between px-1 text-[10px] uppercase tracking-[.16em] text-cream/30">
              <span>Plantify ops</span>
              <span>v1.0</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="min-w-0 p-4 sm:p-8">
        <Outlet />
      </main>
    </div>
  );
}
