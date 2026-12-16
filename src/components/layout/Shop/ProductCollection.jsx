import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useStoreData } from '../../../hooks/useStoreData'
import { parseFilters, parseVariantColors } from '../../../utils/productFilters'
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

  const sortedProducts = useMemo(() => {
    const products = data?.products ?? []
    const variants = data?.product_variants ?? []
    const { brands, categories, colors, price } = parseFilters(searchParams)
    const sort = searchParams.get('sort') || 'rating'

    const min = price.min === '' ? null : Number(price.min)
    const max = price.max === '' ? null : Number(price.max)

    const colorsByProduct = new Map()

    if (colors.length > 0) {
      for (const variant of variants) {
        const id = Number(variant.product_id)
        const set = colorsByProduct.get(id) ?? new Set()

        parseVariantColors(variant.colors).forEach((c) => set.add(c))
        colorsByProduct.set(id, set)
      }
    }

    return products
      .filter((product) => {
        const productPrice = Number(product.price)

        if (brands.length > 0 && !brands.includes(String(product.brand_id)))
          return false

        if (
          categories.length > 0 &&
          !categories.includes(String(product.category_id))
        )
          return false

        if (min !== null && productPrice < min) return false
        if (max !== null && productPrice > max) return false

        if (colors.length > 0) {
          const productColors = colorsByProduct.get(Number(product.id))

          if (!productColors || !colors.some((c) => productColors.has(c)))
            return false
        }

        return true
      })
      .sort(sorters[sort] || sorters.rating)
  }, [data, searchParams])

  const productsNum = sortedProducts.length
  const totalPages = Math.ceil(productsNum / PRODUCTS_PER_PAGE)

  const requestedPage = Math.floor(Number(searchParams.get('page'))) || 1
  const currentPage = Math.min(
    Math.max(requestedPage, 1),
    Math.max(totalPages, 1),
  )

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE
  const endIndex = Math.min(startIndex + PRODUCTS_PER_PAGE, productsNum)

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