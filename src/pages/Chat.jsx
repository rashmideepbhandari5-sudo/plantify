import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle';

const leafPath =
  'M12 2C7 7 5 11 6 16c1 4 5 6 6 6s5-2 6-6c1-5-1-9-6-14Zm0 18c-1 0-3-1-4-4 1 0 3 1 4 3 1-2 3-3 4-3-1 3-3 4-4 4Z';

const quickQuestions = [
  {
    label: 'Yellow leaves',
    tone: 'bg-amber-50 text-amber-700 ring-amber-100',
    icon: <path d={leafPath} />,
  },
  {
    label: 'Brown crispy tips',
    tone: 'bg-orange-50 text-clay ring-orange-100',
    icon: <path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11Z" />,
  },
  {
    label: 'How much light',
    tone: 'bg-moss-50 text-moss-700 ring-moss-100',
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
  },
  {
    label: 'Pests & gnats',
    tone: 'bg-red-50 text-red-600 ring-red-100',
    icon: (
      <>
        <circle cx="12" cy="13" r="5" />
        <path d="M12 8V5m-5 8H4m16 0h-3M8 9 6 7m10 2 2-2M9 20l1-2m5 2-1-2" />
      </>
    ),
  },
  {
    label: 'When to repot',
    tone: 'bg-sand/70 text-ink/70 ring-sand',
    icon: <path d="M5 9h14l-1.5 11h-11L5 9Zm3-4h8l1 4H7l1-4Z" />,
  },
  {
    label: 'Safe for pets',
    tone: 'bg-moss-50 text-moss-700 ring-moss-100',
    icon: (
      <path d="M12 20s-7-4.3-7-9.5A4 4 0 0 1 12 7.8a4 4 0 0 1 7 2.7C19 15.7 12 20 12 20Z" />
    ),
  },
];

const starterQuestions = [
  'Brown crispy tips',
  'How often to water',
  'Fungus gnats',
  'When to repot',
  'Pet-safe plants',
];

function DoctorAvatar({ small = false }) {
  return (
    <span
      className={`grid shrink-0 place-items-center bg-gradient-to-br from-moss-600 to-moss-900 text-moss-100 shadow-sm ring-1 ring-cream/15 ${
        small ? 'h-8 w-8 rounded-xl' : 'h-11 w-11 rounded-2xl'
      }`}
    >
      <svg
        className={small ? 'h-4 w-4' : 'h-5 w-5'}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d={leafPath} />
      </svg>
    </span>
  );
}

