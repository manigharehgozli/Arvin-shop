import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'

const config = {
  prev: {
    label: 'Previous page',
    side: 'left-3',
    Icon: LuChevronLeft,
    step: -1,
  },
  next: {
    label: 'Next page',
    side: 'right-3',
    Icon: LuChevronRight,
    step: 1,
  },
}
function PaginationControls({
  direction,
  currentPage,
  totalPages,
  onPageChange,
}) {
  const { label, Icon, step } = config[direction]
  const isDisabled =
    direction === 'prev' ? currentPage === 1 : currentPage === totalPages

  function handleClick() {
    onPageChange(currentPage + step)
  }

return (
  <button
    type="button"
    aria-label={label}
    onClick={handleClick}
    disabled={isDisabled}
    className="grid size-9 cursor-pointer place-items-center rounded-xl text-stone-900 transition-colors hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent dark:text-zinc-50 dark:hover:bg-zinc-700 dark:focus-visible:outline-zinc-50 dark:disabled:hover:bg-transparent"
  >
    <Icon className="size-4" aria-hidden="true" />
  </button>
)
}

export default PaginationControls
