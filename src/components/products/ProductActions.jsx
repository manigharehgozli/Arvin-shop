import { useState } from 'react'
import { LuHeart, LuShare2 } from 'react-icons/lu'
import Skeleton from '../ui/Skeleton'

const iconBtn =
  'pointer-events-auto grid size-9 cursor-pointer place-items-center rounded-full bg-white/80 text-stone-900 backdrop-blur transition hover:bg-white'

function ProductActions({ isLoading = false }) {
  const [isLiked, setIsLiked] = useState(false)

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-3 pt-3 lg:px-5 lg:pt-5">
      {isLoading ? (
        <>
          <Skeleton className="size-9 rounded-full" />
          <Skeleton className="size-9 rounded-full" />
        </>
      ) : (
        <>
          <button
            type="button"
            aria-label="Add to wishlist"
            aria-pressed={isLiked}
            onClick={() => setIsLiked((prev) => !prev)}
            className={iconBtn}
          >
            <LuHeart
              className={`size-4 transition-all lg:size-5 ${
                isLiked ? 'fill-current' : ''
              }`}
            />
          </button>

          <button type="button" aria-label="Share product" className={iconBtn}>
            <LuShare2 className="size-4 lg:size-5" />
          </button>
        </>
      )}
    </div>
  )
}

export default ProductActions