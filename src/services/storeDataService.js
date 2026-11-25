import supabase from '../lib/supabase'

export async function getStoreData() {
  const [products, product_images, product_variants, brands, categories] =
    await Promise.all([
      supabase.from('products').select('*'),
      supabase.from('product_images').select('*'),
      supabase.from('product_variants').select('*'),
      supabase.from('brands').select('*'),
      supabase.from('categories').select('*'),
    ])

  const results = [
    products,
    product_images,
    product_variants,
    brands,
    categories,
  ]

  for (let value of results) {
    if (value.error) throw value.error
  }

  return {
    products: products.data,
    product_images: product_images.data,
    product_variants: product_variants.data,
    brands: brands.data,
    categories: categories.data,

  }
}
