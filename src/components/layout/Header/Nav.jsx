import { Link } from 'react-router-dom'
import Logo from './Logo'
import Language from './Language'
import Theme from './Theme'
import Search from './Search'
import Shopping from './Shopping'
import Account from './Account'

const links = [
  { label: 'Shop', to: '/shop' },
  { label: 'New In', to: '/shop?sort=new' },
  { label: 'Contact', to: '/contact' },
  { label: 'About', to: '/about' },
]

function Nav() {
  return (
    <nav
      aria-label="Main"
      className="hidden w-full grid-cols-3 items-center lg:grid"
    >
      <ul className="flex items-center gap-8">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="transition-colors duration-200 hover:text-orange-500 focus-visible:text-orange-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900 dark:focus-visible:outline-zinc-50"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="justify-self-center">
        <Logo />
      </div>

      <div className="flex items-center justify-self-end gap-4">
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