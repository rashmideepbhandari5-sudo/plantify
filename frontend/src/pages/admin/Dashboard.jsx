import { Link } from 'react-router-dom';
import PageTitle from '../../components/PageTitle';

const stats = [
  {
    label: 'Revenue · last 7 days',
    value: '$4,812',
    note: '↑ 12% vs. previous week',
    noteClass: 'text-xs text-moss-700 mt-1',
    valueClass: 'font-display text-3xl mt-2',
  },
  {
    label: 'Orders to ship',
    value: '7',
    note: 'Pickup at 2:00pm',
    noteClass: 'text-xs text-ink/55 mt-1',
    valueClass: 'font-display text-3xl mt-2',
  },
  {
    label: 'Low stock',
    value: '3',
    note: 'Below 6 units',
    noteClass: 'text-xs text-ink/55 mt-1',
    valueClass: 'font-display text-3xl mt-2 text-clay',
  },
  {
    label: 'New customers',
    value: '18',
    note: 'This week',
    noteClass: 'text-xs text-ink/55 mt-1',
    valueClass: 'font-display text-3xl mt-2',
  },
];

const recentOrders = [
  {
    id: '#10851',
    customer: 'Priya Nair',
    items: 'Monstera, Aroid mix',
    total: '$57',
    toPack: true,
    checkId: 'd0',
  },
  {
    id: '#10850',
    customer: 'Tom Hale',
    items: 'ZZ Plant',
    total: '$42',
    toPack: true,
    checkId: 'd1',
  },
  {
    id: '#10849',
    customer: 'Lena Fischer',
    items: 'Calathea, Boston Fern, pot 6"',
    total: '$74',
    toPack: true,
    checkId: 'd2',
  },
  {
    id: '#10848',
    customer: 'Marcus Bell',
    items: 'Bird of Paradise',
    total: '$89',
    toPack: false,
  },
  {
    id: '#10847',
    customer: 'Sofia Reyes',
    items: 'Echeveria Trio ×2',
    total: '$38',
    toPack: true,
    checkId: 'd4',
  },
  {
    id: '#10846',
    customer: 'Dan Whitfield',
    items: 'Peace Lily',
    total: '$29',
    toPack: true,
    checkId: 'd5',
  },
];

const lowStock = [
  {
    name: 'Bird of Paradise',
    count: 4,
    barClass: 'w-[16%]',
    barColor: 'bg-clay',
    countClass: 'text-clay font-medium',
    image:
      'https://images.unsplash.com/photo-1598880940371-c756e015fea1?auto=format&fit=crop&w=100&q=60',
  },
  {
    name: 'Fiddle Leaf Fig',
    count: 6,
    barClass: 'w-[24%]',
    barColor: 'bg-clay',
    countClass: 'text-clay font-medium',
    image:
      'https://images.unsplash.com/photo-1597055181300-e3633a207519?auto=format&fit=crop&w=100&q=60',
  },
  {
    name: 'Calathea Orbifolia',
    count: 7,
    barClass: 'w-[28%]',
    barColor: 'bg-amber-500',
    countClass: 'font-medium',
    image:
      'https://images.unsplash.com/photo-1602923668104-8f9e03e77e62?auto=format&fit=crop&w=100&q=60',
  },
];

const salesByCategory = [
  { name: 'Tropical', percent: 42, barClass: 'w-[42%]', color: 'bg-moss-700' },
  {
    name: 'Pet friendly',
    percent: 23,
    barClass: 'w-[23%]',
    color: 'bg-moss-500',
  },
  { name: 'Low light', percent: 18, barClass: 'w-[18%]', color: 'bg-moss-400' },
  { name: 'Succulent', percent: 11, barClass: 'w-[11%]', color: 'bg-moss-300' },
  { name: 'Other', percent: 6, barClass: 'w-[6%]', color: 'bg-moss-200' },
];

