import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
  User,
} from 'lucide-react'
import kuLogo from '../../assets/ku-logo.jpg'

const INITIAL_CART_ITEMS = [
  {
    id: 'cart-1',
    title: 'Introduction to Algorithms (CLRS 4th Ed.)',
    category: 'Textbooks',
    condition: 'Like New',
    sellerName: 'Aarav S.',
    price: 1200,
    stock: 2,
    quantity: 1,
    imageUrl: '',
  },
  {
    id: 'cart-2',
    title: 'Casio fx-991EX ClassWiz Scientific Calculator',
    category: 'Electronics',
    condition: 'Like New',
    sellerName: 'Sujan M.',
    price: 1850,
    stock: 1,
    quantity: 1,
    imageUrl: '',
  },
  {
    id: 'cart-3',
    title: 'LED Desk Lamp with 3 Brightness Levels',
    category: 'Room Essentials',
    condition: 'Good',
    sellerName: 'Manish D.',
    price: 750,
    stock: 3,
    quantity: 2,
    imageUrl: '',
  },
  {
    id: 'cart-4',
    title: 'Engineering Physics & Calculus Handwritten Notes',
    category: 'Notes',
    condition: 'Good',
    sellerName: 'Prativa K.',
    price: 350,
    stock: 4,
    quantity: 1,
    imageUrl: '',
  },
]

function formatPrice(amount) {
  return `Rs. ${Number(amount || 0).toLocaleString('en-US')}`
}