export default function Chat() {
  return (
    <>
      <PageTitle title="Plant doctor — Plantify" />

      <div className="relative overflow-hidden bg-gradient-to-br from-cream via-cream to-moss-50/70">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-moss-200/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-clay/10 blur-3xl"
        />

        <main className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-10">
          <div className="grid lg:grid-cols-12 gap-7 lg:gap-10 items-start">
            {/* left */}
            <aside className="min-w-0 order-2 lg:order-none lg:col-span-4 lg:sticky lg:top-24">
              <div className="inline-flex items-center gap-2 rounded-full border border-moss-200/70 bg-white/70 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[.18em] text-moss-700 shadow-sm backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-moss-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-moss-600" />
                </span>
                Plant doctor · online
              </div>

              <h1 className="mt-5 font-display text-4xl sm:text-5xl leading-[1.05] tracking-tight">
                Something looks off?{' '}
                <em className="italic font-normal text-moss-700">
                  Describe it.
                </em>
              </h1>
              <p className="mt-5 text-ink/65 leading-relaxed">
                Trained on the care notes we write for every plant we sell, plus
                a decade of "help, my fern is crunchy" emails. It'll point you
                to the likely cause. Anything serious gets handed to a human.
              </p>

              <div className="mt-8 mb-3 flex items-center justify-between gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-ink/45">
                  Common questions
                </p>
                <span className="text-[11px] text-ink/35">Tap to ask</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {quickQuestions.map((question) => (
                  <a
                    key={question.label}
                    href="#chat"
                    className="group flex min-h-[104px] flex-col justify-between rounded-2xl border border-sand/80 bg-white/85 p-3.5 shadow-[0_12px_30px_-28px_rgba(31,44,28,.45)] transition duration-200 hover:-translate-y-0.5 hover:border-moss-300 hover:bg-white hover:shadow-[0_18px_34px_-26px_rgba(31,44,28,.4)]"
                  >
                    <span className="flex items-start justify-between gap-2">
                      <span
                        className={`grid h-8 w-8 place-items-center rounded-xl ring-1 ${question.tone}`}
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          viewBox="0 0 24 24"
                        >
                          {question.icon}
                        </svg>
                      </span>
                      <svg
                        className="mt-1 h-3.5 w-3.5 text-ink/20 transition group-hover:translate-x-0.5 group-hover:text-moss-600"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 12h14m-5-5 5 5-5 5" />
                      </svg>
                    </span>
                    <span className="text-sm font-medium leading-snug text-ink/85 group-hover:text-ink">
                      {question.label}
                    </span>
                  </a>
                ))}
              </div>

              <div className="relative mt-5 overflow-hidden rounded-3xl bg-gradient-to-br from-moss-900 via-moss-800 to-moss-700 p-5 text-cream shadow-[0_24px_50px_-32px_rgba(31,44,28,.75)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-moss-400/15 blur-2xl"
                />
                <div className="relative flex gap-3.5 items-start">
                  <div className="relative shrink-0">
                    <img
                      className="h-11 w-11 rounded-2xl border-2 border-moss-500/70 object-cover"
                      src="https://i.pravatar.cc/80?img=14"
                      alt="Devon from the Plantify grow team"
                    />
                    <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-moss-800 bg-moss-300" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium">Prefer a person?</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-cream/70 break-words">
                      Email{' '}
                      <a
                        href="mailto:hello@plantify.shop"
                        className="font-medium text-cream underline decoration-moss-300/70 underline-offset-4 transition hover:decoration-cream"
                      >
                        hello@plantify.shop
                      </a>
                      . Devon replies within a day.
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            {/* chat */}
            <section
              id="chat"
              className="min-w-0 order-1 scroll-mt-24 lg:order-none lg:col-span-8"
            >
              <div className="flex h-[calc(100svh-190px)] min-h-[560px] max-h-[780px] flex-col overflow-hidden rounded-[30px] border border-sand/90 bg-cream shadow-[0_35px_90px_-45px_rgba(29,33,28,.55)] ring-1 ring-white/70">
                <div className="relative overflow-hidden bg-gradient-to-r from-moss-900 via-moss-800 to-moss-700 text-cream">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-moss-400/15 blur-2xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-20 left-1/3 h-36 w-36 rounded-full bg-clay/10 blur-2xl"
                  />
                  <div className="relative flex items-center gap-3 px-4 py-4 sm:px-6">
                    <div className="relative shrink-0">
                      <DoctorAvatar />
                      <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-moss-900 bg-moss-300" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium leading-tight">Plant doctor</p>
                      <p className="mt-0.5 text-[11px] text-cream/60 sm:text-xs">
                        Usually replies in seconds
                        <span className="hidden sm:inline">
                          {' '}
                          · Knows all 16 plants we sell
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-cream/15 bg-cream/10 px-3 py-2 text-xs font-medium text-cream backdrop-blur transition hover:border-cream hover:bg-cream hover:text-moss-900"
                    >
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      New chat
                    </button>
                  </div>
                </div>

                <div className="filter-scroll flex-1 overflow-y-auto bg-[radial-gradient(circle_at_top_right,_rgba(227,234,221,.5),_transparent_55%)] px-4 py-6 space-y-5 sm:px-6">
                  <div className="flex items-center gap-3">
                    <span className="h-px flex-1 bg-sand/80" />
                    <span className="rounded-full border border-sand/80 bg-white/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[.14em] text-ink/40">
                      Today, 9:41
                    </span>
                    <span className="h-px flex-1 bg-sand/80" />
                  </div>

                  <div className="flex items-start gap-2.5">
                    <DoctorAvatar small />
                    <div className="min-w-0 max-w-[86%] sm:max-w-[82%]">
                      <p className="mb-1 ml-1 text-[10px] font-semibold uppercase tracking-[.12em] text-ink/35">
                        Plant doctor
                      </p>
                      <div className="rounded-2xl rounded-tl-md border border-sand/80 bg-white px-4 py-3 text-sm leading-relaxed text-ink/85 shadow-[0_10px_28px_-22px_rgba(31,44,28,.45)]">
                        Hi. I'm the Plantify plant doctor. Tell me which plant
                        and what's happening, or pick a question from the left.
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <div className="max-w-[86%] rounded-2xl rounded-br-md bg-gradient-to-br from-moss-800 to-moss-700 px-4 py-3 text-sm leading-relaxed text-cream shadow-[0_12px_28px_-20px_rgba(31,44,28,.65)] sm:max-w-[78%]">
                      my monstera has yellow leaves at the bottom, got it 3
                      weeks ago
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <DoctorAvatar small />
                    <div className="min-w-0 max-w-[86%] sm:max-w-[82%]">
                      <p className="mb-1 ml-1 text-[10px] font-semibold uppercase tracking-[.12em] text-ink/35">
                        Plant doctor
                      </p>
                      <div className="rounded-2xl rounded-tl-md border border-sand/80 bg-white px-4 py-3 text-sm leading-relaxed text-ink/85 shadow-[0_10px_28px_-22px_rgba(31,44,28,.45)]">
                        Three weeks in, one or two lower leaves yellowing is
                        pretty normal. It's settling into new light and letting
                        go of its oldest growth. Two quick checks though: how
                        often have you watered, and does the pot drain out the
                        bottom?
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <div className="max-w-[86%] rounded-2xl rounded-br-md bg-gradient-to-br from-moss-800 to-moss-700 px-4 py-3 text-sm leading-relaxed text-cream shadow-[0_12px_28px_-20px_rgba(31,44,28,.65)] sm:max-w-[78%]">
                      every 3 days or so. it's in the nursery pot inside a
                      ceramic one
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <DoctorAvatar small />
                    <div className="min-w-0 max-w-[86%] sm:max-w-[82%]">
                      <p className="mb-1 ml-1 text-[10px] font-semibold uppercase tracking-[.12em] text-ink/35">
                        Plant doctor
                      </p>
                      <div className="rounded-2xl rounded-tl-md border border-sand/80 bg-white px-4 py-3 text-sm leading-relaxed text-ink/85 shadow-[0_10px_28px_-22px_rgba(31,44,28,.45)]">
                        <p>
                          That's the likely cause. Every 3 days is too much for
                          a monstera indoors, and water can pool in the ceramic
                          pot under the nursery pot, so the roots sit wet.
                        </p>

                        <div className="mt-3.5 rounded-2xl border border-moss-100 bg-gradient-to-br from-moss-50 to-white p-3.5">
                          <div className="mb-2.5 flex items-center justify-between gap-2">
                            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[.14em] text-moss-700">
                              <svg
                                className="h-3.5 w-3.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                viewBox="0 0 24 24"
                              >
                                <path d="M12 3v3m0 12v3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1M3 12h3m12 0h3M5.6 18.4l2.1-2.1m8.6-8.6 2.1-2.1" />
                              </svg>
                              Try this
                            </p>
                            <span className="rounded-full border border-moss-100 bg-white px-2 py-0.5 text-[10px] font-medium text-moss-600">
                              3 steps
                            </span>
                          </div>
                          <ol className="space-y-2.5 text-[13px] leading-relaxed text-ink/80">
                            <li className="flex gap-2.5">
                              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-moss-700 text-[10px] font-semibold text-cream shadow-sm">
                                1
                              </span>
                              <span>Tip out any water sitting in the ceramic pot.</span>
                            </li>
                            <li className="flex gap-2.5">
                              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-moss-700 text-[10px] font-semibold text-cream shadow-sm">
                                2
                              </span>
                              <span>
                                Don't water again until the top 2 inches are dry.
                                Likely 7 to 10 days.
                              </span>
                            </li>
                            <li className="flex gap-2.5">
                              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-moss-700 text-[10px] font-semibold text-cream shadow-sm">
                                3
                              </span>
                              <span>
                                Snip the fully yellow leaves at the base. They
                                won't recover.
                              </span>
                            </li>
                          </ol>
                        </div>

                        <p className="mt-3">
                          If new leaves start yellowing too, check the roots for
                          anything brown and mushy, that's rot.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <div className="max-w-[86%] rounded-2xl rounded-br-md bg-gradient-to-br from-moss-800 to-moss-700 px-4 py-3 text-sm leading-relaxed text-cream shadow-[0_12px_28px_-20px_rgba(31,44,28,.65)] sm:max-w-[78%]">
                      ok thanks, is it safe for cats?
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <DoctorAvatar small />
                    <div className="min-w-0 max-w-[86%] sm:max-w-[82%]">
                      <p className="mb-1 ml-1 text-[10px] font-semibold uppercase tracking-[.12em] text-ink/35">
                        Plant doctor
                      </p>
                      <div className="rounded-2xl rounded-tl-md border border-sand/80 bg-white px-4 py-3 text-sm leading-relaxed text-ink/85 shadow-[0_10px_28px_-22px_rgba(31,44,28,.45)]">
                        No. Monstera is mildly toxic to cats and dogs if chewed.
                        Keep it up high or out of reach. If you want something
                        safe at floor level, these two are cat-proof:
                      </div>
                      <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                        <Link
                          to="/plant"
                          className="group flex items-center gap-3 rounded-2xl border border-sand/90 bg-white p-2 pr-3 shadow-[0_10px_26px_-22px_rgba(31,44,28,.45)] transition duration-200 hover:-translate-y-0.5 hover:border-moss-300 hover:shadow-[0_16px_30px_-22px_rgba(31,44,28,.45)]"
                        >
                          <span className="block h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-sand">
                            <img
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                              src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=160&q=70"
                              alt=""
                            />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium group-hover:text-moss-700">
                              Parlour Palm
                            </span>
                            <span className="block truncate text-[11px] italic text-ink/45">
                              Chamaedorea elegans
                            </span>
                            <span className="mt-1.5 inline-flex rounded-full bg-moss-50 px-2 py-0.5 text-[11px] font-medium text-moss-700">
                              $31
                            </span>
                          </span>
                          <svg
                            className="h-4 w-4 shrink-0 text-ink/20 transition group-hover:translate-x-0.5 group-hover:text-moss-700"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            viewBox="0 0 24 24"
                          >
                            <path d="M5 12h14m-5-5 5 5-5 5" />
                          </svg>
                        </Link>
                        <Link
                          to="/plant"
                          className="group flex items-center gap-3 rounded-2xl border border-sand/90 bg-white p-2 pr-3 shadow-[0_10px_26px_-22px_rgba(31,44,28,.45)] transition duration-200 hover:-translate-y-0.5 hover:border-moss-300 hover:shadow-[0_16px_30px_-22px_rgba(31,44,28,.45)]"
                        >
                          <span className="block h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-sand">
                            <img
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                              src="https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=160&q=70"
                              alt=""
                            />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium group-hover:text-moss-700">
                              Boston Fern
                            </span>
                            <span className="block truncate text-[11px] italic text-ink/45">
                              Nephrolepis exaltata
                            </span>
                            <span className="mt-1.5 inline-flex rounded-full bg-moss-50 px-2 py-0.5 text-[11px] font-medium text-moss-700">
                              $24
                            </span>
                          </span>
                          <svg
                            className="h-4 w-4 shrink-0 text-ink/20 transition group-hover:translate-x-0.5 group-hover:text-moss-700"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            viewBox="0 0 24 24"
                          >
                            <path d="M5 12h14m-5-5 5 5-5 5" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div
                    className="flex items-end gap-2.5"
                    aria-label="Plant doctor is typing"
                  >
                    <DoctorAvatar small />
                    <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-sand/80 bg-white px-4 py-3.5 shadow-[0_10px_28px_-22px_rgba(31,44,28,.45)]">
                      <i className="h-1.5 w-1.5 animate-bounce rounded-full bg-moss-500" />
                      <i className="h-1.5 w-1.5 animate-bounce rounded-full bg-moss-500 [animation-delay:120ms]" />
                      <i className="h-1.5 w-1.5 animate-bounce rounded-full bg-moss-500 [animation-delay:240ms]" />
                    </div>
                  </div>
                </div>

                <div className="border-t border-sand/80 bg-white">
                  <div className="px-4 pt-3 sm:px-6">
                    <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap pb-2 text-xs [scrollbar-width:none]">
                      <span className="shrink-0 pr-1 text-[10px] font-semibold uppercase tracking-[.14em] text-ink/35">
                        Quick replies
                      </span>
                      {starterQuestions.map((question) => (
                        <button
                          key={question}
                          type="button"
                          className="shrink-0 rounded-full border border-sand bg-cream/50 px-3 py-1.5 text-ink/65 transition hover:border-moss-300 hover:bg-moss-50 hover:text-moss-800"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                  <form
                    className="flex items-center gap-2 px-3 pb-3 sm:px-4 sm:pb-4"
                    onSubmit={(event) => event.preventDefault()}
                  >
                    <label
                      className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-sand bg-cream/60 text-ink/50 transition hover:border-moss-300 hover:bg-moss-50 hover:text-moss-700"
                      aria-label="Attach a photo"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                        <circle cx="12" cy="13" r="3.5" />
                      </svg>
                      <input
                        type="file"
                        className="sr-only"
                        accept="image/*"
                        aria-label="Attach a photo"
                      />
                    </label>
                    <input
                      type="text"
                      placeholder="Describe what you're seeing…"
                      className="min-w-0 flex-1 rounded-full border border-sand bg-cream/60 px-4 py-3 text-sm text-ink placeholder:text-ink/35 transition focus:border-moss-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-moss-100 sm:px-5"
                    />
                    <button
                      type="submit"
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-moss-700 to-moss-900 text-cream shadow-sm transition hover:-translate-y-0.5 hover:from-moss-800 hover:to-ink hover:shadow-md"
                      aria-label="Send"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </button>
                  </form>
                </div>
              </div>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-ink/40">
                <svg
                  className="h-3.5 w-3.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <rect x="5" y="10" width="14" height="10" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>
                Advice is general. We don't store your conversation beyond this
                session.
              </p>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}
