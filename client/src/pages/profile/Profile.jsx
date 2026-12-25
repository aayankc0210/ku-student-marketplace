import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ShoppingBag,
  ShoppingCart,
  Store,
  User,
} from 'lucide-react'
import kuLogo from '../../assets/ku-logo.jpg'
import ProfileDropdown from '../../components/common/ProfileDropdown'
import {
  getActiveView,
  getStoredUser,
  isSeller,
  registerAsSeller,
  subscribeToUserState,
  toggleView,
} from '../../utils/sellerHelper'

export default function Profile() {
  const navigate = useNavigate()
  const [user, setUser] = useState(() => getStoredUser())
  const [activeView, setActiveView] = useState(() => getActiveView())

  useEffect(() => {
    return subscribeToUserState(() => {
      setUser(getStoredUser())
      setActiveView(getActiveView())
    })
  }, [])

  const userIsSeller = isSeller(user)
  const inSellerView = userIsSeller && activeView === 'seller'
  const displayName = user?.name || user?.fullName || 'KU Student'
  const displayEmail = user?.email || 'student@ku.edu.np'

  const handleSellerAction = () => {
    if (!userIsSeller) {
      const updated = registerAsSeller(user)
      setUser(updated)
      setActiveView('seller')
      navigate('/seller')
      return
    }
    const { view } = toggleView(activeView, navigate)
    setActiveView(view)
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
              to="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#262630] bg-[#16161D] px-3 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-[#363644]"
            >
              <ArrowLeft className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
              <span>Marketplace</span>
            </Link>
            <ProfileDropdown />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="border-b border-[#262630] pb-6">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#F3F4F6] sm:text-4xl">
            My Profile
          </h1>
          <p className="mt-1.5 text-sm text-[#9CA3AF]">
            Account details and marketplace view preferences.
          </p>
        </div>

        <section className="mt-6 rounded-md border border-[#262630] bg-[#0E0E13] p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#262630] bg-[#16161D] text-[#60A5FA]">
                <User className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-[#F3F4F6]">
                  {displayName}
                </h2>
                <p className="text-sm text-[#9CA3AF]">{displayEmail}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded border px-2 py-0.5 text-xs font-medium ${
                  userIsSeller
                    ? 'border-[#6EE7B7]/25 bg-[#6EE7B7]/10 text-[#6EE7B7]'
                    : 'border-[#262630] bg-[#16161D] text-[#9CA3AF]'
                }`}
              >
                {userIsSeller ? 'Seller Enabled' : 'Buyer Account'}
              </span>
              <span className="rounded border border-[#262630] bg-[#16161D] px-2 py-0.5 text-xs font-medium text-[#9CA3AF]">
                {inSellerView ? 'Seller View' : 'Buyer View'}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#262630] pt-5">
            <button
              type="button"
              onClick={handleSellerAction}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md bg-[#3B82F6] px-4 text-sm font-medium text-white transition-colors hover:bg-[#60A5FA]"
            >
              {!userIsSeller ? (
                <>
                  <Store className="h-4 w-4" aria-hidden="true" />
                  <span>Become a Seller</span>
                </>
              ) : inSellerView ? (
                <>
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>Switch to Buyer View</span>
                </>
              ) : (
                <>
                  <Store className="h-4 w-4" aria-hidden="true" />
                  <span>Switch to Seller View</span>
                </>
              )}
            </button>

            <Link
              to="/cart"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#262630] bg-[#16161D] px-4 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-[#363644]"
            >
              <ShoppingCart
                className="h-4 w-4 text-[#60A5FA]"
                aria-hidden="true"
              />
              <span>Orders / Cart</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
