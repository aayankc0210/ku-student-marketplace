import axios from 'axios'

const rawBaseUrl = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/+$/, '')

const apiBaseUrl = rawBaseUrl.endsWith('/api')
  ? rawBaseUrl
  : `${rawBaseUrl}/api`

const apiClient = axios.create({
  baseURL: apiBaseUrl,
  timeout: 5000,
})

export async function fetchListings({
  search = '',
  category = 'All',
  sort = 'newest',
} = {}) {
  const params = {}
  if (search.trim()) params.search = search.trim()
  if (category && category !== 'All') params.category = category
  if (sort) params.sort = sort

  const { data } = await apiClient.get('/listings', { params })
  return Array.isArray(data) ? data : data?.listings || []
}

export async function fetchCategories() {
  const { data } = await apiClient.get('/listings/categories')
  return Array.isArray(data) ? data : data?.categories || []
}

export async function createListing(payload) {
  const { data } = await apiClient.post('/listings', payload)
  return data
}

export async function updateListing(id, payload) {
  const { data } = await apiClient.put(`/listings/${id}`, payload)
  return data
}

export async function deleteListing(id) {
  const { data } = await apiClient.delete(`/listings/${id}`)
  return data
}
