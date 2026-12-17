import PageTitle from '../../components/PageTitle';

const orders = [
  {
    id: '#10851',
    name: 'Priya Nair',
    email: 'priya.n@example.com',
    phone: '+977 9841 203 118',
    city: 'Seattle, WA',
    items: 'Monstera, Aroid mix',
    total: '$57',
    date: '3 November 2026',
    toPack: true,
  },
  {
    id: '#10850',
    name: 'Tom Hale',
    email: 'tom.hale@example.com',
    phone: '+977 9851 047 362',
    city: 'Boise, ID',
    items: 'ZZ Plant',
    total: '$42',
    date: '3 November 2026',
    toPack: true,
  },
  {
    id: '#10849',
    name: 'Lena Fischer',
    email: 'lena.f@example.com',
    phone: '+977 9803 561 927',
    city: 'Oakland, CA',
    items: 'Calathea, Boston Fern, pot 6"',
    total: '$74',
    date: '2 November 2026',
    toPack: true,
  },
  {
    id: '#10848',
    name: 'Marcus Bell',
    email: 'mbell@example.com',
    phone: '+977 9818 442 075',
    city: 'Denver, CO',
    items: 'Bird of Paradise',
    total: '$89',
    date: '2 November 2026',
    toPack: false,
  },
  {
    id: '#10847',
    name: 'Sofia Reyes',
    email: 'sofia.r@example.com',
    phone: '+977 9860 719 234',
    city: 'Tacoma, WA',
    items: 'Echeveria Trio ×2',
    total: '$38',
    date: '1 November 2026',
    toPack: true,
  },
  {
    id: '#10846',
    name: 'Dan Whitfield',
    email: 'dan.w@example.com',
    phone: '+977 9845 338 601',
    city: 'Eugene, OR',
    items: 'Peace Lily',
    total: '$29',
    date: '31 October 2026',
    toPack: true,
  },
  {
    id: '#10845',
    name: 'Amara Osei',
    email: 'amara.o@example.com',
    phone: '+977 9808 125 489',
    city: 'Spokane, WA',
    items: 'Snake Plant, Pothos',
    total: '$44',
    date: '30 October 2026',
    toPack: true,
  },
  {
    id: '#10844',
    name: 'Chris Nguyen',
    email: 'chris.n@example.com',
    phone: '+977 9823 674 910',
    city: 'Sacramento, CA',
    items: 'Fiddle Leaf Fig',
    total: '$80',
    date: '29 October 2026',
    toPack: true,
  },
  {
    id: '#10843',
    name: 'Ruth Adler',
    email: 'ruth.a@example.com',
    phone: '+977 9856 290 147',
    city: 'Bend, OR',
    items: 'Hoya Carnosa',
    total: '$35',
    date: '29 October 2026',
    toPack: false,
  },
  {
    id: '#10842',
    name: 'Tom Hale',
    email: 'tom.hale@example.com',
    phone: '+977 9851 047 362',
    city: 'Boise, ID',
    items: 'Snake Plant',
    total: '$34',
    date: '27 October 2026',
    toPack: false,
  },
  {
    id: '#10841',
    name: 'Ines Carvalho',
    email: 'ines.c@example.com',
    phone: '+977 9812 983 356',
    city: 'Portland, OR',
    items: 'Anthurium, mister',
    total: '$54',
    date: '26 October 2026',
    toPack: false,
  },
  {
    id: '#10840',
    name: 'Jae Park',
    email: 'jae.p@example.com',
    phone: '+977 9840 552 781',
    city: 'Salt Lake City, UT',
    items: 'Parlour Palm ×2',
    total: '$62',
    date: '25 October 2026',
    toPack: false,
  },
];

function OrderStatus({ order, index, idPrefix }) {
  if (!order.toPack) {
    return (
      <span className="text-xs bg-moss-100 text-moss-800 px-2 py-1 rounded-full">
        Delivered
      </span>
    );
  }

  const inputId = `${idPrefix}-order-d${index}`;

  return (
    <>
      <input type="checkbox" id={inputId} className="peer sr-only" />
      <span className="peer-checked:hidden">
        <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded-full">
          To pack
        </span>
      </span>
      <span className="hidden peer-checked:inline">
        <span className="text-xs bg-moss-100 text-moss-800 px-2 py-1 rounded-full">
          Delivered
        </span>
      </span>
      <label
        htmlFor={inputId}
        className="peer-checked:hidden ml-2 text-xs border border-ink/15 hover:border-ink hover:bg-ink hover:text-cream px-2.5 py-1 rounded-full cursor-pointer whitespace-nowrap"
      >
        Mark delivered
      </label>
    </>
  );
}

