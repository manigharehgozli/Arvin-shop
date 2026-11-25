import { useRef } from 'react'
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'
import { useStoreData } from '../../hooks/useStoreData'
import ProductCard from './ProductCard'

function ProductCarousel() {
  const scrollRef = useRef(null)
  const { isLoading, isError, data, error } = useStoreData()

  function scroll(direction) {
    scrollRef.current?.scrollBy({ left: direction * 300, behavior: 'smooth' })
  }

  if (isLoading)
    return (
      <div className="flex gap-4 overflow-hidden bg-stone-100 px-8 py-7 dark:bg-zinc-800">
        {Array.from({ length: 5 }, (_, i) => (
          <div
            key={i}
            className="h-72 w-40 shrink-0 animate-pulse rounded-3xl bg-stone-200 sm:h-80 sm:w-48 md:w-52 lg:h-95 lg:w-60 lg:rounded-4xl dark:bg-zinc-700"
          />
        ))}
      </div>
    )

  if (isError) return <p className="bg-stone-100 px-8 py-5 dark:bg-zinc-800">{error.message}</p>

  const { products, product_images, brands } = data

  const latestProducts = [...products]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 15)

  return (
    <div className="relative bg-stone-100 py-5 dark:bg-zinc-800">
      <button
        type="button"
        aria-label="Previous products"
        onClick={() => scroll(-1)}
        className="absolute top-1/2 left-3 z-20 hidden size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-stone-800 shadow-md transition hover:bg-white md:grid dark:bg-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-600"
      >
        <LuChevronLeft className="size-5" />
      </button>

      <div
        ref={scrollRef}
        className="flex snap-x snap-mandatory scroll-pl-8 gap-4 overflow-x-auto px-8 py-2 [scrollbar-color:#71717a_transparent] [scrollbar-width:thin]"
      >
        {latestProducts.map((product) => {
          const brandName = brands.find((b) => b.id === product.brand_id)?.name
          const image = product_images.find((img) => img.product_id === product.id)

          return (
            <div key={product.id} className="shrink-0 snap-start">
              <ProductCard
                brandName={brandName}
                name={product.name}
                image={image?.main_photo}
                price={product.price}
                discount_percentage={product.discount_percentage}
              />
            </div>
          )
        })}
      </div>

      <button
        type="button"
        aria-label="Next products"
        onClick={() => scroll(1)}
        className="absolute top-1/2 right-3 z-20 hidden size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-stone-800 shadow-md transition hover:bg-white md:grid dark:bg-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-600"
      >
        <LuChevronRight className="size-5" />
      </button>
    </div>
  )
}

export default ProductCarousel