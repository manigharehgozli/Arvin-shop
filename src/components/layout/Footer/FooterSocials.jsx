import { FaInstagram, FaTelegram, FaWhatsapp, FaYoutube } from 'react-icons/fa6'

const socials = [
  { label: 'Instagram', href: 'https://instagram.com/...', Icon: FaInstagram },
  { label: 'Telegram', href: 'https://t.me/...', Icon: FaTelegram },
  { label: 'WhatsApp', href: 'https://wa.me/...', Icon: FaWhatsapp },
  { label: 'YouTube', href: 'https://youtube.com/...', Icon: FaYoutube },
]

function FooterSocials() {
  return (
    <div>
      <h3 className="text-sm font-bold tracking-widest text-white uppercase">
        Social
      </h3>
      <ul className="mt-4 space-y-3 text-sm">
        {socials.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FooterSocials