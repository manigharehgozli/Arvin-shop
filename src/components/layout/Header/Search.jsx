import { CiSearch } from 'react-icons/ci'

function Search() {
  return (
    <button
      type="submit"
      aria-label="Search"
      className="flex cursor-pointer gap-2 lg:gap-5"
    >
      <CiSearch className="h-auto w-4 md:w-6 dark:text-stone-100" />
      <span className=" dark:text-stone-100">Search</span>
    </button>
  )
}

export default Search
