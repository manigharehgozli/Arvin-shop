import { LuArrowUpRight } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { useStoreData } from '../../../hooks/useStoreData'
import Skeleton from '../../ui/Skeleton'

function Category() {
  const { isLoading, isError, data, error } = useStoreData()

  const categories = data?.categories ? [...data.categories].reverse() : []

  return (
    <section className="w-full bg-stone-200 p-6 sm:p-8 lg:p-12 dark:bg-zinc-900">
      <div className="pb-4 sm:pb-5 lg:pb-8">
        <p className="text-xs font-medium tracking-widest text-stone-500 uppercase dark:text-zinc-400">
          Browse
        </p>
        <h2 className="mt-1 text-3xl font-bold sm:text-4xl dark:text-zinc-50">
          SHOP BY CATEGORY
        </h2>
      </div>

      {isError ? (
        <p className="dark:text-zinc-50">{error.message}</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
          {isLoading
            ? Array.from({ length: 4 }, (_, i) => (
                <div
                  key={i}
                  className="flex flex-col rounded-3xl border-2 border-transparent bg-white p-1.5 shadow-sm lg:rounded-4xl lg:p-2 dark:bg-zinc-800"
                >
                  <Skeleton className="aspect-square rounded-2xl lg:rounded-3xl" />

                  <div className="flex items-center justify-between gap-2 px-2 py-3 lg:px-3 lg:py-4">
                    <Skeleton className="h-5 w-2/3 rounded-md lg:h-6" />
                    <Skeleton className="size-8 shrink-0 rounded-full" />
                  </div>
                </div>
              ))
            : categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/shop?category=${encodeURIComponent(category.name.toLowerCase())}`}
                  className="group flex flex-col rounded-3xl border-2 border-transparent bg-white p-1.5 text-stone-900 shadow-sm transition-colors duration-300 hover:border-stone-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900 lg:rounded-4xl lg:p-2 dark:bg-zinc-800 dark:text-zinc-50 dark:hover:border-zinc-500 dark:focus-visible:outline-zinc-50"
                >
                  <div className="aspect-square overflow-hidden rounded-2xl bg-stone-100 lg:rounded-3xl dark:bg-zinc-800">
                    <img
                      src={category.image}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 px-2 py-3 lg:px-3 lg:py-4">
                    <h3 className="text-base font-bold sm:text-lg lg:text-xl">
                      {category.name}
                    </h3>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-stone-800 text-stone-800 transition-colors duration-300 group-hover:bg-stone-800 group-hover:text-white dark:border-zinc-100 dark:text-zinc-100 dark:group-hover:bg-zinc-100 dark:group-hover:text-zinc-900">
                      <LuArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Link>
              ))}
        </div>
      )}
    </section>
  )
}

export default Category
