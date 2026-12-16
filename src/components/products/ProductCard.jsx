import { useSearchParams } from 'react-router-dom'
import { LuStar, LuFlame, LuClock } from 'react-icons/lu'
import Skeleton from '../ui/Skeleton'
import AddToCart from './AddToCart'
import ProductActions from './ProductActions'
import ProductPrice from './ProductPrice'

const actionsAnimation = [
  '[&_button]:transition-[opacity,translate,color,background-color] [&_button]:duration-200 [&_button]:ease-out',
  'pointer-fine:[&_button]:pointer-events-none pointer-fine:[&_button]:translate-y-1 pointer-fine:[&_button]:opacity-0',
  'pointer-fine:group-hover:[&_button]:pointer-events-auto pointer-fine:group-hover:[&_button]:translate-y-0 pointer-fine:group-hover:[&_button]:opacity-100',
  'pointer-fine:group-focus-within:[&_button]:pointer-events-auto pointer-fine:group-focus-within:[&_button]:translate-y-0 pointer-fine:group-focus-within:[&_button]:opacity-100',
].join(' ')

// مشترک بین متن واقعی و اسکلتون تا ارتفاعشون یکی باشه
const nameClass = 'min-h-[2lh] text-xs leading-snug sm:text-sm lg:text-base'
const brandClass = 'mt-0.5 text-[11px] sm:text-xs'

function getBadge(sort, { average_rating, sales_count, created_at }) {
  if (sort === 'rating' && average_rating != null)
    return { Icon: LuStar, text: Number(average_rating).toFixed(1) }

  if (sort === 'sales' && sales_count != null)
    return { Icon: LuFlame, text: `${sales_count} sold` }

  if (sort === 'newest' && created_at)
    return {
      Icon: LuClock,
      text: new Date(created_at).toLocaleDateString('en', {
        month: 'short',
        year: 'numeric',
      }),
    }

  return null
}

function TextSkeleton({ width }) {
  return (
    <div className="flex h-[1lh] items-center">
      <Skeleton className={`h-3/4 rounded-md ${width}`} />
    </div>
  )
}

function ProductCard({
  isLoading = false,
  brandName,
  name,
  image,
  price,
  discount_percentage,
  average_rating,
  sales_count,
  created_at,
  className = 'w-44 min-[400px]:w-48 sm:w-52 md:w-56 lg:w-60',
}) {
  const [searchParams] = useSearchParams()
  const sort = searchParams.get('sort') || 'rating'
  const badge = getBadge(sort, { average_rating, sales_count, created_at })
  const hasBadgeSkeleton = ['rating', 'sales', 'newest'].includes(sort)

  return (
    <div
      aria-busy={isLoading}
      className={`group relative h-full rounded-3xl border-2 border-transparent transition-colors duration-300 lg:rounded-4xl ${className} ${
        isLoading ? '' : 'hover:border-stone-400 dark:hover:border-zinc-500'
      }`}
    >
      <div className={actionsAnimation}>
        <ProductActions isLoading={isLoading} />
      </div>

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
              <div className={nameClass}>
                <TextSkeleton width="w-full" />
                <TextSkeleton width="w-3/5" />
              </div>
              <div className={brandClass}>
                <TextSkeleton width="w-2/5" />
              </div>
            </>
          ) : (
            <>
              <h4 className={`line-clamp-2 font-semibold ${nameClass}`}>
                {name}
              </h4>
              <p
                className={`truncate font-medium tracking-wide text-stone-500 uppercase dark:text-zinc-400 ${brandClass}`}
              >
                {brandName}
              </p>
            </>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between gap-1">
          <div className="min-w-0 flex-1">
            <ProductPrice
              isLoading={isLoading}
              price={price}
              discount_percentage={discount_percentage}
            />
          </div>

          {isLoading
            ? hasBadgeSkeleton && (
                <Skeleton className="mr-1 mb-1 h-6 w-12 shrink-0 rounded-full" />
              )
            : badge && (
                <span className="mr-1 mb-1 flex shrink-0 items-center gap-1 rounded-full bg-stone-100 px-2 py-1 text-[10px] font-semibold text-stone-700 sm:text-[11px] dark:bg-zinc-800 dark:text-zinc-300">
                  <badge.Icon className="size-3" aria-hidden="true" />
                  {badge.text}
                </span>
              )}
        </div>

        <AddToCart isLoading={isLoading} />
      </div>
    </div>
  )
}

export default ProductCard