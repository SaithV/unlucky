import { motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'

export default function AftercareSection() {
  return (
    <section id="aftercare" className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
        >
          <img
            src="/assets/merch/salutem_protector_01.jpg"
            alt="Salutem Protector"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
        >
          <h2 className="title-font text-2xl font-bold tracking-wider sm:text-3xl">
            Un tatuaje no solo se cuida cuando es nuevo, se cuida toda la vida.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
            La exposición al sol sin protección es el principal factor que
            provoca que los tatuajes se vean opacos o pierdan intensidad.
          </p>

          <ul className="mt-6 space-y-2 text-sm text-white/75">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--neon)]" />
              Mantener los colores vivos.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--neon)]" />
              Proteger la piel del envejecimiento.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--neon)]" />
              Preservar la definición del diseño.
            </li>
          </ul>

          <div className="mt-7 rounded-xl border border-[rgba(255,0,85,0.25)] bg-[rgba(255,0,85,0.08)] p-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-lg bg-black/30 p-2">
                <ShieldCheck className="h-5 w-5 text-[var(--neon)]" />
              </div>
              <p className="text-sm font-semibold text-white/85">
                TIP EXPERTO: Aplica protector solar de amplio espectro (FPS 30+)
                todos los días y reaplica cada 2-3 horas bajo el sol.
              </p>
            </div>
          </div>

          <p id="merch" className="mt-6 text-xs text-white/55">
            Salutem • Aftercare
          </p>
        </motion.div>
      </div>
    </section>
  )
}
