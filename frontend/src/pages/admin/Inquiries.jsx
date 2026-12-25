import { useEffect, useState } from 'react';
import PageTitle from '../../components/PageTitle';
import { getInquiries } from '../../api/inquiries';

const topicLabels = {
  order: 'Order',
  care: 'Care question',
  damaged: 'Damaged plant',
  wholesale: 'Wholesale',
  other: 'Something else',
};

const topicStyles = {
  order: 'bg-moss-100 text-moss-800',
  care: 'bg-amber-100 text-amber-800',
  damaged: 'bg-clay/10 text-clay',
  wholesale: 'bg-sky-100 text-sky-800',
  other: 'bg-sand text-ink/65',
};

function formatDate(value) {
  if (!value) return '';
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

function TopicPill({ topic }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs ${
        topicStyles[topic] || topicStyles.other
      }`}
    >
      {topicLabels[topic] || topic}
    </span>
  );
}

export default function Inquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let active = true;

    async function loadInquiries() {
      try {
        const data = await getInquiries();
        if (active) setInquiries(data?.inquiries ?? []);
      } catch (requestError) {
        if (active) {
          setError(requestError.message || 'Unable to load inquiries.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadInquiries();
    return () => {
      active = false;
    };
  }, []);

  const normalized = query.trim().toLowerCase();
  const visible = inquiries.filter((inquiry) => {
    if (!normalized) return true;
    return [
      inquiry.name,
      inquiry.email,
      inquiry.account_email,
      inquiry.message,
      inquiry.topic,
      inquiry.order_id ? `#${inquiry.order_id}` : '',
    ]
      .join(' ')
      .toLowerCase()
      .includes(normalized);
  });

  return (
    <>
      <PageTitle title="Inquiries — Plantify staff" />

      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[.2em] text-moss-600 mb-1">
            Inquiries
          </p>
          <h1 className="font-display text-3xl sm:text-4xl">
            {inquiries.length} {inquiries.length === 1 ? 'inquiry' : 'inquiries'}
          </h1>
          <p className="text-ink/60 text-sm mt-1">
            Messages sent through the contact form.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Name, email or message…"
            className="w-full bg-white border border-sand rounded-full pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-moss-500 focus:ring-2 focus:ring-moss-100"
          />
        </div>
      </header>

      <section className="bg-white border border-sand rounded-2xl overflow-hidden shadow-[0_20px_50px_-46px_rgba(31,44,28,.45)]">
        {loading ? (
          <p className="px-6 py-16 text-center text-sm text-ink/55">
            Loading inquiries…
          </p>
        ) : error ? (
          <div className="px-6 py-16 text-center">
            <p className="text-sm text-clay">{error}</p>
          </div>
        ) : visible.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <h3 className="font-display text-2xl">
              {inquiries.length ? 'No inquiries match your search.' : 'No inquiries yet.'}
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-ink/55">
              {inquiries.length
                ? 'Try a different name, email or message.'
                : 'Messages sent from the contact page will appear here.'}
            </p>
          </div>
        ) : (
          <>
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-sm min-w-[900px]">
                <thead className="text-left text-xs text-ink/50 bg-cream/60">
                  <tr>
                    <th className="px-5 py-3 font-medium">From</th>
                    <th className="px-5 py-3 font-medium">Topic</th>
                    <th className="px-5 py-3 font-medium">Message</th>
                    <th className="px-5 py-3 font-medium">Order</th>
                    <th className="px-5 py-3 font-medium">Received</th>
                    <th className="px-5 py-3 text-right font-medium">Reply</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand">
                  {visible.map((inquiry) => (
                    <tr
                      key={inquiry.inquiry_id}
                      className="align-top hover:bg-cream/50"
                    >
                      <td className="px-5 py-3.5">
                        <p className="font-medium">{inquiry.name}</p>
                        <p className="text-xs text-ink/50">{inquiry.email}</p>
                        {inquiry.account_email && (
                          <p className="mt-1 inline-flex rounded-full bg-moss-50 px-2 py-0.5 text-[10px] text-moss-700">
                            Registered user
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-3.5">
                        <TopicPill topic={inquiry.topic} />
                      </td>
                      <td className="px-5 py-3.5 max-w-md whitespace-pre-wrap text-ink/70">
                        {inquiry.message}
                      </td>
                      <td className="px-5 py-3.5 text-ink/60 whitespace-nowrap">
                        {inquiry.order_id ? `#${inquiry.order_id}` : '—'}
                      </td>
                      <td className="px-5 py-3.5 text-xs text-ink/60 whitespace-nowrap">
                        {formatDate(inquiry.created_at)}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <a
                          href={`mailto:${inquiry.email}?subject=Re: Plantify inquiry`}
                          className="inline-flex whitespace-nowrap rounded-full border border-sand px-3 py-1.5 text-xs text-ink/70 transition hover:border-moss-300 hover:text-ink"
                        >
                          Email
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:hidden divide-y divide-sand">
              {visible.map((inquiry) => (
                <article key={inquiry.inquiry_id} className="p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-medium">{inquiry.name}</p>
                      <p className="break-all text-xs text-ink/50">
                        {inquiry.email}
                      </p>
                    </div>
                    <TopicPill topic={inquiry.topic} />
                  </div>

                  <p className="mt-3 whitespace-pre-wrap text-sm text-ink/70">
                    {inquiry.message}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-sand/70 pt-3 text-xs text-ink/50">
                    <span>
                      {formatDate(inquiry.created_at)}
                      {inquiry.order_id ? ` · Order #${inquiry.order_id}` : ''}
                    </span>
                    <a
                      href={`mailto:${inquiry.email}?subject=Re: Plantify inquiry`}
                      className="rounded-full border border-sand px-3 py-1.5 text-ink/70"
                    >
                      Reply by email
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
