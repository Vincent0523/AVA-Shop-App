import { useShop } from '../context/ShopContext'
import { useAuth } from '../context/AuthContext'
import { salesService } from '../services/salesService'
import { isToday } from '../utils/dateUtils'

export const useSales = () => {
  const { sales, products, dispatch } = useShop()
  const { currentUser } = useAuth()

  const todaySales = sales.filter(s => isToday(s.date))

  const addSale = async ({ product, quantitySold, paymentMethod }) => {
    const payload = {
      productId: product.id,
      productName: product.name,
      quantitySold,
      price: product.price,
      paymentMethod,
    }
    const result = await salesService.add(payload)
    if (result.ok) {
      const updatedProduct = { ...product, quantity: Math.max(0, product.quantity - quantitySold) }
      dispatch({ type: 'ADD_SALE', payload: { sale: result.data, product: updatedProduct } })
      return { ok: true, amount: result.data.amount }
    }
    return result
  }

  return { sales, todaySales, addSale, products }
}
