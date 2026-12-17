import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, subtotal, discount, total, updateQty, removeItem } = useCart();

  return (
    <>
      <PageTitle title="Your basket — Plantify" />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <h1 className="font-display text-4xl sm:text-5xl mb-2">Your basket</h1>
        <div className="mb-10"></div>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* items */}
          <section className="lg:col-span-7">
            <ul className="bg-white border border-sand rounded-2xl px-5 divide-y divide-sand">
              {items.length === 0 && (
                <li className="py-10 text-center text-sm text-ink/50">
                  Your basket is empty.
                </li>
              )}
              {items.map((item) => {
                const itemDiscount =
                  item.originalPrice > item.price
                    ? Math.round((1 - item.price / item.originalPrice) * 100)
                    : 0;

                return (
                  <li key={`${item.id}-${item.size}`} className="flex gap-4 py-5">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-24 h-28 object-cover rounded-xl bg-sand"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-3">
                        <div>
                          <h3 className="font-display text-lg leading-tight">
                            {item.name}
                          </h3>
                          <p className="text-xs italic text-ink/50">
                            {item.botanical}
                          </p>
                          <p className="text-xs text-ink/60 mt-1">
                            Size {item.size} · nursery pot
                          </p>
                          {itemDiscount > 0 && (
                            <span className="inline-block mt-2 text-[11px] bg-clay text-white px-2 py-0.5 rounded-full">
                              {itemDiscount}% off
                            </span>
                          )}
                        </div>
                        <p
                          className={
                            itemDiscount > 0
                              ? 'font-medium text-right'
                              : 'font-medium'
                          }
                        >
                          ${item.price}
                          {itemDiscount > 0 && (
                            <span className="block text-xs font-normal text-ink/40 line-through">
                              ${item.originalPrice}
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="inline-flex items-center border border-ink/15 rounded-full">
                          <button
                            type="button"
                            onClick={() =>
                              updateQty(item.id, item.size, -1)
                            }
                            className="w-9 h-9 hover:bg-sand rounded-l-full"
                            aria-label="Decrease"
                          >
                            −
                          </button>
                          <span className="w-8 text-center text-sm">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, item.size, 1)}
                            className="w-9 h-9 hover:bg-sand rounded-r-full"
                            aria-label="Increase"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id, item.size)}
                          className="text-xs text-ink/50 hover:text-clay underline underline-offset-4"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 mt-6 text-sm text-ink/70 hover:text-ink"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M19 12H5m7-7-7 7 7 7" />
              </svg>
              Keep browsing
            </Link>
          </section>

          {/* summary */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 bg-white border border-sand rounded-2xl p-6">
              <h2 className="font-display text-2xl mb-5">Summary</h2>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink/60">Subtotal</dt>
                  <dd>${subtotal}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink/60">Discount</dt>
                  <dd className="text-clay">− ${discount}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink/60">Shipping</dt>
                  <dd className="text-moss-700">Free</dd>
                </div>
                <div className="flex justify-between border-t border-sand pt-3 text-base font-medium">
                  <dt>Total</dt>
                  <dd>${total}</dd>
                </div>
                <p className="text-xs text-moss-700 text-right">
                  You saved ${discount} on this order
                </p>
              </dl>
              <Link
                to="/login"
                className="mt-5 block text-center bg-ink text-cream py-3.5 rounded-full text-sm font-medium hover:bg-moss-800 transition"
              >
                Check out
              </Link>
              <p className="text-[11px] text-ink/50 text-center mt-3">
                Ships Mon–Wed · 30-day happy plant guarantee
              </p>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
