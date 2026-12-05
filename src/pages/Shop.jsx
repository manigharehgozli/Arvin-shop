import ProductCollection from '../components/layout/Shop/ProductCollection'
import ProductFilters from '../components/layout/Shop/ProductFilters'
import ProductSort from '../components/layout/Shop/ProductSort'

function Shop() {
  return (
    <div className="min-h-screen bg-stone-100 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-360 flex-col gap-8 p-4 md:p-8 lg:flex-row lg:items-start">
        <aside className="w-full shrink-0 lg:w-72">
          <ProductFilters />
        </aside>

        <main className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              showi
            </span>
            <ProductSort />
          </div>

          <ProductCollection />
        </main>
      </div>
    </div>
  )
}

export default Shop