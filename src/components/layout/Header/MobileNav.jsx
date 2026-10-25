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
      <nav className="relative flex w-full items-center justify-between">
        <div className="absolute left-1/2 -translate-x-1/2">
          <Logo />
        </div>

        <div>
          <Search />
        </div>

        <div className="flex items-center justify-between gap-4">
          <Shopping />

          <Account />

          <button onClick={() => setOpen(!open)}>
            <IoIosMenu className="h-auto w-6 cursor-pointer md:w-8 dark:text-stone-100" />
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
