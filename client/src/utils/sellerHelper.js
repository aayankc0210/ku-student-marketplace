const USER_STORAGE_KEY = 'ku_marketplace_user'
const VIEW_STORAGE_KEY = 'ku_marketplace_active_view'
const STATE_CHANGE_EVENT = 'ku-marketplace-state-change'

function hasWindow() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

function notifyStateChange() {
  if (!hasWindow()) return
  window.dispatchEvent(new Event(STATE_CHANGE_EVENT))
}

export function getStoredUser() {
  if (!hasWindow()) return null
  try {
    const raw = window.localStorage.getItem(USER_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveUser(user) {
  if (!hasWindow()) return
  if (user) {
    window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
  } else {
    window.localStorage.removeItem(USER_STORAGE_KEY)
  }
  notifyStateChange()
}

export function isSeller(user) {
  if (!user) return false
  if (user.isSeller === true) return true
  if (user.role === 'seller') return true
  if (Array.isArray(user.roles) && user.roles.includes('seller')) return true
  return false
}

export function getActiveView() {
  if (!hasWindow()) return 'buyer'
  const stored = window.localStorage.getItem(VIEW_STORAGE_KEY)
  return stored === 'seller' ? 'seller' : 'buyer'
}

export function setActiveView(view) {
  const nextView = view === 'seller' ? 'seller' : 'buyer'
  if (hasWindow()) {
    window.localStorage.setItem(VIEW_STORAGE_KEY, nextView)
    notifyStateChange()
  }
  return nextView
}

export function registerAsSeller(user) {
  const baseUser = user || getStoredUser() || {
    name: 'KU Student',
    email: 'student@ku.edu.np',
    role: 'buyer',
  }

  const existingRoles = Array.isArray(baseUser.roles)
    ? baseUser.roles
    : [baseUser.role || 'buyer']
  const nextRoles = existingRoles.includes('seller')
    ? existingRoles
    : [...existingRoles, 'seller']

  const updatedUser = {
    ...baseUser,
    isSeller: true,
    roles: nextRoles,
  }

  saveUser(updatedUser)
  setActiveView('seller')
  return updatedUser
}

export function toggleView(currentView, navigate) {
  const active =
    currentView === 'seller' || currentView === 'buyer'
      ? currentView
      : getActiveView()
  const nextView = active === 'seller' ? 'buyer' : 'seller'
  const route = nextView === 'seller' ? '/seller' : '/'

  setActiveView(nextView)
  if (typeof navigate === 'function') {
    navigate(route)
  }

  return { view: nextView, route }
}

export function clearUserSession() {
  if (!hasWindow()) return
  window.localStorage.removeItem(USER_STORAGE_KEY)
  window.localStorage.setItem(VIEW_STORAGE_KEY, 'buyer')
  notifyStateChange()
}

export function subscribeToUserState(callback) {
  if (!hasWindow()) return () => {}

  const handleStorage = (event) => {
    if (
      event.key === USER_STORAGE_KEY ||
      event.key === VIEW_STORAGE_KEY ||
      event.key === null
    ) {
      callback()
    }
  }

  window.addEventListener(STATE_CHANGE_EVENT, callback)
  window.addEventListener('storage', handleStorage)

  return () => {
    window.removeEventListener(STATE_CHANGE_EVENT, callback)
    window.removeEventListener('storage', handleStorage)
  }
}
