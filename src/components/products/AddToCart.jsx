import { useState } from 'react'
import { LuCheck, LuShoppingCart } from 'react-icons/lu'
import Skeleton from '../ui/Skeleton'

function AddToCart({ isLoading = false }) {
  const [isAdded, setIsAdded] = useState(false)

  return (
    <div className="px-1 pt-3 pb-1">
      {isLoading ? (
        <Skeleton className="h-10 w-full rounded-full" />
      ) : (
        <button
          type="button"
          aria-pressed={isAdded}
          onClick={() => setIsAdded((prev) => !prev)}
          className={`group flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 text-xs font-medium transition-colors duration-300 sm:text-sm ${
            isAdded
              ? 'border-stone-800 bg-stone-800 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
              : 'border-stone-800 bg-transparent text-stone-800 hover:bg-stone-800 hover:text-white dark:border-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-900'
          }`}
        >
          {isAdded ? (
            <>
              <LuCheck className="size-4" />
              <span className="group-hover:hidden">Added</span>
              <span className="hidden group-hover:inline">Remove</span>
            </>
          ) : (
            <>
              <LuShoppingCart className="size-4" />
              Add to cart
            </>
          )}
        </button>
      )}
    </div>
  )
}

export default AddToCart