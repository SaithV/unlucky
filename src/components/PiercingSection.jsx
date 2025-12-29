import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

const CTA_URL =
  'https://wa.me/526313023331?text=' +
  encodeURIComponent('Hola, quisiera agendar un piercing.')

export default function PiercingSection() {
  const images = useMemo(() => {
    // CORRECCIÓN AQUÍ: Usamos query e import en lugar de 'as'
    const globs = import.meta.glob('/public/assets/piercings/*.{png,jpg,jpeg,webp}', {
      eager: true,
      query: '?url',
      import: 'default',
    })
    const list = Object.values(globs)
    list.sort()
    return list
  }, [])

  return (
    <section id="piercing" className="mx-auto max-w-6xl px-4 py-16">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="title-font text-2xl font-bold tracking-wider sm:text-3xl">
            Perforaciones Profesionales
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-white/70">
            Realizamos perforaciones con técnica aséptica y joyería de alta
            calidad. Especialistas en Microdermals, Bridge, Industrial y Rook.
          </p>
        </div>

        <motion.a
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="neon-ring inline-flex items-center justify-center gap-2 self-start rounded-full bg-[var(--neon)] px-5 py-2 text-sm font-bold text-white shadow-[0_0_24px_rgba(255,0,85,0.28)] transition hover:shadow-[0_0_34px_rgba(255,0,85,0.5)]"
          href={CTA_URL}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle className="h-4 w-4" />
          Agendar Piercing
        </motion.a>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((src, i) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: i * 0.03 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
          >
            <img
              src={src}
              alt="Piercing"
              className="h-52 w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.04]"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
              <div className="absolute inset-0 rounded-2xl shadow-[0_0_0_1px_rgba(255,0,85,0.35),0_0_40px_rgba(255,0,85,0.16)]" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}