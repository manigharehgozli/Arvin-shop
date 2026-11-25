import { useQuery } from '@tanstack/react-query'
import { getStoreData } from '../services/storeDataService'

export function useStoreData() {
  return useQuery({
    queryKey: [
      'products',
      'product_images',
      'product_variants',
      'brands',
      'categories',
    ],
    queryFn: getStoreData,
  })
}
