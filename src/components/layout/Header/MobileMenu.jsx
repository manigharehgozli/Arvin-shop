import { IoClose } from 'react-icons/io5'
import { Link } from 'react-router-dom'
import Theme from './Theme'
import Language from './Language'
import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'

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
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-10 bg-black/50"
        ></motion.div>
      )}
      <motion.div
        ref={menuRef}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{
          duration: 0.4,
          ease: 'easeInOut',
        }}
        className="fixed top-0 right-0 z-20 h-full w-1/2 rounded-l-3xl bg-stone-300 px-2 dark:bg-zinc-700"
      >
        <div className="flex justify-between">
          <button onClick={() => setOpen(false)} className="p-5">
            <IoClose className="h-auto w-6 cursor-pointer md:w-8 dark:text-stone-100" />
          </button>
          <div className="flex items-center justify-between gap-4 p-2">
            <Language />
            <Theme />
          </div>
        </div>

        <div className="flex flex-col items-center">
          <Link
            to="/shop"
            className="p-5 transition-colors duration-200 hover:text-orange-400 focus:text-orange-600 dark:text-stone-100"
          >
            Shop
          </Link>
          <Link
            to="/shop?new"
            className="p-5 transition-colors duration-200 hover:text-orange-400 focus:text-orange-600 dark:text-stone-100"
          >
            New In
          </Link>
          <Link
            to="/contact"
            className="p-5 transition-colors duration-200 hover:text-orange-400 focus:text-orange-600 dark:text-stone-100"
          >
            Contact
          </Link>
          <Link
            to="/about"
            className="p-5 transition-colors duration-200 hover:text-orange-400 focus:text-orange-600 dark:text-stone-100"
          >
            About
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default MobileMenu
