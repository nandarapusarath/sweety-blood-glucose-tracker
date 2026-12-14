const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000')
  .replace(/\/+$/, '')

export function apiFetch(path, options) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return fetch(`${API_BASE_URL}${normalizedPath}`, options)
}
