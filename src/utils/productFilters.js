export const FILTER_KEYS = [
  'brand',
  'category',
  'color',
  'minprice',
  'maxprice',
  'page',
]

export function parseFilters(searchParams) {
  const list = (key) => searchParams.get(key)?.split(',').filter(Boolean) ?? []

  return {
    brands: list('brand'),
    categories: list('category'),
    colors: list('color'),
    price: {
      min: searchParams.get('minprice') ?? '',
      max: searchParams.get('maxprice') ?? '',
    },
  }
}

export function parseVariantColors(raw) {
  return (
    raw
      ?.replace(/[{}]/g, '')
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean) ?? []
  )
}

export function countBy(items, key) {
  return items.reduce((acc, item) => {
    const k = String(item[key])
    acc[k] = (acc[k] ?? 0) + 1
    return acc
  }, {})
}