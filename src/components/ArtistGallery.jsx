import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Sparkles } from 'lucide-react'

const FILTERS = [
  'Todos',
  'Realismo',
  'Neo-tradicional',
  'Blackwork',
  'Puntillismo',
]

const ARTISTS = [
  {
    key: 'tiffany',
    name: 'Tiffany',
    styles: ['Realismo', 'Black & Grey'],
    bio: 'Especialista en realismo a color y black & grey. Su trabajo destaca por el manejo de luz, volumen y retratos con expresión profunda.',
    profile: '/assets/artists/tiffany/tiffany.png',
    folder: '/assets/artists/tiffany',
  },
  {
    key: 'merino',
    name: 'Merino',
    styles: ['Neo-tradicional', 'Full Color'],
    bio: 'Especializado en tatuaje full color y estética neo-tradicional. Sombras y brillos intensos con acabados nítidos.',
    profile: '/assets/artists/merino/merino.png',
    folder: '/assets/artists/merino',
  },
  {
    key: 'eleru',
    name: 'Eleru',
    styles: ['Black & Grey', 'Puntillismo'],
    bio: 'Experto en black & grey y puntillismo. Cada tatuaje refleja un compromiso absoluto con la precisión y el detalle limpio.',
    profile: '/assets/artists/eleru/eleru.png',
    folder: '/assets/artists/eleru',
  },
  {
    key: 'kraneo',
    name: 'Kraneo',
    styles: ['Blackwork', 'Dotwork'],
    bio: 'Domina el blackwork y dotwork. Diseños místicos y oscuros que cuentan historias intensas llenas de carácter.',
    profile: '/assets/artists/kraneo/kraneo.png',
    folder: '/assets/artists/kraneo',
  },
]

