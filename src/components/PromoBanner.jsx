import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

const WHATSAPP_PROMO_URL =
  'https://wa.me/526313023331?text=' +
  encodeURIComponent('Hola, vi la promoción en la web')

export default function PromoBanner() {
  return (
    <div className="bg-[var(--neon)] text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <p className="text-xs font-bold tracking-wide sm:text-sm">
          ¡Promoción de Temporada! 2x1 en Piercings seleccionados y descuentos en
          sesiones completas.
        </p>

        <motion.a
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 rounded-full bg-black/25 px-3 py-1 text-xs font-bold backdrop-blur hover:bg-black/35 sm:text-sm"
          href={WHATSAPP_PROMO_URL}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </motion.a>
      </div>
    </div>
  )
}
