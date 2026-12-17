import PageTitle from '../../components/PageTitle';

export default function AddPlant() {
  return (
    <>
      <PageTitle title="Add plant — Plantify staff" />

      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[.2em] text-moss-600 mb-1">
            Catalogue
          </p>
          <h1 className="font-display text-3xl sm:text-4xl">Add a plant</h1>
          <p className="text-ink/60 text-sm mt-1">
            Shows up in the shop as soon as you publish it.
          </p>
        </div>
        <button
          type="button"
          className="bg-ink text-cream px-5 py-2.5 rounded-full text-sm hover:bg-moss-800"
        >
          Publish
        </button>
      </header>

      <form
        className="grid lg:grid-cols-3 gap-6 text-sm"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white border border-sand rounded-2xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-xl">Details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1.5">Common name</label>
                <input
                  placeholder="e.g. Philodendron Brasil"
                  className="w-full border border-sand rounded-xl px-4 py-2.5 bg-cream focus:outline-none focus:border-moss-500"
                />
              </div>
              <div>
                <label className="block mb-1.5">Botanical name</label>
                <input
                  placeholder="Philodendron hederaceum"
                  className="w-full border border-sand rounded-xl px-4 py-2.5 bg-cream italic focus:outline-none focus:border-moss-500"
                />
              </div>
            </div>
            <div>
              <label className="block mb-1.5">Description</label>
              <textarea
                rows={4}
                placeholder="Big glossy leaves that split as they mature. Forgiving of a missed watering and quick to put out new growth once it settles."
                className="w-full border border-sand rounded-xl px-4 py-2.5 bg-cream focus:outline-none focus:border-moss-500"
              ></textarea>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block mb-1.5">Price ($)</label>
                <input
                  type="number"
                  placeholder="28"
                  className="w-full border border-sand rounded-xl px-4 py-2.5 bg-cream focus:outline-none focus:border-moss-500"
                />
              </div>
              <div>
                <label className="block mb-1.5">Discount (%)</label>
                <input
                  type="number"
                  min="0"
                  max="90"
                  placeholder="0"
                  className="w-full border border-sand rounded-xl px-4 py-2.5 bg-cream focus:outline-none focus:border-moss-500"
                />
              </div>
              <div>
                <label className="block mb-1.5">Stock</label>
                <input
                  type="number"
                  placeholder="20"
                  className="w-full border border-sand rounded-xl px-4 py-2.5 bg-cream focus:outline-none focus:border-moss-500"
                />
              </div>
            </div>
          </section>

          <section className="bg-white border border-sand rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl">Images</h2>
              <span className="text-xs text-ink/50">2 of 6</span>
            </div>

            <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-moss-300 bg-moss-50/40 hover:bg-moss-50 hover:border-moss-500 rounded-2xl py-10 px-4 text-center cursor-pointer transition">
              <span className="w-12 h-12 rounded-full bg-white border border-sand grid place-items-center">
                <svg
                  className="w-5 h-5 text-moss-700"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <circle cx="9" cy="10" r="1.5" />
                  <path d="m21 16-5-5-8 8" />
                </svg>
              </span>
              <span>
                <span className="font-medium">Drop photos here</span>{' '}
                <span className="text-ink/60">or</span>{' '}
                <span className="underline underline-offset-4 text-moss-700">
                  browse files
                </span>
              </span>
              <span className="text-xs text-ink/50">
                JPG, PNG or WebP · up to 10 MB each · 4:5 looks best on the card
              </span>
              <input
                type="file"
                className="sr-only"
                multiple
                accept="image/*"
              />
            </label>

            <ul className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-4">
              <li className="rounded-2xl border-2 border-moss-600 overflow-hidden bg-cream">
                <div className="relative aspect-[4/5]">
                  <img
                    className="w-full h-full object-cover"
                    src="https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=400&q=70"
                    alt=""
                  />
                  <span className="absolute top-2 left-2 text-[11px] bg-moss-700 text-cream px-2.5 py-1 rounded-full flex items-center gap-1">
                    <svg
                      className="w-3 h-3"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="m12 2 2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7Z" />
                    </svg>
                    Cover
                  </span>
                </div>
                <div className="flex items-center justify-between px-3 py-2 text-xs">
                  <span className="truncate text-ink/60">
                    brasil-front.jpg
                  </span>
                  <button
                    type="button"
                    className="text-ink/50 hover:text-clay ml-2"
                  >
                    Remove
                  </button>
                </div>
              </li>
              <li className="rounded-2xl border border-sand overflow-hidden bg-cream">
                <div className="relative aspect-[4/5]">
                  <img
                    className="w-full h-full object-cover"
                    src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=400&q=70"
                    alt=""
                  />
                  <button
                    type="button"
                    className="absolute top-2 left-2 text-[11px] bg-white/90 text-ink px-2.5 py-1 rounded-full hover:bg-ink hover:text-cream"
                  >
                    Set as cover
                  </button>
                </div>
                <div className="flex items-center justify-between px-3 py-2 text-xs">
                  <span className="truncate text-ink/60">
                    brasil-detail.jpg
                  </span>
                  <button
                    type="button"
                    className="text-ink/50 hover:text-clay ml-2"
                  >
                    Remove
                  </button>
                </div>
              </li>
              <li className="rounded-2xl border border-dashed border-sand aspect-[4/5] sm:aspect-auto grid place-items-center text-xs text-ink/40 text-center p-4">
                Up to 4 more photos
              </li>
            </ul>
            <p className="text-xs text-ink/50 mt-4">
              The cover is what shows in the shop grid. Drag thumbnails to
              reorder.
            </p>
          </section>
        </div>

        <div>
          <section className="bg-white border border-sand rounded-2xl p-5 space-y-4">
            <h2 className="font-display text-xl">Organise</h2>
            <div>
              <label className="block mb-1.5">Category</label>
              <select
                className="w-full border border-sand rounded-xl px-4 py-2.5 bg-cream focus:outline-none focus:border-moss-500"
                defaultValue="Trailing"
              >
                <option>Tropical</option>
                <option>Low light</option>
                <option>Pet friendly</option>
                <option>Succulent</option>
                <option>Trailing</option>
                <option>Flowering</option>
              </select>
            </div>
            <div>
              <label className="block mb-1.5">Light</label>
              <div className="flex gap-2">
                <label className="flex-1 text-center text-xs border border-sand rounded-xl py-2.5 cursor-pointer has-[:checked]:bg-ink has-[:checked]:text-cream has-[:checked]:border-ink">
                  <input type="radio" name="light" className="sr-only" />
                  Low
                </label>
                <label className="flex-1 text-center text-xs border border-sand rounded-xl py-2.5 cursor-pointer has-[:checked]:bg-ink has-[:checked]:text-cream has-[:checked]:border-ink">
                  <input
                    type="radio"
                    name="light"
                    className="sr-only"
                    defaultChecked
                  />
                  Medium
                </label>
                <label className="flex-1 text-center text-xs border border-sand rounded-xl py-2.5 cursor-pointer has-[:checked]:bg-ink has-[:checked]:text-cream has-[:checked]:border-ink">
                  <input type="radio" name="light" className="sr-only" />
                  Bright
                </label>
              </div>
            </div>
            <div>
              <label className="block mb-1.5">Size</label>
              <div className="flex gap-2">
                <label className="w-12 h-10 grid place-items-center text-xs border border-sand rounded-xl cursor-pointer has-[:checked]:bg-ink has-[:checked]:text-cream has-[:checked]:border-ink">
                  <input
                    type="radio"
                    name="size"
                    className="sr-only"
                    defaultChecked
                  />
                  S
                </label>
                <label className="w-12 h-10 grid place-items-center text-xs border border-sand rounded-xl cursor-pointer has-[:checked]:bg-ink has-[:checked]:text-cream has-[:checked]:border-ink">
                  <input type="radio" name="size" className="sr-only" />
                  M
                </label>
                <label className="w-12 h-10 grid place-items-center text-xs border border-sand rounded-xl cursor-pointer has-[:checked]:bg-ink has-[:checked]:text-cream has-[:checked]:border-ink">
                  <input type="radio" name="size" className="sr-only" />
                  L
                </label>
              </div>
            </div>
            <div>
              <label className="block mb-1.5">
                Tag <span className="text-ink/40">(optional)</span>
              </label>
              <select
                className="w-full border border-sand rounded-xl px-4 py-2.5 bg-cream focus:outline-none focus:border-moss-500"
                defaultValue="None"
              >
                <option>None</option>
                <option>Bestseller</option>
                <option>Beginner</option>
                <option>Pet safe</option>
                <option>Statement</option>
                <option>Gift pick</option>
                <option>New</option>
              </select>
            </div>
            <label className="flex items-center gap-2.5 pt-1">
              <input
                type="checkbox"
                className="accent-moss-600 w-4 h-4"
              />
              Pet safe
            </label>
          </section>
        </div>
      </form>
    </>
  );
}