function useArtistImages() {
  const images = useMemo(() => {
    // CORRECCIÓN AQUÍ: Usamos query e import en lugar de 'as'
    const globs = import.meta.glob('/public/assets/artists/*/*.{png,jpg,jpeg,webp}', {
      eager: true,
      query: '?url',
      import: 'default',
    })

    /** @type {Record<string, string[]>} */
    const byArtist = {}

    Object.entries(globs).forEach(([path, url]) => {
      // Ajuste: Dependiendo de tu sistema, la ruta puede venir con /public o no.
      // Esta regex busca el nombre del artista después de 'artists/'
      const match = path.match(/\/assets\/artists\/([^/]+)\//)
      if (!match) return
      const artistKey = match[1]

      const filename = path.split('/').pop() || ''
      // ignora foto perfil (nombre.png)
      if (filename === `${artistKey}.png`) return

      byArtist[artistKey] ||= []
      byArtist[artistKey].push(url)
    })

    // orden estable
    Object.values(byArtist).forEach((arr) => arr.sort())
    return byArtist
  }, [])

  return images
}

function artistMatchesFilter(artist, filter) {
  if (filter === 'Todos') return true

  if (filter === 'Neo-tradicional') {
    return artist.styles.some((s) => s.toLowerCase().includes('neo'))
  }

  if (filter === 'Realismo') {
    return artist.styles.some((s) => s.toLowerCase().includes('real'))
  }

  if (filter === 'Blackwork') {
    return artist.styles.some((s) => s.toLowerCase().includes('blackwork'))
  }

  if (filter === 'Puntillismo') {
    return artist.styles.some((s) => s.toLowerCase().includes('puntill'))
  }

  return true
}

function pickStyleForMessage(artist, filter) {
  if (filter !== 'Todos') return filter
  return artist.styles[0]
}

export default function ArtistGallery() {
  const [filter, setFilter] = useState('Todos')
  const imagesByArtist = useArtistImages()

  const visibleArtists = useMemo(
    () => ARTISTS.filter((a) => artistMatchesFilter(a, filter)),
    [filter],
  )

  return (
    <section id="artistas" className="mx-auto max-w-6xl px-4 py-16">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="title-font text-2xl font-bold tracking-wider sm:text-3xl">
            Artistas
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-white/70">
            Explora estilos, descubre portafolios y cotiza directo por WhatsApp.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = f === filter
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={
                  'neon-ring rounded-full border px-4 py-2 text-xs font-semibold transition ' +
                  (active
                    ? 'border-[var(--neon)] bg-[rgba(255,0,85,0.15)] text-white shadow-[0_0_22px_rgba(255,0,85,0.18)]'
                    : 'border-white/10 bg-white/5 text-white/70 hover:border-[var(--neon)] hover:text-white')
                }
              >
                {f}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleArtists.map((artist, idx) => {
          const portfolio = imagesByArtist[artist.key] || []
          const preview = portfolio[0] || artist.profile
          const styleMsg = pickStyleForMessage(artist, filter)
          const waUrl =
            'https://wa.me/526313023331?text=' +
            encodeURIComponent(
              `Hola, me interesa cotizar un tatuaje estilo ${styleMsg} con ${artist.name}.`,
            )

          return (
            <motion.article
              key={artist.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]"
            >
              <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,0,85,0.22),transparent_55%)]" />
              </div>

              <div className="relative grid grid-cols-1 gap-0 sm:grid-cols-5">
                <div className="sm:col-span-2">
                  <div className="relative h-64 w-full sm:h-full">
                    <img
                      src={preview}
                      alt={`${artist.name} preview`}
                      className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    <div className="absolute bottom-4 left-4 flex items-center gap-3">
                      <img
                        src={artist.profile}
                        alt={artist.name}
                        className="h-12 w-12 rounded-full border border-white/20 object-cover"
                        loading="lazy"
                      />
                      <div>
                        <p className="title-font text-lg font-bold tracking-wider">
                          {artist.name}
                        </p>
                        <p className="text-xs text-white/75">
                          {artist.styles.join(' • ')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative flex flex-col justify-between p-5 sm:col-span-3">
                  <div>
                    <p className="text-sm leading-relaxed text-white/75">
                      {artist.bio}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {artist.styles.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/70"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    {portfolio.length > 0 ? (
                      <div className="mt-5 grid grid-cols-3 gap-2">
                        {portfolio.slice(0, 6).map((u) => (
                          <img
                            key={u}
                            src={u}
                            alt="Portafolio"
                            className="h-20 w-full rounded-lg border border-white/10 object-cover"
                            loading="lazy"
                          />
                        ))}
                      </div>
                    ) : (
                      <p className="mt-5 text-xs text-white/55">
                        Portafolio en preparación.
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-white/55">
                      Hover para glow • Filtra por estilo arriba
                    </p>

                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="neon-ring inline-flex items-center justify-center gap-2 rounded-full bg-[var(--neon)] px-4 py-2 text-sm font-bold text-white shadow-[0_0_24px_rgba(255,0,85,0.28)] transition hover:shadow-[0_0_34px_rgba(255,0,85,0.5)]"
                      href={waUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {`Cotizar con ${artist.name}`}
                    </motion.a>
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                <div className="absolute inset-0 rounded-2xl shadow-[0_0_0_1px_rgba(255,0,85,0.35),0_0_42px_rgba(255,0,85,0.16)]" />
              </div>
            </motion.article>
          )
        })}

        {/* Mysterious Slot */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_20%,rgba(255,0,85,0.18),transparent_55%)] opacity-80" />
          <div className="relative flex h-full flex-col items-center justify-center px-6 py-14 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-black/30">
              <Sparkles className="h-10 w-10 text-[var(--neon)]" />
            </div>
            <p className="title-font mt-5 text-xl font-bold tracking-wider">
              ¿Eres Tatuador? Únete al equipo.
            </p>
            <p className="mt-2 max-w-sm text-sm text-white/70">
              Mándanos tu portafolio y una breve presentación por WhatsApp.
            </p>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="neon-ring mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[var(--neon)] bg-[rgba(255,0,85,0.12)] px-5 py-2 text-sm font-bold text-white shadow-[0_0_22px_rgba(255,0,85,0.25)]"
              href={
                'https://wa.me/526313023331?text=' +
                encodeURIComponent('Hola, soy tatuador y me interesa unirme al equipo.')
              }
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="h-4 w-4" />
              Escribir por WhatsApp
            </motion.a>
          </div>

          <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
            <div className="absolute inset-0 rounded-2xl shadow-[0_0_0_1px_rgba(255,0,85,0.35),0_0_42px_rgba(255,0,85,0.16)]" />
          </div>
        </motion.article>
      </div>
    </section>
  )
}