export default function Dashboard() {
  return (
    <>
      <PageTitle title="Dashboard — Plantify staff" />

      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[.2em] text-moss-600 mb-1">
            Tuesday, 3 Nov
          </p>
          <h1 className="font-display text-3xl sm:text-4xl">Morning, Maya.</h1>
          <p className="text-ink/60 text-sm mt-1">
            Seven orders to pack before the 2pm pickup.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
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
              placeholder="Search orders, SKUs…"
              className="bg-white border border-sand rounded-full pl-9 pr-4 py-2.5 text-sm w-full sm:w-56 focus:outline-none focus:border-moss-500"
            />
          </div>
          <Link
            to="/admin/add-plant"
            className="bg-ink text-cream px-4 py-2.5 rounded-full text-sm whitespace-nowrap hover:bg-moss-800 text-center"
          >
            + Add plant
          </Link>
        </div>
      </header>

      <section className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white border border-sand rounded-2xl p-5"
          >
            <p className="text-xs text-ink/55">{stat.label}</p>
            <p className={stat.valueClass}>{stat.value}</p>
            <p className={stat.noteClass}>{stat.note}</p>
          </div>
        ))}
      </section>

      <div className="grid xl:grid-cols-3 gap-6">
        <section className="xl:col-span-2 bg-white border border-sand rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-sand">
            <h2 className="font-display text-xl">Recent orders</h2>
            <Link
              to="/admin/orders"
              className="text-xs underline underline-offset-4 text-ink/60 hover:text-ink"
            >
              All orders
            </Link>
          </div>
          <div className="relative overflow-x-auto">
            <table className="w-full text-sm min-w-[560px]">
              <thead className="text-left text-xs text-ink/50 bg-cream/60">
                <tr>
                  <th className="px-5 py-3 font-medium">Order</th>
                  <th className="px-5 py-3 font-medium">Customer</th>
                  <th className="px-5 py-3 font-medium">Items</th>
                  <th className="px-5 py-3 font-medium">Total</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-cream/50">
                    <td className="px-5 py-3.5 font-medium">{order.id}</td>
                    <td className="px-5 py-3.5">{order.customer}</td>
                    <td className="px-5 py-3.5 text-ink/70">{order.items}</td>
                    <td className="px-5 py-3.5">{order.total}</td>
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      {order.toPack ? (
                        <>
                          <input
                            type="checkbox"
                            id={order.checkId}
                            className="peer sr-only"
                          />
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
                            htmlFor={order.checkId}
                            className="peer-checked:hidden ml-2 text-xs border border-ink/15 hover:border-ink hover:bg-ink hover:text-cream px-2.5 py-1 rounded-full cursor-pointer whitespace-nowrap"
                          >
                            Mark delivered
                          </label>
                        </>
                      ) : (
                        <span className="text-xs bg-moss-100 text-moss-800 px-2 py-1 rounded-full">
                          Delivered
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="space-y-6">
          <section className="bg-white border border-sand rounded-2xl p-5">
            <h2 className="font-display text-xl mb-4">Running low</h2>
            <ul className="space-y-3 text-sm">
              {lowStock.map((item) => (
                <li key={item.name} className="flex items-center gap-3">
                  <img
                    className="w-10 h-10 rounded-lg object-cover"
                    src={item.image}
                    alt=""
                  />
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <div className="h-1 bg-sand rounded-full mt-1.5">
                      <div
                        className={`h-full ${item.barColor} rounded-full ${item.barClass}`}
                      ></div>
                    </div>
                  </div>
                  <span className={item.countClass}>{item.count}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white border border-sand rounded-2xl p-5">
            <h2 className="font-display text-xl mb-4">Sales by category</h2>
            <ul className="space-y-3 text-sm">
              {salesByCategory.map((category) => (
                <li key={category.name}>
                  <div className="flex justify-between mb-1">
                    <span>{category.name}</span>
                    <span className="text-ink/60">{category.percent}%</span>
                  </div>
                  <div className="h-2 bg-sand rounded-full">
                    <div
                      className={`h-full ${category.color} rounded-full ${category.barClass}`}
                    ></div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
