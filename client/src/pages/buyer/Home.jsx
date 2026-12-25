import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpDown,
  Package,
  Search,
<<<<<<< Updated upstream
  User,
  X,
} from 'lucide-react'
import kuLogo from '../../assets/ku-logo.jpg'
import RoleNav from '../../components/RoleNav'
=======
  ShoppingCart,
  X,
} from 'lucide-react'
import kuLogo from '../../assets/ku-logo.jpg'
import ProfileDropdown from '../../components/common/ProfileDropdown'
>>>>>>> Stashed changes
import { fetchCategories, fetchListings } from '../../api/listingApi'

const DEFAULT_CATEGORIES = [
  'Textbooks',
  'Notes',
  'Furniture',
  'Electronics',
  'Room Essentials',
]

const SAMPLE_LISTINGS = [
  {
    _id: 'sample-1',
    title: 'Introduction to Algorithms (CLRS 4th Ed.)',
    description:
      'Clean hardcover copy used for COMP 202. Minimal pencil highlights in chapters 1-3.',
    price: 1200,
    category: 'Textbooks',
    condition: 'Like New',
    imageUrl: '',
    stock: 1,
    sellerName: 'Aarav S.',
    createdAt: '2026-12-20T10:00:00Z',
  },
  {
    _id: 'sample-2',
    title: 'Engineering Physics & Calculus Handwritten Notes',
    description:
      'Complete bound semester notes with solved past-paper numericals for 1st year.',
    price: 350,
    category: 'Notes',
    condition: 'Good',
    imageUrl: '',
    stock: 2,
    sellerName: 'Prativa K.',
    createdAt: '2026-12-21T08:30:00Z',
  },
  {
    _id: 'sample-3',
    title: 'Wooden Study Desk & Foldable Chair',
    description:
      'Sturdy compact study table ideal for KU Boys/Girls hostel rooms. Easy to move.',
    price: 3800,
    category: 'Furniture',
    condition: 'Good',
    imageUrl: '',
    stock: 1,
    sellerName: 'Bikash T.',
    createdAt: '2026-12-18T14:15:00Z',
  },
  {
    _id: 'sample-4',
    title: 'Casio fx-991EX ClassWiz Scientific Calculator',
    description:
      'Original Casio scientific calculator allowed in KU end-semester exams.',
    price: 1850,
    category: 'Electronics',
    condition: 'Like New',
    imageUrl: '',
    stock: 1,
    sellerName: 'Sujan M.',
    createdAt: '2026-12-21T11:45:00Z',
  },  
  {
    _id: 'sample-6',
    title: 'Electric Kettle (1.5L Stainless Steel)',
    description:
      'Boils water in 3 minutes. Essential for late-night exam prep in the hostel.',
    price: 950,
    category: 'Room Essentials',
    condition: 'New',
    imageUrl: '',
    stock: 1,
    sellerName: 'Anusha G.',
    createdAt: '2026-12-19T16:20:00Z',
  },
  {
    _id: 'sample-7',
    title: 'Logitech M331 Silent Wireless Mouse',
    description:
      'Quiet clicks for library study sessions. Comes with USB receiver and battery.',
    price: 1400,
    category: 'Electronics',
    condition: 'Like New',
    imageUrl: '',
    stock: 1,
    sellerName: 'Rohan P.',
    createdAt: '2026-12-22T06:10:00Z',
  },
  {
    _id: 'sample-8',
    title: 'LED Desk Lamp with 3 Brightness Levels',
    description:
      'USB-rechargeable reading lamp, warm and cool light modes, bendable neck.',
    price: 750,
    category: 'Room Essentials',
    condition: 'Fair',
    imageUrl: '',
    stock: 1,
    sellerName: 'Manish D.',
    createdAt: '2026-12-16T12:00:00Z',
  },
]

const CONDITION_STYLES = {
  New: 'border-[#6EE7B7]/25 bg-[#6EE7B7]/10 text-[#6EE7B7]',
  'Like New': 'border-[#6EE7B7]/25 bg-[#6EE7B7]/10 text-[#6EE7B7]',
  Good: 'border-[#FCD34D]/25 bg-[#FCD34D]/10 text-[#FCD34D]',
  Fair: 'border-[#94A3B8]/25 bg-[#94A3B8]/10 text-[#94A3B8]',
}

function formatPrice(price) {
  return `Rs. ${Number(price || 0).toLocaleString('en-US')}`
}

