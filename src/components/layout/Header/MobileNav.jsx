import { IoIosMenu } from 'react-icons/io'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import Language from './Language'
import Theme from './Theme'
import Search from './Search'
import Shopping from './Shopping'
import Account from './Account'

function MobileNav() {
  return (
    <nav className="relative flex w-full items-center justify-between lg:hidden">
      <div className="absolute left-1/2 -translate-x-1/2">
        <Logo />
      </div>

      <div className="flex items-center justify-end gap-4">
        <Search />
      </div>

      <div className="hidden">
        <Link
          to="/shop"
          className="px-5 transition-colors duration-200 hover:text-orange-400 focus:text-orange-600 dark:text-stone-100"
        >
          Shop
        </Link>
        <Link
          to="/shop?new"
          className="px-5 transition-colors duration-200 hover:text-orange-400 focus:text-orange-600 dark:text-stone-100"
        >
          New In
        </Link>
        <Link
          to="/contact"
          className="px-5 transition-colors duration-200 hover:text-orange-400 focus:text-orange-600 dark:text-stone-100"
        >
          Contact
        </Link>
        <Link
          to="/about"
          className="px-5 transition-colors duration-200 hover:text-orange-400 focus:text-orange-600 dark:text-stone-100"
        >
          About
        </Link>
      </div>

      <div className="flex items-center justify-between gap-4">
        <Shopping />

        <Account />

        <IoIosMenu className="h-auto w-6 md:w-8 dark:text-stone-100" />
      </div>
    </nav>
  )
}

export default MobileNav