function CartItemCard({ item, onUpdateQuantity, onRemove }) {
  const [imgFailed, setImgFailed] = useState(false)
  const lineSubtotal = item.price * item.quantity

  return (
    <article className="flex flex-col gap-4 rounded-md border border-[#262630] bg-[#0E0E13] p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        {/* Thumbnail */}
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[#262630] bg-[#16161D]">
          {item.imageUrl && !imgFailed ? (
            <img
              src={item.imageUrl}
              alt={item.title}
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <Package
              className="h-6 w-6 stroke-[1.5] text-[#9CA3AF]/70"
              aria-hidden="true"
            />
          )}
        </div>

        {/* Details */}
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#9CA3AF]">
            {item.category} · {item.condition}
          </p>
          <h2 className="mt-1 text-sm font-semibold leading-snug text-[#F3F4F6]">
            {item.title}
          </h2>
          <p className="mt-1 text-xs text-[#9CA3AF]">
            Seller: {item.sellerName} · {formatPrice(item.price)} each
          </p>

          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="mt-2.5 inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Remove</span>
          </button>
        </div>
      </div>

      {/* Quantity Stepper & Line Subtotal */}
      <div className="flex items-center justify-between gap-4 border-t border-[#262630] pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
        <span className="font-serif text-lg font-semibold text-[#60A5FA]">
          {formatPrice(lineSubtotal)}
        </span>

        <div
          className="inline-flex items-center rounded-md border border-[#262630] bg-[#16161D]"
          role="group"
          aria-label={`Quantity for ${item.title}`}
        >
          <button
            type="button"
            onClick={() => onUpdateQuantity(item.id, -1)}
            disabled={item.quantity <= 1}
            aria-label="Decrease quantity"
            className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#F3F4F6] transition-colors hover:bg-[#262630]/60 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="min-w-[2rem] text-center text-xs font-medium text-[#F3F4F6]">
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={() => onUpdateQuantity(item.id, 1)}
            disabled={item.quantity >= item.stock}
            aria-label="Increase quantity"
            className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#F3F4F6] transition-colors hover:bg-[#262630]/60 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Cart() {
  const [items, setItems] = useState(INITIAL_CART_ITEMS)
  const [checkoutNotice, setCheckoutNotice] = useState(false)

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  )

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  )

  const handleUpdateQuantity = (id, delta) => {
    setCheckoutNotice(false)
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item
        const nextQty = Math.min(item.stock, Math.max(1, item.quantity + delta))
        return { ...item, quantity: nextQty }
      })
    )
  }

  const handleRemoveItem = (id) => {
    setCheckoutNotice(false)
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleClearCart = () => {
    setCheckoutNotice(false)
    setItems([])
  }

  const handleRestoreSample = () => {
    setCheckoutNotice(false)
    setItems(INITIAL_CART_ITEMS)
  }

  const handleCheckout = () => {
    const payload = {
      items: items.map((item) => ({
        id: item.id,
        title: item.title,
        unitPrice: item.price,
        quantity: item.quantity,
        lineTotal: item.price * item.quantity,
      })),
      itemCount: totalCount,
      subtotal,
      pickupFee: 0,
      total: subtotal,
    }
    console.log('[Cart] Demo checkout payload:', payload)
    setCheckoutNotice(true)
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#080813] text-[#F3F4F6]">
      {/* Minimal Top Navbar */}
      <header className="sticky top-0 z-20 border-b border-[#262630] bg-[#0E0E13]">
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
              className="inline-flex h-9 items-center rounded-md border border-[#262630] bg-[#16161D] px-3 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-[#363644]"
            >
              Browse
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

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="border-b border-[#262630] pb-6">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#F3F4F6] sm:text-4xl">
            Your Cart
          </h1>
          <p className="mt-1.5 text-sm text-[#9CA3AF]">
            {totalCount > 0
              ? `${totalCount} ${totalCount === 1 ? 'item' : 'items'} ready for campus pickup`
              : 'No items currently in your cart'}
          </p>
        </div>

        {items.length === 0 ? (
          /* Empty State */
          <div className="mx-auto mt-10 max-w-md rounded-md border border-[#262630] bg-[#0E0E13] px-6 py-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md border border-[#262630] bg-[#16161D]">
              <ShoppingBag
                className="h-6 w-6 text-[#60A5FA]"
                aria-hidden="true"
              />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#F3F4F6]">
              Your cart is empty
            </h2>
            <p className="mt-1.5 text-sm text-[#9CA3AF]">
              Items you add from the marketplace will show up here.
            </p>
            <div className="mt-6 flex flex-col items-center gap-3">
              <Link
                to="/"
                className="inline-flex h-10 items-center justify-center rounded-md bg-[#3B82F6] px-5 text-sm font-medium text-white transition-colors hover:bg-[#60A5FA]"
              >
                Browse Marketplace
              </Link>
              <button
                type="button"
                onClick={handleRestoreSample}
                className="cursor-pointer text-xs font-medium text-[#60A5FA] hover:underline"
              >
                Restore sample items
              </button>
            </div>
          </div>
        ) : (
          /* 2-Column Desktop Layout */
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
            {/* Left Column: Cart Items List */}
            <section className="space-y-4 lg:col-span-2" aria-label="Cart items">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-[0.06em] text-[#9CA3AF]">
                  Items ({items.length})
                </span>
                <button
                  type="button"
                  onClick={handleClearCart}
                  className="cursor-pointer text-xs font-medium text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                >
                  Clear cart
                </button>
              </div>

              <div className="space-y-3">
                {items.map((item) => (
                  <CartItemCard
                    key={item.id}
                    item={item}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemoveItem}
                  />
                ))}
              </div>
            </section>

            {/* Right Column: Order Summary Card */}
            <aside className="rounded-md border border-[#262630] bg-[#0E0E13] p-5 lg:col-span-1">
              <h2 className="font-serif text-xl font-semibold text-[#F3F4F6]">
                Order Summary
              </h2>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-[#9CA3AF]">
                    Subtotal ({totalCount} {totalCount === 1 ? 'item' : 'items'})
                  </dt>
                  <dd className="font-medium text-[#F3F4F6]">
                    {formatPrice(subtotal)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#9CA3AF]">
                    Platform / Campus Pickup Fee
                  </dt>
                  <dd className="font-medium text-[#F3F4F6]">Free</dd>
                </div>
              </dl>

              <div className="my-4 h-px w-full bg-[#262630]" />

              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-[#F3F4F6]">Total</span>
                <span className="font-serif text-2xl font-semibold text-[#60A5FA]">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="mt-5 flex h-11 w-full cursor-pointer items-center justify-center rounded-md bg-[#3B82F6] px-4 text-sm font-medium text-white transition-colors hover:bg-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
              >
                Proceed to Checkout
              </button>

              {checkoutNotice && (
                <div
                  role="status"
                  className="mt-3 flex items-center gap-2 rounded-md border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-2 text-xs text-[#60A5FA]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Demo checkout logged to console</span>
                </div>
              )}

              <div className="mt-4 text-center">
                <Link
                  to="/"
                  className="text-xs font-medium text-[#9CA3AF] transition-colors hover:text-[#60A5FA]"
                >
                  Continue browsing
                </Link>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  )
}
