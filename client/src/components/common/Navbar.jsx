import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, LayoutDashboard, ShoppingCart, User } from 'lucide-react'
import kuLogo from '../../assets/ku-logo.jpg'
import {
  getActiveView,
  getStoredUser,
  isSeller,
  subscribeToUserState,
} from '../../utils/sellerHelper'
import RoleBadge from '../RoleBadge'
import ProfileDropdown from './ProfileDropdown'

export default function Navbar({ centerContent = null }) {
  const { pathname } = useLocation()
  const [user, setUser] = useState(() => getStoredUser())
  const [activeView, setActiveView] = useState(() => getActiveView())

  useEffect(() => {
    return subscribeToUserState(() => {
      setUser(getStoredUser())
      setActiveView(getActiveView())
    })
  }, [])

  const inSellerView = isSeller(user) && activeView === 'seller'

  return (
    <header className="sticky top-0 z-20 border-b border-[#262630] bg-[#0E0E13]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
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

        {centerContent}

        <nav className="order-2 flex items-center gap-2 md:order-3">
          {pathname !== '/' && (
            <Link
              to="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#262630] bg-[#16161D] px-3 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-[#363644]"
            >
              <ArrowLeft className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
              <span className="hidden sm:inline">Marketplace</span>
            </Link>
          )}

          <RoleBadge role={inSellerView ? 'seller' : 'buyer'} />

          <Link
            to={inSellerView ? '/seller' : '/cart'}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#262630] bg-[#16161D] px-3 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-[#363644]"
          >
            {inSellerView ? (
              <>
                <LayoutDashboard
                  className="h-4 w-4 text-[#60A5FA]"
                  aria-hidden="true"
                />
                <span>Dashboard</span>
              </>
            ) : (
              <>
                <ShoppingCart
                  className="h-4 w-4 text-[#60A5FA]"
                  aria-hidden="true"
                />
                <span>Cart</span>
              </>
            )}
          </Link>

          {!user && (
            <Link
              to="/login"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#3B82F6] px-3.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB]"
            >
              <User className="h-4 w-4" aria-hidden="true" />
              <span>Sign In</span>
            </Link>
          )}

          <ProfileDropdown />
        </nav>
      </div>
    </header>
  )
}
