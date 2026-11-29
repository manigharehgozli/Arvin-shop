import { useEffect, useRef, useState } from 'react'
import { LuCheck, LuChevronDown, LuGlobe } from 'react-icons/lu'

const languages = [
  { code: 'fa', short: 'FA', label: 'فارسی' },
  { code: 'en', short: 'EN', label: 'English' },
]

function Language() {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState('fa')
  const ref = useRef(null)

  const current = languages.find((l) => l.code === selected)

  useEffect(() => {
    if (!isOpen) return

    function handleClickOutside(e) {
      if (!ref.current?.contains(e.target)) setIsOpen(false)
    }
    function handleEscape(e) {
      if (e.key === 'Escape') setIsOpen(false)
    }
    function handleScroll() {
      setIsOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isOpen])

  function handleSelect(code) {
    setSelected(code)
    setIsOpen(false)
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label="Select language"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-9 cursor-pointer items-center gap-1.5 px-1 text-sm font-medium text-stone-900 transition-colors duration-200 hover:border-stone-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:border-zinc-600 dark:text-zinc-50 dark:hover:border-zinc-400 dark:focus-visible:outline-zinc-50"
      >
        <LuGlobe className="size-4" />
        {current.short}
        <LuChevronDown
          className={`size-4 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label="Languages"
          className="absolute right-0 z-50 mt-2 w-40 overflow-hidden rounded-2xl border border-stone-200 bg-white p-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-800"
        >
          {languages.map(({ code, short, label }) => (
            <li key={code} role="option" aria-selected={code === selected}>
              <button
                type="button"
                onClick={() => handleSelect(code)}
                className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm text-stone-900 transition-colors hover:bg-stone-100 dark:text-zinc-50 dark:hover:bg-zinc-700"
              >
                <span className="flex items-center gap-2">
                  <span className="w-6 text-xs font-bold text-stone-500 dark:text-zinc-400">
                    {short}
                  </span>
                  {label}
                </span>
                {code === selected && <LuCheck className="size-4" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Language