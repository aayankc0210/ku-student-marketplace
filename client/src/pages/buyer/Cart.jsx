import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Minus,
  Package,
  Plus,
  ShoppingCart,
  Trash2,
  User,
} from 'lucide-react'
import kuLogo from '../../assets/ku-logo.jpg'
import CartSummaryBox from '../../components/cart/CartSummaryBox'
import OrderPlacedBanner from '../../components/cart/OrderPlacedBanner'
import { formatPrice } from '../../utils/format'

const SAMPLE_CART_ITEMS = [
  {
    _id: 'sample-1',
    title: 'Introduction to Algorithms (CLRS 4th Ed.)',
    price: 1200,
    category: 'Textbooks',
    condition: 'Like New',
    imageUrl: '',
    stock: 2,
    quantity: 1,
    sellerName: 'Aarav S.',
  },
  {
    _id: 'sample-2',
    title: 'Engineering Physics & Calculus Handwritten Notes',
    price: 350,
    category: 'Notes',
    condition: 'Good',
    imageUrl: '',
    stock: 3,
    quantity: 2,
    sellerName: 'Prativa K.',
  },
  {
    _id: 'sample-4',
    title: 'Casio fx-991EX ClassWiz Scientific Calculator',
    price: 1850,
    category: 'Electronics',
    condition: 'Like New',
    imageUrl: '',
    stock: 1,
    quantity: 1,
    sellerName: 'Sujan M.',
  },
]

const CONDITION_STYLES = {
  New: 'border-[#6EE7B7]/25 bg-[#6EE7B7]/10 text-[#6EE7B7]',
  'Like New': 'border-[#6EE7B7]/25 bg-[#6EE7B7]/10 text-[#6EE7B7]',
  Good: 'border-[#FCD34D]/25 bg-[#FCD34D]/10 text-[#FCD34D]',
  Fair: 'border-[#94A3B8]/25 bg-[#94A3B8]/10 text-[#94A3B8]',
}

const DELIVERY_FEE = 0
const DELIVERY_LABEL = 'Free - Campus Pickup'

function generateOrderReference() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 6; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)]
  }
  return `KU-${code}`
}

