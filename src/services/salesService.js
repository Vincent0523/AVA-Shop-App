import { apiService } from './apiService'

const normalizeSale = sale => {
  if (!sale) return sale
  const soldById = sale.createdBy?.id || sale.createdBy?._id || sale.soldById
  const soldBy = sale.createdBy?.name || sale.createdBy?.username || sale.soldBy || ''
  return {
    ...sale,
    id: sale.id || sale._id,
    soldById,
    soldBy,
  }
}

const normalizeList = items => Array.isArray(items) ? items.map(normalizeSale) : items

export const salesService = {
  getAll: async () => {
    const result = await apiService.request('/sales')
    if (result.ok) result.data = normalizeList(result.data)
    return result
  },

  add: async sale => {
    const result = await apiService.request('/sales', {
      method: 'POST',
      body: JSON.stringify(sale),
    })
    if (result.ok) result.data = normalizeSale(result.data)
    return result
  },
}
