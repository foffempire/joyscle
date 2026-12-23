import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { company, navLinks } from '../data/site'
import logo from '../assets/logo.jpg'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'border-b border-white/10 bg-ink/90 shadow-2xl shadow-black/20 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Link to="/" className="group flex items-center gap-3" aria-label="JOYSCLE Services Nigeria Limited — Home">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-lg shadow-black/20 transition-transform duration-300 group-hover:scale-105">
            <img src={logo} alt="Joyscle Services logo" className="h-full w-full rounded-lg object-contain" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-bold tracking-tight text-white sm:text-lg">
              JOYSCLE
            </span>
            <span className="block text-[9px] font-semibold uppercase tracking-[0.24em] text-brand-300 sm:text-[10px]">
              Services Nigeria Ltd
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `link-underline text-sm font-semibold transition-colors duration-300 ${
                  isActive ? 'is-active text-white' : 'text-white/65 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={`tel:${company.phones[0].raw}`}
            className="hidden items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-brand-300 xl:flex"
          >
            <Phone className="h-4 w-4 text-brand-400" />
            {company.phones[0].display}
          </a>
          <Link
            to="/contact"
            className="rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-950/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-400"
          >
            Get in Touch
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-white/5 bg-ink/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 ease-out lg:hidden ${
          open ? 'max-h-[680px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5 sm:px-8" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3.5 font-display text-lg font-semibold transition-colors ${
                  isActive ? 'bg-brand-500/15 text-brand-300' : 'text-white/80 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-5">
            <a
              href={`tel:${company.phones[0].raw}`}
              className="flex items-center gap-2.5 px-4 text-sm font-semibold text-white/70"
            >
              <Phone className="h-4 w-4 text-brand-400" />
              {company.phones[0].display}
            </a>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mx-4 mt-1 rounded-full bg-brand-500 px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-400"
            >
              Get in Touch
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
