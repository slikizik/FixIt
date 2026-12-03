import {
  AirVent, BadgeCheck, BrickWall, Droplets, Flame, Grid3x3, Hammer, House, LayoutGrid, PaintRoller, Sparkles, Star, Sun, Trees, WashingMachine, Wrench, X, Zap,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { categoryById } from '../data/categories'
import type { CategoryId } from '../data/types'
import { initials } from '../lib/format'
import { useStore } from '../lib/store'

const iconMap: Record<string, LucideIcon> = { Droplets, Zap, Wrench, Hammer, PaintRoller, Grid3x3, Flame, House, Sun, AirVent, WashingMachine, BrickWall, Trees, Sparkles, LayoutGrid }

export function CategoryIcon({ id, className = 'size-5' }: { id: CategoryId; className?: string }) {
  const Icon = iconMap[categoryById[id].icon] ?? Wrench
  return <Icon className={className} aria-hidden />
}

const avatarColors = ['bg-brand-600', 'bg-accent-500', 'bg-emerald-600', 'bg-rose-500', 'bg-indigo-500', 'bg-teal-600', 'bg-orange-500']

export function Avatar({ src, name, size = 40, ring = false, className = '' }: { src?: string; name: string; size?: number; ring?: boolean; className?: string }) {
  const color = avatarColors[name.charCodeAt(0) % avatarColors.length]
  const inner = src ? (
    <img src={src} alt={name} width={size} height={size} loading="lazy" className="size-full rounded-full object-cover" />
  ) : (
    <span className={`flex size-full items-center justify-center rounded-full font-semibold text-white ${color}`} style={{ fontSize: size * 0.38 }}>
      {initials(name)}
    </span>
  )
  return (
    <span className={`inline-block shrink-0 rounded-full ${ring ? 'ring-2 ring-white' : ''} ${className}`} style={{ width: size, height: size }}>
      {inner}
    </span>
  )
}

export function Stars({ value, size = 'size-4', showValue = false, count }: { value: number; size?: string; showValue?: boolean; count?: number }) {
  return (
    <span className="inline-flex items-center gap-1">
      <span className="inline-flex" aria-label={`${value} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} className={`${size} ${i <= Math.round(value) ? 'fill-accent-500 text-accent-500' : 'fill-line text-line'}`} />
        ))}
      </span>
      {showValue && <span className="text-sm font-semibold">{value.toFixed(1)}</span>}
      {count !== undefined && <span className="text-sm text-muted">({count})</span>}
    </span>
  )
}

export function Rating({ value, count, className = '' }: { value: number; count?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 text-sm ${className}`}>
      <Star className="size-4 fill-accent-500 text-accent-500" />
      <span className="font-semibold">{value.toFixed(1)}</span>
      {count !== undefined && <span className="text-muted">({count})</span>}
    </span>
  )
}

export function Verified({ className = 'size-4' }: { className?: string }) {
  return <BadgeCheck className={`${className} fill-brand-600 text-white`} aria-label="Verified pro" />
}

export function Chip({ children, active, onClick, className = '' }: { children: ReactNode; active?: boolean; onClick?: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
        active ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:border-ink/30'
      } ${className}`}
    >
      {children}
    </button>
  )
}

export function Badge({ children, tone = 'brand' }: { children: ReactNode; tone?: 'brand' | 'accent' | 'green' | 'gray' | 'red' }) {
  const tones = {
    brand: 'bg-brand-50 text-brand-700 ring-brand-200',
    accent: 'bg-accent-50 text-accent-600 ring-accent-100',
    green: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    gray: 'bg-slate-100 text-slate-600 ring-slate-200',
    red: 'bg-red-50 text-red-700 ring-red-200',
  }
  return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${tones[tone]}`}>{children}</span>
}

export const btn = {
  primary: 'inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 active:scale-[.98] disabled:opacity-50',
  dark: 'inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink/90 active:scale-[.98]',
  outline: 'inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-ink/30 active:scale-[.98]',
  ghost: 'inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-ink transition hover:bg-slate-100',
  accent: 'inline-flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-5 py-3 text-sm font-semibold text-ink shadow-sm transition hover:bg-accent-400 active:scale-[.98]',
}

export function SectionHeader({ title, subtitle, to, action = 'See all' }: { title: string; subtitle?: string; to?: string; action?: string }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {to && (
        <Link to={to} className="shrink-0 text-sm font-semibold text-brand-600 hover:text-brand-700">
          {action} →
        </Link>
      )}
    </div>
  )
}

export function Modal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title?: string; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[1000] flex items-end justify-center bg-ink/50 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        className={`animate-fade-up max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl ${wide ? 'sm:max-w-2xl' : 'sm:max-w-lg'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white/95 px-5 py-4 backdrop-blur">
          <h3 className="text-lg font-bold">{title}</h3>
          <button onClick={onClose} className="rounded-full p-1.5 hover:bg-slate-100" aria-label="Close">
            <X className="size-5" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}

export function Empty({ icon, title, text, action }: { icon: ReactNode; title: string; text: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-line bg-white px-6 py-14 text-center">
      <div className="mb-3 flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">{icon}</div>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export function Toasts() {
  const { toasts } = useStore()
  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-[2000] flex flex-col items-center gap-2 px-4">
      {toasts.map((t) => (
        <div key={t.id} className="animate-fade-up pointer-events-auto rounded-2xl bg-ink px-4 py-3 text-sm font-medium text-white shadow-xl">
          {t.tone === 'info' ? '🔔 ' : '✅ '}
          {t.text}
        </div>
      ))}
    </div>
  )
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <svg viewBox="0 0 64 64" className="size-8" aria-hidden>
        <rect width="64" height="64" rx="16" fill="#0b6fb8" />
        <path d="M41.5 13.5a10 10 0 0 0-12.8 12.3L14.6 39.9a4.2 4.2 0 1 0 5.9 5.9l14.1-14.1a10 10 0 0 0 12.3-12.8l-6 6-5.2-1-1-5.2z" fill="#fff" />
        <circle cx="46" cy="46" r="10" fill="#f59e0b" />
        <path d="m41.5 46 3 3 6-6" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
        Fix<span className="text-brand-600">It</span>
      </span>
    </span>
  )
}
