import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FiFilter } from 'react-icons/fi'

import BrandFilter from './Filters/BrandFilter'
import CategoryFilter from './Filters/CategoryFilter'
import ColorFilter from './Filters/ColorFilter'
import PriceFilter from './Filters/PriceFilter'
import { useStoreData } from '../../../hooks/useStoreData'
import { FILTER_KEYS, parseFilters, countBy } from '../../../utils/productFilters'
import colors from './colors'

const EMPTY_FILTERS = {
  price: { min: '', max: '' },
  categories: [],
  brands: [],
  colors: [],
}

function setOrDelete(params, key, value) {
  const isEmpty = Array.isArray(value) ? value.length === 0 : value === ''

  if (isEmpty) params.delete(key)
  else params.set(key, Array.isArray(value) ? value.join(',') : value)
}

function ProductFilters() {
  const { isLoading, isError, data, error } = useStoreData()
  const [searchParams, setSearchParams] = useSearchParams()

  const [draftFilters, setDraftFilters] = useState(() =>
    parseFilters(searchParams),
  )

  if (isLoading)
    return <p className="text-stone-900 dark:text-stone-100">Loading...</p>

  if (isError)
    return <p className="text-red-600 dark:text-red-400">{error.message}</p>

  const products = data?.products ?? []
  const categories = data?.categories ?? []
  const brands = data?.brands ?? []

  const brandCounts = countBy(products, 'brand_id')
  const categoryCounts = countBy(products, 'category_id')

  function updateDraft(key, value) {
    setDraftFilters((prev) => ({ ...prev, [key]: value }))
  }

  function handleApplyFilters() {
    const params = new URLSearchParams(searchParams)

    setOrDelete(params, 'brand', draftFilters.brands)
    setOrDelete(params, 'category', draftFilters.categories)
    setOrDelete(params, 'color', draftFilters.colors)
    setOrDelete(params, 'minprice', draftFilters.price.min)
    setOrDelete(params, 'maxprice', draftFilters.price.max)
    params.delete('page')

    setSearchParams(params)
  }

  function handleClearFilters() {
    setDraftFilters(EMPTY_FILTERS)

    const params = new URLSearchParams(searchParams)
    FILTER_KEYS.forEach((key) => params.delete(key))

    setSearchParams(params)
  }

  return (
    <div className="rounded-2xl border border-stone-200 bg-white text-stone-900 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50">
      <div className="flex items-center justify-between px-5 py-4">
        <h2 className="flex items-center gap-3 text-lg font-semibold">
          <FiFilter className="size-5" aria-hidden="true" />
          Filters
        </h2>

        <button
          type="button"
          className="cursor-pointer text-sm text-stone-500 transition-colors hover:text-orange-600 dark:text-zinc-400 dark:hover:text-orange-500"
          onClick={handleClearFilters}
        >
          Clear All
        </button>
      </div>

      <PriceFilter
        inputPrice={draftFilters.price}
        setInputPrice={(newPrice) => updateDraft('price', newPrice)}
      />

      <CategoryFilter
        categories={categories}
        counts={categoryCounts}
        selectedValues={draftFilters.categories}
        onChange={(newValues) => updateDraft('categories', newValues)}
      />

      <BrandFilter
        brands={brands}
        counts={brandCounts}
        selectedValues={draftFilters.brands}
        onChange={(newValues) => updateDraft('brands', newValues)}
      />

      <ColorFilter
        colors={colors}
        selectedValues={draftFilters.colors}
        onChange={(newValues) => updateDraft('colors', newValues)}
      />

      <div className="px-5 pt-1 pb-5">
        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:focus-visible:outline-zinc-50"
          onClick={handleApplyFilters}
        >
          <FiFilter className="size-4" aria-hidden="true" />
          Apply Filters
        </button>
      </div>
    </div>
  )
}

export default ProductFilters