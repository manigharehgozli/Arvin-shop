import { IoPersonOutline } from 'react-icons/io5'
import { Link } from 'react-router-dom'

function Account() {
  return (
    <Link
      to="/profile"
      aria-label="Account"
      className="grid size-10 place-items-center transition-colors duration-200 hover:text-orange-500 focus-visible:text-orange-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 lg:size-6 dark:focus-visible:outline-zinc-50"
    >
      <IoPersonOutline className="size-6" aria-hidden="true" />
    </Link>
  )
}

export default Account