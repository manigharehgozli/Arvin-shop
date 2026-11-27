import { useRef } from 'react'
import ProductCard from './ProductCard'
import ProductCarouselControls from './ProductCarouselControls'

function ProductCarousel({
  isLoading,
  isError,
  error,
  brands,
  product_images,
  products,
}) {
  const scrollRef = useRef(null)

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

  if (isError)
    return (
      <p className="bg-stone-100 px-8 py-5 dark:bg-zinc-800">{error.message}</p>
    )

  return (
    <div className="relative bg-stone-100 py-5 [--card-w:10rem] sm:[--card-w:12rem] md:[--card-w:13rem] lg:[--card-w:15rem] dark:bg-zinc-800">
      <ProductCarouselControls direction="prev" scrollRef={scrollRef} />

      <div
        ref={scrollRef}
        className="flex snap-x snap-mandatory scroll-pl-8 gap-4 overflow-x-auto px-8 py-2 [scrollbar-color:#71717a_transparent] scrollbar:thin"
      >
        {products.map((product) => {
          const brandName = brands.find((b) => b.id === product.brand_id)?.name
          const image = product_images.find(
            (img) => img.product_id === product.id,
          )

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

      <ProductCarouselControls direction="next" scrollRef={scrollRef} />
    </div>
  )
}

export default ProductCarousel