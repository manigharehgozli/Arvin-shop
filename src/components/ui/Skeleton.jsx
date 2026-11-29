function Skeleton({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-stone-300 dark:bg-zinc-700 ${className}`}
    />
  )
}

export default Skeleton