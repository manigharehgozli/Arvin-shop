import { useState } from 'react'
import { LuChevronDown } from 'react-icons/lu'
import useProductFilters from '../../../../hooks/useProductFilters'

function ColorFilter({ colors, selectedValues, onChange }) {
  const { toggleValue } = useProductFilters(selectedValues, onChange)
  const [defaultOpen] = useState(
    () => window.matchMedia('(min-width: 1024px)').matches,
  )

  return (
    <details
      open={defaultOpen}
      className="group border-t border-stone-200 px-5 py-4 dark:border-zinc-700"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
        Colors
        <LuChevronDown
          className="size-4 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>

      <div className="flex flex-wrap justify-center gap-3 pt-4">
        {colors.map(({ name, className }) => (
          <input
            key={name}
            type="checkbox"
            aria-label={name}
            title={name}
            checked={selectedValues.includes(String(name))}
            onChange={() => toggleValue(name)}
            className={`size-6 cursor-pointer appearance-none rounded-full border border-stone-300 ring-orange-600 ring-offset-2 ring-offset-white checked:ring-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600 dark:border-zinc-600 dark:ring-offset-zinc-800 ${className}`}
          />
        ))}
      </div>
    </details>
  )
}

export default ColorFilter