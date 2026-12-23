import { Check, Info, ArrowUpRight, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services, equipment, equipmentCategories } from '../data/site'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'

function scrollToSection(slug) {
  const el = document.getElementById(slug)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Services() {
  const featuredEquipment = equipment.filter((item) => item.featured)
  const equipmentGroups = equipmentCategories.map((category) => ({
    ...category,
    items: equipment.filter((item) => item.category === category.name),
  }))

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Capabilities that move"
        accent="projects forward."
        description="JOYSCLE SERVICES NIGERIA LIMITED provides services across several business areas — with particular focus on marine operations, oil and gas support, procurement, logistics, engineering and construction."
      />

      <div className="sticky top-20 z-40 border-b border-sand bg-cream/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-5 py-3 no-scrollbar sm:px-8 lg:px-12">
          <span className="mr-2 hidden shrink-0 text-[10px] font-bold uppercase tracking-[0.2em] text-ink/35 lg:block">
            Jump to
          </span>
          {services.map((service) => {
            const Icon = service.icon
            return (
              <button
                key={service.slug}
                type="button"
                onClick={() => scrollToSection(service.slug)}
                className="group flex shrink-0 items-center gap-2 rounded-full border border-sand bg-white px-3.5 py-2 text-xs font-semibold text-ink/65 transition-all duration-300 hover:border-brand-400 hover:text-brand-700"
              >
                <Icon className="h-3.5 w-3.5 text-brand-600" />
                {service.title}
              </button>
            )
          })}
          <button
            type="button"
            onClick={() => scrollToSection('equipment')}
            className="group flex shrink-0 items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-2 text-xs font-semibold text-brand-800 transition-all duration-300 hover:border-brand-400 hover:bg-brand-100"
          >
            <Truck className="h-3.5 w-3.5 text-brand-600" />
            Our Equipment
          </button>
        </div>
      </div>

      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="pointer-events-none absolute right-[-10%] top-1/4 h-96 w-96 rounded-full bg-brand-500/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-brand-500" />
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-700">Areas of Expertise</span>
              <span className="h-px w-10 bg-brand-500" />
            </div>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl">
              Services aligned to your{' '}
              <span className="font-serif font-normal italic text-brand-600">requirements.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/60">
              We seek to align our service delivery with the technical, operational and contractual requirements
              of each project. Explore our six principal areas of operation below.
            </p>
          </Reveal>

          <div className="mt-14 space-y-8 lg:space-y-10">
            {services.map((service, i) => {
              const Icon = service.icon
              return (
                <Reveal key={service.slug} variant="up">
                  <article
                    id={service.slug}
                    className="group scroll-mt-52 overflow-hidden rounded-[2rem] border border-sand bg-white shadow-sm transition-shadow duration-500 hover:shadow-2xl hover:shadow-brand-900/10"
                  >
                    <div className="grid lg:grid-cols-12">
                      <div
                        className={`relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-ink p-8 text-white sm:p-10 lg:col-span-4 ${
                          i % 2 === 1 ? 'lg:order-last' : ''
                        }`}
                      >
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-ink/25" />
                        <span className="pointer-events-none absolute -bottom-8 right-2 select-none font-display text-[7.5rem] font-bold leading-none text-white/[0.12]">
                          {service.number}
                        </span>

                        <div className="relative flex items-center gap-3">
                          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-brand-300 backdrop-blur-md transition-all duration-500 group-hover:bg-brand-500 group-hover:text-white">
                            <Icon className="h-6 w-6" strokeWidth={1.8} />
                          </span>
                          <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-brand-300">
                            Division {service.number}
                          </span>
                        </div>

                        <div className="relative mt-9">
                          <h3 className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                            {service.title}
                          </h3>
                          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60">{service.short}</p>
                        </div>
                      </div>

                      <div className="p-7 sm:p-10 lg:col-span-8 lg:p-12">
                        <p className="text-base leading-relaxed text-ink/65">{service.intro}</p>

                        {service.items && (
                          <div className="mt-8">
                            <h4 className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/40">
                              Capabilities
                            </h4>
                            <ul className="mt-5 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                              {service.items.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink/70">
                                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                                    <Check className="h-3 w-3" strokeWidth={3.2} />
                                  </span>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {service.process && (
                          <div className="mt-8">
                            <h4 className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/40">
                              Our procurement approach
                            </h4>
                            <ol className="mt-5 grid gap-4 sm:grid-cols-2">
                              {service.process.map((step, j) => (
                                <li
                                  key={step.title}
                                  className={`rounded-2xl border border-sand bg-cream/70 p-5 ${
                                    j === service.process.length - 1 && service.process.length % 2 === 1
                                      ? 'sm:col-span-2'
                                      : ''
                                  }`}
                                >
                                  <div className="flex items-center gap-3">
                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-600 font-display text-[11px] font-bold text-white">
                                      0{j + 1}
                                    </span>
                                    <h5 className="font-display text-sm font-bold text-ink">{step.title}</h5>
                                  </div>
                                  <p className="mt-2.5 text-sm leading-relaxed text-ink/55">{step.text}</p>
                                </li>
                              ))}
                            </ol>
                          </div>
                        )}

                        {service.tags && (
                          <div className="mt-8">
                            <h4 className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/40">
                              {service.tagsTitle}
                            </h4>
                            <div className="mt-4 flex flex-wrap gap-2.5">
                              {service.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-800"
                                >
                                  <Check className="h-3 w-3" strokeWidth={3} />
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {service.note && (
                          <div className="mt-8 flex gap-3 rounded-r-2xl border-l-2 border-brand-500 bg-brand-50/70 p-4">
                            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                            <p className="text-sm leading-relaxed text-ink/60">{service.note}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <section id="equipment" className="mt-20 scroll-mt-52">
            <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-brand-500" />
                  <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-700">
                    Plant &amp; Equipment
                  </span>
                </div>
                <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl">
                  Equipment that supports{' '}
                  <span className="font-serif font-normal italic text-brand-600">project execution.</span>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/60">
                  Our equipment base covers earthmoving, concrete and piling, pumping, workshop, haulage and survey
                  activities — supporting civil, mechanical and engineering works across projects.
                </p>
              </div>
              <div className="flex items-center gap-4 rounded-2xl border border-sand bg-white px-6 py-5 shadow-sm">
                <span className="font-display text-3xl font-bold leading-none text-brand-700">
                  {equipment.length}
                </span>
                <span className="text-xs font-semibold uppercase leading-snug tracking-[0.16em] text-ink/45">
                  Equipment
                  <br />
                  items listed
                </span>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredEquipment.map((item, i) => (
                <Reveal key={item.name} delay={(i % 3) * 90} className="h-full">
                  <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-sand bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-brand-300 hover:shadow-2xl hover:shadow-brand-900/10">
                    <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/55 to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-800 backdrop-blur">
                        {item.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h4 className="font-display text-lg font-bold tracking-tight text-ink">{item.name}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink/55">{item.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10">
              <div className="overflow-hidden rounded-[2rem] border border-sand bg-white shadow-sm">
                <div className="flex flex-col gap-2 border-b border-sand px-7 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                      Complete equipment list
                    </h3>
                    <p className="mt-1 text-sm text-ink/50">
                      Plant, machinery, vehicles and field instruments by category.
                    </p>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-700">
                    {equipment.length} items
                  </span>
                </div>

                <div className="grid gap-8 p-7 sm:grid-cols-2 sm:p-10 lg:grid-cols-4">
                  {equipmentGroups.map((group) => {
                    const Icon = group.icon
                    return (
                      <div key={group.name}>
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                            <Icon className="h-5 w-5" strokeWidth={1.8} />
                          </span>
                          <div>
                            <h4 className="font-display text-sm font-bold text-ink">{group.name}</h4>
                            <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-ink/35">
                              {group.items.length} items
                            </p>
                          </div>
                        </div>
                        <ul className="mt-5 space-y-2.5">
                          {group.items.map((item) => (
                            <li key={item.name} className="flex items-start gap-2.5 text-sm text-ink/65">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                              {item.name}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                  })}
                </div>

                <div className="flex gap-3 border-t border-sand bg-cream/60 px-7 py-5 sm:px-10">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <p className="text-sm leading-relaxed text-ink/55">
                    Equipment availability and suitability are assessed in line with each contract&apos;s specific
                    requirements. Where equipment is sourced through leasing arrangements, suppliers or approved
                    business partners, the relevant arrangements are established before mobilisation.
                  </p>
                </div>
              </div>
            </Reveal>
          </section>

          <Reveal className="mt-16">
            <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-sand bg-white px-6 py-7 sm:flex-row sm:px-10">
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                  Need a tailored scope or equipment arrangement?
                </h3>
                <p className="mt-1.5 text-sm text-ink/55">
                  Equipment availability and service scope are assessed against each contract&apos;s specific
                  requirements.
                </p>
              </div>
              <Link
                to="/contact"
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-500"
              >
                Talk to Our Team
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
