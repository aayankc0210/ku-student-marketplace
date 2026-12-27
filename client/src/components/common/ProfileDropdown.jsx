import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ChevronDown,
  LogOut,
  ShoppingBag,
  ShoppingCart,
  Store,
  User,
} from 'lucide-react'
import {
  clearUserSession,
  getActiveView,
  getStoredUser,
  isSeller,
  registerAsSeller,
  subscribeToUserState,
  toggleView,
} from '../../utils/sellerHelper'

const menuItemClass =
  'flex w-full cursor-pointer items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm text-[#F3F4F6] transition-colors hover:bg-[#16161D] focus:bg-[#16161D] focus:outline-none'

export default function ProfileDropdown({ user: userProp, onLogout }) {
  const navigate = useNavigate()
  const containerRef = useRef(null)
  const triggerRef = useRef(null)

  const [isOpen, setIsOpen] = useState(false)
  const [storedUser, setStoredUser] = useState(() => getStoredUser())
  const [activeView, setActiveViewState] = useState(() => getActiveView())

  useEffect(() => {
    return subscribeToUserState(() => {
      setStoredUser(getStoredUser())
      setActiveViewState(getActiveView())
    })
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined

    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const currentUser = userProp ?? storedUser
  const userIsSeller = isSeller(currentUser)
  const inSellerView = userIsSeller && activeView === 'seller'
  const displayName = currentUser?.name || currentUser?.fullName || 'KU Student'
  const displayEmail = currentUser?.email || 'student@ku.edu.np'

  const handleSellerAction = () => {
    setIsOpen(false)
    if (!userIsSeller) {
      const updated = registerAsSeller(currentUser)
      setStoredUser(updated)
      setActiveViewState('seller')
      navigate('/seller')
      return
    }
    const { view } = toggleView(activeView, navigate)
    setActiveViewState(view)
  }

  const handleLogout = () => {
    setIsOpen(false)
    if (typeof onLogout === 'function') {
      onLogout()
      return
    }
    clearUserSession()
    setStoredUser(null)
    setActiveViewState('buyer')
    navigate('/login')
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label="Open profile menu"
        className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border border-[#262630] bg-[#16161D] px-2.5 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-[#363644] focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
      >
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
            inSellerView
              ? 'border-[#6EE7B7]/30 bg-[#6EE7B7]/10 text-[#6EE7B7]'
              : 'border-[#3B82F6]/30 bg-[#3B82F6]/15 text-[#60A5FA]'
          }`}
        >
          {inSellerView ? (
            <Store className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <User className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </span>
        <span className="hidden max-w-[110px] truncate sm:inline">
          {inSellerView ? 'Seller' : 'Profile'}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-[#9CA3AF] transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label="Profile menu"
          className="absolute right-0 z-30 mt-2 w-60 max-w-[calc(100vw-2rem)] rounded-md border border-[#262630] bg-[#0E0E13] p-1.5 shadow-xl shadow-black/50"
        >
          {/* User Identity Header */}
          <div className="border-b border-[#262630] px-3 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-sm font-semibold text-[#F3F4F6]">
                {displayName}
              </p>
              <span
                className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-medium ${
                  inSellerView
                    ? 'border-[#6EE7B7]/25 bg-[#6EE7B7]/10 text-[#6EE7B7]'
                    : 'border-[#262630] bg-[#16161D] text-[#9CA3AF]'
                }`}
              >
                {inSellerView ? 'Seller View' : 'Buyer View'}
              </span>
            </div>
            <p className="mt-0.5 truncate text-xs text-[#9CA3AF]">
              {displayEmail}
            </p>
          </div>

          {/* Primary Navigation */}
          <div className="py-1">
            <Link
              to="/profile"
              role="menuitem"
              onClick={() => setIsOpen(false)}
              className={menuItemClass}
            >
              <User className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
              <span>My Profile</span>
            </Link>

            <Link
              to="/cart"
              role="menuitem"
              onClick={() => setIsOpen(false)}
              className={menuItemClass}
            >
              <ShoppingCart
                className="h-4 w-4 text-[#9CA3AF]"
                aria-hidden="true"
              />
              <span>Orders / Cart</span>
            </Link>
          </div>

          {/* Seller Registration / View Switch */}
          <div className="border-t border-[#262630] py-1">
            <button
              type="button"
              role="menuitem"
              onClick={handleSellerAction}
              className={menuItemClass}
            >
              {!userIsSeller ? (
                <>
                  <Store
                    className="h-4 w-4 text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span className="font-medium text-[#60A5FA]">
                    Become a Seller
                  </span>
                </>
              ) : inSellerView ? (
                <>
                  <ShoppingBag
                    className="h-4 w-4 text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span>Switch to Buyer View</span>
                </>
              ) : (
                <>
                  <Store
                    className="h-4 w-4 text-[#6EE7B7]"
                    aria-hidden="true"
                  />
                  <span className="text-[#6EE7B7]">Switch to Seller View</span>
                </>
              )}
            </button>
          </div>

          {/* Logout */}
          <div className="border-t border-[#262630] pt-1">
            <button
              type="button"
              role="menuitem"
              onClick={handleLogout}
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm text-[#9CA3AF] transition-colors hover:bg-[#16161D] hover:text-[#F3F4F6] focus:bg-[#16161D] focus:text-[#F3F4F6] focus:outline-none"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
