import { IoIosMenu } from 'react-icons/io'
import Logo from './Logo'
import Search from './Search'
import Shopping from './Shopping'
import Account from './Account'
import { useState } from 'react'
import MobileMenu from './MobileMenu'
import { AnimatePresence } from 'motion/react'

function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <div className="lg:hidden">
      <nav
        aria-label="Main"
        className="grid w-full grid-cols-3 items-center"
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
            className="grid size-10 cursor-pointer place-items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:focus-visible:outline-zinc-50"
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