function FooterBrand() {
  function handleSubmit(e) {
    e.preventDefault()
    // بعداً: React Hook Form + insert توی جدول subscribers
  }

  return (
    <div className="col-span-2 lg:col-span-2 lg:pr-12">
      <p className="text-2xl font-bold tracking-wide text-white">BRAND</p>
      <p className="mt-3 max-w-sm text-sm leading-relaxed">
        Everyday clothing built to last. Get early access to new drops and
        sales.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 flex max-w-sm gap-2">
        <label htmlFor="footer-email" className="sr-only">
          Email address
        </label>
        <input
          id="footer-email"
          type="email"
          required
          placeholder="Your email"
          className="min-w-0 flex-1 rounded-full border-2 border-stone-700 bg-transparent px-4 py-2 text-sm text-white placeholder:text-stone-500 focus-visible:border-stone-400 focus-visible:outline-none dark:border-zinc-700"
        />
        <button
          type="submit"
          className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Join
        </button>
      </form>
    </div>
  )
}

export default FooterBrand