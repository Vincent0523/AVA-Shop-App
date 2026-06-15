import { createContext, useContext, useEffect, useReducer } from 'react'
import { authService } from '../services/authService'

const AuthContext = createContext(null)

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, currentUser: action.payload, isLoggedIn: true, error: null }
    case 'LOGOUT':
      return { ...state, currentUser: null, isLoggedIn: false, error: null }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    default:
      return state
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, {
    currentUser: authService.getSession(),
    isLoggedIn: !!authService.getSession(),
    loading: false,
    error: null,
  })

  useEffect(() => {
    const session = authService.getSession()
    if (session) {
      dispatch({ type: 'LOGIN', payload: session })
    }
  }, [])

  const login = async (username, password) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    const result = await authService.login(username, password)
    if (result.ok) {
      dispatch({ type: 'LOGIN', payload: result.user })
    } else {
      dispatch({ type: 'SET_ERROR', payload: result.error })
    }
    dispatch({ type: 'SET_LOADING', payload: false })
    return result
  }

  const logout = () => {
    authService.logout()
    dispatch({ type: 'LOGOUT' })
  }

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be inside AuthProvider')
  return ctx
}
