import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import FooterBrand from './FooterBrand'
import FooterCategories from './FooterCategories'
import FooterPages from './FooterPages'
import FooterSocials from './FooterSocials'

const creditLinks = [
  {
    label: 'Mani Gharehgozli on LinkedIn',
    href: 'https://www.linkedin.com/in/manigharehgozli/',
    Icon: FaLinkedinIn,
  },
  {
    label: 'Mani Gharehgozli on GitHub',
    href: 'https://github.com/manigharehgozli',
    Icon: FaGithub,
  },
]

function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 dark:bg-zinc-950 dark:text-zinc-400">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 px-6 py-10 sm:px-8 sm:py-12 lg:grid-cols-5 lg:gap-x-8 lg:p-12">
        <FooterBrand />
        <FooterCategories />
        <FooterPages />
        <div className="col-span-2 sm:col-span-1">
          <FooterSocials />
        </div>
      </div>

      <div className="border-t border-stone-700 px-6 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-xs sm:px-8 lg:px-12 dark:border-zinc-800">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} Your Brand. All rights reserved.</p>

          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <p>
              Designed & built by{' '}
              <span className="font-semibold text-white">Mani Gharehgozli</span>
            </p>
            <ul className="flex items-center gap-3">
              {creditLinks.map(({ label, href, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-11 place-items-center rounded-full border border-stone-600 transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-9 dark:border-zinc-700"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer