import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import { plants } from '../data/plants';
import { useCart } from '../context/CartContext';

const categoryOptions = [
  'Tropical',
  'Low light',
  'Pet friendly',
  'Succulent',
  'Trailing',
  'Flowering',
].map((name) => ({
  name,
  count: plants.filter((plant) => plant.category === name).length,
}));

const lightOptions = ['Any', 'Low', 'Medium', 'Bright'];
const sizeOptions = ['S', 'M', 'L'];

export default function Shop() {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('Featured');
  const [categories, setCategories] = useState([]);
  const [light, setLight] = useState('Any');
  const [size, setSize] = useState('');
  const [maxPrice, setMaxPrice] = useState(100);
  const [petSafeOnly, setPetSafeOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const { addItem } = useCart();

  const activeCount =
    categories.length +
    (light !== 'Any' ? 1 : 0) +
    (size ? 1 : 0) +
    (maxPrice < 100 ? 1 : 0) +
    (petSafeOnly ? 1 : 0) +
    (onSaleOnly ? 1 : 0);

  const toggleCategory = (category) => {
    setCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category],
    );
  };

  const clearFilters = () => {
    setCategories([]);
    setLight('Any');
    setSize('');
    setMaxPrice(100);
    setPetSafeOnly(false);
    setOnSaleOnly(false);
  };

  const normalized = query.trim().toLowerCase();
  let visible = plants.filter((plant) => {
    const matchesQuery =
      !normalized ||
      [
        plant.name,
        plant.botanical,
        plant.category,
        plant.light,
        plant.petSafe ? 'pet safe' : '',
      ]
        .join(' ')
        .toLowerCase()
        .includes(normalized);
    const matchesCategory =
      categories.length === 0 || categories.includes(plant.category);
    const matchesLight = light === 'Any' || plant.light === light;
    const matchesSize = !size || plant.size === size;
    const matchesPrice = plant.price <= maxPrice;
    const matchesPet = !petSafeOnly || plant.petSafe;
    const matchesSale = !onSaleOnly || Boolean(plant.discount);

    return (
      matchesQuery &&
      matchesCategory &&
      matchesLight &&
      matchesSize &&
      matchesPrice &&
      matchesPet &&
      matchesSale
    );
  });

  if (sort === 'Price: low to high') {
    visible = [...visible].sort((a, b) => a.price - b.price);
  } else if (sort === 'Price: high to low') {
    visible = [...visible].sort((a, b) => b.price - a.price);
  } else if (sort === 'Name A–Z') {
    visible = [...visible].sort((a, b) => a.name.localeCompare(b.name));
  }

  const sectionLabel =
    'text-[11px] font-semibold uppercase tracking-[.16em] text-ink/45';

  const renderFilters = (title = 'Filters') => (
    <div className="overflow-hidden rounded-2xl border border-sand bg-white shadow-[0_20px_50px_-42px_rgba(31,44,28,.45)]">
      <div className="flex items-center justify-between gap-3 border-b border-sand bg-gradient-to-r from-moss-50 via-cream/70 to-white px-4 py-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-moss-800 text-cream shadow-sm">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path d="M4 7h10m4 0h2M4 17h2m4 0h10M14 4v6M8 14v6" />
            </svg>
          </span>
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-sm font-medium">
              {title}
              {activeCount > 0 && (
                <span className="rounded-full bg-clay px-2 py-0.5 text-[10px] font-semibold text-white">
                  {activeCount}
                </span>
              )}
            </p>
            <p className="truncate text-[11px] text-ink/45">
              Tune your perfect plant
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={clearFilters}
          disabled={activeCount === 0}
          className="shrink-0 rounded-full px-2.5 py-1.5 text-xs font-medium text-moss-700 transition hover:bg-moss-50 hover:text-ink disabled:cursor-default disabled:text-ink/25 disabled:hover:bg-transparent"
        >
          Clear
        </button>
      </div>

      <div className="space-y-6 px-4 py-5 sm:px-5">
        <div>
          <p className={sectionLabel}>Category</p>
          <div className="mt-3 space-y-1">
            {categoryOptions.map((category) => {
              const checked = categories.includes(category.name);
              return (
                <label
                  key={category.name}
                  className={`group flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition ${
                    checked
                      ? 'bg-moss-50 text-moss-900'
                      : 'text-ink/75 hover:bg-cream/70 hover:text-ink'
                  }`}
                >
                  <input
                    type="checkbox"
                    className="peer sr-only"
                    checked={checked}
                    onChange={() => toggleCategory(category.name)}
                  />
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md border border-ink/15 bg-white text-transparent transition peer-checked:border-moss-700 peer-checked:bg-moss-700 peer-checked:text-cream peer-focus-visible:ring-2 peer-focus-visible:ring-moss-300">
                    <svg
                      className="h-3 w-3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      viewBox="0 0 24 24"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </span>
                  <span className="flex-1">{category.name}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] tabular-nums transition ${
                      checked
                        ? 'bg-moss-700 text-cream'
                        : 'bg-cream text-ink/45 group-hover:bg-white'
                    }`}
                  >
                    {category.count}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        <div>
          <p className={sectionLabel}>Light</p>
          <div className="mt-3 grid grid-cols-4 gap-1.5 rounded-xl bg-cream/70 p-1">
            {lightOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLight(option)}
                className={`rounded-lg px-1 py-2 text-[11px] font-medium transition sm:text-xs ${
                  light === option
                    ? 'bg-white text-moss-900 shadow-sm ring-1 ring-moss-200'
                    : 'text-ink/55 hover:text-ink'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <p className={sectionLabel}>Size</p>
            <span className="text-[11px] text-ink/40">
              {size ? `Size ${size}` : 'Any size'}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {sizeOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSize(size === option ? '' : option)}
                className={`h-10 rounded-xl border text-xs font-medium transition ${
                  size === option
                    ? 'border-moss-800 bg-moss-800 text-cream shadow-sm'
                    : 'border-sand bg-cream/40 text-ink/65 hover:border-moss-300 hover:bg-white hover:text-ink'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-3">
            <p className={sectionLabel}>Price</p>
            <span className="rounded-full bg-moss-50 px-2.5 py-1 text-[11px] font-medium text-moss-700">
              Up to ${maxPrice}
            </span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            value={maxPrice}
            onChange={(event) => setMaxPrice(Number(event.target.value))}
            className="mt-4 w-full cursor-pointer accent-moss-600"
          />
          <div className="mt-1 flex justify-between text-[11px] text-ink/40">
            <span>$10</span>
            <span>$100</span>
          </div>
        </div>

        <div className="space-y-2 border-t border-sand/80 pt-5">
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-sand/80 bg-cream/40 px-3 py-2.5 transition hover:border-moss-300 hover:bg-cream/70">
            <span className="flex items-center gap-2 text-sm text-ink/75">
              <svg
                className="h-4 w-4 text-moss-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10Z" />
              </svg>
              Pet safe only
            </span>
            <input
              type="checkbox"
              className="peer sr-only"
              checked={petSafeOnly}
              onChange={(event) => setPetSafeOnly(event.target.checked)}
            />
            <span className="relative block h-5 w-9 shrink-0 rounded-full bg-ink/10 transition peer-checked:bg-moss-700 peer-focus-visible:ring-2 peer-focus-visible:ring-moss-300 after:absolute after:left-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition peer-checked:after:translate-x-4" />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-sand/80 bg-cream/40 px-3 py-2.5 transition hover:border-moss-300 hover:bg-cream/70">
            <span className="flex items-center gap-2 text-sm text-ink/75">
              <svg
                className="h-4 w-4 text-clay"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path d="M20 12 12 20 4 12V4h8l8 8Z" />
                <circle cx="8.5" cy="8.5" r="1" fill="currentColor" />
              </svg>
              On sale
            </span>
            <input
              type="checkbox"
              className="peer sr-only"
              checked={onSaleOnly}
              onChange={(event) => setOnSaleOnly(event.target.checked)}
            />
            <span className="relative block h-5 w-9 shrink-0 rounded-full bg-ink/10 transition peer-checked:bg-clay peer-focus-visible:ring-2 peer-focus-visible:ring-moss-300 after:absolute after:left-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition peer-checked:after:translate-x-4" />
          </label>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <PageTitle title="Shop — Plantify" />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-8">
        <p className="text-xs uppercase tracking-[.2em] text-moss-600 mb-3">
          All plants
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h1 className="font-display text-4xl sm:text-5xl">
            Sixteen plants,{' '}
            <em className="italic font-normal text-moss-700">zero</em> plastic
            sleeves.
          </h1>
          <form
            className="relative w-full md:w-80"
            onSubmit={(event) => event.preventDefault()}
          >
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search monstera, fern, pet safe…"
              className="w-full bg-white border border-sand rounded-full pl-11 pr-4 py-3 text-sm shadow-sm focus:outline-none focus:border-moss-500 focus:ring-2 focus:ring-moss-100"
            />
          </form>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 grid lg:grid-cols-12 gap-8">
        <aside className="min-w-0 lg:col-span-3">
          <details className="group mb-4 lg:hidden">
            <summary className="list-none cursor-pointer rounded-2xl border border-sand bg-white px-4 py-3.5 shadow-[0_16px_40px_-34px_rgba(31,44,28,.45)] transition hover:border-moss-300">
              <span className="flex items-center justify-between gap-3">
                <span className="flex min-w-0 items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-moss-800 text-cream shadow-sm">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path d="M4 7h10m4 0h2M4 17h2m4 0h10M14 4v6M8 14v6" />
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-2 text-sm font-medium">
                      Filters
                      {activeCount > 0 && (
                        <span className="rounded-full bg-clay px-2 py-0.5 text-[10px] font-semibold text-white">
                          {activeCount}
                        </span>
                      )}
                    </span>
                    <span className="block truncate text-[11px] text-ink/45">
                      {activeCount > 0
                        ? `${activeCount} active · ${visible.length} matches`
                        : 'Refine your plant search'}
                    </span>
                  </span>
                </span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cream text-ink/55 transition group-open:rotate-180">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </span>
            </summary>
            <div className="filter-scroll mt-3 max-h-[68svh] overflow-y-auto overscroll-contain rounded-2xl">
              {renderFilters('Refine results')}
            </div>
          </details>

          <div className="hidden lg:block">
            <div className="lg:sticky lg:top-24">
              <div className="filter-scroll lg:max-h-[calc(100svh-7rem)] lg:overflow-y-auto lg:overscroll-contain lg:pr-2">
                {renderFilters()}
              </div>
            </div>
          </div>
        </aside>

        <div className="min-w-0 lg:col-span-9">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sand bg-white/70 px-4 py-3 text-sm backdrop-blur">
            <p className="text-ink/60">
              <span className="font-medium text-ink">{visible.length}</span>{' '}
              {visible.length === 1 ? 'plant' : 'plants'}
            </p>
            <label className="flex items-center gap-2 text-xs text-ink/50">
              <span className="uppercase tracking-[.14em]">Sort</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="cursor-pointer rounded-full border border-sand bg-cream/60 px-3 py-1.5 text-xs font-medium text-ink focus:outline-none focus:border-moss-500"
              >
                <option>Featured</option>
                <option>Price: low to high</option>
                <option>Price: high to low</option>
                <option>Name A–Z</option>
              </select>
            </label>
          </div>

          {visible.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-moss-200 bg-white/70 px-6 py-16 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-moss-50 text-moss-700">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </span>
              <h3 className="mt-4 font-display text-2xl">
                No plants match just yet.
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm text-ink/55">
                Try a different search or clear a filter to see the whole
                greenhouse.
              </p>
              <button
                type="button"
                onClick={() => {
                  clearFilters();
                  setQuery('');
                }}
                className="mt-5 rounded-full bg-moss-800 px-5 py-2.5 text-sm text-cream transition hover:bg-ink"
              >
                Clear everything
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
              {visible.map((plant) => (
                <article
                  key={plant.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-sand hover:border-moss-300 transition"
                >
                  <Link
                    to="/plant"
                    className="block relative aspect-[4/5] overflow-hidden bg-sand"
                  >
                    <img
                      src={plant.image}
                      alt={plant.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                    />
                    {plant.tag && (
                      <span className="absolute top-3 left-3 bg-cream/95 text-[11px] uppercase tracking-wide px-2.5 py-1 rounded-full -rotate-2">
                        {plant.tag}
                      </span>
                    )}
                    {plant.onlyLeft && (
                      <span className="absolute bottom-3 left-3 text-[11px] bg-clay text-white px-2 py-0.5 rounded-full">
                        Only {plant.onlyLeft} left
                      </span>
                    )}
                    {plant.discount && (
                      <span className="absolute top-3 right-3 bg-clay text-white text-[11px] font-medium px-2.5 py-1 rounded-full">
                        {plant.discount}% off
                      </span>
                    )}
                  </Link>
                  <div className="p-4">
                    <div className="flex justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg leading-tight">
                          <Link to="/plant" className="hover:text-moss-700">
                            {plant.name}
                          </Link>
                        </h3>
                        <p className="text-xs italic text-ink/50">
                          {plant.botanical}
                        </p>
                      </div>
                      <p
                        className={
                          plant.originalPrice
                            ? 'font-medium text-right'
                            : 'font-medium'
                        }
                      >
                        ${plant.price}
                        {plant.originalPrice && (
                          <span className="block text-xs font-normal text-ink/40 line-through">
                            ${plant.originalPrice}
                          </span>
                        )}
                      </p>
                    </div>
                    <p className="text-[11px] text-ink/60 mt-3">
                      {plant.light} light · Size {plant.size}
                      {plant.petSafe && (
                        <>
                          {' '}
                          · <span className="text-moss-600">Pet safe</span>
                        </>
                      )}
                    </p>
                    <Link
                      to="/cart"
                      onClick={() => addItem(plant)}
                      className="mt-4 block text-center border border-ink/15 hover:bg-ink hover:text-cream text-sm py-2.5 rounded-xl transition"
                    >
                      Add to basket
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {visible.length > 0 && (
            <nav className="mt-12 flex justify-center items-center gap-2 text-sm">
              <span className="w-9 h-9 grid place-items-center rounded-full bg-ink text-cream">
                1
              </span>
              <a
                href="#"
                className="w-9 h-9 grid place-items-center rounded-full border border-ink/15 hover:border-ink"
              >
                2
              </a>
              <a
                href="#"
                className="w-9 h-9 grid place-items-center rounded-full border border-ink/15 hover:border-ink"
              >
                3
              </a>
              <a
                href="#"
                className="px-3 h-9 grid place-items-center rounded-full border border-ink/15 hover:border-ink"
              >
                Next
              </a>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
