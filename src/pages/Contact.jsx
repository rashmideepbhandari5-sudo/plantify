import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle';

const faqs = [
  {
    question: 'How long does shipping take?',
    answer:
      "We ship Monday to Wednesday only, so plants don't sit in a depot over the weekend. Most arrive in 2 to 4 days. Orders over $75 ship free, otherwise a flat $8.",
  },
  {
    question: 'My plant arrived looking sad. Now what?',
    answer:
      "A bit of droop or a bent leaf after travel is normal. Give it water, indirect light, and a week. If it's actually damaged, email a photo within 48 hours and we'll replace or refund, no questions.",
  },
  {
    question: 'What does the 30-day guarantee cover?',
    answer:
      'If a plant declines within 30 days despite reasonable care, we replace it. "Reasonable" is generous. We\'ll ask what happened mostly so we can help, not to catch you out.',
  },
  {
    question: 'Do you ship in winter?',
    answer:
      "Yes. We watch the forecast along the route and add a 72-hour heat pack free when it dips under 40°F. If there's a serious cold snap we'll hold your order a few days and tell you.",
  },
  {
    question: 'Do the plants come in decorative pots?',
    answer:
      'No, they come in the nursery pot they were grown in, which is better for the roots during transit. We sell terracotta and ceramic pots separately if you want one to drop it into.',
  },
];

export default function Contact() {
  return (
    <>
      <PageTitle title="Contact — Plantify" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* left */}
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[.2em] text-moss-600 mb-3">
              Contact
            </p>
            <h1 className="font-display text-4xl sm:text-5xl leading-tight">
              Talk to a human who waters plants for a living.
            </h1>
            <p className="mt-5 text-ink/65 leading-relaxed">
              We're a team of three. Emails get answered by whoever is on the
              desk that day, usually within a few hours, always within one
              business day.
            </p>

            <dl className="mt-10 space-y-6 text-sm">
              <div className="flex gap-4">
                <svg
                  className="w-5 h-5 text-moss-600 shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 7h18v12H3zM3 7l9 6 9-6" />
                </svg>
                <div>
                  <dt className="font-medium">Email</dt>
                  <dd className="text-ink/65 mt-0.5">
                    <a href="mailto:hello@plantify.shop" className="hover:text-ink">
                      hello@plantify.shop
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <svg
                  className="w-5 h-5 text-moss-600 shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
                <div>
                  <dt className="font-medium">Phone</dt>
                  <dd className="text-ink/65 mt-0.5">
                    (503) 555-0142 · Thu–Sun, 10–5 PT
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <svg
                  className="w-5 h-5 text-moss-600 shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <div>
                  <dt className="font-medium">Greenhouse shop</dt>
                  <dd className="text-ink/65 mt-0.5">
                    1418 SE Division St, Portland, OR 97202
                    <br />
                    Open Thu–Sun, 10am–5pm. Closed when it snows.
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <svg
                  className="w-5 h-5 text-moss-600 shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C7 7 5 11 6 16c1 4 5 6 6 6s5-2 6-6c1-5-1-9-6-14Z" />
                </svg>
                <div>
                  <dt className="font-medium">Plant emergency?</dt>
                  <dd className="text-ink/65 mt-0.5">
                    Try the{' '}
                    <Link
                      to="/chat"
                      className="underline underline-offset-4 hover:text-ink"
                    >
                      plant doctor
                    </Link>{' '}
                    first. It's awake at 2am.
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* form */}
          <div className="lg:col-span-7">
            <form
              className="bg-white border border-sand rounded-3xl p-6 sm:p-10 space-y-6"
              onSubmit={(event) => event.preventDefault()}
            >
              <div>
                <p className="text-sm mb-3">What's this about?</p>
                <div className="flex flex-wrap gap-2">
                  <label className="text-xs border border-sand rounded-full px-3.5 py-2 cursor-pointer has-[:checked]:bg-ink has-[:checked]:text-cream has-[:checked]:border-ink">
                    <input
                      type="radio"
                      name="topic"
                      className="sr-only"
                      defaultChecked
                    />
                    An order
                  </label>
                  <label className="text-xs border border-sand rounded-full px-3.5 py-2 cursor-pointer has-[:checked]:bg-ink has-[:checked]:text-cream has-[:checked]:border-ink">
                    <input type="radio" name="topic" className="sr-only" />
                    Plant arrived damaged
                  </label>
                  <label className="text-xs border border-sand rounded-full px-3.5 py-2 cursor-pointer has-[:checked]:bg-ink has-[:checked]:text-cream has-[:checked]:border-ink">
                    <input type="radio" name="topic" className="sr-only" />
                    Care question
                  </label>
                  <label className="text-xs border border-sand rounded-full px-3.5 py-2 cursor-pointer has-[:checked]:bg-ink has-[:checked]:text-cream has-[:checked]:border-ink">
                    <input type="radio" name="topic" className="sr-only" />
                    Wholesale
                  </label>
                  <label className="text-xs border border-sand rounded-full px-3.5 py-2 cursor-pointer has-[:checked]:bg-ink has-[:checked]:text-cream has-[:checked]:border-ink">
                    <input type="radio" name="topic" className="sr-only" />
                    Something else
                  </label>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm mb-1.5">
                    Name
                  </label>
                  <input
                    id="name"
                    className="w-full border border-sand rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-moss-500 focus:ring-2 focus:ring-moss-100"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="w-full border border-sand rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-moss-500 focus:ring-2 focus:ring-moss-100"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="order" className="block text-sm mb-1.5">
                  Order number{' '}
                  <span className="text-ink/40">(if you have one)</span>
                </label>
                <input
                  id="order"
                  placeholder="#10842"
                  className="w-full border border-sand rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-moss-500 focus:ring-2 focus:ring-moss-100"
                />
              </div>
              <div>
                <label htmlFor="msg" className="block text-sm mb-1.5">
                  Message
                </label>
                <textarea
                  id="msg"
                  rows={5}
                  placeholder="The more detail the better. Light, watering, how long you've had it…"
                  className="w-full border border-sand rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-moss-500 focus:ring-2 focus:ring-moss-100"
                ></textarea>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-ink/50">
                  We reply from a real inbox. No ticket numbers.
                </p>
                <button
                  type="button"
                  className="bg-ink text-cream px-8 py-3.5 rounded-full text-sm font-medium hover:bg-moss-800 transition"
                >
                  Send message
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* FAQ */}
        <section className="mt-24 max-w-3xl">
          <h2 className="font-display text-3xl sm:text-4xl mb-8">
            Things people ask us a lot
          </h2>
          <div className="divide-y divide-sand border-y border-sand">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex justify-between items-center cursor-pointer font-medium list-none">
                  {faq.question}
                  <span className="text-ink/40 group-open:rotate-45 transition text-xl leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-ink/65 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
