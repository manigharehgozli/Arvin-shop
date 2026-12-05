import AddToCart from "../../products/AddToCart"
import ProductActions from "../../products/ProductActions"
import ProductPrice from "../../products/ProductPrice"
import Skeleton from "../../ui/Skeleton"

function ProductCard({
  isLoading = false,
  brandName,
  name,
  image,
  price,
  discount_percentage,
}) {
  return (
    <div
      className={`relative h-full w-44 rounded-3xl border-2 border-transparent transition-colors duration-300 min-[400px]:w-48 sm:w-52 md:w-56 lg:w-60 lg:rounded-4xl ${
        isLoading ? '' : 'hover:border-stone-400 dark:hover:border-zinc-500'
      }`}
    >
      <ProductActions isLoading={isLoading} />

      <div
        className={`flex h-full flex-col rounded-3xl bg-white p-1.5 text-left text-stone-900 shadow-sm lg:rounded-4xl lg:p-2 dark:bg-zinc-900 dark:text-zinc-50 ${
          isLoading ? '' : 'cursor-pointer'
        }`}
      >
        <div className="overflow-hidden rounded-2xl bg-stone-100 lg:rounded-3xl dark:bg-zinc-800">
          {isLoading ? (
            <Skeleton className="aspect-square w-full" />
          ) : (
            <img
              src={image}
              alt={name}
              className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-105"
              loading="lazy"
              decoding="async"
            />
          )}
        </div>

        <div className="px-1 pt-2">
          {isLoading ? (
            <>
              <Skeleton className="h-3.5 w-full rounded-md sm:h-4 lg:h-5" />
              <Skeleton className="mt-1 h-3.5 w-3/5 rounded-md sm:h-4 lg:h-5" />
              <Skeleton className="mt-1.5 h-3 w-1/3 rounded-md" />
            </>
          ) : (
            <>
              <h4 className="line-clamp-2 text-xs leading-snug font-semibold sm:text-sm lg:text-base">
                {name}
              </h4>
              <p className="mt-0.5 truncate text-[11px] font-medium tracking-wide text-stone-500 uppercase sm:text-xs dark:text-zinc-400">
                {brandName}
              </p>
            </>
          )}
        </div>

        <ProductPrice
          isLoading={isLoading}
          price={price}
          discount_percentage={discount_percentage}
        />

        <AddToCart isLoading={isLoading} />
      </div>
    </div>
  )
}

export default ProductCard
