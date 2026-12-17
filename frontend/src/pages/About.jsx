import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle';

export default function About() {
  return (
    <>
      <PageTitle title="About — Plantify" />

      {/* intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12 lg:pt-24">
        <p className="text-xs uppercase tracking-[.2em] text-moss-600 mb-4">
          Our story
        </p>
        <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] max-w-4xl">
          We started because every plant we ordered online arrived{' '}
          <em className="italic font-normal text-moss-700">half dead</em>.
        </h1>
        <div className="mt-10 grid lg:grid-cols-12 gap-8">
          <p className="lg:col-span-5 lg:col-start-8 text-lg text-ink/70 leading-relaxed">
            In 2019, Maya and Jonas were growing aroids in a rented greenhouse in
            southeast Portland and selling them at the Sunday market. People
            kept asking if they shipped. The first ten boxes went out in March
            2020. Two arrived broken. We've been obsessing over packaging ever
            since.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-6 grid-rows-2 gap-3 h-[380px] sm:h-[520px]">
          <img
            className="col-span-4 row-span-2 w-full h-full object-cover rounded-[28px]"
            src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=75"
            alt="Inside the greenhouse"
          />
          <img
            className="col-span-2 w-full h-full object-cover rounded-[28px]"
            src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=70"
            alt="Potting bench"
          />
          <img
            className="col-span-2 w-full h-full object-cover rounded-[28px]"
            src="https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=600&q=70"
            alt="Seedlings"
          />
        </div>
      </section>

      {/* numbers */}
      <section className="border-y border-sand bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-display text-4xl sm:text-5xl">41k</p>
            <p className="text-sm text-ink/60 mt-1">plants shipped since 2020</p>
          </div>
          <div>
            <p className="font-display text-4xl sm:text-5xl">1.8%</p>
            <p className="text-sm text-ink/60 mt-1">guarantee claim rate</p>
          </div>
          <div>
            <p className="font-display text-4xl sm:text-5xl">3</p>
            <p className="text-sm text-ink/60 mt-1">people, one greenhouse</p>
          </div>
          <div>
            <p className="font-display text-4xl sm:text-5xl">0</p>
            <p className="text-sm text-ink/60 mt-1">plastic sleeves, ever</p>
          </div>
        </div>
      </section>

      {/* how we work */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl mb-6">
            How we do it
          </h2>
          <div className="space-y-8 text-ink/70 leading-relaxed">
            <div>
              <h3 className="text-ink font-medium mb-2">
                We grow most of it ourselves.
              </h3>
              <p>
                About 70% of what we sell is propagated and grown in our
                greenhouse. The rest comes from two growers in Oregon and one in
                Florida we've visited in person. Nothing from a wholesaler we
                haven't met.
              </p>
            </div>
            <div>
              <h3 className="text-ink font-medium mb-2">
                We tell you if it won't work for you.
              </h3>
              <p>
                Our care notes say "needs a south-facing window" when it does.
                We'd rather you buy a snake plant than return a fiddle leaf fig.
                The plant doctor is built on the same honesty.
              </p>
            </div>
            <div>
              <h3 className="text-ink font-medium mb-2">
                We ship like it's glass.
              </h3>
              <p>
                Soil capped with recycled paper pulp. Leaves sleeved in kraft.
                Box braced with cardboard inserts we cut ourselves. It's slower.
                Claims dropped from 9% to under 2% when we switched.
              </p>
            </div>
          </div>
        </div>
        <div className="relative">
          <img
            className="rounded-[32px] w-full aspect-[4/5] object-cover"
            src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=75"
            alt="Repotting"
          />
          <div className="absolute -bottom-6 -right-2 sm:right-8 bg-moss-800 text-cream p-6 rounded-2xl max-w-[260px]">
            <p className="font-display text-2xl leading-snug">
              "If it won't survive the box, we don't sell it."
            </p>
            <p className="text-xs text-cream/60 mt-3">— Jonas, co-founder</p>
          </div>
        </div>
      </section>

      {/* team */}
      <section className="bg-white border-y border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <h2 className="font-display text-3xl sm:text-4xl mb-10 text-center">
            The three of us
          </h2>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto text-center">
            <div>
              <img
                className="w-full aspect-square object-cover rounded-2xl"
                src="https://i.pravatar.cc/300?img=5"
                alt=""
              />
              <p className="mt-3 font-medium text-sm">Maya Okafor</p>
              <p className="text-xs text-ink/55">Co-founder, greenhouse lead</p>
            </div>
            <div>
              <img
                className="w-full aspect-square object-cover rounded-2xl"
                src="https://i.pravatar.cc/300?img=11"
                alt=""
              />
              <p className="mt-3 font-medium text-sm">Jonas Lind</p>
              <p className="text-xs text-ink/55">
                Co-founder, packaging &amp; ops
              </p>
            </div>
            <div>
              <img
                className="w-full aspect-square object-cover rounded-2xl"
                src="https://i.pravatar.cc/300?img=14"
                alt=""
              />
              <p className="mt-3 font-medium text-sm">Devon Reyes</p>
              <p className="text-xs text-ink/55">
                Customer care, the plant doctor's trainer
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-moss-800 text-cream rounded-[32px] px-6 py-12 sm:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">
              Come see the greenhouse.
            </h2>
            <p className="mt-2 text-cream/70">
              Thursday to Sunday, 10 to 5. Bring your sick plants, we'll have a
              look.
            </p>
          </div>
          <Link
            to="/contact"
            className="bg-cream text-ink px-6 py-3.5 rounded-full text-sm font-medium hover:bg-white whitespace-nowrap"
          >
            Get directions
          </Link>
        </div>
      </section>
    </>
  );
}
