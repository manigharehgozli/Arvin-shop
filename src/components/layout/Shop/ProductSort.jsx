function ProductSort() {
  return (
    <div className="flex gap-3 ">
      <span className="dark:text-stone-100">Sort by:</span>
      <select name="" id="" className="rounded-2xl dark:text-stone-100 dark:bg-stone-700">
        <option value="rating">Highest Rated</option>
        <option value="sales">Best Selling</option>
        <option value="newest">Newest</option>
        <option value="price">Lowest Price</option>
      </select>
    </div>
  )
}

export default ProductSort
