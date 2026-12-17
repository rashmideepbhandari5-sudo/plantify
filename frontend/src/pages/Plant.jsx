import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import { getPlant } from '../data/plants';
import { useCart } from '../context/CartContext';

const gallery = [
  {
    src: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=1100&q=75',
    thumb:
      'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=200&q=70',
    alt: 'Monstera leaves close up',
  },
  {
    src: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1100&q=75',
    thumb:
      'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=200&q=70',
    alt: 'Monstera in a living room',
  },
  {
    src: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=1100&q=75',
    thumb:
      'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=200&q=70',
    alt: 'New leaf unfurling',
  },
  {
    src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1100&q=75',
    thumb:
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=200&q=70',
    alt: 'Root ball and nursery pot',
  },
];

const stripPhotos = [
  {
    index: 1,
    src: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=70',
    offset: '',
  },
  {
    index: 2,
    src: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=600&q=70',
    offset: 'md:mt-8',
  },
  {
    index: 3,
    src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=70',
    offset: '',
  },
  {
    index: 0,
    src: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=70',
    offset: 'md:mt-8',
  },
];

export default function Plant() {
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();
  const monstera = getPlant('monstera-deliciosa');

  return (
    <>
      <PageTitle title="Monstera Deliciosa — Plantify" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 lg:py-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* gallery */}
          <section className="min-w-0 lg:col-span-7">
            <div className="flex flex-col-reverse sm:flex-row gap-3">
              <div className="grid grid-cols-4 gap-2 shrink-0 sm:flex sm:flex-col sm:gap-3 sm:w-20">
                {gallery.map((image, index) => (
                  <button
                    type="button"
                    key={image.thumb}
                    onClick={() => setActiveImage(index)}
                    className={`block w-full aspect-square rounded-xl overflow-hidden cursor-pointer hover:opacity-100 ring-2 transition ${
                      activeImage === index
                        ? 'opacity-100 ring-ink'
                        : 'opacity-60 ring-transparent'
                    }`}
                  >
                    <img
                      className="w-full h-full object-cover"
                      src={image.thumb}
                      alt=""
                    />
                  </button>
                ))}
              </div>

              <div className="relative flex-1 aspect-[4/5] rounded-[28px] overflow-hidden bg-sand shadow-[0_30px_60px_-30px_rgba(29,33,28,.35)]">
                {gallery.map((image, index) => (
                  <img
                    key={image.src}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                      activeImage === index ? 'opacity-100' : 'opacity-0'
                    }`}
                    src={image.src}
                    alt={image.alt}
                  />
                ))}
                <span className="absolute top-5 left-5 bg-cream/95 backdrop-blur text-[11px] font-medium uppercase tracking-wide px-3 py-1.5 rounded-full -rotate-2 shadow-sm">
                  Bestseller
                </span>
                <span className="absolute bottom-5 right-5 text-[11px] bg-ink/70 text-cream px-2.5 py-1 rounded-full tabular-nums">
                  {activeImage + 1} / 4
                </span>
              </div>
            </div>
          </section>

          {/* info */}
          <section className="min-w-0 lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Link
                to="/shop"
                className="text-[11px] uppercase tracking-[.18em] text-moss-700 bg-moss-100 px-3 py-1.5 rounded-full hover:bg-moss-200"
              >
                Tropical
              </Link>
              <span className="text-[11px] uppercase tracking-[.18em] text-clay bg-clay/10 px-3 py-1.5 rounded-full">
                Not pet safe
              </span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl leading-[0.95] tracking-tight">
              Monstera
              <br />
              Deliciosa
            </h1>
            <p className="italic text-ink/50 mt-3 text-lg">Monstera deliciosa</p>

            <p className="mt-6 text-ink/70 leading-relaxed">
              The one everybody starts with, for good reason. Big glossy leaves
              that split as they mature, forgiving of a missed watering, and
              quick to put out new growth once it settles. Ours are grown from
              cuttings in the greenhouse, so each has at least two fenestrated
              leaves by the time it ships.
            </p>

            {/* facts */}
            <dl className="mt-8 grid grid-cols-3 divide-x divide-sand border-y border-sand py-5 text-center">
              <div className="px-2">
                <dt className="text-[11px] uppercase tracking-wide text-ink/50">
                  Light
                </dt>
                <dd className="mt-1.5 flex items-center justify-center gap-1.5 text-sm font-medium">
                  <svg
                    className="w-4 h-4 text-moss-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                  </svg>
                  Bright
                </dd>
              </div>
              <div className="px-2">
                <dt className="text-[11px] uppercase tracking-wide text-ink/50">
                  Size
                </dt>
                <dd className="mt-1.5 text-sm font-medium">Large</dd>
              </div>
              <div className="px-2">
                <dt className="text-[11px] uppercase tracking-wide text-ink/50">
                  Pets
                </dt>
                <dd className="mt-1.5 flex items-center justify-center gap-1.5 text-sm font-medium text-clay">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="m8 8 8 8" />
                  </svg>
                  Keep away
                </dd>
              </div>
            </dl>

            {/* buy box */}
            <div className="mt-6 bg-white border border-sand rounded-3xl p-5 sm:p-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-ink/50">
                    Price
                  </p>
                  <p className="font-display text-5xl leading-none mt-1">
                    ${monstera.price}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] uppercase tracking-wide text-ink/50">
                    In stock
                  </p>
                  <p className="text-sm font-medium mt-1">14 plants</p>
                  <div className="w-28 h-1.5 bg-sand rounded-full mt-1.5 ml-auto">
                    <div className="h-full bg-moss-600 rounded-full w-[70%]"></div>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <div className="inline-flex items-center border border-ink/15 rounded-full">
                  <button
                    type="button"
                    onClick={() => setQty((current) => Math.max(1, current - 1))}
                    className="w-11 h-12 hover:bg-sand rounded-l-full"
                    aria-label="Decrease"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-sm">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((current) => current + 1)}
                    className="w-11 h-12 hover:bg-sand rounded-r-full"
                    aria-label="Increase"
                  >
                    +
                  </button>
                </div>
                <Link
                  to="/cart"
                  onClick={() => addItem(monstera, qty)}
                  className="flex-1 bg-ink text-cream rounded-full grid place-items-center text-sm font-medium hover:bg-moss-800 transition"
                >
                  Add to basket
                </Link>
              </div>
            </div>
          </section>
        </div>

        {/* photo strip */}
        <section className="mt-16 lg:mt-24">
          <div className="flex items-end justify-between mb-5">
            <h2 className="font-display text-3xl">More photos</h2>
            <p className="text-sm text-ink/50">Shot in our greenhouse</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {stripPhotos.map((photo) => (
              <button
                type="button"
                key={photo.src}
                onClick={() => setActiveImage(photo.index)}
                className={`block aspect-[4/5] md:aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group ${photo.offset}`}
              >
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  src={photo.src}
                  alt=""
                />
              </button>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
