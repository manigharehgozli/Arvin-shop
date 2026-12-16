import { useState } from 'react'
import { LuCheck, LuChevronDown } from 'react-icons/lu'
import useProductFilters from '../../../../hooks/useProductFilters'

function CategoryFilter({ categories, counts, selectedValues, onChange }) {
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
        Categories
        <LuChevronDown
          className="size-4 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>

      <div className="flex flex-col gap-3 pt-4">
        {categories.map(({ name, id }) => (
          <label
            key={id}
            className="flex cursor-pointer items-center gap-3 text-sm"
          >
            <span className="relative grid size-5 place-items-center">
              <input
                type="checkbox"
                className="peer size-5 cursor-pointer appearance-none rounded-md border border-stone-300 checked:border-orange-600 checked:bg-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 dark:border-zinc-600"
                checked={selectedValues.includes(String(id))}
                onChange={() => toggleValue(id)}
              />
              <LuCheck
                className="pointer-events-none absolute hidden size-3.5 text-white peer-checked:block"
                aria-hidden="true"
              />
            </span>
            {name}
            <span className="ml-auto text-xs text-stone-500 dark:text-zinc-400">
              {counts[id] ?? 0}
            </span>
          </label>
        ))}
      </div>
    </details>
  )
}

export default CategoryFilter