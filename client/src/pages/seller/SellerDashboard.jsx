import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Package,
  Pencil,
  ShoppingBag,
  Store,
  Trash2,
} from 'lucide-react'
import {
  createListing,
  deleteListing,
  fetchListings,
  updateListing,
} from '../../api/listingApi'
import Navbar from '../../components/common/Navbar'
import IncomingOrders from './IncomingOrders'
import { formatPrice } from '../../utils/format'
import {
  getStoredUser,
  isSeller,
  registerAsSeller,
  subscribeToUserState,
  toggleView,
} from '../../utils/sellerHelper'

const CATEGORIES = [
  'Notes',
  'Furniture',
  'Electronics',
  'Textbooks',
  'Bicycles',
  'Room Essentials',
]

const CONDITIONS = ['New', 'Like New', 'Good', 'Fair']

const EMPTY_FORM = {
  title: '',
  description: '',
  price: '',
  category: 'Notes',
  condition: 'Good',
  imageUrl: '',
}

const cardClass = 'rounded-md border border-[#262630] bg-[#0E0E13]'
const inputClass =
  'w-full rounded-md border border-[#262630] bg-[#16161D] px-3 py-2 text-sm text-[#F3F4F6] placeholder:text-[#9CA3AF]/75 transition-colors focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20'

