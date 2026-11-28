import { AiOutlineMoon } from 'react-icons/ai'
import { MdOutlineWbSunny } from 'react-icons/md'
import { useThemeContext } from '../../../context/ThemeContext'

function Theme() {
  const { toggleTheme, setToggleTheme } = useThemeContext()

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setToggleTheme(!toggleTheme)}
      className="grid size-10 cursor-pointer place-items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:focus-visible:outline-zinc-50"
    >
      <AiOutlineMoon className="size-6 dark:hidden" aria-hidden="true" />
      <MdOutlineWbSunny className="hidden size-6 dark:block" aria-hidden="true" />
    </button>
  )
}

export default Theme