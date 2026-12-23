import { Link } from 'react-router-dom'
import { ArrowUpRight, Phone } from 'lucide-react'
import { company } from '../data/site'
import Reveal from './Reveal'

export default function CtaBand() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
      <Reveal variant="zoom">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-900 via-ink-soft to-ink px-6 py-14 shadow-2xl shadow-brand-950/30 sm:px-12 lg:px-16 lg:py-16">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand-500/25 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-ember/10 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-16 right-6 select-none font-serif text-[13rem] italic leading-none text-white/[0.04] sm:text-[18rem]">
            JSNL
          </div>

          <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-brand-400" />
                <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-300">Let&apos;s Work Together</span>
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                Ready to discuss your{' '}
                <span className="font-serif font-normal italic text-brand-300">next project?</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
                Talk to our team about marine support, procurement, logistics, engineering or equipment requirements.
                We&apos;ll align our services with your specifications and timelines.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-black/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-400"
              >
                Contact Us
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <a
                href={`tel:${company.phones[0].raw}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-brand-400" />
                {company.phones[0].display}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
