import { createContext, useContext, useEffect, useReducer } from 'react'
import { io } from 'socket.io-client'
import { useAuth } from './AuthContext'
import { productService } from '../services/productService'
import { salesService } from '../services/salesService'
import { authService } from '../services/authService'
import { LOW_THRESHOLD } from '../utils/stockStatus'

const ShopContext = createContext(null)

const normalizeSale = sale => {
  if (!sale) return sale
  const soldById = sale.soldById || sale.createdBy?.id || sale.createdBy?._id
  const soldBy = sale.soldBy || sale.createdBy?.name || sale.createdBy?.username || ''
  return {
    ...sale,
    id: sale.id || sale._id,
    soldById,
    soldBy,
  }
}

const normalizeSales = items => Array.isArray(items) ? items.map(normalizeSale) : items

const shopReducer = (state, action) => {
  switch (action.type) {
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload }
    case 'SET_SALES':
      return { ...state, sales: action.payload }
    case 'SET_USERS':
      return { ...state, users: action.payload }
    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] }
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(x => x.id === action.payload.id ? action.payload : x),
      }
    case 'DELETE_PRODUCT':
      return { ...state, products: state.products.filter(x => x.id !== action.payload) }
    case 'ADD_SALE': {
      const sale = action.payload.sale
      const product = action.payload.product
      return {
        ...state,
        sales: [...state.sales, sale],
        products: state.products.map(p => p.id === product.id ? product : p),
      }
    }
    case 'ADD_USER':
      return { ...state, users: [...state.users, action.payload] }
    case 'UPDATE_USER':
      return {
        ...state,
        users: state.users.map(x => x.id === action.payload.id ? action.payload : x),
      }
    case 'DELETE_USER':
      return { ...state, users: state.users.filter(x => x.id !== action.payload) }
    default:
      return state
  }
}

export function ShopProvider({ children }) {
  const { isLoggedIn } = useAuth()
  const [state, dispatch] = useReducer(shopReducer, {
    products: [],
    sales: [],
    users: [],
  })

  useEffect(() => {
    if (!isLoggedIn) {
      dispatch({ type: 'SET_PRODUCTS', payload: [] })
      dispatch({ type: 'SET_SALES', payload: [] })
      dispatch({ type: 'SET_USERS', payload: [] })
      return
    }

    const loadData = async () => {
      const [productsRes, salesRes, usersRes] = await Promise.all([
        productService.getAll(),
        salesService.getAll(),
        authService.getAll(),
      ])

      if (productsRes.ok) dispatch({ type: 'SET_PRODUCTS', payload: productsRes.data })
      if (salesRes.ok) dispatch({ type: 'SET_SALES', payload: normalizeSales(salesRes.data) })
      if (usersRes.ok) dispatch({ type: 'SET_USERS', payload: usersRes.data })
    }

    loadData()
  }, [isLoggedIn])

  useEffect(() => {
    if (!isLoggedIn) return

    const socketUrl = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/api$/, '')
    const socket = io(socketUrl, { transports: ['websocket'] })

    socket.on('sale-created', sale => {
      const normalized = normalizeSale(sale)
      const updatedProduct = normalized.productId
        ? state.products.find(p => p.id === normalized.productId)
        : null
      const newProduct = updatedProduct
        ? { ...updatedProduct, quantity: Math.max(0, updatedProduct.quantity - normalized.quantitySold) }
        : null

      dispatch({ type: 'ADD_SALE', payload: { sale: normalized, product: newProduct || { id: normalized.productId } } })
    })

    return () => {
      socket.disconnect()
    }
  }, [isLoggedIn, state.products])

  const lowStock = state.products.filter(p => p.quantity <= LOW_THRESHOLD)

  return (
    <ShopContext.Provider value={{ ...state, lowStock, dispatch }}>
      {children}
    </ShopContext.Provider>
  )
}

export const useShop = () => {
  const ctx = useContext(ShopContext)
  if (!ctx) throw new Error('useShop must be inside ShopProvider')
  return ctx
}
