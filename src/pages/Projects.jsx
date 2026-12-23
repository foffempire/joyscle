import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Building2, MapPin, ArrowUpRight, FolderKanban, Layers, Users } from 'lucide-react'
import { projects } from '../data/projects'
import { services } from '../data/site'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'

const serviceByTitle = Object.fromEntries(services.map((service) => [service.title, service.slug]))

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = useMemo(() => {
    const counts = projects.reduce((acc, project) => {
      acc[project.category] = (acc[project.category] || 0) + 1
      return acc
    }, {})
    return [
      { name: 'All', count: projects.length },
      ...Object.entries(counts).map(([name, count]) => ({ name, count })),
    ]
  }, [])

  const filtered = useMemo(() => {
    const list = activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory)
    return [...list].sort((a, b) => b.year - a.year)
  }, [activeCategory])

  const stats = useMemo(() => {
    const years = projects.map((p) => p.year)
    return [
      { label: 'Projects Delivered', value: projects.length, icon: FolderKanban },
      { label: 'Clients Served', value: new Set(projects.map((p) => p.client)).size, icon: Users },
      { label: 'Service Areas', value: new Set(projects.map((p) => p.category)).size, icon: Layers },
      {
        label: 'Latest Execution',
        value: years.length ? Math.max(...years) : '—',
        icon: CalendarDays,
      },
    ]
  }, [])

  return (
    <>
      <PageHero
        eyebrow="Our Projects"
        title="A track record of"
        accent="delivered work."
        description="A selection of project engagements undertaken by JOYSCLE SERVICES NIGERIA LIMITED across marine, oil and gas, procurement, logistics, engineering and equipment support."
      />

      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-brand-500/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-sand bg-white shadow-sm lg:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div
                    key={stat.label}
                    className="flex items-center gap-4 border-b border-sand p-6 odd:border-r last:border-b-0 sm:p-7 lg:border-b-0 lg:border-r lg:last:border-r-0"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <div>
                      <p className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ink/45">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>

          <div className="mt-14 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-brand-500" />
                <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-700">Project Experience</span>
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl">
                Work delivered across the{' '}
                <span className="font-serif font-normal italic text-brand-600">Nation.</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/60">
                Each engagement is executed with attention to agreed specifications, contractual requirements,
                approved timelines and applicable health, safety and environmental standards.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const active = activeCategory === category.name
                  return (
                    <button
                      key={category.name}
                      type="button"
                      onClick={() => setActiveCategory(category.name)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                        active
                          ? 'border-brand-600 bg-brand-600 text-white shadow-lg shadow-brand-900/20'
                          : 'border-sand bg-white text-ink/65 hover:border-brand-300 hover:text-brand-700'
                      }`}
                      aria-pressed={active}
                    >
                      {category.name}
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          active ? 'bg-white/20 text-white' : 'bg-sand text-ink/50'
                        }`}
                      >
                        {category.count}
                      </span>
                    </button>
                  )
                })}
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, i) => {
              const serviceSlug = serviceByTitle[project.category]
              return (
                <Reveal key={project.id} delay={(i % 3) * 90} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-sand bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-brand-300 hover:shadow-2xl hover:shadow-brand-900/10">
                    <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-ink/25" />
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-ink/60 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-md">
                        <CalendarDays className="h-3.5 w-3.5 text-brand-300" />
                        {project.year}
                      </span>
                      <span className="absolute bottom-4 left-4 rounded-full bg-brand-500/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
                        {project.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-ink">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink/55">{project.description}</p>

                      <dl className="mt-5 space-y-2.5 border-t border-sand pt-5">
                        <div className="flex items-start gap-2.5">
                          <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                          <div>
                            <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/35">Client</dt>
                            <dd className="text-sm font-semibold text-ink/80">{project.client}</dd>
                          </div>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                          <div>
                            <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/35">Location</dt>
                            <dd className="text-sm text-ink/65">{project.location}</dd>
                          </div>
                        </div>
                      </dl>

                      {serviceSlug && (
                        <Link
                          to={`/services#${serviceSlug}`}
                          className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-brand-700 transition-colors hover:text-brand-800"
                        >
                          View related service
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      )}
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <Reveal className="mt-16">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-sand bg-ink px-7 py-8 text-white sm:flex-row sm:items-center sm:px-10">
              <div className="max-w-xl">
                <h3 className="font-display text-xl font-bold tracking-tight">
                  Have a project requirement in mind?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  We would be glad to discuss your scope, specifications and timelines — and align our services
                  with your project requirements.
                </p>
              </div>
              <Link
                to="/contact"
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-400"
              >
                Contact Us
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
