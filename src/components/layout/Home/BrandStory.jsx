import { useEffect, useRef, useState } from 'react'
import Skeleton from '../../ui/Skeleton'

const slogans = [
  {
    no: '01',
    title: 'MORE THAN JUST FASHION',
    text: 'Every piece is picked to last, not just to trend.',
    position:
      'col-span-3 col-start-1 row-start-1 items-center text-center lg:col-span-1 lg:col-start-2',
  },
  {
    no: '02',
    title: 'QUALITY IN EVERY DETAIL',
    text: 'From stitching to fabric, we check what matters.',
    position: 'col-start-3 row-start-2 items-start text-left',
  },
  {
    no: '03',
    title: 'YEARS OF TRUST & STYLE',
    text: 'Thousands of customers keep coming back.',
    position:
      'col-span-3 col-start-1 row-start-3 items-center text-center lg:col-span-1 lg:col-start-2',
  },
  {
    no: '04',
    title: 'YOUR STYLE DESTINATION',
    text: 'One place for the brands you love.',
    position: 'col-start-1 row-start-2 items-end text-right',
  },
]

function BrandStory() {
  const [isLoaded, setIsLoaded] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    if (imgRef.current?.complete) setIsLoaded(true)
  }, [])

  return (
    <section className="flex flex-col bg-stone-200 p-6 sm:p-8 lg:h-svh lg:p-12 dark:bg-zinc-900 dark:text-zinc-50">
      <div className="mx-auto mb-8 max-w-7xl text-center lg:mb-4">
        <p className="text-xs font-medium tracking-widest text-stone-500 uppercase dark:text-zinc-400">
          Our story
        </p>
        <h2 className="mt-1 text-3xl font-bold sm:text-4xl">WHY ARVIN SHOP</h2>
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_minmax(0,9rem)_1fr] grid-rows-[auto_auto_auto] items-center gap-x-3 gap-y-6 sm:grid-cols-[1fr_minmax(0,16rem)_1fr] sm:gap-x-6 sm:gap-y-8 lg:min-h-0 lg:flex-1 lg:grid-cols-[1fr_minmax(0,36rem)_1fr] lg:grid-rows-[auto_minmax(0,1fr)_auto] lg:gap-x-12 lg:gap-y-6">
        <div className="relative col-start-2 row-start-2 aspect-square w-full lg:mx-auto lg:h-full lg:w-auto lg:max-w-full">
          {!isLoaded && (
            <Skeleton className="absolute inset-0 rounded-3xl lg:rounded-4xl" />
          )}

          <img
            ref={imgRef}
            src="https://gqycwsjrllcvhklbjwaf.supabase.co/storage/v1/object/public/banners/brand-story.png"
            alt="Arvin Shop brand story"
            loading="lazy"
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            onError={() => setIsLoaded(true)}
            className={`absolute inset-0 size-full object-contain transition-opacity duration-700 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>

        {slogans.map(({ no, title, text, position }) => (
          <div key={no} className={`flex flex-col gap-1 ${position}`}>
            <span className="text-xs font-bold text-stone-400 sm:text-sm lg:text-base dark:text-zinc-500">
              {no}
            </span>
            <span className="h-0.5 w-6 bg-stone-900 lg:w-10 dark:bg-zinc-50" />
            <p className="text-xs leading-snug font-bold tracking-wide sm:text-sm lg:text-lg">
              {title}
            </p>
            <p className="hidden text-sm text-stone-600 lg:block dark:text-zinc-400">
              {text}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default BrandStory