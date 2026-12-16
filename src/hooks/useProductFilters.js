function useProductFilters(selectedValues, onChange) {
  function toggleValue(id) {
    const value = String(id)

    const nextValues = selectedValues.includes(value)
      ? selectedValues.filter((item) => item !== value)
      : [...selectedValues, value]

    onChange(nextValues)
  }

  return { selectedValues, toggleValue }
}

export default useProductFilters