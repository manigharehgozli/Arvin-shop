import { PiHeartLight } from 'react-icons/pi'
import { Link } from 'react-router-dom'

function Wishlist() {
  return (
    <Link
      to="/Wishlist"
      aria-label="Wishlist cart"
      className="grid size-10 place-items-center transition-colors duration-200 hover:text-orange-500 focus-visible:text-orange-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:focus-visible:outline-zinc-50"
    >
           <PiHeartLight className="size-6" aria-hidden="true" />
     
    </Link>
  )
}

export default Wishlist
