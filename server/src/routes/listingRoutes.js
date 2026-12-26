const express = require('express')
const {
  getCategories,
  getListings,
} = require('../controllers/listingController')
const {
  createListing,
  updateListing,
  deleteListing,
} = require('../controllers/sellerListingController')

const router = express.Router()

router.get('/', getListings)
router.get('/categories', getCategories)
router.post('/', createListing)
router.put('/:id', updateListing)
router.delete('/:id', deleteListing)

module.exports = router