import { Link } from 'react-router-dom'

function Brand() {
  return (
    <div className="bg-stone-200 p-8 dark:bg-zinc-900">
      <div>
        <h3 className="text-orange-600">FIND YOUR STYLE</h3>
        <h2 className="pb-5 text-3xl font-bold sm:text-4xl dark:text-stone-50">
          SHOP BY BRAND
        </h2>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <Link to="/shop?brand=adidas">
          {' '}
          <div className="">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/images/brands/adidas.jpg"
                alt="adidas brand"
                className="w-full transition-transform duration-600 hover:scale-120"
              />
            </div>
            <h3 className="pt-3 text-2xl font-bold lg:text-3xl dark:text-stone-50">
              Adidas
            </h3>
            <h4 className="mt-1 text-sm text-stone-600 sm:text-base dark:text-stone-400">
              Sport & Streetwear
            </h4>
          </div>
        </Link>
        <Link to="/shop?brand=nike">
          {' '}
          <div className="">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/images/brands/nike.jpg"
                alt="nike brand"
                className="w-full transition-transform duration-600 hover:scale-120"
              />
            </div>
            <h3 className=" pt-3 text-2xl font-bold lg:text-3xl dark:text-stone-50">
              Nike
            </h3>{' '}
            <h4 className="mt-1 text-sm text-stone-600 sm:text-base dark:text-stone-400">
              Performance & Style
            </h4>
          </div>
        </Link>
        <Link to="/shop?brand=gucci">
          <div className="">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/images/brands/gucci.jpg"
                alt="gucci brand"
                className="w-full transition-transform duration-600 hover:scale-120"
              />
            </div>
            <h3 className=" pt-3 text-2xl font-bold lg:text-3xl dark:text-stone-50">
              Gucci
            </h3>{' '}
            <h4 className="mt-1 text-sm text-stone-600 sm:text-base dark:text-stone-400">
              Luxury Fashion
            </h4>
          </div>
        </Link>
       <Link to="/shop?brand=lacoste">
          <div>
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/images/brands/lacoste.jpg"
                alt="lacoste brand"
                className="w-full transition-transform duration-600 hover:scale-120"
              />
            </div>
            <h3 className=" pt-3 text-2xl font-bold lg:text-3xl dark:text-stone-50">
              Lacoste
            </h3>{' '}
            <h4 className="mt-1 text-sm text-stone-600 sm:text-base dark:text-stone-400">
              Timeless Classics
            </h4>
          </div>
        </Link>
       <Link to="/shop?brand=fila">
          <div className="">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/images/brands/fila.jpg"
                alt="fila brand"
                className="w-full transition-transform duration-600 hover:scale-120"
              />
            </div>
            <h3 className=" pt-3 text-2xl font-bold lg:text-3xl dark:text-stone-50">
              Fila
            </h3>{' '}
            <h4 className="mt-1 text-sm text-stone-600 sm:text-base dark:text-stone-400">
              Retro Sportswear
            </h4>
          </div>
        </Link>
        <Link to="/shop?brand=puma">
          <div className="">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/images/brands/puma.jpg"
                alt="puma brand"
                className="w-full transition-transform duration-600 hover:scale-120"
              />
            </div>
            <h3 className=" pt-3 text-2xl font-bold lg:text-3xl dark:text-stone-50">
              Puma
            </h3>{' '}
            <h4 className="mt-1 text-sm text-stone-600 sm:text-base dark:text-stone-400">
              Sport & Lifestyle
            </h4>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default Brand
