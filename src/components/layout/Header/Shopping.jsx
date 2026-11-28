import { CiShoppingBasket } from 'react-icons/ci'
import { Link } from 'react-router-dom'

function Shopping() {
  return (
    <Link
      to="/cart"
      aria-label="Shopping cart"
      className="grid size-10 place-items-center transition-colors duration-200 hover:text-orange-500 focus-visible:text-orange-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:focus-visible:outline-zinc-50"
    >
      <CiShoppingBasket className="size-7" aria-hidden="true" />
    </Link>
  )
}

export default Shopping