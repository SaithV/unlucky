import { motion } from 'framer-motion'
import { MapPin, Phone } from 'lucide-react'

const ADDRESS =
  'Av. Alvaro Obregon 120, Fundó Legal, Centro, Nogales, Sonora, México 84000.'
const PHONE = '(631) 302 3331'

export default function ContactSection() {
  return (
    <section id="contacto" className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xl">
            <h2 className="title-font text-2xl font-bold tracking-wider sm:text-3xl">
              Visítanos en Nogales
            </h2>

            <div className="mt-5 space-y-3 text-sm text-white/75">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[var(--neon)]" />
                <p>{ADDRESS}</p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-[var(--neon)]" />
                <p>{PHONE}</p>
              </div>
            </div>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="neon-ring mt-7 inline-flex items-center justify-center rounded-full bg-[var(--neon)] px-6 py-3 text-sm font-bold text-white shadow-[0_0_24px_rgba(255,0,85,0.28)] transition hover:shadow-[0_0_34px_rgba(255,0,85,0.5)]"
              href={
                'https://wa.me/526313023331?text=' +
                encodeURIComponent('Hola, quisiera agendar una cita.')
              }
              target="_blank"
              rel="noreferrer"
            >
              Agendar por WhatsApp
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="w-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] lg:max-w-xl"
          >
            <iframe
              title="Unlucky Body Art - Google Maps"
              src="https://www.google.com/maps?q=Av.+Alvaro+Obregon+120,+Nogales,+Sonora,+Mexico&output=embed"
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>

        <footer className="mt-14 border-t border-white/10 pt-6 text-center text-xs text-white/55">
          Copyright 2024 Unlucky Body Art.
        </footer>
      </div>
    </section>
  )
}
