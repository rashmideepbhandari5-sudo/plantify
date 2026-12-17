import { useState } from 'react';
import PageTitle from '../../components/PageTitle';

const customers = [
  {
    name: 'Priya Nair',
    email: 'priya.n@example.com',
    avatar: 32,
    phone: '+977 9841 203 118',
    location: 'Seattle, WA',
    since: 'Mar 2024',
    orders: 6,
    spent: '$312',
    active: true,
  },
  {
    name: 'Tom Hale',
    email: 'tom.hale@example.com',
    avatar: 11,
    phone: '+977 9851 047 362',
    location: 'Boise, ID',
    since: 'Jun 2023',
    orders: 4,
    spent: '$158',
    active: true,
  },
  {
    name: 'Lena Fischer',
    email: 'lena.f@example.com',
    avatar: 47,
    phone: '+977 9803 561 927',
    location: 'Oakland, CA',
    since: 'Nov 2026',
    orders: 1,
    spent: '$74',
    active: true,
  },
  {
    name: 'Marcus Bell',
    email: 'mbell@example.com',
    avatar: 14,
    phone: '+977 9818 442 075',
    location: 'Denver, CO',
    since: 'Jan 2025',
    orders: 3,
    spent: '$211',
    active: true,
  },
  {
    name: 'Sofia Reyes',
    email: 'sofia.r@example.com',
    avatar: 68,
    phone: '+977 9860 719 234',
    location: 'Tacoma, WA',
    since: 'Oct 2026',
    orders: 1,
    spent: '$38',
    active: true,
  },
  {
    name: 'Dan Whitfield',
    email: 'dan.w@example.com',
    avatar: 5,
    phone: '+977 9845 338 601',
    location: 'Eugene, OR',
    since: 'Aug 2022',
    orders: 9,
    spent: '$402',
    active: true,
  },
  {
    name: 'Amara Osei',
    email: 'amara.o@example.com',
    avatar: 12,
    phone: '+977 9808 125 489',
    location: 'Spokane, WA',
    since: 'Feb 2024',
    orders: 2,
    spent: '$88',
    active: true,
  },
  {
    name: 'Chris Nguyen',
    email: 'chris.n@example.com',
    avatar: 33,
    phone: '+977 9823 674 910',
    location: 'Sacramento, CA',
    since: 'Sep 2026',
    orders: 1,
    spent: '$80',
    active: true,
  },
  {
    name: 'Ruth Adler',
    email: 'ruth.a@example.com',
    avatar: 56,
    phone: '+977 9856 290 147',
    location: 'Bend, OR',
    since: 'May 2021',
    orders: 14,
    spent: '$690',
    active: true,
  },
  {
    name: 'Ines Carvalho',
    email: 'ines.c@example.com',
    avatar: 20,
    phone: '+977 9812 983 356',
    location: 'Portland, OR',
    since: 'Dec 2023',
    orders: 0,
    spent: '$0',
    active: false,
  },
];

const tabs = ['All', 'Customers', 'Inactive'];

function StatusPill({ active }) {
  return active ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-moss-100 px-2.5 py-1 text-xs text-moss-800">
      <span className="h-1.5 w-1.5 rounded-full bg-moss-600" />
      Active
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-sand px-2.5 py-1 text-xs text-ink/50">
      <span className="h-1.5 w-1.5 rounded-full bg-ink/30" />
      Inactive
    </span>
  );
}

