import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import { plants } from '../data/plants';
import { useCart } from '../context/CartContext';

const categories = [
  {
    title: 'Dim corner',
    subtitle: 'Low-light tolerant',
    image:
      'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=600&q=70',
  },
  {
    title: 'Curious cat',
    subtitle: 'Pet-safe picks',
    image:
      'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=600&q=70',
  },
  {
    title: 'First-timer',
    subtitle: 'Forgiving growers',
    image:
      'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=600&q=70',
  },
  {
    title: 'Empty wall',
    subtitle: 'Big statement plants',
    image:
      'https://images.unsplash.com/photo-1598880940371-c756e015fea1?auto=format&fit=crop&w=600&q=70',
  },
];

const marqueeItems = [
  'Nursery pots, not plastic sleeves',
  '·',
  'Heat packs in winter',
  '·',
  'Every plant inspected by a human',
  '·',
  'Soil mixed in-house',
  '·',
  'Plant doctor on call',
  '·',
];

const steps = [
  {
    number: '01',
    title: 'Picked on Monday',
    text: 'Someone from the greenhouse team picks your plant by hand, checks the roots, and trims anything tired.',
  },
  {
    number: '02',
    title: 'Wrapped, not squashed',
    text: "Soil capped with recycled paper, leaves sleeved in kraft, box braced so it can't tumble. Heat pack if it's below 40°F on the route.",
  },
  {
    number: '03',
    title: 'At your door in 2–4 days',
    text: "Unbox, give it a drink, and let it sulk for a week. That's normal. Care card's in the box.",
  },
];

export default function Home() {
  const { addItem } = useCart();
  const featured = plants.filter((plant) => plant.featured);

  return (
    <>
      <PageTitle title="Plantify — Houseplants, delivered alive" />

      {/* hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16 lg:pt-20 lg:pb-24 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <p className="text-xs uppercase tracking-[.2em] text-moss-600 mb-5">
            Grown in Oregon · Shipped Mon–Wed
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight">
            Bring the outside in,{' '}
            <em className="italic font-normal text-moss-700">one pot</em> at a
            time.
          </h1>
          <p className="mt-6 text-lg text-ink/70 max-w-md">
            Healthy houseplants from our greenhouse to your windowsill, with
            honest care notes and a 30-day happy plant guarantee.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="bg-ink text-cream px-6 py-3.5 rounded-full text-sm font-medium hover:bg-moss-800 transition"
            >
              Shop all plants
            </Link>
            <Link
              to="/chat"
              className="px-6 py-3.5 rounded-full text-sm border border-ink/20 hover:border-ink transition"
            >
              Ask the plant doctor
            </Link>
          </div>
          <div className="mt-10 flex items-center gap-4 text-sm text-ink/60">
            <div className="flex -space-x-2">
              <img
                className="w-8 h-8 rounded-full border-2 border-cream object-cover"
                src="https://i.pravatar.cc/64?img=32"
                alt=""
              />
              <img
                className="w-8 h-8 rounded-full border-2 border-cream object-cover"
                src="https://i.pravatar.cc/64?img=47"
                alt=""
              />
              <img
                className="w-8 h-8 rounded-full border-2 border-cream object-cover"
                src="https://i.pravatar.cc/64?img=12"
                alt=""
              />
            </div>
            <p>
              <span className="text-ink font-medium">4.9</span> from 2,300+ plant
              parents
            </p>
          </div>
        </div>
        <div className="lg:col-span-6 relative">
          <div className="grid grid-cols-5 grid-rows-6 gap-3 h-[420px] sm:h-[520px]">
            <img
              className="col-span-3 row-span-6 w-full h-full object-cover rounded-[28px]"
              src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=75"
              alt="Potted plants on a shelf"
            />
            <img
              className="col-span-2 row-span-3 w-full h-full object-cover rounded-[28px]"
              src="https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=500&q=75"
              alt="Monstera leaf"
            />
            <div className="col-span-2 row-span-3 bg-moss-700 text-cream rounded-[28px] p-5 flex flex-col justify-between">
              <p className="font-display text-3xl leading-none">
                30<span className="text-base align-top">days</span>
              </p>
              <p className="text-sm text-cream/80">
                Happy plant guarantee. If it fails, we replace it.
              </p>
            </div>
          </div>
          <span className="absolute -bottom-4 left-6 sm:left-10 bg-clay text-white text-xs font-medium px-3 py-1.5 rounded-full rotate-[-4deg] shadow">
            Free shipping over $75
          </span>
        </div>
      </section>

      {/* marquee */}
      <div className="border-y border-sand bg-sand/40 overflow-hidden py-3 text-sm text-ink/70 whitespace-nowrap">
        <div className="marquee inline-flex gap-12 pr-12">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={index}>{item}</span>
          ))}
        </div>
      </div>

      {/* categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-3xl sm:text-4xl">
            Shop by situation
          </h2>
          <Link
            to="/shop"
            className="text-sm underline underline-offset-4 hover:text-moss-700"
          >
            See everything
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((category) => (
            <Link
              key={category.title}
              to="/shop"
              className="group relative aspect-[4/5] rounded-3xl overflow-hidden"
            >
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                src={category.image}
                alt=""
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
              <div className="absolute bottom-5 left-5 text-cream">
                <p className="font-display text-2xl">{category.title}</p>
                <p className="text-sm text-cream/80">{category.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* featured */}
      <section className="bg-white border-y border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs uppercase tracking-[.2em] text-moss-600 mb-2">
                This week
              </p>
              <h2 className="font-display text-3xl sm:text-4xl">
                What's leaving the greenhouse
              </h2>
            </div>
            <Link
              to="/shop"
              className="hidden sm:inline text-sm underline underline-offset-4 hover:text-moss-700"
            >
              Full shop
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featured.map((plant) => (
              <article
                key={plant.id}
                className="group bg-cream rounded-2xl overflow-hidden border border-sand hover:border-moss-300 transition"
              >
                <Link
                  to="/plant"
                  className="block relative aspect-[4/5] overflow-hidden"
                >
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />
                  {plant.tag && (
                    <span className="absolute top-3 left-3 bg-cream/95 text-[11px] uppercase tracking-wide px-2.5 py-1 rounded-full -rotate-2">
                      {plant.tag}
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
                    <p className="font-medium">${plant.price}</p>
                  </div>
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
        </div>
      </section>

      {/* how it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl mb-10">
            How a plant gets to you
          </h2>
          <ol className="space-y-8">
            {steps.map((step) => (
              <li key={step.number} className="flex gap-5">
                <span className="font-display text-3xl text-moss-300 w-10 shrink-0">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-medium mb-1">{step.title}</h3>
                  <p className="text-ink/65 text-sm leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="relative">
          <img
            className="rounded-[32px] w-full aspect-[4/3] object-cover"
            src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1000&q=75"
            alt="Greenhouse"
          />
          <figure className="absolute -bottom-6 -left-4 sm:left-8 bg-white border border-sand p-5 rounded-2xl max-w-xs shadow-xl">
            <blockquote className="text-sm leading-relaxed">
              "Arrived in better shape than the ones at the garden centre down
              the road. The fern's doubled."
            </blockquote>
            <figcaption className="mt-3 text-xs text-ink/55">
              — Priya N., Seattle
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
