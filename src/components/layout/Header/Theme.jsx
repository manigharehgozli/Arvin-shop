import { PiMoon, PiSun } from 'react-icons/pi'
import { useThemeContext } from '../../../context/ThemeContext'

function Theme() {
  const { toggleTheme, setToggleTheme } = useThemeContext()

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setToggleTheme(!toggleTheme)}
      className=" transition-colors duration-200  hover:text-orange-500 focus-visible:text-orange-500 grid size-10 cursor-pointer place-items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:focus-visible:outline-zinc-50"
    >
      <PiMoon className="size-6 dark:hidden" aria-hidden="true" />
      <PiSun className="hidden size-6 dark:block" aria-hidden="true" />
    </button>
  )
}

export default Theme