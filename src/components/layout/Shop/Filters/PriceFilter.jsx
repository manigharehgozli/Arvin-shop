import { LuChevronDown } from 'react-icons/lu'

const inputClass =
  'h-10 w-full rounded-xl border border-stone-300 bg-transparent px-3 text-sm placeholder:text-stone-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 dark:border-zinc-600 dark:placeholder:text-zinc-500'

const price = [
  { id: 1, name: 'Min', key: 'min', placeHolder: '0' },
  { id: 2, name: 'Max', key: 'max', placeHolder: 'Any' },
]

function PriceFilter({ inputPrice, setInputPrice }) {
  return (
    <details
      open
      className="group border-t border-stone-200 px-5 py-4 dark:border-zinc-700"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
        Price
        <LuChevronDown
          className="size-4 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>

      <div className="flex flex-col gap-4 pt-4">
        <div className="grid grid-cols-2 gap-2">
          {price.map(({ id, name, placeHolder, key }) => (
            <label className="flex flex-col gap-1" key={id}>
              <span className="text-xs text-stone-500 dark:text-zinc-400">
                {name}
              </span>

              <input
                type="number"
                min="0"
                inputMode="numeric"
                placeholder={placeHolder}
                className={inputClass}
                value={inputPrice[key]}
                onChange={(e) => {
                  setInputPrice({ ...inputPrice, [key]: e.target.value })
                }}
              />
            </label>
          ))}
        </div>
      </div>
    </details>
  )
}

export default PriceFilter
