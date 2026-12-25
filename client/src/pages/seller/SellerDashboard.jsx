import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Package,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Store,
} from 'lucide-react'
import kuLogo from '../../assets/ku-logo.jpg'
import ProfileDropdown from '../../components/common/ProfileDropdown'
import { formatPrice } from '../../utils/format'
import {
  getStoredUser,
  isSeller,
  registerAsSeller,
  subscribeToUserState,
  toggleView,
} from '../../utils/sellerHelper'

const SELLER_STATS = [
  { label: 'Active Listings', value: '0', icon: Package },
  { label: 'Pending Pickups', value: '0', icon: ShoppingBag },
  { label: 'Total Earnings', value: formatPrice(0), icon: Store },
]

export default function SellerDashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(() => getStoredUser())
  const userIsSeller = isSeller(user)

  useEffect(() => {
    return subscribeToUserState(() => {
      setUser(getStoredUser())
    })
  }, [])

  const handleBecomeSeller = () => {
    const updated = registerAsSeller(user)
    setUser(updated)
  }

  const handleSwitchToBuyer = () => {
    toggleView('seller', navigate)
  }

  return (
    <div className="min-h-screen bg-[#080813] text-[#F3F4F6]">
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
              to="/cart"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#262630] bg-[#16161D] px-3 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-[#363644]"
            >
              <ShoppingCart
                className="h-4 w-4 text-[#60A5FA]"
                aria-hidden="true"
              />
              <span>Cart</span>
            </Link>
            <ProfileDropdown />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#262630] pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#F3F4F6] sm:text-4xl">
                Seller Dashboard
              </h1>
              {userIsSeller && (
                <span className="rounded border border-[#6EE7B7]/25 bg-[#6EE7B7]/10 px-2 py-0.5 text-xs font-medium text-[#6EE7B7]">
                  Seller View
                </span>
              )}
            </div>
            <p className="mt-1.5 text-sm text-[#9CA3AF]">
              Manage your KU campus listings and student pickup requests.
            </p>
          </div>

          {userIsSeller && (
            <button
              type="button"
              onClick={handleSwitchToBuyer}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 self-start rounded-md border border-[#262630] bg-[#16161D] px-3.5 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-[#363644] sm:self-auto"
            >
              <ShoppingBag
                className="h-4 w-4 text-[#60A5FA]"
                aria-hidden="true"
              />
              <span>Switch to Buyer View</span>
            </button>
          )}
        </div>

        {!userIsSeller ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-md border border-[#262630] bg-[#0E0E13] px-6 py-14 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[#3B82F6]/25 bg-[#3B82F6]/10 text-[#60A5FA]">
              <Store className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#F3F4F6]">
              Start selling on KU Marketplace
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-[#9CA3AF]">
              Register as a seller to list textbooks, electronics, and hostel
              essentials for fellow students in Dhulikhel.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleBecomeSeller}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md bg-[#3B82F6] px-4 text-sm font-medium text-white transition-colors hover:bg-[#60A5FA]"
              >
                <Store className="h-4 w-4" aria-hidden="true" />
                <span>Become a Seller</span>
              </button>
              <Link
                to="/"
                className="inline-flex h-10 items-center rounded-md border border-[#262630] bg-[#16161D] px-4 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-[#363644]"
              >
                Back to Marketplace
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {SELLER_STATS.map((stat) => {
                const StatIcon = stat.icon
                return (
                  <div
                    key={stat.label}
                    className="rounded-md border border-[#262630] bg-[#0E0E13] p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium uppercase tracking-[0.06em] text-[#9CA3AF]">
                        {stat.label}
                      </span>
                      <StatIcon
                        className="h-4 w-4 text-[#60A5FA]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-3 font-serif text-3xl font-semibold text-[#F3F4F6] tabular-nums">
                      {stat.value}
                    </p>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 flex flex-col items-center justify-center rounded-md border border-[#262630] bg-[#0E0E13] px-6 py-14 text-center">
              <Package
                className="h-8 w-8 stroke-[1.5] text-[#6EE7B7]"
                aria-hidden="true"
              />
              <h2 className="mt-3 font-serif text-xl font-semibold text-[#F3F4F6]">
                No seller listings yet
              </h2>
              <p className="mt-1 max-w-sm text-sm text-[#9CA3AF]">
                This seller workspace placeholder is ready for listing creation
                and order management features.
              </p>
              <button
                type="button"
                disabled
                className="mt-5 inline-flex h-10 cursor-not-allowed items-center gap-1.5 rounded-md bg-[#3B82F6] px-4 text-sm font-medium text-white opacity-60"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Create Listing (Coming Soon)</span>
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
