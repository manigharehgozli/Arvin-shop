import { CiSearch } from 'react-icons/ci'

function Search() {
  return (
    <button
      type="button"
      aria-label="Search"
      className="flex h-10 cursor-pointer items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:focus-visible:outline-zinc-50"
    >
      <CiSearch className="size-6" aria-hidden="true" />
      <span className="hidden lg:inline">Search</span>
    </button>
  )
}

export default Search