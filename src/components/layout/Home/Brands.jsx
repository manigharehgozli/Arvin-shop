import { Link } from 'react-router-dom'
import { useStoreData } from '../../../hooks/useStoreData'

function Brands() {
  const { isLoading, isError, data, error } = useStoreData()

  return (
    <section className="flex min-h-svh flex-col bg-stone-200 p-6 sm:p-8 lg:min-h-0 lg:p-12 dark:bg-zinc-900">
      <div className="shrink-0 pb-4 sm:pb-5 lg:pb-8">
        <p className="text-xs font-medium tracking-widest text-stone-500 uppercase dark:text-zinc-400">
          Find your style
        </p>
        <h2 className="mt-1 text-3xl font-bold sm:text-4xl dark:text-zinc-50">
          SHOP BY BRAND
        </h2>
      </div>

      {isError ? (
        <p className="dark:text-zinc-50">{error.message}</p>
      ) : (
        <div className="grid flex-1 auto-rows-fr grid-cols-2 gap-3 sm:gap-30 lg:flex-none lg:auto-rows-auto lg:grid-cols-[repeat(3,18rem)] lg:justify-center lg:gap-y-10">
          {isLoading
            ? Array.from({ length: 6 }, (_, i) => (
                <div
                  key={i}
                  className="min-h-40 animate-pulse rounded-2xl bg-stone-300 lg:aspect-square lg:min-h-0 dark:bg-zinc-800"
                />
              ))
            : data?.brands?.map((brand) => {
                const slug = brand.name.toLowerCase()

                return (
                  <Link
                    key={brand.id}
                    to={`/shop?brand=${slug}`}
                    className="group relative min-h-40 overflow-hidden rounded-2xl bg-stone-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900 lg:aspect-square lg:min-h-0 dark:bg-zinc-800 dark:focus-visible:outline-zinc-50"
                  >
                    <img
                      src={brand.image}
                      alt={brand.name}
                      className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    />

                    <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 via-black/30 to-transparent px-3 pt-10 pb-3 sm:px-4 sm:pb-4 lg:px-5 lg:pb-5">
                      <h3 className="text-lg leading-tight font-bold text-white sm:text-2xl lg:text-3xl">
                        {brand.name}
                      </h3>
                    </div>
                  </Link>
                )
              })}
        </div>
      )}
    </section>
  )
}

export default Brands