export default function Orders() {
  return (
    <>
      <PageTitle title="Orders — Plantify staff" />

      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[.2em] text-moss-600 mb-1">
            Orders
          </p>
          <h1 className="font-display text-3xl sm:text-4xl">128 orders</h1>
          <p className="text-ink/60 text-sm mt-1">
            7 waiting to be packed. Carrier pickup is at 2:00pm.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-auto">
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
              placeholder="Order #, name, email…"
              className="w-full sm:w-56 bg-white border border-sand rounded-full pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-moss-500"
            />
          </div>
          <button
            type="button"
            className="w-full sm:w-auto whitespace-nowrap border border-ink/15 bg-white px-4 py-2.5 rounded-full text-sm hover:border-ink"
          >
            Export CSV
          </button>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-2 mb-5 text-xs">
        <button
          type="button"
          className="whitespace-nowrap px-3.5 py-2 rounded-full bg-ink text-cream"
        >
          All <span className="opacity-60 ml-1">128</span>
        </button>
        <button
          type="button"
          className="whitespace-nowrap px-3.5 py-2 rounded-full bg-white border border-sand hover:border-ink"
        >
          To pack <span className="text-ink/50 ml-1">7</span>
        </button>
        <button
          type="button"
          className="whitespace-nowrap px-3.5 py-2 rounded-full bg-white border border-sand hover:border-ink"
        >
          Delivered <span className="text-ink/50 ml-1">121</span>
        </button>
        <span className="flex w-full items-center gap-2 text-ink/60 sm:ml-auto sm:w-auto">
          <span className="shrink-0">Date</span>
          <select
            className="min-w-0 flex-1 sm:flex-none bg-white border border-sand rounded-full px-3 py-2 focus:outline-none"
            defaultValue="Last 30 days"
          >
            <option>Last 30 days</option>
            <option>Last 7 days</option>
            <option>This year</option>
          </select>
        </span>
      </div>

      <section className="bg-white border border-sand rounded-2xl overflow-hidden">
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-sm min-w-[760px]">
            <thead className="text-left text-xs text-ink/50 bg-cream/60">
              <tr>
                <th className="px-5 py-3 w-10">
                  <input type="checkbox" className="accent-moss-600" />
                </th>
                <th className="px-5 py-3 font-medium">Order</th>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Items</th>
                <th className="px-5 py-3 font-medium">Total</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand">
              {orders.map((order, index) => (
                <tr key={order.id} className="hover:bg-cream/50">
                  <td className="px-5 py-3.5">
                    <input type="checkbox" className="accent-moss-600" />
                  </td>
                  <td className="px-5 py-3.5 font-medium">{order.id}</td>
                  <td className="px-5 py-3.5">
                    <p className="font-medium">{order.name}</p>
                    <p className="text-xs text-ink/50">{order.email}</p>
                    <p className="text-xs text-ink/50 whitespace-nowrap">
                      {order.phone}
                    </p>
                    <p className="mt-0.5 text-xs text-ink/40">{order.city}</p>
                  </td>
                  <td className="px-5 py-3.5 text-ink/70">{order.items}</td>
                  <td className="px-5 py-3.5">{order.total}</td>
                  <td className="px-5 py-3.5 text-xs text-ink/60 whitespace-nowrap">
                    {order.date}
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    <OrderStatus
                      order={order}
                      index={index}
                      idPrefix="desktop"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:hidden divide-y divide-sand">
          {orders.map((order, index) => (
            <article key={order.id} className="p-4">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  aria-label={`Select order ${order.id}`}
                  className="mt-1 accent-moss-600"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-medium">{order.id}</p>
                    <p className="font-medium">{order.total}</p>
                  </div>
                  <p className="mt-1 text-sm font-medium">{order.name}</p>
                  <p className="break-all text-xs text-ink/50">{order.email}</p>
                  <p className="text-xs text-ink/50">{order.phone}</p>
                  <p className="mt-0.5 text-xs text-ink/40">{order.city}</p>
                  <p className="mt-3 text-sm text-ink/70">{order.items}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-sand/70 pt-3">
                    <span className="text-xs text-ink/50">{order.date}</span>
                    <div className="flex flex-wrap items-center gap-y-2">
                      <OrderStatus
                        order={order}
                        index={index}
                        idPrefix="mobile"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="px-4 sm:px-5 py-3 border-t border-sand text-xs text-ink/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span>1–12 of 128</span>
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              className="w-8 h-8 rounded-full bg-ink text-cream"
            >
              1
            </button>
            <button type="button" className="w-8 h-8 rounded-full hover:bg-sand">
              2
            </button>
            <button type="button" className="w-8 h-8 rounded-full hover:bg-sand">
              3
            </button>
            <button type="button" className="px-3 h-8 rounded-full hover:bg-sand">
              Next
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
