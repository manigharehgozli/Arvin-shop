import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <div className="flex w-full flex-col justify-between gap-4 bg-stone-100 px-4 pt-4 sm:px-6 md:gap-6 lg:flex-row lg:items-center lg:gap-10 lg:px-10 dark:bg-neutral-800">
      <div>
        <h1 className="font-anton text-6xl lg:text-9xl dark:text-stone-50">
          WE
          <br />
          DON'T
          <br />
          DO
          <br />
          <span className="text-orange-600"> AVERAGE.</span>
        </h1>
        <Link
          to="/shop"
          className="my-5 inline-flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-orange-600 p-2 text-xs transition-colors duration-200 hover:bg-orange-600  lg:p-3 lg:text-2xl dark:text-stone-50 dark:hover:text-neutral-900"
        >
          SHOP NOW
          <FiArrowUpRight />
        </Link>
      </div>
      <img
        src="https://gqycwsjrllcvhklbjwaf.supabase.co/storage/v1/object/public/banners/hero-model.png"
        alt="Model wearing the latest streetwear collection"
        className="w-60 shrink-0 self-end sm:w-64 lg:w-auto lg:max-w-xl"
      />
    </div>
  )
}

export default Hero
