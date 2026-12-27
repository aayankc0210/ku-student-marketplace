const Category = require('../models/Category')
const Listing = require('../models/Listing')

const DEFAULT_CATEGORIES = [
  { name: 'Textbooks', slug: 'textbooks' },
  { name: 'Notes', slug: 'notes' },
  { name: 'Furniture', slug: 'furniture' },
  { name: 'Electronics', slug: 'electronics' },
  { name: 'Bicycles', slug: 'bicycles' },
  { name: 'Room Essentials', slug: 'room-essentials' },
]

const SORT_OPTIONS = {
  price_asc: { price: 1, createdAt: -1 },
  price_desc: { price: -1, createdAt: -1 },
  newest: { createdAt: -1 },
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

async function getListings(req, res) {
  try {
    const { search = '', category = '', sort = 'newest' } = req.query
    const filter = {}

    const trimmedSearch = String(search).trim()
    if (trimmedSearch) {
      const regex = new RegExp(escapeRegex(trimmedSearch), 'i')
      filter.$or = [{ title: regex }, { description: regex }]
    }

    const trimmedCategory = String(category).trim()
    if (trimmedCategory && trimmedCategory.toLowerCase() !== 'all') {
      filter.category = trimmedCategory
    }

    const sortOrder = SORT_OPTIONS[sort] || SORT_OPTIONS.newest
    const listings = await Listing.find(filter).sort(sortOrder).lean()

    res.status(200).json(listings)
  } catch (error) {
    console.error('[getListings] Error fetching listings:', error)
    res.status(500).json({ message: 'Failed to fetch listings' })
  }
}

async function getCategories(req, res) {
  try {
    const categories = await Category.find().sort({ name: 1 }).lean()
    if (categories.length === 0) {
      return res.status(200).json(DEFAULT_CATEGORIES)
    }
    res.status(200).json(categories)
  } catch (error) {
    console.error('[getCategories] Error fetching categories:', error)
    res.status(500).json({ message: 'Failed to fetch categories' })
  }
}

module.exports = {
  getListings,
  getCategories,
}
