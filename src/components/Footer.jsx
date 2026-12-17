import { Link } from 'react-router-dom';

const leafPath =
  'M12 2C7 7 5 11 6 16c1 4 5 6 6 6s5-2 6-6c1-5-1-9-6-14Zm0 18c-1 0-3-1-4-4 1 0 3 1 4 3 1-2 3-3 4-3-1 3-3 4-4 4Z';

const helpLinks = [
  { to: '/chat', label: 'Plant doctor' },
  { to: '/contact', label: 'Contact us' },
  { to: '/about', label: 'Our story' },
];

export default function Footer({ className = '' }) {
  return (
    <footer className={`relative overflow-hidden bg-moss-900 text-cream ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-moss-700/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-clay/10 blur-3xl"
      />

      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_.8fr_1fr]">
          <div>
            <Link to="/" className="group inline-flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-moss-700 text-moss-100 transition duration-300 group-hover:-rotate-6 group-hover:bg-moss-600">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d={leafPath} />
                </svg>
              </span>
              <span>
                <span className="block font-display text-2xl leading-none">
                  Plantify
                </span>
                <span className="mt-1 block text-[9px] uppercase tracking-[.24em] text-moss-300">
                  Greenhouse &amp; co.
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/60">
              A small greenhouse in Portland, Oregon, shipping plants that are
              actually alive when they arrive.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href="#"
                aria-label="Plantify on Instagram"
                title="Instagram"
                className="grid h-9 w-9 place-items-center rounded-full border border-cream/10 bg-cream/5 text-cream/65 transition hover:border-moss-300/50 hover:bg-moss-700 hover:text-cream"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Plantify on Facebook"
                title="Facebook"
                className="grid h-9 w-9 place-items-center rounded-full border border-cream/10 bg-cream/5 text-cream/65 transition hover:border-moss-300/50 hover:bg-moss-700 hover:text-cream"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.17 2.1 16.02 2 14.7 2 12.06 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Plantify on Pinterest"
                title="Pinterest"
                className="grid h-9 w-9 place-items-center rounded-full border border-cream/10 bg-cream/5 text-cream/65 transition hover:border-moss-300/50 hover:bg-moss-700 hover:text-cream"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.64 7.86 6.36 9.33-.09-.79-.17-2 .04-2.87.18-.78 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.39.81-2.43 1.81-2.43.85 0 1.26.64 1.26 1.41 0 .86-.55 2.14-.83 3.33-.24 1 .49 1.81 1.48 1.81 1.78 0 3.14-1.87 3.14-4.58 0-2.39-1.72-4.07-4.18-4.07-2.84 0-4.5 2.13-4.5 4.33 0 .86.33 1.78.74 2.28.08.1.09.19.07.29-.08.32-.25 1-.28 1.14-.04.18-.15.22-.34.13-1.25-.58-2.03-2.4-2.03-3.87 0-3.15 2.29-6.05 6.6-6.05 3.47 0 6.16 2.47 6.16 5.78 0 3.45-2.17 6.23-5.19 6.23-1.01 0-1.96-.52-2.29-1.14l-.62 2.37c-.23.87-.84 1.96-1.25 2.62.94.29 1.94.45 2.99.45 5.52 0 10-4.48 10-10S17.52 2 12 2Z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[.2em] text-moss-300 mb-4">
              Help
            </p>
            <ul className="space-y-3 text-sm text-cream/55">
              {helpLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="transition-colors hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[.2em] text-moss-300 mb-4">
              Visit
            </p>
            <p className="text-sm leading-relaxed text-cream/65">
              1418 SE Division St
              <br />
              Portland, OR 97202
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-cream/10 bg-cream/5 px-3 py-1.5 text-xs text-cream/60">
              <span className="h-1.5 w-1.5 rounded-full bg-moss-300" />
              Thu–Sun · 10am–5pm
            </p>
            <a
              href="mailto:hello@plantify.shop"
              className="mt-4 block text-sm text-moss-200 transition-colors hover:text-cream"
            >
              hello@plantify.shop
            </a>
          </div>
        </div>

        <div className="border-t border-cream/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/40">
            <p>© 2026 Plantify Greenhouse LLC · Grown with care in Portland</p>
            <Link to="/admin" className="transition-colors hover:text-cream">
              Staff
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
