import { Link } from 'react-router-dom'
import ProductCarousel from '../components/products/ProductCarousel'
import { getProductSelectors } from '../components/products/productSelectors'
import { useStoreData } from '../hooks/useStoreData'

function ProductSection({ title, type, to = '/shop' }) {
  const { isLoading, isError, data, error } = useStoreData()

  const products = data ? (getProductSelectors(data.products)[type] ?? []) : []

  return (
    <section>
      <div className="flex items-baseline justify-between bg-stone-100 px-8 pt-8 dark:bg-zinc-800 dark:text-zinc-50">
        <h3 className="text-2xl font-bold">{title}</h3>
        <Link
          to={to}
          className="text-sm font-medium text-stone-600 underline-offset-4 transition-colors hover:text-stone-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          See all →
        </Link>
      </div>

      <ProductCarousel
        isLoading={isLoading}
        isError={isError}
        error={error}
        brands={data?.brands ?? []}
        product_images={data?.product_images ?? []}
        products={products}
      />
    </section>
  )
}

export default ProductSection