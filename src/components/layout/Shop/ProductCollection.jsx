import { useSearchParams } from 'react-router-dom'
import { useStoreData } from '../../../hooks/useStoreData'
import ProductList from './ProductList'

function ProductCollection() {
  const { isLoading, isError, data, error } = useStoreData()
  const [searchParams] = useSearchParams()
  const sort = searchParams.get('sort') || 'rating'

  let products
  const productsCopy = [...(data?.products ?? [])]
  if (sort === 'rating') {
    products = productsCopy.sort((a, b) => b.average_rating - a.average_rating)
  } else if (sort === 'newest') {
    products = productsCopy.sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at),
    )
  } else if (sort === 'sales') {
    products = productsCopy.sort((a, b) => b.sales_count - a.sales_count)
  } else if (sort === 'higherPrice') {
    products = productsCopy.sort((a, b) => b.price - a.price)
  } else if (sort === 'lowerPrice') {
    products = productsCopy.sort((a, b) => a.price - b.price)
  } else {
    products = productsCopy.sort((a, b) => b.average_rating - a.average_rating)
  }

  return (
    <div className="flex w-full">
      <ProductList
        isLoading={isLoading}
        isError={isError}
        error={error}
        brands={data?.brands ?? []}
        product_images={data?.product_images ?? []}
        products={products}
      />
    </div>
  )
}

export default ProductCollection
