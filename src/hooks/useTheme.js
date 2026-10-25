// hooks/useTheme.js
import { useEffect, useState } from 'react'

function useTheme() {
  const [toggleTheme, setToggleTheme] = useState(
    () => localStorage.getItem('theme') === 'dark'
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', toggleTheme)
    localStorage.setItem('theme', toggleTheme ? 'dark' : 'light')
  }, [toggleTheme])

  return { toggleTheme, setToggleTheme }
}

export default useTheme