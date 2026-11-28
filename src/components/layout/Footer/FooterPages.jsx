import { Link } from 'react-router-dom'

const links = [
  { label: 'Shop', to: '/shop' },
  { label: 'New In', to: '/shop?sort=new' },
  { label: 'Contact', to: '/contact' },
  { label: 'About', to: '/about' },
]

function FooterPages() {
  return (
    <nav aria-label="Pages">
      <h3 className="text-sm font-bold tracking-widest text-white uppercase">
        Pages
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

export default FooterPages