import { useSearchParams } from 'react-router-dom'
import { useStoreData } from '../../../hooks/useStoreData'
import ProductList from './ProductList'
import ProductCount from './ProductCount'
import ProductPagination from './ProductPagination'
import ProductSort from './ProductSort'

const PRODUCTS_PER_PAGE = 12

const sorters = {
  rating: (a, b) => b.average_rating - a.average_rating,
  newest: (a, b) => new Date(b.created_at) - new Date(a.created_at),
  sales: (a, b) => b.sales_count - a.sales_count,
  higherPrice: (a, b) => b.price - a.price,
  lowerPrice: (a, b) => a.price - b.price,
}

function ProductCollection() {
  const { isLoading, isError, data, error } = useStoreData()
  const [searchParams, setSearchParams] = useSearchParams()

  const sort = searchParams.get('sort') || 'rating'
  const allProducts = data?.products ?? []
  const productsNum = allProducts.length
  const totalPages = Math.ceil(productsNum / PRODUCTS_PER_PAGE)

  const requestedPage = Math.floor(Number(searchParams.get('page'))) || 1
  const currentPage = Math.min(
    Math.max(requestedPage, 1),
    Math.max(totalPages, 1),
  )

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE
  const endIndex = startIndex + PRODUCTS_PER_PAGE

  const sortedProducts = [...allProducts].sort(sorters[sort] || sorters.rating)
  const visibleProducts = sortedProducts.slice(startIndex, endIndex)

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <ProductCount
          productsNum={productsNum}
          startIndex={startIndex}
          endIndex={endIndex}
        />

        <ProductSort />
      </div>
      <ProductList
        isLoading={isLoading}
        isError={isError}
        error={error}
        brands={data?.brands ?? []}
        product_images={data?.product_images ?? []}
        products={visibleProducts}
      />
      <ProductPagination
        totalPages={totalPages}
        currentPage={currentPage}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
      />
    </div>
  )
}

export default ProductCollection
