import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const BANNERS = [
  '/images/banner1.jpg',
  '/images/banner2.jpg',
  '/images/banner3.jpg',
  '/images/banner4.jpg',
]

export default function HeroCarousel() {
  const [actual, setActual] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActual((prev) => (prev + 1) % BANNERS.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [])

  const anterior = () => setActual((prev) => (prev - 1 + BANNERS.length) % BANNERS.length)
  const siguiente = () => setActual((prev) => (prev + 1) % BANNERS.length)

  return (
    <section className="bg-brand-gradient text-white relative overflow-hidden">
      {/* Imágenes de fondo rotando cada 4 segundos */}
      {BANNERS.map((src, index) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === actual ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={src}
            alt={`Banner Florería Los Lirios ${index + 1}`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      ))}

      {/* Texto y botones fijos (idénticos a tu portada original) */}
      <div className="container-main py-20 md:py-28 relative z-10 text-center">
        <p className="text-secondary-300 font-medium text-sm uppercase tracking-widest mb-3">
          Florería Los Lirios — Chorrillos, Lima
        </p>
        <h1 className="font-display font-bold text-4xl md:text-6xl leading-tight mb-4">
          Flores que hablan
          <span className="block text-secondary-300">por ti</span>
        </h1>
        <p className="text-primary-100 text-lg md:text-xl max-w-xl mx-auto mb-8">
          Ramos, arreglos y plantas frescas con delivery en Chorrillos y delivery express en Lima.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/catalogo"
            className="btn-primary bg-white text-primary-700 hover:bg-primary-50 focus:ring-white text-base px-8 py-3.5"
          >
            Ver catálogo 🌸
          </Link>
          <a
            href={`https://wa.me/${import.meta.env.VITE_WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-br from-white/15 via-white/5 to-transparent backdrop-blur-sm border border-white/60 shadow-[inset_0_1px_2px_rgba(255,255,255,0.85),inset_0_-1px_1px_rgba(255,255,255,0.25),0_8px_24px_rgba(0,0,0,0.3)] hover:from-white/25 hover:border-white hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-base"
          >
            💬 WhatsApp
          </a>
        </div>
      </div>

      {/* Flechas laterales */}
      <button
        type="button"
        onClick={anterior}
        aria-label="Banner anterior"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/30 text-white hover:bg-black/60 transition-colors"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        type="button"
        onClick={siguiente}
        aria-label="Banner siguiente"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/30 text-white hover:bg-black/60 transition-colors"
      >
        <ChevronRight size={22} />
      </button>

      {/* Indicadores inferiores */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {BANNERS.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActual(i)}
            aria-label={`Ir al banner ${i + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              i === actual ? 'w-8 bg-white' : 'w-2.5 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  )
}