import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { slides } from '../data/site'

const SLIDE_DURATION = 7000

export default function HeroSlider() {
  const [index, setIndex] = useState(0)
  const total = slides.length

  const goTo = useCallback((i) => {
    setIndex(((i % slides.length) + slides.length) % slides.length)
  }, [])

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % total)
  }, [total])

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + total) % total)
  }, [total])

  useEffect(() => {
    const id = setInterval(next, SLIDE_DURATION)
    return () => clearInterval(id)
  }, [next, index])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  const current = slides[index]

  return (
    <section
      id="hero"
      className="relative h-[100svh] min-h-[700px] w-full overflow-hidden bg-ink"
      aria-roledescription="carousel"
      aria-label="Joyscle Services capabilities"
    >
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-[1300ms] ease-out ${
            i === index ? 'z-10 opacity-100' : 'z-0 opacity-0'
          }`}
          aria-hidden={i !== index}
        >
          <div className={`absolute inset-0 ${i === index ? 'hero-art-active' : ''}`}>
            <img
              src={slide.image}
              alt={slide.imageAlt}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'auto'}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/25 sm:to-ink/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-ink/60" />
        </div>
      ))}

      <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-center px-5 pb-44 pt-28 sm:px-8 lg:px-12 lg:pb-40">
        <div key={current.id} className="max-w-3xl">
          <div
            className="hero-anim flex items-center gap-3"
            style={{ animationDelay: '80ms' }}
          >
            <span className="h-px w-10 bg-brand-400" />
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-300 sm:text-xs">
              {current.eyebrow}
            </span>
          </div>

          <h1
            className="hero-anim mt-5 font-display text-[2.35rem] font-bold leading-[1.06] tracking-tight text-white sm:mt-6 sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ animationDelay: '180ms' }}
          >
            {current.titleTop}{' '}
            <span className="font-serif font-normal italic text-brand-300">
              {current.titleAccent}
            </span>
          </h1>

          <p
            className="hero-anim mt-5 max-w-xl text-[15px] leading-relaxed text-white/70 sm:mt-6 sm:text-lg"
            style={{ animationDelay: '300ms' }}
          >
            {current.description}
          </p>

          <div
            className="hero-anim mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
            style={{ animationDelay: '420ms' }}
          >
            <Link
              to={current.primaryCta.to}
              className="group inline-flex items-center gap-2.5 rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-brand-950/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-400 sm:px-6 sm:py-3.5"
            >
              {current.primaryCta.label}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              to={current.secondaryCta.to}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10 sm:px-6 sm:py-3.5"
            >
              {current.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-30">
        <div className="mx-auto flex max-w-7xl items-end justify-between gap-6 px-5 pb-28 sm:px-8 lg:px-12 lg:pb-32">
          <div className="hidden items-end gap-6 md:flex lg:gap-8">
            {slides.map((slide, i) => {
              const active = i === index
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(i)}
                  className="group flex flex-col gap-2.5 text-left"
                  aria-label={`Go to slide ${i + 1}: ${slide.eyebrow}`}
                  aria-current={active}
                >
                  <span className="relative block h-[2px] w-16 overflow-hidden rounded-full bg-white/20 lg:w-24">
                    {active && (
                      <span
                        key={index}
                        className="hero-progress absolute inset-0 block rounded-full bg-brand-400"
                      />
                    )}
                  </span>
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                      active ? 'text-white' : 'text-white/40 group-hover:text-white/75'
                    }`}
                  >
                    <span className="mr-2 font-display">0{i + 1}</span>
                    {slide.eyebrow.split(' ')[0]}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex w-full items-center justify-between gap-5 md:w-auto">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-white/60">
              <span className="font-display text-2xl font-bold tracking-normal text-white">
                0{index + 1}
              </span>
              <span className="text-white/35">/</span>
              <span>0{total}</span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur-md transition-all duration-300 hover:border-brand-500 hover:bg-brand-500"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur-md transition-all duration-300 hover:border-brand-500 hover:bg-brand-500"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
