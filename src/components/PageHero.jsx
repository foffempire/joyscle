import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import logo from '../assets/logo.jpg'

export default function PageHero({ eyebrow, title, accent, description }) {
  return (
    <section className="relative overflow-hidden bg-ink pb-20 pt-36 text-white sm:pb-24 lg:pb-28 lg:pt-44">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
      <div className="pointer-events-none absolute -left-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-brand-500/10 blur-[110px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-8">
          <nav className="page-enter flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/40" aria-label="Breadcrumb">
            <Link to="/" className="transition-colors hover:text-brand-300">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-brand-300">{eyebrow}</span>
          </nav>

          <div className="page-enter mt-7 flex items-center gap-3" style={{ animationDelay: '80ms' }}>
            <span className="h-px w-10 bg-brand-400" />
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-300">{eyebrow}</span>
          </div>

          <h1
            className="page-enter mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '160ms' }}
          >
            {title}{' '}
            {accent && <span className="font-serif font-normal italic text-brand-300">{accent}</span>}
          </h1>

          {description && (
            <p
              className="page-enter mt-6 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg"
              style={{ animationDelay: '260ms' }}
            >
              {description}
            </p>
          )}
        </div>

        <div className="hidden justify-center lg:col-span-4 lg:flex">
          <div className="relative flex h-64 w-64 items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-white/10" />
            <span className="absolute inset-6 rounded-full border border-dashed border-brand-400/30" />
            <span className="animate-soft-pulse absolute inset-12 rounded-full bg-brand-500/20 blur-2xl" />
            <span className="absolute -right-2 top-8 h-3 w-3 rounded-full bg-ember shadow-[0_0_18px_rgba(225,29,46,0.8)]" />
            <span className="absolute bottom-10 left-0 h-2 w-2 rounded-full bg-brand-400" />
            <div className="animate-float relative flex h-32 w-32 items-center justify-center rounded-[2rem] bg-white p-3 shadow-[0_30px_70px_-18px_rgba(31,164,95,0.55)]">
              <img src={logo} alt="" className="h-full w-full rounded-2xl object-contain" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
