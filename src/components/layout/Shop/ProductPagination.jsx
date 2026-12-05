import PaginationControls from './PaginationControls'

const buttonBase =
  'grid size-9 cursor-pointer place-items-center rounded-xl text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:focus-visible:outline-zinc-50'
const buttonIdle =
  'text-stone-900 hover:bg-stone-200 dark:text-zinc-50 dark:hover:bg-zinc-700'
const buttonActive = 'bg-orange-600 text-white'

function ProductPagination({
  totalPages,
  currentPage,
  searchParams,
  setSearchParams,
}) {
  const startPage = Math.max(1, currentPage - 1)
  const endPage = Math.min(totalPages, currentPage + 1)

  const visiblePages = Array.from(
    { length: endPage - startPage + 1 },
    (_, index) => startPage + index,
  )
  const pages = [
    ...(startPage > 1 ? [1] : []),
    ...(startPage > 2 ? ['...'] : []),
    ...visiblePages,
    ...(endPage < totalPages - 1 ? ['...'] : []),
    ...(endPage < totalPages ? [totalPages] : []),
  ]

  function handlePageChange(page) {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('page', page)
    setSearchParams(nextParams)
  }

  if (totalPages <= 1) return null

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center gap-1 py-5"
    >
      <PaginationControls
        direction="prev"
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      {pages.map((page, index) =>
        page === '...' ? (
          <span key={`dots-${index}`} className="px-1 text-stone-500">
            ...
          </span>
        ) : (
          <button
            type="button"
            key={page}
            className={`${buttonBase} ${page === currentPage ? buttonActive : buttonIdle}`}
            aria-current={page === currentPage ? 'page' : undefined}
            onClick={() => handlePageChange(page)}
          >
            {page}
          </button>
        ),
      )}

      <PaginationControls
        direction="next"
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </nav>
  )
}

export default ProductPagination
