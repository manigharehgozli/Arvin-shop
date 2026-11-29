import { useRef, useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'motion/react'
import MobileNav from './MobileNav'
import Nav from './Nav'

function Header() {
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastY = useRef(0)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const diff = y - lastY.current
    lastY.current = y

    if (menuOpen) return

    if (y < 80) {
      setHidden(false)
    } else if (Math.abs(diff) > 8) {
      setHidden(diff > 0)
    }
  })

  return (
    <motion.header
      animate={{ y: hidden && !menuOpen ? '-100%' : 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="sticky top-0 z-40 bg-transparent px-2"
    >
      <div className="rounded-b-2xl bg-stone-300 px-2 py-3 text-stone-900 lg:px-12 lg:py-4 dark:bg-zinc-700 dark:text-zinc-50">
        <Nav />
        <MobileNav open={menuOpen} setOpen={setMenuOpen} />
      </div>
    </motion.header>
  )
}

export default Header