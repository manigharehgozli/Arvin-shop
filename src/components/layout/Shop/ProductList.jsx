import ProductCard from '../../products/ProductCard'

function ProductList({
  isLoading,
  isError,
  error,
  brands,
  product_images,
  products,
}) {
  if (isLoading)
    return (
      <div className="relative w-full bg-stone-100 py-6 dark:bg-zinc-950">
        <div className="grid grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="min-w-0">
              <ProductCard isLoading className="w-full" />
            </div>
          ))}
        </div>
      </div>
    )

  if (isError)
    return (
      <p className="bg-stone-100 px-8 py-5 dark:bg-zinc-950">{error.message}</p>
    )

  return (
    <div className="relative w-full bg-stone-100 py-6 dark:bg-zinc-950">
      <div className="grid grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-3">
        {products.map((product) => {
          const brandName = brands.find((b) => b.id === product.brand_id)?.name
          const image = product_images.find(
            (img) => img.product_id === product.id,
          )

          return (
            <div key={product.id} className="min-w-0">
              <ProductCard
                className="w-full"
                brandName={brandName}
                name={product.name}
                image={image?.main_photo}
                price={product.price}
                discount_percentage={product.discount_percentage}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ProductList