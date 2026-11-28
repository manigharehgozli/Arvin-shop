import { Link } from 'react-router-dom'

const links = [
  { label: 'Clothing', to: '/shop?category=clothing' },
  { label: 'Pants & Shorts', to: '/shop?category=pants-shorts' },
  { label: 'Accessories', to: '/shop?category=accessories' },
  { label: 'Shoes', to: '/shop?category=shoes' },
]

function FooterCategories() {
  return (
    <nav aria-label="Categories">
      <h3 className="text-sm font-bold tracking-widest text-white uppercase">
        Categories
      </h3>
      <ul className="mt-4 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default FooterCategories