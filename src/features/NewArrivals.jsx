import { Link } from 'react-router-dom'
import ProductCarousel from '../components/products/ProductCarousel'

function NewArrivals() {
  return (
    <div>
      <div className="flex items-center justify-between bg-stone-100 px-8 pt-8 dark:bg-zinc-800 dark:text-stone-50">
        <h3 className="text-2xl font-bold">JUST DROPPED</h3>
        <Link  to="/shop?new">
          see all
        </Link>
      </div>

      <ProductCarousel />
    </div>
  )
}

export default NewArrivals
