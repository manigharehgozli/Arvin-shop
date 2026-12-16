import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { IoClose } from 'react-icons/io5'
import Theme from './Theme'
import Wishlist from './Wishlist'

const links = [
  { label: 'Shop', to: '/shop' },
  { label: 'New In', to: '/shop?sort=newest' },
  { label: 'Contact', to: '/contact' },
  { label: 'About', to: '/about' },
]

function MobileMenu({ open, setOpen }) {
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [setOpen])

  return (
    <div>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-10 bg-black/50"
        />
      )}

      <motion.div
        ref={menuRef}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="fixed top-0 right-0 z-20 h-dvh w-1/2 rounded-l-2xl border-l border-stone-200 bg-white px-2 text-stone-900 shadow-lg dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
      >
        <div className="flex justify-between">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="cursor-pointer p-5 transition-colors hover:text-orange-600 dark:hover:text-orange-500"
          >
            <IoClose className="h-auto w-6 md:w-8" aria-hidden="true" />
          </button>
          <div className="flex items-center justify-between gap-1 p-2">
            <Wishlist />
            <Theme />
          </div>
        </div>

        <div className="flex flex-col items-center">
          {links.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className="p-5 transition-colors duration-200 hover:text-orange-600 focus-visible:text-orange-600 dark:hover:text-orange-500 dark:focus-visible:text-orange-500"
            >
              {label}
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default MobileMenu