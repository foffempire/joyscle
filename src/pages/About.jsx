import { Link } from 'react-router-dom'
import {
  Eye,
  Target,
  Check,
  Building2,
  CalendarDays,
  FileBadge,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Leaf,
  HeartPulse,
  Users,
  BadgeCheck,
} from 'lucide-react'
import { company, vision, mission, coreValues, qualitySteps, commitmentPillars } from '../data/site'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import logo from '../assets/logo.jpg'

const facts = [
  { label: 'Legal Name', value: company.name, icon: Building2 },
  { label: 'Established', value: company.established, icon: CalendarDays },
  { label: 'Date Incorporated', value: company.incorporated, icon: FileBadge },
  { label: 'Registration Number', value: 'RC 915908', icon: ShieldCheck },
  { label: 'Regulator', value: 'Corporate Affairs Commission, Abuja', icon: Building2 },
  { label: 'Headquarters', value: 'Effurun, Warri, Delta State, Nigeria', icon: MapPin },
]

const pillarIcons = [HeartPulse, Leaf, BadgeCheck, Users]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Dependable service, built on"
        accent="experience."
        description="JOYSCLE SERVICES NIGERIA LIMITED is a Nigerian limited liability company providing technical, engineering, procurement, marine, logistics, construction and general support services since 2010."
      />

      {/* Company background */}
      <section id="background" className="relative scroll-mt-24 py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-brand-500" />
                <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-700">Who We Are</span>
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl">
                Company <span className="font-serif font-normal italic text-brand-600">background.</span>
              </h2>
            </Reveal>

            <Reveal delay={90}>
              <div className="mt-7 space-y-5 text-base leading-relaxed text-ink/65">
                <p>
                  <strong className="font-semibold text-ink">JOYSCLE SERVICES NIGERIA LIMITED</strong> was
                  established in 2010 and incorporated with the Corporate Affairs Commission, Abuja, on
                  10 October 2010 under Registration Number RC 915908.
                </p>
                <p>
                  The company was incorporated under the Companies and Allied Matters Act applicable at the time
                  of registration. Since its establishment, the company has maintained business interests in
                  marine operations, procurement, construction, oil and gas support services and other related
                  commercial activities.
                </p>
                <p>
                  Our business operations are built around the provision of reliable services, quality
                  workmanship, effective project coordination and responsible business practices. We recognise
                  the importance of delivering projects in accordance with agreed specifications, contractual
                  requirements, approved timelines, budgetary considerations and applicable regulatory standards.
                </p>
                <p>
                  The company&apos;s management recognises the importance of continuous improvement, operational
                  efficiency and the development of sustainable relationships with clients, suppliers, business
                  partners and host communities. We aim to strengthen our operational capacity, expand our
                  business opportunities and maintain a reputation for responsible and dependable service
                  delivery.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-9 grid gap-4 sm:grid-cols-2">
                {[
                  'Reliable services & quality workmanship',
                  'Effective project coordination',
                  'Responsible business practices',
                  'Sustainable business relationships',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-sand bg-white px-4 py-3.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-sm font-semibold text-ink/75">{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal variant="right" className="lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] border border-sand bg-white shadow-xl shadow-ink/5 lg:sticky lg:top-28">
              <div className="relative flex min-h-[210px] items-end overflow-hidden bg-ink p-8">
                <img
                  src="/images/welding_2.webp"
                  alt="Welder carrying out fabrication work in a workshop"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
                <div className="relative flex items-center gap-4">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-xl">
                    <img src={logo} alt="Joyscle Services logo" className="h-full w-full rounded-xl object-contain" />
                  </span>
                  <div>
                    <p className="font-display text-base font-bold leading-snug text-white">
                      JOYSCLE SERVICES
                      <br />
                      NIGERIA LIMITED
                    </p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-300">
                      Company Facts
                    </p>
                  </div>
                </div>
              </div>

              <dl className="divide-y divide-sand px-6 sm:px-8">
                {facts.map((fact) => {
                  const Icon = fact.icon
                  return (
                    <div key={fact.label} className="flex gap-4 py-4">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/40">
                          {fact.label}
                        </dt>
                        <dd className="mt-1 text-sm font-semibold leading-snug text-ink/85">{fact.value}</dd>
                      </div>
                    </div>
                  )
                })}
              </dl>

              <div className="border-t border-sand px-6 py-5 sm:px-8">
                <Link
                  to="/certificates"
                  className="group inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition-colors hover:text-brand-800"
                >
                  <span className="link-underline">View certificates &amp; registrations</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-sand bg-sand/60 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-brand-500" />
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-700">Vision & Mission</span>
              <span className="h-px w-10 bg-brand-500" />
            </div>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl">
              Our direction and our <span className="font-serif font-normal italic text-brand-600">promise.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-800 via-ink-soft to-ink p-8 text-white shadow-2xl shadow-brand-950/20 sm:p-10">
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/25 blur-[80px]" />
                <div className="relative">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-brand-300">
                    <Eye className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold">Vision Statement</h3>
                  <p className="mt-4 text-base leading-relaxed text-white/70">{vision}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="relative h-full overflow-hidden rounded-[2rem] border border-sand bg-white p-8 shadow-xl shadow-ink/5 sm:p-10">
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-100/70 blur-3xl" />
                <div className="relative">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <Target className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold text-ink">Mission Statement</h3>
                  <p className="mt-4 text-base leading-relaxed text-ink/65">{mission}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-brand-500" />
                <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-700">Core Values</span>
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl">
                The principles behind every{' '}
                <span className="font-serif font-normal italic text-brand-600">engagement.</span>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-sm text-sm leading-relaxed text-ink/55">
                Our values guide how we conduct business, protect people and the environment, and deliver on our
                commitments to clients.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value, i) => {
              const Icon = value.icon
              return (
                <Reveal
                  key={value.title}
                  delay={(i % 4) * 80}
                  className={i === coreValues.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}
                >
                  <div className="group relative h-full overflow-hidden rounded-3xl border border-sand bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/10">
                    <span className="absolute right-6 top-5 font-display text-3xl font-bold text-ink/[0.07] transition-colors duration-500 group-hover:text-brand-200">
                      0{i + 1}
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                      <Icon className="h-6 w-6" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-6 font-display text-lg font-bold tracking-tight text-ink">{value.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/55">{value.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section id="quality" className="relative scroll-mt-24 overflow-hidden bg-ink py-20 text-white lg:py-28">
        <div className="pointer-events-none absolute -left-20 top-10 h-[420px] w-[420px] rounded-full bg-brand-500/15 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-[380px] w-[380px] rounded-full bg-ember/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal variant="left" className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-brand-400" />
                  <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-300">
                    Quality Assurance & Control
                  </span>
                </div>
                <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl">
                  Quality is central to every{' '}
                  <span className="font-serif font-normal italic text-brand-300">project.</span>
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-white/60">
                  We are committed to delivering services and supplying materials in accordance with agreed
                  specifications, contractual requirements and applicable quality standards. Our quality approach
                  runs from the first conversation through to final review.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="group relative overflow-hidden rounded-2xl border border-white/10">
                    <img
                      src="/images/safety.webp"
                      alt="Personal protective equipment including helmet, boots and gloves"
                      loading="lazy"
                      className="h-32 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                    <span className="absolute bottom-2.5 left-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/85">
                      Safety First
                    </span>
                  </div>
                  <div className="group relative overflow-hidden rounded-2xl border border-white/10">
                    <img
                      src="/images/pipeline_welding.webp"
                      alt="Pipeline welding in progress"
                      loading="lazy"
                      className="h-32 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                    <span className="absolute bottom-2.5 left-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/85">
                      Quality Work
                    </span>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <p className="font-serif text-xl italic leading-snug text-white/85">
                    &ldquo;Quality workmanship and effective project coordination sit at the heart of our service
                    delivery.&rdquo;
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white p-1">
                      <img src={logo} alt="" className="h-full w-full rounded-md object-contain" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
                      Joyscle Services Nigeria Ltd
                    </span>
                  </div>
                </div>

                <Link
                  to="/services"
                  className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-400"
                >
                  View Our Services
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {qualitySteps.map((step, i) => (
                <Reveal
                  key={step.title}
                  delay={(i % 2) * 90}
                  className={i === qualitySteps.length - 1 ? 'sm:col-span-2' : ''}
                >
                  <div className="group flex h-full gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.06]">
                    <span className="font-display text-2xl font-bold leading-none text-brand-400/70 transition-colors group-hover:text-brand-300">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-white">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/55">{step.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Commitment pillars */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-brand-500" />
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-700">Responsible Business</span>
              <span className="h-px w-10 bg-brand-500" />
            </div>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl">
              People, safety and <span className="font-serif font-normal italic text-brand-600">environment.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/60">
              Through our management structure, technical personnel and operational relationships, we seek to
              continually strengthen our service delivery capacity and establish sustainable business
              relationships within the industries we serve.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {commitmentPillars.map((pillar, i) => {
              const Icon = pillarIcons[i]
              return (
                <Reveal key={pillar.title} delay={i * 90}>
                  <div className="group h-full rounded-3xl border border-sand bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/10">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold text-ink">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/55">{pillar.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