function CartItemCard({ item, onQuantityChange, onRemove }) {
  const [imgFailed, setImgFailed] = useState(false)
  const conditionClass =
    CONDITION_STYLES[item.condition] ||
    'border-[#262630] bg-[#16161D] text-[#9CA3AF]'
  const maxStock = item.stock || 1
  const lineTotal = item.price * item.quantity

  return (
    <article className="flex flex-col gap-4 rounded-md border border-[#262630] bg-[#0E0E13] p-4 transition-colors hover:border-[#363644] sm:flex-row sm:items-center">
      <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-md border border-[#262630] bg-[#16161D] sm:w-28">
        {item.imageUrl && !imgFailed ? (
          <img
            src={item.imageUrl}
            alt={item.title}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#9CA3AF]/70">
            <Package className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
            <span className="text-[10px] font-medium uppercase tracking-[0.06em]">
              {item.category}
            </span>
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#9CA3AF]">
                {item.category}
              </span>
              <span
                className={`rounded border px-2 py-0.5 text-[11px] font-medium ${conditionClass}`}
              >
                {item.condition}
              </span>
            </div>
            <h3 className="mt-1.5 text-sm font-semibold leading-snug text-[#F3F4F6]">
              {item.title}
            </h3>
            {item.sellerName && (
              <p className="mt-1 text-xs text-[#9CA3AF]">
                Sold by {item.sellerName}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => onRemove(item._id)}
            aria-label={`Remove ${item.title} from cart`}
            className="shrink-0 cursor-pointer rounded-md p-1.5 text-[#9CA3AF] transition-colors hover:bg-[#16161D] hover:text-[#F3F4F6]"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#262630] pt-3">
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center rounded-md border border-[#262630] bg-[#16161D]">
              <button
                type="button"
                onClick={() => onQuantityChange(item._id, item.quantity - 1)}
                disabled={item.quantity <= 1}
                aria-label={`Decrease quantity for ${item.title}`}
                className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#9CA3AF] transition-colors hover:text-[#F3F4F6] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="min-w-8 text-center text-sm font-medium text-[#F3F4F6] tabular-nums">
                {item.quantity}
              </span>
              <button
                type="button"
                onClick={() => onQuantityChange(item._id, item.quantity + 1)}
                disabled={item.quantity >= maxStock}
                aria-label={`Increase quantity for ${item.title}`}
                className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#9CA3AF] transition-colors hover:text-[#F3F4F6] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <span className="text-xs text-[#9CA3AF]">
              {formatPrice(item.price)} each
            </span>
          </div>

          <span className="font-serif text-lg font-semibold text-[#60A5FA] tabular-nums">
            {formatPrice(lineTotal)}
          </span>
        </div>
      </div>
    </article>
  )
}

export default function Cart() {
  const [cartItems, setCartItems] = useState(SAMPLE_CART_ITEMS)
  const [placedOrder, setPlacedOrder] = useState(null)

  const { itemCount, subtotal } = useMemo(() => {
    return cartItems.reduce(
      (acc, item) => ({
        itemCount: acc.itemCount + item.quantity,
        subtotal: acc.subtotal + item.price * item.quantity,
      }),
      { itemCount: 0, subtotal: 0 },
    )
  }, [cartItems])

  const handleQuantityChange = (itemId, nextQuantity) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item._id !== itemId) return item
        const maxStock = item.stock || 1
        const clamped = Math.min(Math.max(1, nextQuantity), maxStock)
        return { ...item, quantity: clamped }
      }),
    )
  }

  const handleRemoveItem = (itemId) => {
    setCartItems((prev) => prev.filter((item) => item._id !== itemId))
  }

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) return

    const orderTotal = subtotal + DELIVERY_FEE
    setPlacedOrder({
      orderId: generateOrderReference(),
      itemCount,
      subtotal,
      deliveryFee: DELIVERY_FEE,
      deliveryLabel: DELIVERY_LABEL,
      total: orderTotal,
      pickupNote:
        'Campus Pickup at KU Dhulikhel — meet the seller on campus and pay on pickup.',
    })
    setCartItems([])
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDismissBanner = () => {
    setPlacedOrder(null)
  }

  const handleRestoreSampleItems = () => {
    setPlacedOrder(null)
    setCartItems(SAMPLE_CART_ITEMS)
  }

  return (
    <div className="min-h-screen bg-[#080813] text-[#F3F4F6]">
      {/* Top Navbar (matching Home) */}
      <header className="sticky top-0 z-20 border-b border-[#262630] bg-[#0E0E13]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src={kuLogo}
              alt="Kathmandu University logo"
              className="h-8 w-8 rounded-full border border-[#262630] object-cover"
            />
            <span className="font-serif text-lg font-semibold tracking-tight text-[#F3F4F6]">
              KU Marketplace
            </span>
          </Link>

          <nav className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#262630] bg-[#16161D] px-3 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-[#363644]"
            >
              <ArrowLeft className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
              <span>Marketplace</span>
            </Link>
            <Link
              to="/login"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#3B82F6] px-3.5 text-sm font-medium text-white transition-colors hover:bg-[#60A5FA]"
            >
              <User className="h-4 w-4" aria-hidden="true" />
              <span>Sign In</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-2 border-b border-[#262630] pb-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#F3F4F6] sm:text-4xl">
              Your Cart
            </h1>
            <p className="mt-1.5 text-sm text-[#9CA3AF]">
              Review your selected campus items and place your order.
            </p>
          </div>
          {cartItems.length > 0 && (
            <p className="text-xs text-[#9CA3AF]">Showing sample cart items</p>
          )}
        </div>

        {/* Order Placed Confirmation Banner */}
        {placedOrder && (
          <div className="mt-6">
            <OrderPlacedBanner
              order={placedOrder}
              onDismiss={handleDismissBanner}
            />
          </div>
        )}

        {/* Cart Content or Empty State */}
        {cartItems.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <section
              aria-label="Cart items"
              className="space-y-4 lg:col-span-8"
            >
              {cartItems.map((item) => (
                <CartItemCard
                  key={item._id}
                  item={item}
                  onQuantityChange={handleQuantityChange}
                  onRemove={handleRemoveItem}
                />
              ))}
            </section>

            <div className="lg:col-span-4">
              <CartSummaryBox
                itemCount={itemCount}
                subtotal={subtotal}
                deliveryFee={DELIVERY_FEE}
                deliveryLabel={DELIVERY_LABEL}
                onPlaceOrder={handlePlaceOrder}
              />
            </div>
          </div>
        ) : (
          !placedOrder && (
            <div className="mt-10 flex flex-col items-center justify-center rounded-md border border-[#262630] bg-[#0E0E13] px-6 py-14 text-center">
              <ShoppingCart
                className="h-8 w-8 stroke-[1.5] text-[#60A5FA]"
                aria-hidden="true"
              />
              <h2 className="mt-3 font-serif text-xl font-semibold text-[#F3F4F6]">
                Your cart is empty
              </h2>
              <p className="mt-1 max-w-sm text-sm text-[#9CA3AF]">
                Browse textbooks, hostel essentials, and electronics listed by
                fellow KU students.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <Link
                  to="/"
                  className="inline-flex h-10 items-center rounded-md bg-[#3B82F6] px-4 text-sm font-medium text-white transition-colors hover:bg-[#60A5FA]"
                >
                  Browse Marketplace
                </Link>
                <button
                  type="button"
                  onClick={handleRestoreSampleItems}
                  className="inline-flex h-10 cursor-pointer items-center rounded-md border border-[#262630] bg-[#16161D] px-4 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-[#363644]"
                >
                  Load sample items
                </button>
              </div>
            </div>
          )
        )}
      </main>
    </div>
  )
}
