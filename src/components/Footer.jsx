import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react'
import { company, navLinks, services } from '../data/site'
import logo from '../assets/logo.jpg'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -top-32 right-[-8%] h-[420px] w-[420px] rounded-full bg-brand-500/15 blur-[120px]" />
      <div className="h-1 w-full bg-gradient-to-r from-brand-600 via-brand-400 to-ember" />

      <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2 shadow-xl">
                <img src={logo} alt="Joyscle Services logo" className="h-full w-full rounded-xl object-contain" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-lg font-bold tracking-tight">JOYSCLE</span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-300">
                  Services Nigeria Limited
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">
              A Nigerian limited liability company providing technical, engineering, procurement, marine, logistics
              and construction services since 2010.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/65">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              RC 915908 · CAC Registered
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-brand-300">Company</h3>
            <ul className="mt-5 space-y-3.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-brand-300">Services</h3>
            <ul className="mt-5 space-y-3.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services#${service.slug}`}
                    className="text-sm font-medium text-white/60 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-brand-300">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-white/60">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span className="leading-relaxed">{company.address.full}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span className="flex flex-col gap-1.5">
                  {company.phones.map((phone) => (
                    <a key={phone.raw} href={`tel:${phone.raw}`} className="transition-colors hover:text-white">
                      {phone.display}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <a href={`mailto:${company.email}`} className="transition-colors hover:text-white">
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} JOYSCLE SERVICES NIGERIA LIMITED. All rights reserved.</p>
          <p className="font-medium tracking-wide">Established 2010 · RC 915908</p>
        </div>
      </div>
    </footer>
  )
}
