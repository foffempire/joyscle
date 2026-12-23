import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  ExternalLink,
  Eye,
  FileBadge,
  FileText,
  Hash,
  ShieldCheck,
  X,
} from 'lucide-react'
import { certificates } from '../data/certificates'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'

function isActive(cert) {
  if (!cert.expiresISO) return null
  return new Date(`${cert.expiresISO}T23:59:59`) >= new Date()
}

function CertificatePreview({ cert, onClose }) {
  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
    >
      <button
        type="button"
        aria-label="Close preview"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-ink/80 backdrop-blur-sm"
      />
      <div className="page-enter relative flex h-[92vh] max-h-[920px] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-sand px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-700">{cert.category}</p>
            <h3 className="mt-1 truncate font-display text-base font-bold text-ink sm:text-lg">{cert.title}</h3>
            {cert.reference && (
              <p className="mt-0.5 truncate text-xs text-ink/50">
                {cert.shortIssuer ? `${cert.shortIssuer} · ` : ''}Ref: {cert.reference}
              </p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-500 sm:inline-flex"
            >
              Open PDF
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-sand bg-white text-ink/60 transition-colors hover:border-brand-300 hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 overflow-auto bg-gradient-to-br from-sand via-cream to-white p-4 sm:p-8">
          {cert.thumbnail ? (
            <div className="flex min-h-full items-center justify-center">
              <img
                src={cert.thumbnail}
                alt={cert.title}
                className="max-h-[calc(92vh-190px)] max-w-full rounded-lg bg-white object-contain shadow-2xl ring-1 ring-black/5"
              />
            </div>
          ) : (
            <iframe
              src={`${cert.url}#view=FitH&toolbar=0&navpanes=0`}
              title={cert.title}
              className="h-full w-full rounded-lg border-0 bg-white"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sand px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-ink/55">
            {cert.issued && (
              <span>
                <span className="font-bold text-ink/75">Issued:</span> {cert.issued}
              </span>
            )}
            {cert.expires && (
              <span>
                <span className="font-bold text-ink/75">Valid until:</span> {cert.expires}
              </span>
            )}
          </div>
          <a
            href={cert.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:text-brand-800 sm:hidden"
          >
            Open PDF
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Certificates() {
  const [activeCert, setActiveCert] = useState(null)

  useEffect(() => {
    if (!activeCert) return
    const onKey = (event) => {
      if (event.key === 'Escape') setActiveCert(null)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [activeCert])

  const stats = useMemo(() => {
    const issuers = new Set(certificates.map((cert) => cert.shortIssuer || cert.issuer).filter(Boolean))
    return [
      { label: 'Certificates & Permits', value: certificates.length, icon: FileBadge },
      { label: 'Regulatory Bodies', value: issuers.size, icon: Building2 },
      {
        label: 'Currently Valid',
        value: certificates.filter((cert) => isActive(cert) === true).length,
        icon: ShieldCheck,
      },
    ]
  }, [])

  return (
    <>
      <PageHero
        eyebrow="Certificates & Registrations"
        title="Registrations you can"
        accent="verify."
        description="Our statutory licences, registrations and permits — issued by recognised Nigerian regulatory bodies and published here for client and procurement verification."
      />

      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-brand-500/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid overflow-hidden rounded-3xl border border-sand bg-white shadow-sm sm:grid-cols-3">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div
                    key={stat.label}
                    className="flex items-center gap-4 border-b border-sand p-6 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:p-7"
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

          <Reveal className="mx-auto mt-16 max-w-2xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-brand-500" />
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-700">
                Our Credentials
              </span>
              <span className="h-px w-10 bg-brand-500" />
            </div>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl">
              Compliance, <span className="font-serif font-normal italic text-brand-600">documented.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/60">
              Select any certificate below to preview it or open the original PDF for full details.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {certificates.map((cert, i) => {
              const active = isActive(cert)
              return (
                <Reveal key={cert.id} delay={(i % 2) * 100} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-sand bg-white shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-2xl hover:shadow-brand-900/10">
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      aria-label={`Preview ${cert.title}`}
                      className="relative block w-full cursor-pointer overflow-hidden bg-gradient-to-br from-sand via-cream to-white p-6 text-left sm:p-8"
                    >
                      <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-300/20 blur-2xl" />
                      <div className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-white/80 blur-2xl" />

                      <div className="relative mx-auto flex aspect-[16/10] items-center justify-center">
                        {cert.thumbnail ? (
                          <img
                            src={cert.thumbnail}
                            alt={cert.title}
                            loading="lazy"
                            className="max-h-full max-w-full rounded-md bg-white object-contain shadow-[0_24px_50px_-18px_rgba(5,20,15,0.45)] ring-1 ring-black/5 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full w-full max-w-xs flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-brand-300 bg-white/70 text-center">
                            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                              <FileText className="h-8 w-8" strokeWidth={1.6} />
                            </span>
                            <p className="px-4 font-display text-sm font-bold break-all text-ink">{cert.file}</p>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                              PDF Certificate
                            </p>
                          </div>
                        )}
                      </div>

                      <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-800 backdrop-blur sm:left-5 sm:top-5">
                        {cert.category}
                      </span>
                      {active !== null && (
                        <span
                          className={`absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] backdrop-blur sm:right-5 sm:top-5 ${
                            active
                              ? 'border border-brand-200 bg-brand-50/95 text-brand-800'
                              : 'border border-ember/20 bg-ember/10 text-ember'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-brand-500' : 'bg-ember'}`}
                          />
                          {active ? 'Valid' : 'Expired'}
                        </span>
                      )}

                      <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100 sm:right-5 sm:bottom-5">
                        <Eye className="h-3.5 w-3.5" />
                        Preview
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      {cert.issuer && (
                        <p className="flex items-start gap-2 text-xs font-semibold leading-relaxed text-brand-700">
                          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                          {cert.issuer}
                        </p>
                      )}
                      <h3 className="mt-2.5 font-display text-lg font-bold leading-snug tracking-tight text-ink sm:text-xl">
                        {cert.title}
                      </h3>
                      {cert.summary && (
                        <p className="mt-2.5 text-sm leading-relaxed text-ink/55">{cert.summary}</p>
                      )}

                      <dl className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        {cert.reference && (
                          <div className="rounded-xl bg-cream/70 px-3.5 py-2.5 sm:col-span-2">
                            <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/35">
                              <Hash className="h-3 w-3" />
                              Reference
                            </dt>
                            <dd className="mt-1 break-all font-display text-sm font-semibold text-ink/80">
                              {cert.reference}
                            </dd>
                          </div>
                        )}
                        {cert.issued && (
                          <div className="rounded-xl bg-cream/70 px-3.5 py-2.5">
                            <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/35">
                              <CalendarDays className="h-3 w-3" />
                              Issued
                            </dt>
                            <dd className="mt-1 text-sm font-semibold text-ink/80">{cert.issued}</dd>
                          </div>
                        )}
                        {cert.expires && (
                          <div className="rounded-xl bg-cream/70 px-3.5 py-2.5">
                            <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/35">
                              <CalendarDays className="h-3 w-3" />
                              Valid until
                            </dt>
                            <dd className="mt-1 text-sm font-semibold text-ink/80">{cert.expires}</dd>
                          </div>
                        )}
                      </dl>

                      {cert.scope.length > 0 && (
                        <div className="mt-5">
                          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/35">
                            Scope
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {cert.scope.map((item) => (
                              <span
                                key={item}
                                className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                        <button
                          type="button"
                          onClick={() => setActiveCert(cert)}
                          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-500"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Preview
                        </button>
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group/link inline-flex items-center gap-2 rounded-full border border-sand bg-white px-4 py-2.5 text-xs font-semibold text-ink/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          View PDF
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <Reveal className="mt-14">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-sand bg-ink px-7 py-8 text-white sm:flex-row sm:items-center sm:px-10">
              <div className="flex max-w-2xl items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-300">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight">
                    Need to verify a certificate?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    Our registrations are kept current and available for procurement and client checks. Contact our
                    office for certified copies, references or clarification on any listed permit.
                  </p>
                </div>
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

      {activeCert &&
        createPortal(
          <CertificatePreview cert={activeCert} onClose={() => setActiveCert(null)} />,
          document.body,
        )}
    </>
  )
}
