const ALLOWED_IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.gif']

const INVALID_IMAGE_URL_MESSAGE =
  'Image URL must be a valid http/https link ending in .jpg, .jpeg, .png, .webp, or .gif'

/**
 * Validates an optional listing image URL.
 * Empty values are allowed so listings without an image still pass.
 */
function isValidImageUrl(url) {
  if (url === undefined || url === null) {
    return true
  }

  if (typeof url !== 'string') {
    return false
  }

  const trimmed = url.trim()
  if (!trimmed) {
    return true
  }

  try {
    const parsed = new URL(trimmed)
    const isHttp =
      parsed.protocol === 'http:' || parsed.protocol === 'https:'
    if (!isHttp) {
      return false
    }

    const pathname = parsed.pathname.toLowerCase()
    return ALLOWED_IMAGE_EXTENSIONS.some((ext) => pathname.endsWith(ext))
  } catch {
    return false
  }
}

module.exports = {
  isValidImageUrl,
  INVALID_IMAGE_URL_MESSAGE,
}
