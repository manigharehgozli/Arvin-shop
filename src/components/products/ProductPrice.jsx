import Skeleton from '../ui/Skeleton'

const fmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

function ProductPrice({ isLoading = false, price, discount_percentage }) {
  const hasDiscount = discount_percentage > 0
  const originalPrice = hasDiscount
    ? price / (1 - discount_percentage / 100)
    : price

  return (
    <div className="mt-auto flex flex-col-reverse gap-1 px-1 pt-2 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-2">
      {isLoading ? (
        <>
          <Skeleton className="h-5 w-16 rounded-md sm:h-6" />
          <div className="flex items-center gap-2 lg:contents">
            <Skeleton className="h-4 w-12 rounded-md" />
            <Skeleton className="h-6 w-10 rounded-md" />
          </div>
        </>
      ) : (
        <>
          <span className="text-sm font-bold text-stone-900 sm:text-base dark:text-zinc-50">
            {fmt.format(price)}
          </span>

          {hasDiscount && (
            <div className="flex items-center gap-2 lg:contents">
              <span className="order-1 text-xs text-stone-500 line-through lg:order-2 dark:text-zinc-400">
                {fmt.format(originalPrice)}
              </span>
              <span className="order-2 rounded-md bg-orange-100 px-1.5 py-0.5 text-xs font-medium text-orange-700 lg:order-1 dark:bg-orange-950 dark:text-orange-400">
                -{discount_percentage}%
              </span>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default ProductPrice