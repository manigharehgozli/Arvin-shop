function ProductCount({ productsNum, startIndex, endIndex }) {
  const from = productsNum === 0 ? 0 : startIndex + 1
  const to = Math.min(endIndex, productsNum)

  return (
    <p className="text-sm text-zinc-500 dark:text-zinc-400">
      Showing {from}-{to} of {productsNum} products
    </p>
  )
}

export default ProductCount