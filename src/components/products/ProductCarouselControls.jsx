import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'

const config = {
  prev: { label: 'Previous products', side: 'left-3', Icon: LuChevronLeft, step: -1 },
  next: { label: 'Next products', side: 'right-3', Icon: LuChevronRight, step: 1 },
}

function ProductCarouselControls({ direction, scrollRef }) {
  const { label, side, Icon, step } = config[direction]

  function handleClick() {
    scrollRef.current?.scrollBy({ left: step * 300, behavior: 'smooth' })
  }

  return (
    <button
      type="button"
      aria-label={label}
      onClick={handleClick}
      className={`absolute top-[calc(1.75rem+var(--card-w)/2)] ${side} z-20 hidden size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-stone-800 shadow-md transition hover:bg-white md:grid dark:bg-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-600`}
    >
      <Icon className="size-5" />
    </button>
  )
}

export default ProductCarouselControls