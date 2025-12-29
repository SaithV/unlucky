import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'

const CTA_URL =
  'https://wa.me/526313023331?text=Hola,%20quisiera%20agendar%20una%20cita.'

export default function HeroSection() {
  return (
    <section className="relative isolate min-h-[90vh] w-full overflow-hidden bg-[var(--bg)]">
      
      {/* --- FONDO ANIMADO (Living Background) --- */}
      <div className="absolute inset-0 z-0">
        {/* 1. Fondo base */}
        <div className="absolute inset-0 bg-neutral-950" />
        
        {/* 2. Orbe de Luz Roja (Se mueve lento) */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, -50, 0],
            y: [0, -30, 30, 0],
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute -top-20 -left-20 h-[500px] w-[500px] rounded-full bg-[var(--neon)] blur-[120px] opacity-30"
        />

        {/* 3. Orbe de Luz Secundaria (Se mueve en contra) */}
        <motion.div 
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.3, 0.1],
            x: [0, -60, 40, 0],
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute top-[40%] right-[-100px] h-[400px] w-[400px] rounded-full bg-purple-900 blur-[100px] opacity-20"
        />

        {/* 4. Textura de Ruido (Noise) */}
        <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay" 
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }} 
        />
        
        {/* 5. Efecto Scanlines (Líneas de TV sutiles) */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none" />
      </div>

      {/* --- CONTENIDO --- */}
      <div className="relative z-10 flex h-full min-h-[90vh] items-center px-6">
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-3xl">
            
            {/* Badge Animado */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--neon)] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--neon)]"></span>
              </span>
              <span className="text-xs font-bold tracking-widest text-white/90 uppercase">
                Estudio Profesional Nogales
              </span>
            </motion.div>

            {/* Título Masivo */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="title-font text-6xl font-black leading-[0.9] tracking-tighter text-white sm:text-8xl lg:text-[7rem]"
            >
              UNLUCKY <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                BODY ART
              </span>
            </motion.h1>

            {/* Descripción */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="mt-8 max-w-lg text-lg leading-relaxed text-gray-400 sm:text-xl"
            >
              El dolor es temporal, <span className="text-white font-medium">el arte es eterno.</span> <br/>
              Especialistas en realismo, neo-tradicional y piercings de alta gama.
            </motion.p>

            {/* Botones de Acción */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <a
                className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-full bg-[var(--neon)] px-8 py-4 text-base font-bold text-white shadow-[0_0_20px_rgba(255,0,85,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(255,0,85,0.7)]"
                href={CTA_URL}
                target="_blank"
                rel="noreferrer"
              >
                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <MessageCircle className="h-5 w-5" />
                <span>Agendar Cita</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                className="flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-white/10 hover:border-white/30 backdrop-blur-sm"
                href="#artistas"
              >
                Ver Portafolio
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Degradado inferior para mezclar con la siguiente sección */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--bg)] to-transparent pointer-events-none" />
    </section>
  )
}