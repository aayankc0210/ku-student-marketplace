const Listing = require('../models/Listing')

async function createListing(req, res) {
  try {
    const listing = await Listing.create(req.body)
    res.status(201).json(listing)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

async function updateListing(req, res) {
  try {
    const listing = await Listing.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: 'after',
      runValidators: true,
    })
    if (!listing) return res.status(404).json({ message: 'Listing not found' })
    res.status(200).json(listing)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

async function deleteListing(req, res) {
  try {
    const listing = await Listing.findByIdAndDelete(req.params.id)
    if (!listing) return res.status(404).json({ message: 'Listing not found' })
    res.status(200).json({ message: 'Deleted' })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

module.exports = { createListing, updateListing, deleteListing }