import { ArrowRight, CheckCircle2, MapPin, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatPrice } from '../../utils/format'

export default function OrderPlacedBanner({ order, onDismiss }) {
  if (!order) return null

  const itemLabel = order.itemCount === 1 ? '1 item' : `${order.itemCount} items`
  const deliveryText =
    order.deliveryFee === 0
      ? order.deliveryLabel || 'Free - Campus Pickup'
      : formatPrice(order.deliveryFee)

  return (
    <section
      role="status"
      aria-live="polite"
      className="animate-order-banner rounded-md border border-[#6EE7B7]/30 bg-[#0E0E13] p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#6EE7B7]/25 bg-[#6EE7B7]/10 text-[#6EE7B7]">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#F3F4F6]">
                Order Placed
              </h2>
              <span className="rounded border border-[#262630] bg-[#16161D] px-2.5 py-0.5 text-xs font-medium text-[#F3F4F6] tabular-nums">
                Ref: {order.orderId}
              </span>
            </div>

            <p className="mt-1.5 text-sm leading-relaxed text-[#9CA3AF]">
              Your request for{' '}
              <span className="font-medium text-[#F3F4F6]">{itemLabel}</span>{' '}
              has been submitted. Total payable:{' '}
              <span className="font-serif text-base font-semibold text-[#60A5FA] tabular-nums">
                {formatPrice(order.total)}
              </span>{' '}
              <span className="text-[#9CA3AF]">({deliveryText})</span>.
            </p>

            <p className="mt-2.5 flex items-center gap-1.5 text-xs text-[#6EE7B7]">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {order.pickupNote ||
                  'Campus Pickup at KU Dhulikhel — coordinate your handoff spot and time with the seller.'}
              </span>
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Link
                to="/"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-[#3B82F6] px-4 text-sm font-medium text-white transition-colors hover:bg-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
              >
                <span>Continue Browsing</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={onDismiss}
                className="inline-flex h-10 cursor-pointer items-center rounded-md border border-[#262630] bg-[#16161D] px-4 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-[#363644]"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss order confirmation"
          className="shrink-0 cursor-pointer rounded-md p-1 text-[#9CA3AF] transition-colors hover:bg-[#16161D] hover:text-[#F3F4F6]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
