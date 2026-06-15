import { apiService } from './apiService'

const normalizeProduct = product => product ? ({ ...product, id: product.id || product._id }) : product
const normalizeList = items => Array.isArray(items) ? items.map(normalizeProduct) : items

export const productService = {
  getAll: async () => {
    const result = await apiService.request('/products')
    if (result.ok) result.data = normalizeList(result.data)
    return result
  },

  add: async product => {
    const result = await apiService.request('/products', {
      method: 'POST',
      body: JSON.stringify(product),
    })
    if (result.ok) result.data = normalizeProduct(result.data)
    return result
  },

  update: async (id, updates) => {
    const result = await apiService.request(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    })
    if (result.ok) result.data = normalizeProduct(result.data)
    return result
  },

  delete: async id => await apiService.request(`/products/${id}`, { method: 'DELETE' }),
}