export default function Users() {
  const [customerList, setCustomerList] = useState(customers);
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('All');
  const [sortBy, setSortBy] = useState('Most recent');

  const totalCustomers = 2314 - (customers.length - customerList.length);
  const activeDelta = customerList.reduce((delta, customer) => {
    const original = customers.find((item) => item.email === customer.email);
    if (!original) return delta;
    if (original.active && !customer.active) return delta - 1;
    if (!original.active && customer.active) return delta + 1;
    return delta;
  }, 0);
  const removedInactive = customers.filter(
    (original) =>
      !original.active &&
      !customerList.some((customer) => customer.email === original.email),
  ).length;
  const inactiveTotal = 212 - activeDelta - removedInactive;

  const toggleActive = (email) => {
    setCustomerList((current) =>
      current.map((customer) =>
        customer.email === email
          ? { ...customer, active: !customer.active }
          : customer,
      ),
    );
  };

  const removeCustomer = (email) => {
    setCustomerList((current) =>
      current.filter((customer) => customer.email !== email),
    );
  };

  const normalized = query.trim().toLowerCase();
  let visible = customerList.filter((customer) => {
    const matchesQuery =
      !normalized ||
      [customer.name, customer.email, customer.phone, customer.location]
        .join(' ')
        .toLowerCase()
        .includes(normalized);
    const matchesTab =
      tab === 'All' ||
      (tab === 'Inactive' ? !customer.active : customer.active);
    return matchesQuery && matchesTab;
  });

  if (sortBy === 'Most orders') {
    visible = [...visible].sort((a, b) => b.orders - a.orders);
  } else if (sortBy === 'Highest spend') {
    visible = [...visible].sort(
      (a, b) =>
        Number(b.spent.replace(/[^0-9.]/g, '')) -
        Number(a.spent.replace(/[^0-9.]/g, '')),
    );
  } else if (sortBy === 'Name A–Z') {
    visible = [...visible].sort((a, b) => a.name.localeCompare(b.name));
  }

  return (
    <>
      <PageTitle title="Users — Plantify staff" />

      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[.2em] text-moss-600 mb-1">
            User management
          </p>
          <h1 className="font-display text-3xl sm:text-4xl">
            {totalCustomers.toLocaleString()} customers
          </h1>
          <p className="text-ink/60 text-sm mt-1">18 signed up this week.</p>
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
            placeholder="Name, email or phone…"
            className="w-full bg-white border border-sand rounded-full pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-moss-500 focus:ring-2 focus:ring-moss-100"
          />
        </div>
      </header>

      <section className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="rounded-2xl border border-sand bg-white p-5 shadow-[0_20px_50px_-44px_rgba(31,44,28,.45)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs text-ink/55">Total customers</p>
              <p className="font-display text-3xl mt-2">
                {totalCustomers.toLocaleString()}
              </p>
            </div>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-moss-50 text-moss-700">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5.5a3.5 3.5 0 0 1 0 6.8M17.5 20a6.5 6.5 0 0 0-3-5.4" />
              </svg>
            </span>
          </div>
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-moss-50 px-2.5 py-1 text-[11px] text-moss-700">
            <span className="h-1.5 w-1.5 rounded-full bg-moss-500" />
            18 joined this week
          </p>
        </div>

        <div className="rounded-2xl border border-sand bg-white p-5 shadow-[0_20px_50px_-44px_rgba(31,44,28,.45)]">
          <div className="flex items-start justify-between gap-3">
            <p className="text-xs text-ink/55">Top customer</p>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-amber-50 text-amber-600">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path d="m12 3 2.7 5.5 6 .9-4.35 4.2 1.03 6-5.38-2.85L6.62 19.6l1.03-6L3.3 9.4l6-.9L12 3Z" />
              </svg>
            </span>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <div className="relative shrink-0">
              <img
                className="w-10 h-10 rounded-full object-cover ring-2 ring-moss-100"
                src="https://i.pravatar.cc/64?img=56"
                alt=""
              />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-clay ring-2 ring-white" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-xl leading-tight truncate">
                Ruth Adler
              </p>
              <p className="text-xs text-ink/55">14 orders · $690</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-sand bg-white p-5 shadow-[0_20px_50px_-44px_rgba(31,44,28,.45)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs text-ink/55">Inactive accounts</p>
              <p className="font-display text-3xl mt-2">{inactiveTotal}</p>
            </div>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-clay/10 text-clay">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20a6.5 6.5 0 0 1 13 0M17 9h5" />
              </svg>
            </span>
          </div>
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-clay/10 px-2.5 py-1 text-[11px] text-clay">
            Needs a gentle nudge
          </p>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-2 mb-5 text-xs">
        {tabs.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setTab(option)}
            className={`whitespace-nowrap rounded-full px-3.5 py-2 transition ${
              tab === option
                ? 'bg-ink text-cream shadow-sm'
                : 'bg-white border border-sand text-ink/65 hover:border-moss-300 hover:text-ink'
            }`}
          >
            {option}
          </button>
        ))}
        <span className="flex w-full items-center gap-2 text-ink/60 sm:ml-auto sm:w-auto">
          <span className="shrink-0">Sort</span>
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="min-w-0 flex-1 sm:flex-none rounded-full border border-sand bg-white px-3 py-2 focus:outline-none focus:border-moss-500"
          >
            <option>Most recent</option>
            <option>Most orders</option>
            <option>Highest spend</option>
            <option>Name A–Z</option>
          </select>
        </span>
      </div>

      <section className="bg-white border border-sand rounded-2xl overflow-hidden shadow-[0_20px_50px_-46px_rgba(31,44,28,.45)]">
        {visible.length === 0 ? (
          <div className="px-6 py-16 text-center">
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
              No customers found.
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-ink/55">
              Try a different search or view all customers again.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setTab('All');
              }}
              className="mt-5 rounded-full bg-moss-800 px-5 py-2.5 text-sm text-cream transition hover:bg-ink"
            >
              Show all customers
            </button>
          </div>
        ) : (
          <>
            <div className="hidden xl:block overflow-x-auto">
              <table className="w-full text-sm min-w-[960px]">
                <thead className="text-left text-xs text-ink/50 bg-cream/60">
                  <tr>
                    <th className="px-4 py-3 font-medium">Customer</th>
                    <th className="px-4 py-3 font-medium">Phone</th>
                    <th className="px-4 py-3 font-medium">Location</th>
                    <th className="px-4 py-3 font-medium">Since</th>
                    <th className="px-4 py-3 font-medium">Orders</th>
                    <th className="px-4 py-3 font-medium">Spent</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand">
                  {visible.map((customer) => (
                    <tr
                      key={customer.email}
                      className="align-top hover:bg-cream/50"
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            className="w-9 h-9 rounded-full object-cover ring-2 ring-cream"
                            src={`https://i.pravatar.cc/64?img=${customer.avatar}`}
                            alt=""
                          />
                          <div className="min-w-0">
                            <p className="font-medium">{customer.name}</p>
                            <p className="text-xs text-ink/50">
                              {customer.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-ink/70 whitespace-nowrap">
                        {customer.phone}
                      </td>
                      <td className="px-4 py-3.5 text-ink/70">
                        {customer.location}
                      </td>
                      <td className="px-4 py-3.5 text-ink/60">
                        {customer.since}
                      </td>
                      <td className="px-4 py-3.5">{customer.orders}</td>
                      <td className="px-4 py-3.5 font-medium">
                        {customer.spent}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusPill active={customer.active} />
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleActive(customer.email)}
                            className={`rounded-full border px-2.5 py-1 text-[11px] transition ${
                              customer.active
                                ? 'border-sand bg-white text-ink/60 hover:border-moss-300 hover:text-ink'
                                : 'border-moss-200 bg-moss-50 text-moss-700 hover:bg-moss-100'
                            }`}
                          >
                            {customer.active ? 'Disable' : 'Enable'}
                          </button>
                          <button
                            type="button"
                            title="Remove customer"
                            onClick={() => removeCustomer(customer.email)}
                            className="rounded-full border border-clay/20 bg-clay/5 px-2.5 py-1 text-[11px] font-medium text-clay transition hover:border-clay hover:bg-clay hover:text-white"
                          >
                            Remove
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="xl:hidden divide-y divide-sand">
              {visible.map((customer) => (
                <article key={customer.email} className="p-4">
                  <div className="flex items-start gap-3">
                    <img
                      className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-cream"
                      src={`https://i.pravatar.cc/64?img=${customer.avatar}`}
                      alt=""
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-medium">{customer.name}</p>
                          <p className="break-all text-xs text-ink/50">
                            {customer.email}
                          </p>
                        </div>
                        <StatusPill active={customer.active} />
                      </div>

                      <div className="mt-3 space-y-1.5 text-xs text-ink/55">
                        <p className="flex items-center gap-2">
                          <svg
                            className="h-3.5 w-3.5 shrink-0 text-moss-600"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            viewBox="0 0 24 24"
                          >
                            <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
                          </svg>
                          {customer.phone}
                        </p>
                        <p className="flex items-center gap-2">
                          <svg
                            className="h-3.5 w-3.5 shrink-0 text-moss-600"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                          {customer.location} · Since {customer.since}
                        </p>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-cream/60 p-2.5 text-center">
                        <div>
                          <p className="text-[10px] uppercase tracking-wide text-ink/40">
                            Orders
                          </p>
                          <p className="mt-0.5 text-sm font-medium">
                            {customer.orders}
                          </p>
                        </div>
                        <div className="border-l border-sand">
                          <p className="text-[10px] uppercase tracking-wide text-ink/40">
                            Spent
                          </p>
                          <p className="mt-0.5 text-sm font-medium">
                            {customer.spent}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleActive(customer.email)}
                          className={`rounded-full border px-3 py-1.5 text-xs transition ${
                            customer.active
                              ? 'border-sand bg-white text-ink/65 hover:border-moss-300 hover:text-ink'
                              : 'border-moss-200 bg-moss-50 text-moss-700 hover:bg-moss-100'
                          }`}
                        >
                          {customer.active ? 'Disable' : 'Enable'}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeCustomer(customer.email)}
                          className="rounded-full border border-clay/20 bg-clay/5 px-3 py-1.5 text-xs font-medium text-clay transition hover:border-clay hover:bg-clay hover:text-white"
                        >
                          Remove customer
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex flex-col gap-3 border-t border-sand px-4 py-3 text-xs text-ink/50 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <span>
                1–{visible.length} of{' '}
                {Math.max(visible.length, totalCustomers).toLocaleString()}
              </span>
              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  className="w-8 h-8 rounded-full bg-ink text-cream"
                >
                  1
                </button>
                <button
                  type="button"
                  className="w-8 h-8 rounded-full hover:bg-sand"
                >
                  2
                </button>
                <button
                  type="button"
                  className="w-8 h-8 rounded-full hover:bg-sand"
                >
                  3
                </button>
                <button
                  type="button"
                  className="px-3 h-8 rounded-full hover:bg-sand"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </>
  );
}
