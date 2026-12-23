import { MapPin, ShieldCheck } from 'lucide-react'
import { formatPrice } from '../../utils/format'

export default function CartSummaryBox({
  itemCount = 0,
  subtotal = 0,
  deliveryFee = 0,
  deliveryLabel = 'Free - Campus Pickup',
  onPlaceOrder,
  isPlacingOrder = false,
}) {
  const isEmpty = itemCount <= 0
  const effectiveFee = isEmpty ? 0 : Math.max(0, Number(deliveryFee) || 0)
  const total = isEmpty ? 0 : Math.max(0, Number(subtotal) || 0) + effectiveFee
  const isDisabled = isEmpty || isPlacingOrder
  const itemLabel = itemCount === 1 ? '1 item' : `${itemCount} items`

  return (
    <aside
      aria-label="Order summary"
      className="rounded-md border border-[#262630] bg-[#0E0E13] p-5 lg:sticky lg:top-24"
    >
      <h2 className="font-serif text-xl font-semibold tracking-tight text-[#F3F4F6]">
        Cart Summary
      </h2>
      <p className="mt-1 text-xs text-[#9CA3AF]">
        Review your order details before confirming.
      </p>

      <dl className="mt-5 space-y-3 border-t border-[#262630] pt-4 text-sm">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-[#9CA3AF]">Subtotal ({itemLabel})</dt>
          <dd className="font-medium text-[#F3F4F6] tabular-nums">
            {formatPrice(subtotal)}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="text-[#9CA3AF]">Pickup / Delivery</dt>
          <dd
            className={
              effectiveFee === 0
                ? 'font-medium text-[#6EE7B7]'
                : 'font-medium text-[#F3F4F6] tabular-nums'
            }
          >
            {effectiveFee === 0 ? deliveryLabel : formatPrice(effectiveFee)}
          </dd>
        </div>

        <div className="flex items-baseline justify-between gap-3 border-t border-[#262630] pt-4">
          <dt className="text-sm font-semibold text-[#F3F4F6]">Total</dt>
          <dd className="font-serif text-2xl font-semibold text-[#60A5FA] tabular-nums">
            {formatPrice(total)}
          </dd>
        </div>
      </dl>

      <button
        type="button"
        onClick={onPlaceOrder}
        disabled={isDisabled}
        className="mt-5 flex h-11 w-full cursor-pointer items-center justify-center rounded-md bg-[#3B82F6] px-4 text-sm font-medium text-white transition-colors hover:bg-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-[#3B82F6]"
      >
        {isPlacingOrder ? 'Placing Order...' : 'Place Order'}
      </button>

      <div className="mt-4 space-y-2 border-t border-[#262630] pt-4 text-xs text-[#9CA3AF]">
        <p className="flex items-start gap-2">
          <MapPin
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6EE7B7]"
            aria-hidden="true"
          />
          <span>
            In-person handoff available at KU Dhulikhel campus. Pay directly on
            pickup.
          </span>
        </p>
        <p className="flex items-start gap-2">
          <ShieldCheck
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60A5FA]"
            aria-hidden="true"
          />
          <span>Verified KU student-to-student listing exchange.</span>
        </p>
      </div>
    </aside>
  )
}
