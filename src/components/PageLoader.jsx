import { useEffect, useState } from 'react'
import logo from '../assets/logo.jpg'

export default function PageLoader({ loading }) {
  const [progress, setProgress] = useState(8)
  const [mounted, setMounted] = useState(true)

  useEffect(() => {
    if (!loading) return
    const id = setInterval(() => {
      setProgress((p) => (p >= 94 ? 94 : Math.min(94, p + Math.random() * 14 + 5)))
    }, 150)
    return () => clearInterval(id)
  }, [loading])

  useEffect(() => {
    if (loading) return
    const t = setTimeout(() => setMounted(false), 1000)
    return () => clearTimeout(t)
  }, [loading])

  if (!mounted) return null

  const shownProgress = loading ? progress : 100

  return (
    <div
      className={`loader fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-ink ${
        loading ? '' : 'loader-hidden'
      }`}
      aria-hidden={!loading}
      role="status"
      aria-label="Loading JOYSCLE SERVICES NIGERIA LIMITED"
    >
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-brand-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-15%] left-[-10%] h-[420px] w-[420px] rounded-full bg-ember/10 blur-[120px]" />

      <div className="relative flex flex-col items-center px-6">
        <div className="relative">
          <span className="loader-ring absolute -inset-5 rounded-[2rem] border border-transparent border-t-brand-400 border-r-brand-400/40" />
          <div className="logo-pulse flex h-28 w-28 items-center justify-center rounded-3xl bg-white p-2.5 shadow-[0_30px_70px_-20px_rgba(31,164,95,0.65)]">
            <img src={logo} alt="" className="h-full w-full rounded-2xl object-contain" />
          </div>
        </div>

        <p className="mt-9 text-center font-display text-xs font-semibold uppercase tracking-[0.34em] text-white/85 sm:text-sm">
          Joyscle Services Nigeria Limited
        </p>
        <p className="mt-2 font-serif text-lg italic text-brand-300">Reliable service. Responsible delivery.</p>

        <div className="mt-10 h-[3px] w-64 overflow-hidden rounded-full bg-white/10 sm:w-80">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 via-brand-300 to-ember-soft transition-[width] duration-200 ease-out"
            style={{ width: `${shownProgress}%` }}
          />
        </div>
        <div className="mt-4 flex w-64 items-center justify-between text-[11px] font-semibold uppercase tracking-[0.25em] text-white/45 sm:w-80">
          <span>RC 915908</span>
          <span className="tabular-nums">{Math.round(shownProgress)}%</span>
        </div>
      </div>
    </div>
  )
}
