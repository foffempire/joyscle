import { Link } from 'react-router-dom'
import {
  MapPin,
  Phone,
  Mail,
  FileBadge,
  Navigation,
  ArrowUpRight,
  Ship,
  PackageSearch,
  Wrench,
  Clock,
} from 'lucide-react'
import { company } from '../data/site'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'

const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`

const quickLinks = [
  {
    title: 'Marine & Oilfield Support',
    text: 'Discuss marine equipment, oilfield materials or technical manpower requirements.',
    to: '/services#marine-services',
    icon: Ship,
  },
  {
    title: 'Procurement & Supplies',
    text: 'Send your material specifications, quantities and delivery requirements.',
    to: '/services#procurement-and-general-supplies',
    icon: PackageSearch,
  },
  {
    title: 'Equipment & Technical Support',
    text: 'Enquire about equipment leasing and project technical support arrangements.',
    to: '/services#equipment-and-technical-support',
    icon: Wrench,
  },
]

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about your"
        accent="next requirement."
        description="Reach our team in Effurun, Warri for enquiries across marine, oil & gas, procurement, logistics, engineering and equipment services."
      />

      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-brand-500/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-5">
              <Reveal variant="left">
                <div className="rounded-3xl border border-sand bg-white p-7 shadow-sm transition-shadow duration-500 hover:shadow-xl hover:shadow-brand-900/5 sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/40">Visit Us</h2>
                      <p className="mt-3 font-display text-lg font-bold leading-snug text-ink">
                        {company.address.lines[0]}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-ink/60">
                        {company.address.lines[1]}
                        <br />
                        {company.address.lines[2]}
                      </p>
                      <a
                        href={mapLink}
                        target="_blank"
                        rel="noreferrer"
                        className="group mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition-colors hover:text-brand-800"
                      >
                        <span className="link-underline">Get directions</span>
                        <Navigation className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal variant="left" delay={90}>
                <div className="rounded-3xl border border-sand bg-white p-7 shadow-sm transition-shadow duration-500 hover:shadow-xl hover:shadow-brand-900/5 sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div className="w-full">
                      <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/40">Call Us</h2>
                      <div className="mt-3 flex flex-col gap-2.5">
                        {company.phones.map((phone) => (
                          <a
                            key={phone.raw}
                            href={`tel:${phone.raw}`}
                            className="group flex items-center justify-between gap-4 rounded-xl border border-transparent bg-cream/70 px-4 py-2.5 transition-all duration-300 hover:border-brand-200 hover:bg-brand-50"
                          >
                            <span className="font-display text-base font-bold tracking-wide text-ink">
                              {phone.display}
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-ink/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-700" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal variant="left" delay={180}>
                <div className="rounded-3xl border border-sand bg-white p-7 shadow-sm transition-shadow duration-500 hover:shadow-xl hover:shadow-brand-900/5 sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/40">Email Us</h2>
                      <a
                        href={`mailto:${company.email}`}
                        className="mt-3 block break-all font-display text-lg font-bold text-ink transition-colors hover:text-brand-700"
                      >
                        {company.email}
                      </a>
                      <p className="mt-2 text-sm leading-relaxed text-ink/55">
                        For general enquiries, procurement requests and project discussions.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal variant="left" delay={250}>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-3xl border border-sand bg-ink px-7 py-6 text-white">
                  <div className="flex items-center gap-3">
                    <FileBadge className="h-5 w-5 text-brand-400" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Registration</p>
                      <p className="font-display text-sm font-bold">RC 915908</p>
                    </div>
                  </div>
                  <div className="hidden h-9 w-px bg-white/10 sm:block" />
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-brand-400" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Incorporated</p>
                      <p className="font-display text-sm font-bold">{company.incorporated}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal variant="right" className="lg:col-span-7">
              <div className="relative h-[440px] min-h-[440px] overflow-hidden rounded-[2rem] border border-sand bg-white shadow-xl shadow-ink/5 lg:h-full lg:min-h-[600px]">
                <iframe
                  title="JOYSCLE Services Nigeria Limited — 179 Jakpa Road, Effurun, Warri, Delta State"
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                  style={{ border: 0 }}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/70 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-4 rounded-2xl border border-white/10 bg-ink/85 p-5 text-white backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold">JOYSCLE SERVICES NIGERIA LIMITED</p>
                      <p className="mt-1 text-xs leading-relaxed text-white/60">
                        179, Jakpa Road, By Ken Plaza, Effurun, Warri, Delta State
                      </p>
                    </div>
                  </div>
                  <a
                    href={mapLink}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-ink transition-all duration-300 hover:bg-brand-400 hover:text-white"
                  >
                    Open in Maps
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-20">
            <Reveal className="mx-auto max-w-2xl text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-brand-500" />
                <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-700">How Can We Help?</span>
                <span className="h-px w-10 bg-brand-500" />
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl">
                Start with your <span className="font-serif font-normal italic text-brand-600">area of need.</span>
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {quickLinks.map((item, i) => {
                const Icon = item.icon
                return (
                  <Reveal key={item.title} delay={i * 100} className="h-full">
                    <Link
                      to={item.to}
                      className="group flex h-full flex-col rounded-3xl border border-sand bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/10"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-ink">{item.title}</h3>
                      <p className="mt-2.5 flex-grow text-sm leading-relaxed text-ink/55">{item.text}</p>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-700">
                        View service
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
