import { Link } from 'react-router-dom'

function Banner({ to = '/shop', src, alt }) {
  return (
    <section className="bg-stone-100 p-6 sm:p-8 lg:p-12 dark:bg-zinc-800">
      <Link
        to={to}
        className="group block overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900 dark:focus-visible:outline-zinc-50"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
            className="w-full object-cover lg:aspect-21/9"

        />
      </Link>
    </section>
  )
}

export default Banner