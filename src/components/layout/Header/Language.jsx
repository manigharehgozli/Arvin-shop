function Language() {
  return (
    <select
      aria-label="Select language"
      defaultValue="fa"
      className="cursor-pointer rounded-lg bg-transparent outline-none dark:text-stone-100 "
    >
      <option value="fa">🇮🇷 FA</option>
      <option value="en">🇺🇸 EN</option>
    </select>
  )
}

export default Language
