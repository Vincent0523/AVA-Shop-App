import { useShop } from '../context/ShopContext'
import { productService } from '../services/productService'
import { getProductStatus } from '../utils/stockStatus'

export const useProducts = () => {
  const { products, lowStock, dispatch } = useShop()

  const addProduct = async data => {
    const result = await productService.add(data)
    if (result.ok) {
      dispatch({ type: 'ADD_PRODUCT', payload: result.data })
    }
    return result
  }

  const updateProduct = async (id, data) => {
    const result = await productService.update(id, data)
    if (result.ok) {
      dispatch({ type: 'UPDATE_PRODUCT', payload: result.data })
    }
    return result
  }

  const deleteProduct = async id => {
    const result = await productService.delete(id)
    if (result.ok) {
      dispatch({ type: 'DELETE_PRODUCT', payload: id })
    }
    return result
  }

  const withStatus = products.map(p => ({ ...p, status: getProductStatus(p.quantity) }))

  return { products: withStatus, lowStock, addProduct, updateProduct, deleteProduct }
}
