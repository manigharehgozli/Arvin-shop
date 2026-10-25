import { IoPersonOutline } from 'react-icons/io5'
import { Link } from 'react-router-dom'

function Account() {
  return (
    <Link to="/profile" aria-label="Account">
      <IoPersonOutline className="h-auto w-5 transition-colors duration-200 hover:text-orange-400 focus:text-orange-600 md:w-7 dark:text-stone-100" />
    </Link>
  )
}

export default Account
