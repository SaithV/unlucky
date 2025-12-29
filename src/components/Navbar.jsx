import { motion } from 'framer-motion'
import { Instagram, MapPin, Phone } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Artistas', href: '#artistas' },
  { label: 'Piercing', href: '#piercing' },
  { label: 'Aftercare', href: '#aftercare' },
  { label: 'Merch', href: '#merch' },
  { label: 'Contacto', href: '#contacto' },
]

const IG_URL = 'https://instagram.com/'
const WHATSAPP_URL =
  'https://wa.me/526313023331?text=' +
  encodeURIComponent('Hola, quisiera información.')

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/35 backdrop-blur supports-[backdrop-filter]:bg-black/25">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#" className="flex items-center gap-3">
          <img
            src="/assets/logos/logo_unlucky_cat.png"
            alt="Unlucky Body Art"
            className="h-9 w-9 rounded-md object-contain"
          />
          <span className="title-font text-sm font-semibold text-white/90 sm:text-base">
            UNLUCKY
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/75 transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <motion.a
            whileHover={{ y: -1 }}
            className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80 transition hover:border-[var(--neon)] hover:text-white sm:flex"
            href="#contacto"
          >
            <MapPin className="h-4 w-4 text-[var(--neon)]" />
            Nogales
          </motion.a>

          <motion.a
            whileHover={{ y: -1 }}
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-2 text-white/80 transition hover:border-[var(--neon)] hover:text-white"
            href={IG_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5" />
          </motion.a>

          <motion.a
            whileHover={{ y: -1 }}
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-2 text-white/80 transition hover:border-[var(--neon)] hover:text-white"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
          >
            <Phone className="h-5 w-5" />
          </motion.a>
        </div>
      </div>

      <div className="border-t border-white/10 md:hidden">
        <div className="no-scrollbar flex max-w-full gap-2 overflow-x-auto px-4 py-2">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/75"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}
