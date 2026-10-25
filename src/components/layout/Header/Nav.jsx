import { Link } from 'react-router-dom'
import Logo from './Logo'
import Language from './Language'
import Theme from './Theme'
import Search from './Search'
import Shopping from './Shopping'
import Account from './Account'

function Nav() {
  return (
    <nav className="hidden w-full items-center justify-between lg:flex">
      <div className="">
        <Link
          to="/shop"
          className="pr-5 transition-colors duration-200 hover:text-orange-400 focus:text-orange-600 dark:text-stone-100"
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

      <div className="absolute left-1/2 -translate-x-1/2">
        <Logo />
      </div>

      <div className="flex items-center gap-4">
        <Language />

        <Theme />

        <Search />

        <Shopping />

        <Account />
      </div>
    </nav>
  )
}

export default Nav
