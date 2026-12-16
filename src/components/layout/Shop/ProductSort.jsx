import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LuArrowUpDown, LuCheck, LuChevronDown } from 'react-icons/lu'

const sortOptions = [
  { value: 'rating', label: 'Highest Rated' },
  { value: 'sales', label: 'Best Selling' },
  { value: 'newest', label: 'Newest' },
  { value: 'higherPrice', label: 'Highest Price' },
  { value: 'lowerPrice', label: 'Lowest Price' },
]

function ProductSort() {
  const [searchParams, setSearchParams] = useSearchParams()
  const sort = searchParams.get('sort') || 'rating'

  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef(null)

  const current =
    sortOptions.find((option) => option.value === sort) || sortOptions[0]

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

function handleSelect(value) {
  setSearchParams((prev) => {
    prev.set('sort', value)
    prev.delete('page')
    return prev
  })
  setIsOpen(false)
}

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-9 cursor-pointer items-center gap-1.5 px-1 text-sm font-medium text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:text-zinc-50 dark:focus-visible:outline-zinc-50"
      >
        <LuArrowUpDown className="size-4" aria-hidden="true" />
        <span className="sr-only">Sort by:</span>
        {current.label}
        <LuChevronDown
          aria-hidden="true"
          className={`size-4 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label="Sort options"
          className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-stone-200 bg-white p-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-800"
        >
          {sortOptions.map(({ value, label }) => (
            <li key={value} role="option" aria-selected={value === sort}>
              <button
                type="button"
                onClick={() => handleSelect(value)}
                className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm text-stone-900 transition-colors hover:bg-stone-100 dark:text-zinc-50 dark:hover:bg-zinc-700"
              >
                {label}
                {value === sort && <LuCheck className="size-4" aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ProductSort