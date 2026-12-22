const express = require('express')
const {
  getCategories,
  getListings,
} = require('../controllers/listingController')

const router = express.Router()

router.get('/', getListings)
router.get('/categories', getCategories)

module.exports = router
