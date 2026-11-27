const LIMIT = 15

function topBy(products, compare) {
  return [...products].sort(compare).slice(0, LIMIT)
}

export function getProductSelectors(products = []) {
  return {
    latest: topBy(
      products,
      (a, b) => new Date(b.created_at) - new Date(a.created_at),
    ),
    bestSales: topBy(products, (a, b) => b.sales_count - a.sales_count),
    topRated: topBy(products, (a, b) => b.average_rating - a.average_rating),
  }
}