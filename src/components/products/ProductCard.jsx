import AddToCart from './AddToCart'
import ProductActions from './ProductActions'
import ProductPrice from './ProductPrice'

function ProductCard({ brandName, name, image, price, discount_percentage }) {
  return (
<div className="relative h-full w-44 rounded-3xl border-2 border-transparent transition-colors duration-300 hover:border-stone-400 min-[400px]:w-48 sm:w-52 md:w-56 lg:w-60 lg:rounded-4xl dark:hover:border-zinc-500">      <ProductActions />

      <div className="flex h-full cursor-pointer flex-col rounded-3xl bg-white p-1.5 text-left text-stone-900 shadow-sm lg:rounded-4xl lg:p-2 dark:bg-zinc-900 dark:text-zinc-50">
        <div className="overflow-hidden rounded-2xl bg-stone-100 lg:rounded-3xl dark:bg-zinc-800">
          <img
            src={image}
            alt={name}
            className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
          decoding="async"
          />
        </div>

        <div className="px-1 pt-2">
          <h4 className="line-clamp-2 text-xs leading-snug font-semibold sm:text-sm lg:text-base">
            {name}
          </h4>
          <p className="mt-0.5 truncate text-[11px] font-medium tracking-wide text-stone-500 uppercase sm:text-xs dark:text-zinc-400">
            {brandName}
          </p>
        </div>

        <ProductPrice price={price} discount_percentage={discount_percentage} />

        <AddToCart />
      </div>
    </div>
  )
}

export default ProductCard
