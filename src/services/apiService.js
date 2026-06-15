const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'

const getAuthHeaders = () => {
  const token = localStorage.getItem('ava_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const parseJson = async response => {
  const text = await response.text()
  if (!text) return null

  try {
    return JSON.parse(text)
  } catch {
    return { error: text }
  }
}

export const apiService = {
  request: async (path, options = {}) => {
    try {
      const response = await fetch(`${API_BASE}${path}`, {
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
          ...options.headers,
        },
        ...options,
      })

      const data = await parseJson(response)
      if (!response.ok) {
        return {
          ok: false,
          error: data?.error || response.statusText,
          status: response.status,
          data,
        }
      }

      return { ok: true, data }
    } catch (error) {
      return { ok: false, error: error.message || 'Network error' }
    }
  },
}
