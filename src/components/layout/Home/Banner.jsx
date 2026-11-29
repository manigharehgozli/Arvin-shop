import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

function Banner({ to = '/shop', src, alt }) {
  const [isLoaded, setIsLoaded] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    if (imgRef.current?.complete) setIsLoaded(true)
  }, [])

  return (
    <section className="bg-stone-100 p-6 sm:p-8 lg:p-12 dark:bg-zinc-800">
      <Link
        to={to}
        className={`group block overflow-hidden rounded-2xl bg-stone-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900 lg:aspect-21/9 dark:bg-zinc-700 dark:focus-visible:outline-zinc-50 ${
          isLoaded ? '' : 'animate-pulse'
        }`}
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          className={`w-full object-cover transition-opacity duration-500 lg:aspect-21/9 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </Link>
    </section>
  )
}

export default Banner