import { useStoreData } from '../../../hooks/useStoreData'
import ProductList from './ProductList'

function ProductCollection() {
  const { isLoading, isError, data, error } = useStoreData()
  const products = [...(data?.products ?? [])].sort((a, b) => a.id - b.id)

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
