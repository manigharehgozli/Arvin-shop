import { Link } from 'react-router-dom'
import Logo from './Logo'
import Theme from './Theme'
import Search from './Search'
import Shopping from './Shopping'
import Account from './Account'
import Wishlist from './Wishlist'

const links = [
  { label: 'Shop', to: '/shop' },
  { label: 'New In', to: '/shop?sort=newest' },
  { label: 'Contact', to: '/contact' },
  { label: 'About', to: '/about' },
]

const linkClass =
  'transition-colors duration-200 hover:text-orange-600 focus-visible:text-orange-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600 dark:hover:text-orange-500 dark:focus-visible:text-orange-500'

function Nav() {
  return (
    <nav
      aria-label="Main"
      className="hidden w-full grid-cols-3 items-center lg:grid"
    >
      <ul className="flex items-center gap-8">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="justify-self-center">
        <Logo />
      </div>

      <div className="flex items-center gap-3 justify-self-end">
        <Wishlist />
        <Theme />
        <Search />
        <Shopping />
        <Account />
      </div>
    </nav>
  )
}

export default Nav