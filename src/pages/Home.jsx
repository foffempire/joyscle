import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Eye,
  Target,
  MapPin,
  BadgeCheck,
  HeartPulse,
  Leaf,
  Users,
} from 'lucide-react'
import { company, services, stats, coreValues, vision, mission, commitmentPillars } from '../data/site'
import HeroSlider from '../components/HeroSlider'
import Reveal from '../components/Reveal'
import Counter from '../components/Counter'
import CtaBand from '../components/CtaBand'

const pillarIcons = [HeartPulse, Leaf, BadgeCheck, Users]

function StatsStrip() {
  return (
    <div className="relative z-30 mx-auto -mt-20 max-w-7xl px-5 sm:px-8 lg:-mt-24 lg:px-12">
      <Reveal variant="up">
        <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-sand bg-white shadow-2xl shadow-ink/10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-b border-sand p-6 last:border-b-0 odd:border-r sm:p-8 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <p
                className={`font-display font-bold tracking-tight text-ink ${
                  typeof stat.value === 'number'
                    ? 'text-3xl sm:text-4xl'
                    : stat.value.length > 4
                      ? 'text-2xl sm:text-3xl'
                      : 'text-3xl sm:text-4xl'
                }`}
              >
                {typeof stat.value === 'number' ? <Counter end={stat.value} /> : stat.value}
              </p>
              <p className="mt-2 text-sm font-bold text-ink/85">{stat.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink/45">{stat.sub}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <HeroSlider />
      <StatsStrip />

      {/* Who we are */}
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="pointer-events-none absolute left-[-10%] top-1/3 h-80 w-80 rounded-full bg-brand-500/5 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
          <Reveal variant="left">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="absolute -bottom-6 -right-6 hidden h-full w-full rounded-[2rem] border-2 border-brand-500/20 sm:block" />
              <div className="relative overflow-hidden rounded-[2rem] bg-ink shadow-2xl shadow-brand-950/25">
                <img
                  src="/images/marine-vessel.webp"
                  alt="Offshore supply vessel docked for marine operations"
                  loading="lazy"
                  className="h-[400px] w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-105 sm:h-[470px] lg:h-[540px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/40" />

                <div className="animate-float-delayed absolute left-5 top-5 rounded-2xl border border-white/15 bg-ink/55 px-4 py-3 backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-300">Established</p>
                  <p className="font-display text-2xl font-bold text-white">2010</p>
                </div>

                <div className="absolute right-5 top-5 rounded-2xl border border-white/15 bg-ink/55 px-4 py-3 backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-300">CAC Registered</p>
                  <p className="font-display text-base font-bold text-white">RC 915908</p>
                </div>

                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-ink/70 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-brand-400" />
                    <span className="whitespace-nowrap text-[11px] font-semibold text-white/85 sm:text-xs">
                      Effurun, Warri · Delta State
                    </span>
                  </div>
                  <span className="hidden text-[10px] font-bold uppercase tracking-[0.2em] text-brand-300 sm:block">
                    Marine · Energy · Logistics
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-brand-500" />
                <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-700">Who We Are</span>
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
                A dependable Nigerian service partner since{' '}
                <span className="font-serif font-normal italic text-brand-600">2010.</span>
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <p className="mt-6 text-base leading-relaxed text-ink/65">
                JOYSCLE SERVICES NIGERIA LIMITED is a Nigerian limited liability company providing technical,
                engineering, procurement, marine, logistics, construction and general support services across
                relevant sectors of the economy.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink/65">
                Incorporated on 10 October 2010 under Registration Number RC 915908, we have built our operations
                around reliable service, quality workmanship, effective project coordination and responsible
                business practices.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <ul className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {[
                  'Reliable service delivery',
                  'Quality workmanship',
                  'Effective project coordination',
                  'Responsible business practices',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-semibold text-ink/80">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                to="/about"
                className="group mt-10 inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700"
              >
                More About Us
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="relative border-y border-sand bg-sand/60 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-brand-500" />
                <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-700">Our Expertise</span>
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
                Six service divisions, one{' '}
                <span className="font-serif font-normal italic text-brand-600">standard</span> of delivery.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/60">
                From marine operations and oilfield support to procurement, logistics, engineering and equipment,
                our services are aligned with the technical and contractual requirements of each project.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-700"
              >
                Explore All Services
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const Icon = service.icon
              const preview = service.items ? service.items.slice(0, 3) : service.process.slice(0, 3).map((p) => p.title)
              const totalCount = service.items ? service.items.length : service.process.length
              return (
                <Reveal key={service.slug} delay={(i % 3) * 100} className="h-full">
                  <Link
                    to={`/services#${service.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-sand bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-brand-300 hover:shadow-2xl hover:shadow-brand-900/10"
                  >
                    <div className="relative h-44 overflow-hidden bg-ink">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-ink/20" />
                      <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-ink/50 text-white backdrop-blur-md transition-colors duration-500 group-hover:bg-brand-600">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span className="absolute bottom-4 right-5 font-display text-4xl font-bold leading-none text-white/80">
                        {service.number}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-7">
                      <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink/60">{service.short}</p>

                      <ul className="mt-5 space-y-2 border-t border-sand pt-5">
                        {preview.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-ink/65">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" strokeWidth={3} />
                            {item}
                          </li>
                        ))}
                        {totalCount > 3 && (
                          <li className="pl-5 text-[11px] font-semibold uppercase tracking-wider text-brand-700/70">
                            + {totalCount - 3} more capabilities
                          </li>
                        )}
                      </ul>

                      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-brand-700">
                        Explore service
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Vision, Mission & Values */}
      <section className="relative overflow-hidden bg-ink py-20 text-white lg:py-28">
        <div className="pointer-events-none absolute -right-24 top-0 h-[460px] w-[460px] rounded-full bg-brand-500/20 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-0 left-[-10%] h-[380px] w-[380px] rounded-full bg-ember/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-brand-400" />
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-300">Purpose & Principles</span>
            </div>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem]">
              Guided by purpose, anchored by{' '}
              <span className="font-serif font-normal italic text-brand-300">values.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <Reveal delay={60}>
              <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-8 backdrop-blur-sm transition-colors duration-500 hover:border-brand-400/40 sm:p-9">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/15 blur-3xl" />
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-300">
                  <Eye className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold">Our Vision</h3>
                <p className="mt-4 leading-relaxed text-white/60">{vision}</p>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-8 backdrop-blur-sm transition-colors duration-500 hover:border-brand-400/40 sm:p-9">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-ember/10 blur-3xl" />
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ember/10 text-ember-soft">
                  <Target className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold">Our Mission</h3>
                <p className="mt-4 leading-relaxed text-white/60">{mission}</p>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4" variant="left">
              <div className="lg:sticky lg:top-28">
                <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  What we <span className="font-serif font-normal italic text-brand-300">stand for.</span>
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/55">
                  Seven core values shape how we work with clients, suppliers, partners and host communities —
                  from honesty in business dealings to continuous improvement in our people and processes.
                </p>
                <Link
                  to="/about"
                  className="group mt-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-brand-400 hover:bg-brand-500/20"
                >
                  Our Company Profile
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {coreValues.map((value, i) => {
                const Icon = value.icon
                return (
                  <Reveal key={value.title} delay={(i % 2) * 80}>
                    <div className="group flex h-full gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 transition-all duration-400 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.06]">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/12 text-brand-300 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <div>
                        <div className="flex items-center gap-2.5">
                          <h4 className="font-display text-sm font-bold">{value.title}</h4>
                          <span className="text-[10px] font-bold tracking-widest text-white/20">0{i + 1}</span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-white/50">{value.description}</p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Marquee band */}
      <div className="relative z-10 overflow-hidden bg-cream py-10">
        <div className="marquee-wrap -rotate-1 scale-[1.03] bg-brand-600 py-4 shadow-xl shadow-brand-900/20">
          <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center gap-8" aria-hidden={copy === 1}>
                {services.map((service) => (
                  <span key={service.slug} className="flex items-center gap-8">
                    <span className="font-display text-sm font-bold uppercase tracking-[0.22em] text-white/95">
                      {service.title}
                    </span>
                    <span className="h-1.5 w-1.5 rotate-45 bg-white/50" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Commitment */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
          <Reveal variant="left">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-brand-500" />
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-700">Our Commitment</span>
            </div>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              Built on quality, safety and{' '}
              <span className="font-serif font-normal italic text-brand-600">accountability.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink/65">
              We place particular emphasis on quality, occupational health and safety, environmental protection,
              workforce development and maintaining positive relationships with clients, business partners and
              host communities.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/65">
              From understanding requirements to final review, our quality approach is designed to deliver
              services and materials in line with agreed specifications and applicable standards.
            </p>
            <Link
              to="/about#quality"
              className="group mt-9 inline-flex items-center gap-2.5 text-sm font-bold text-brand-700 transition-colors hover:text-brand-800"
            >
              <span className="link-underline">Explore our quality approach</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {commitmentPillars.map((pillar, i) => {
              const Icon = pillarIcons[i]
              return (
                <Reveal key={pillar.title} delay={i * 90}>
                  <div className="group h-full rounded-3xl border border-sand bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/10">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-5 font-display text-base font-bold text-ink">{pillar.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink/55">{pillar.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal variant="fade">
            <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-sand bg-white/70 px-6 py-5 text-center sm:flex-row sm:text-left">
              <p className="text-sm text-ink/60">
                <span className="font-bold text-ink">Registered & incorporated:</span> Corporate Affairs Commission,
                Abuja · {company.incorporated}
              </p>
              <a href={`mailto:${company.email}`} className="font-display text-sm font-bold text-brand-700 hover:text-brand-800">
                {company.email}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