export default function SellerDashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(() => getStoredUser())
  const [listings, setListings] = useState([])
  const [loaded, setLoaded] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [activeTab, setActiveTab] = useState('listings')
  const [error, setError] = useState('')

  const userIsSeller = isSeller(user)
  const loading = userIsSeller && !loaded

  useEffect(() => {
    return subscribeToUserState(() => {
      setUser(getStoredUser())
    })
  }, [])

  useEffect(() => {
    if (!userIsSeller) return

    let active = true
    fetchListings()
      .then((data) => {
        if (!active) return
        setListings(data)
        setError('')
      })
      .catch(() => {
        if (!active) return
        setError('Could not load listings. Make sure the backend server is running.')
      })
      .finally(() => {
        if (active) setLoaded(true)
      })

    return () => {
      active = false
    }
  }, [userIsSeller])

  const handleBecomeSeller = () => {
    const updated = registerAsSeller(user)
    setUser(updated)
  }

  const handleSwitchToBuyer = () => {
    toggleView('seller', navigate)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const startEdit = (item) => {
    setEditingId(item._id)
    setConfirmDeleteId(null)
    setForm({
      title: item.title || '',
      description: item.description || '',
      price: item.price ?? '',
      category: item.category || 'Notes',
      condition: item.condition || 'Good',
      imageUrl: item.imageUrl || '',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetForm = () => {
    setEditingId(null)
    setForm(EMPTY_FORM)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)

    try {
      const payload = {
        ...form,
        price: Number(form.price),
      }
      const saved = editingId
        ? await updateListing(editingId, payload)
        : await createListing(payload)

      setListings((current) =>
        editingId
          ? current.map((item) => (item._id === saved._id ? saved : item))
          : [saved, ...current]
      )
      resetForm()
    } catch {
      setError('Could not save the item. Please check all fields and try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteConfirm = async (id) => {
    setError('')
    setDeletingId(id)

    try {
      await deleteListing(id)
      setListings((current) => current.filter((item) => item._id !== id))
      setConfirmDeleteId(null)
      if (id === editingId) resetForm()
    } catch {
      setError('Could not delete the item.')
    } finally {
      setDeletingId(null)
    }
  }

  const sellerStats = [
    { label: 'Active Listings', value: String(listings.length), icon: Package },
    { label: 'Pending Pickups', value: '0', icon: ShoppingBag },
    { label: 'Total Earnings', value: formatPrice(0), icon: Store },
  ]

  return (
    <div className="min-h-screen bg-[#080813] text-[#F3F4F6]">
      <Navbar />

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
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md bg-[#3B82F6] px-4 text-sm font-medium text-white transition-colors hover:bg-[#2563EB]"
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
            {/* Summary Stats */}
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {sellerStats.map((stat) => {
                const StatIcon = stat.icon
                return (
                  <div key={stat.label} className={`${cardClass} p-5`}>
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

            {/* Section Tabs */}
            <div
              className="mt-6 flex items-center gap-2 border-b border-[#262630]"
              role="tablist"
              aria-label="Seller workspace sections"
            >
              {[
                { id: 'listings', label: 'Listings' },
                { id: 'orders', label: 'Incoming Orders' },
              ].map((tab) => {
                const active = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`-mb-px cursor-pointer px-4 pb-3 text-sm font-medium transition-colors ${
                      active
                        ? 'border-b-2 border-[#3B82F6] text-[#F3F4F6]'
                        : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            {activeTab === 'orders' ? (
              <div className="mt-6">
                <IncomingOrders />
              </div>
            ) : (
            <>
            {error && (
              <p
                role="alert"
                className="mt-4 rounded-md border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-400"
              >
                {error}
              </p>
            )}

            {/* Listing Form & Grid */}
            <div className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
              <form
                onSubmit={handleSubmit}
                className={`${cardClass} h-fit space-y-4 p-5`}
              >
                <h2 className="font-serif text-xl font-semibold text-[#F3F4F6]">
                  {editingId ? 'Edit item' : 'New item'}
                </h2>

                <div>
                  <label
                    htmlFor="listing-title"
                    className="mb-1.5 block text-xs font-medium text-[#9CA3AF]"
                  >
                    Title
                  </label>
                  <input
                    id="listing-title"
                    name="title"
                    type="text"
                    placeholder="e.g. CLRS Algorithms Textbook"
                    value={form.title}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="listing-description"
                    className="mb-1.5 block text-xs font-medium text-[#9CA3AF]"
                  >
                    Description
                  </label>
                  <textarea
                    id="listing-description"
                    name="description"
                    rows={3}
                    placeholder="Condition notes, edition, pickup spot..."
                    value={form.description}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="listing-price"
                    className="mb-1.5 block text-xs font-medium text-[#9CA3AF]"
                  >
                    Price (Rs.)
                  </label>
                  <input
                    id="listing-price"
                    name="price"
                    type="number"
                    min="0"
                    placeholder="1200"
                    value={form.price}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="listing-image-url"
                    className="mb-1.5 block text-xs font-medium text-[#9CA3AF]"
                  >
                    Image URL (optional)
                  </label>
                  <input
                    id="listing-image-url"
                    name="imageUrl"
                    type="url"
                    placeholder="https://example.com/item.jpg"
                    value={form.imageUrl}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <fieldset>
                  <legend className="mb-2 text-xs font-medium text-[#9CA3AF]">
                    Category
                  </legend>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {CATEGORIES.map((name) => (
                      <label
                        key={name}
                        className="flex cursor-pointer items-center gap-2 text-[#F3F4F6]"
                      >
                        <input
                          type="radio"
                          name="category"
                          value={name}
                          checked={form.category === name}
                          onChange={handleChange}
                          className="accent-[#3B82F6]"
                        />
                        <span>{name}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="listing-condition"
                    className="mb-1.5 block text-xs font-medium text-[#9CA3AF]"
                  >
                    Condition
                  </label>
                  <select
                    id="listing-condition"
                    name="condition"
                    value={form.condition}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {CONDITIONS.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2 pt-1">
                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full cursor-pointer rounded-md bg-[#3B82F6] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving
                      ? 'Saving...'
                      : editingId
                        ? 'Save changes'
                        : 'Add item'}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="w-full cursor-pointer rounded-md border border-[#262630] bg-[#16161D] px-4 py-2 text-sm text-[#9CA3AF] transition-colors hover:border-[#363644] hover:text-[#F3F4F6]"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              <section aria-label="Your listings">
                {loading ? (
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 3 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="h-44 animate-pulse rounded-md border border-[#262630] bg-[#0E0E13]"
                      />
                    ))}
                  </div>
                ) : listings.length === 0 ? (
                  <div className="flex flex-col items-center justify-center rounded-md border border-[#262630] bg-[#0E0E13] px-6 py-14 text-center">
                    <Package
                      className="h-8 w-8 stroke-[1.5] text-[#6EE7B7]"
                      aria-hidden="true"
                    />
                    <h2 className="mt-3 font-serif text-xl font-semibold text-[#F3F4F6]">
                      No seller listings yet
                    </h2>
                    <p className="mt-1 max-w-sm text-sm text-[#9CA3AF]">
                      Use the form on the left to publish your first item on KU
                      Marketplace.
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {listings.map((item) => {
                      const isConfirming = confirmDeleteId === item._id
                      const isDeleting = deletingId === item._id

                      return (
                        <article
                          key={item._id}
                          className={`${cardClass} flex flex-col justify-between p-4`}
                        >
                          <div>
                            <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#9CA3AF]">
                              {item.category} · {item.condition}
                            </span>
                            <h3 className="mt-2 text-sm font-semibold text-[#F3F4F6]">
                              {item.title}
                            </h3>
                            {item.description && (
                              <p className="mt-1 line-clamp-2 text-xs text-[#9CA3AF]">
                                {item.description}
                              </p>
                            )}
                          </div>

                          <div className="mt-4 border-t border-[#262630] pt-3">
                            <span className="font-serif text-lg font-semibold text-[#60A5FA]">
                              {formatPrice(item.price)}
                            </span>

                            {isConfirming ? (
                              <div className="mt-2.5 flex items-center gap-2 text-xs">
                                <button
                                  type="button"
                                  disabled={isDeleting}
                                  onClick={() => handleDeleteConfirm(item._id)}
                                  className="cursor-pointer rounded border border-red-500/40 bg-red-500/15 px-2.5 py-1 font-medium text-red-300 transition-colors hover:bg-red-500/25 disabled:opacity-50"
                                >
                                  {isDeleting ? 'Deleting...' : 'Confirm delete'}
                                </button>
                                <button
                                  type="button"
                                  disabled={isDeleting}
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="cursor-pointer rounded border border-[#262630] bg-[#16161D] px-2.5 py-1 text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <div className="mt-2 flex gap-4 text-xs text-[#9CA3AF]">
                                <button
                                  type="button"
                                  onClick={() => startEdit(item)}
                                  className="flex cursor-pointer items-center gap-1 transition-colors hover:text-[#60A5FA]"
                                >
                                  <Pencil className="h-4 w-4" aria-hidden="true" />
                                  <span>Edit</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(item._id)}
                                  className="flex cursor-pointer items-center gap-1 transition-colors hover:text-red-400"
                                >
                                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                                  <span>Delete</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </article>
                      )
                    })}
                  </div>
                )}
              </section>
            </div>
            </>
            )}
          </>
        )}
      </main>
    </div>
  )
}