function ListingCard({ item }) {
  const [imgFailed, setImgFailed] = useState(false)
  const conditionClass =
    CONDITION_STYLES[item.condition] ||
    'border-[#262630] bg-[#16161D] text-[#9CA3AF]'

  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-[#262630] bg-[#0E0E13] transition-colors hover:border-[#363644] hover:bg-[#14141B]">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#262630] bg-[#16161D]">
        {item.imageUrl && !imgFailed ? (
          <img
            src={item.imageUrl}
            alt={item.title}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-[#9CA3AF]/70">
            <Package className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.06em]">
              {item.category}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#9CA3AF]">
              {item.category}
            </span>
            <span
              className={`rounded border px-2 py-0.5 text-[11px] font-medium ${conditionClass}`}
            >
              {item.condition}
            </span>
          </div>

          <h2 className="mt-2 line-clamp-2 text-sm font-semibold leading-snug text-[#F3F4F6]">
            {item.title}
          </h2>
        </div>

        <div className="mt-4 flex items-baseline justify-between border-t border-[#262630] pt-3">
          <span className="font-serif text-lg font-semibold text-[#60A5FA]">
            {formatPrice(item.price)}
          </span>
          {item.sellerName && (
            <span className="text-xs text-[#9CA3AF]">by {item.sellerName}</span>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Home() {
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sort, setSort] = useState('newest')

  const [categories, setCategories] = useState(DEFAULT_CATEGORIES)
  const [listings, setListings] = useState([])
  const [resolvedKey, setResolvedKey] = useState('')
  const [usingSampleData, setUsingSampleData] = useState(false)

  const queryKey = `${debouncedSearch}|${selectedCategory}|${sort}`
  const loading = resolvedKey !== queryKey

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 200)
    return () => clearTimeout(timer)
  }, [search])

  useEffect(() => {
    let active = true
    fetchCategories()
      .then((data) => {
        if (!active || data.length === 0) return
        const names = data.map((c) => (typeof c === 'string' ? c : c.name))
        setCategories(names)
      })
      .catch(() => {
        // Keep default categories when backend is offline
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    let active = true

    fetchListings({
      search: debouncedSearch,
      category: selectedCategory,
      sort,
    })
      .then((data) => {
        if (!active) return
        const isUnfiltered =
          !debouncedSearch.trim() && selectedCategory === 'All'
        if (data.length === 0 && isUnfiltered) {
          setUsingSampleData(true)
          setListings(SAMPLE_LISTINGS)
        } else {
          setUsingSampleData(false)
          setListings(data)
        }
      })
      .catch(() => {
        if (!active) return
        setUsingSampleData(true)
        setListings(SAMPLE_LISTINGS)
      })
      .finally(() => {
        if (active) setResolvedKey(queryKey)
      })

    return () => {
      active = false
    }
  }, [debouncedSearch, selectedCategory, sort, queryKey])

  const displayedListings = useMemo(() => {
    if (!usingSampleData) return listings

    const query = debouncedSearch.trim().toLowerCase()
    const filtered = SAMPLE_LISTINGS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })

    return [...filtered].sort((a, b) => {
      if (sort === 'price_asc') return a.price - b.price
      if (sort === 'price_desc') return b.price - a.price
      return new Date(b.createdAt) - new Date(a.createdAt)
    })
  }, [usingSampleData, listings, debouncedSearch, selectedCategory, sort])

  const hasActiveFilters =
    search.trim().length > 0 || selectedCategory !== 'All' || sort !== 'newest'

  const handleClearFilters = () => {
    setSearch('')
    setDebouncedSearch('')
    setSelectedCategory('All')
    setSort('newest')
  }

  return (
    <div className="min-h-screen bg-[#080813] text-[#F3F4F6]">
      {/* Minimal Top Navbar */}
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

          {/* Search Input */}
          <div className="order-3 w-full md:order-2 md:max-w-md md:flex-1">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search textbooks, hostel gear..."
                aria-label="Search marketplace listings"
                className="h-10 w-full rounded-md border border-[#262630] bg-[#16161D] pr-8 pl-9 text-sm text-[#F3F4F6] placeholder:text-[#9CA3AF]/75 transition-colors focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-[#9CA3AF] hover:text-[#F3F4F6]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Nav Links */}
          <nav className="order-2 flex items-center gap-2 md:order-3">
<<<<<<< Updated upstream
            <RoleNav />
            <Link
              to="/login"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#3B82F6] px-3.5 text-sm font-medium text-white transition-colors hover:bg-[#60A5FA]"
            >
              <User className="h-4 w-4" aria-hidden="true" />
              <span>Sign In</span>
            </Link>
=======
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
>>>>>>> Stashed changes
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-2 border-b border-[#262630] pb-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#F3F4F6] sm:text-4xl">
              Marketplace
            </h1>
            <p className="mt-1.5 text-sm text-[#9CA3AF]">
              Browse essentials listed by students in Dhulikhel.
            </p>
          </div>
          {usingSampleData && !loading && (
            <p className="text-xs text-[#9CA3AF]">
              Showing sample listings
            </p>
          )}
        </div>

        {/* Controls Row: Category Filters & Price Sort */}
        <div className="mt-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter by category"
          >
            {['All', ...categories].map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? 'border-[#3B82F6] bg-[#3B82F6] text-white'
                      : 'border-[#262630] bg-[#0E0E13] text-[#9CA3AF] hover:border-[#363644] hover:text-[#F3F4F6]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <ArrowUpDown
              className="h-4 w-4 text-[#9CA3AF]"
              aria-hidden="true"
            />
            <label htmlFor="sort-select" className="sr-only">
              Sort listings
            </label>
            <select
              id="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-9 cursor-pointer rounded-md border border-[#262630] bg-[#16161D] px-3 text-sm text-[#F3F4F6] focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
            >
              <option value="newest">Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid / Loading / Empty State */}
        {loading ? (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-72 animate-pulse rounded-md border border-[#262630] bg-[#0E0E13]"
              />
            ))}
          </div>
        ) : displayedListings.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-md border border-[#262630] bg-[#0E0E13] px-6 py-14 text-center">
            <Package
              className="h-8 w-8 stroke-[1.5] text-[#60A5FA]"
              aria-hidden="true"
            />
            <h2 className="mt-3 font-serif text-xl font-semibold text-[#F3F4F6]">
              No matching listings found
            </h2>
            <p className="mt-1 max-w-sm text-sm text-[#9CA3AF]">
              Try adjusting your search keywords or switching to another
              category.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-5 cursor-pointer rounded-md bg-[#3B82F6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#60A5FA]"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {displayedListings.map((item) => (
              <ListingCard key={item._id || item.title} item={item} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
