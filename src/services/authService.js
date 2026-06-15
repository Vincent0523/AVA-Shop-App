import { apiService } from './apiService'

const TOKEN_KEY = 'ava_token'
const SESSION_KEY = 'ava_session'

const storeSession = session => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

const storeToken = token => {
  localStorage.setItem(TOKEN_KEY, token)
}

const clearSession = () => {
  localStorage.removeItem(SESSION_KEY)
  localStorage.removeItem(TOKEN_KEY)
}

const getSession = () => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (!token) return null
  const raw = localStorage.getItem(SESSION_KEY)
  return raw ? JSON.parse(raw) : null
}

export const authService = {
  init: () => {},

  getSession,

  login: async (username, password) => {
    try {
      const response = await apiService.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      })

      if (!response.ok) return response

      storeToken(response.data.token)
      storeSession(response.data.user)
      return { ok: true, user: response.data.user }
    } catch (error) {
      return { ok: false, error: error.message || 'Login failed' }
    }
  },

  logout: () => {
    clearSession()
  },

  getAll: async () => {
    const response = await apiService.request('/users')
    return response
  },

  addUser: async user => {
    const response = await apiService.request('/users', {
      method: 'POST',
      body: JSON.stringify(user),
    })
    return response
  },

  updateUser: async (id, updates) => {
    const response = await apiService.request(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    })
    return response
  },

  deleteUser: async id => {
    const response = await apiService.request(`/users/${id}`, {
      method: 'DELETE',
    })
    return response
  },
}
