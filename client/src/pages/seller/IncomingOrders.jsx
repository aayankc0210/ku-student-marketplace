import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { formatPrice } from '../../utils/format'

const SAMPLE_ORDERS = [
  {
    id: '1001',
    buyer: 'Aarav Sharma',
    item: 'Introduction to Algorithms (CLRS 4th Ed.)',
    qty: 1,
    total: 1200,
    date: '26 Dec',
    status: 'Pending',
  },
  {
    id: '1002',
    buyer: 'Sneha KC',
    item: 'Electric Kettle (1.5L Stainless Steel)',
    qty: 2,
    total: 1900,
    date: '25 Dec',
    status: 'Pending',
  },
  {
    id: '1003',
    buyer: 'Bibek Thapa',
    item: 'Casio fx-991EX ClassWiz Calculator',
    qty: 1,
    total: 1850,
    date: '24 Dec',
    status: 'Accepted',
  },
]

const STATUS_STYLES = {
  Pending: 'border-[#FCD34D]/25 bg-[#FCD34D]/10 text-[#FCD34D]',
  Accepted: 'border-[#6EE7B7]/25 bg-[#6EE7B7]/10 text-[#6EE7B7]',
  Declined: 'border-red-400/25 bg-red-400/10 text-red-400',
}

export default function IncomingOrders({ orders: initial = SAMPLE_ORDERS }) {
  const [orders, setOrders] = useState(initial)

  const setStatus = (id, status) => {
    setOrders((list) =>
      list.map((order) => (order.id === id ? { ...order, status } : order))
    )
  }

  const pendingCount = orders.filter((o) => o.status === 'Pending').length
  const acceptedValue = orders
    .filter((o) => o.status === 'Accepted')
    .reduce((sum, o) => sum + o.total, 0)

  return (
    <section
      aria-label="Incoming orders"
      className="rounded-md border border-[#262630] bg-[#0E0E13] p-5"
    >
      <div className="flex flex-col justify-between gap-2 border-b border-[#262630] pb-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-serif text-xl font-semibold text-[#F3F4F6]">
            Incoming Orders
          </h2>
          <p className="mt-1 text-xs text-[#9CA3AF]">
            Review and respond to campus pickup requests from KU buyers.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#9CA3AF]">
          <span>
            Pending:{' '}
            <strong className="font-semibold text-[#FCD34D]">
              {pendingCount}
            </strong>
          </span>
          <span>
            Accepted:{' '}
            <strong className="font-semibold text-[#60A5FA]">
              {formatPrice(acceptedValue)}
            </strong>
          </span>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#262630] text-xs font-medium uppercase tracking-[0.06em] text-[#9CA3AF]">
              <th scope="col" className="px-3 py-2.5">
                Order
              </th>
              <th scope="col" className="px-3 py-2.5">
                Buyer
              </th>
              <th scope="col" className="px-3 py-2.5">
                Item
              </th>
              <th scope="col" className="px-3 py-2.5">
                Qty
              </th>
              <th scope="col" className="px-3 py-2.5">
                Total
              </th>
              <th scope="col" className="px-3 py-2.5">
                Date
              </th>
              <th scope="col" className="px-3 py-2.5">
                Status
              </th>
              <th scope="col" className="px-3 py-2.5 text-right">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#262630]">
            {orders.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-3 py-10 text-center text-sm text-[#9CA3AF]"
                >
                  No incoming orders yet.
                </td>
              </tr>
            ) : (
              orders.map((order) => {
                const initials = order.buyer
                  .split(' ')
                  .map((w) => w[0])
                  .join('')
                  .slice(0, 2)
                const badgeClass =
                  STATUS_STYLES[order.status] ||
                  'border-[#262630] bg-[#16161D] text-[#9CA3AF]'

                return (
                  <tr
                    key={order.id}
                    className="transition-colors hover:bg-[#14141B]"
                  >
                    <td className="px-3 py-3 font-mono text-xs text-[#9CA3AF]">
                      #{order.id}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/15 text-[11px] font-semibold text-[#60A5FA]"
                        >
                          {initials}
                        </span>
                        <span className="font-medium text-[#F3F4F6]">
                          {order.buyer}
                        </span>
                      </div>
                    </td>
                    <td className="max-w-[220px] truncate px-3 py-3 text-[#F3F4F6]">
                      {order.item}
                    </td>
                    <td className="px-3 py-3 text-[#9CA3AF] tabular-nums">
                      {order.qty}
                    </td>
                    <td className="px-3 py-3 font-medium text-[#60A5FA] tabular-nums">
                      {formatPrice(order.total)}
                    </td>
                    <td className="px-3 py-3 text-xs text-[#9CA3AF]">
                      {order.date}
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-block rounded border px-2 py-0.5 text-[11px] font-medium ${badgeClass}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right">
                      {order.status === 'Pending' ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setStatus(order.id, 'Accepted')}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-[#3B82F6] px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-[#2563EB]"
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Accept</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setStatus(order.id, 'Declined')}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#262630] bg-[#16161D] px-2.5 py-1 text-xs font-medium text-[#9CA3AF] transition-colors hover:border-[#363644] hover:text-[#F3F4F6]"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Decline</span>
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-[#9CA3AF]">—</span>
                      )}
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
