import { CiShoppingBasket } from 'react-icons/ci'
import { Link } from 'react-router-dom'

function Shopping() {
  return (
    <Link to="/cart" aria-label="Shopping cart">
      <CiShoppingBasket className="h-auto w-6 transition-colors duration-200 hover:text-orange-400 focus:text-orange-600 md:w-8 dark:text-stone-100" />
    </Link>
  )
}

export default Shopping
