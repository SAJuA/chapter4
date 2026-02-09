import type { Product } from '../types'

export const useProducts = () => {
  const config = useRuntimeConfig()
  // Ensure 'laravelApiUrl' is defined in your nuxt.config.ts public runtime config
  const baseUrl = config.public.laravelApiUrl || 'http://localhost:8000/api'

  const fetchProducts = async (): Promise<Product[]> => {
    try {
      const { data, error } = await useFetch<Product[]>('/products', {
        baseURL: baseUrl
      })
      
      if (error.value) {
        console.error('Laravel API Error:', error.value)
        return []
      }
      
      return data.value || []
    } catch (err) {
      console.error('Failed to fetch products', err)
      return []
    }
  }

  const fetchProduct = async (slug: string) => {
    const { data, error } = await useFetch<Product>(`/products/${slug}`, {
      baseURL: baseUrl
    })
    return data.value
  }

  return {
    fetchProducts,
    fetchProduct
  }
}