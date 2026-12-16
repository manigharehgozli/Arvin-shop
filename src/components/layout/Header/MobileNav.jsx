import { IoIosMenu } from 'react-icons/io'
import { AnimatePresence } from 'motion/react'
import Logo from './Logo'
import Search from './Search'
import Shopping from './Shopping'
import Account from './Account'
import MobileMenu from './MobileMenu'

function MobileNav({ open, setOpen }) {
  return (
    <div className="lg:hidden">
      <nav
        aria-label="Main"
        className="grid w-full grid-cols-[1fr_auto_1fr] items-center"
      >
        <div className="justify-self-start">
          <Search />
        </div>

        <div className="justify-self-center">
          <Logo />
        </div>

        <div className="flex items-center justify-self-end">
          <Shopping />
          <Account />
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="grid size-10 cursor-pointer place-items-center transition-colors hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 dark:hover:text-orange-500"
          >
            <IoIosMenu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && <MobileMenu open={open} setOpen={setOpen} />}
      </AnimatePresence>
    </div>
  )
}

export default MobileNav