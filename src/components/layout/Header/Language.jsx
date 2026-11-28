function Language() {
  return (
    <select
      aria-label="Select language"
      defaultValue="fa"
      className="cursor-pointer rounded-lg bg-transparent outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:focus-visible:outline-zinc-50"
    >
      <option value="fa" className="text-stone-900">IR FA</option>
      <option value="en" className="text-stone-900">US EN</option>
    </select>
  )
}

export default Language