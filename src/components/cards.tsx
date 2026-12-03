import { Clock, Heart, MapPin, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categoryById, cityById } from '../data/categories'
import { proById } from '../data/pros'
import type { Gig, Pro } from '../data/types'
import { compact, fmtKm, money, responseLabel } from '../lib/format'
import { useStore } from '../lib/store'
import { Avatar, Badge, CategoryIcon, Rating, Verified } from './ui'
import { gigsByPro } from '../data/gigs'

export function SaveButton({ proId, className = '' }: { proId: string; className?: string }) {
  const { state, toggleSave, toast } = useStore()
  const saved = state.savedPros.includes(proId)
  const [pop, setPop] = useState(false)
  return (
    <button
      type="button"
      aria-label={saved ? 'Remove from saved' : 'Save pro'}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleSave(proId)
        setPop(true)
        if (!saved) toast('Saved to your list')
      }}
      onAnimationEnd={() => setPop(false)}
      className={`flex size-9 items-center justify-center rounded-full bg-white/95 shadow-sm backdrop-blur transition hover:scale-105 ${className}`}
    >
      <Heart className={`size-[18px] ${pop ? 'animate-pop' : ''} ${saved ? 'fill-red-500 text-red-500' : 'text-ink'}`} />
    </button>
  )
}

export function ProCard({ pro, compactCard = false }: { pro: Pro; compactCard?: boolean }) {
  const { distanceTo } = useStore()
  const km = distanceTo(pro)
  const fromPrice = Math.min(...gigsByPro(pro.id).map((g) => g.packages[0].price))
  return (
    <Link to={`/pro/${pro.id}`} className="group block overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-ink/5">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img src={pro.cover} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex gap-1.5">
          {pro.topRated && <Badge tone="accent">★ Top rated</Badge>}
          {pro.availableToday && <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-xs font-semibold text-white">Available today</span>}
        </div>
        <SaveButton proId={pro.id} className="absolute right-3 top-3" />
        <div className="absolute bottom-3 right-3 flex max-w-[65%] items-center gap-1 truncate text-xs font-medium text-white">
          <MapPin className="size-3.5" /> {pro.area}, {cityById[pro.cityId].name} · {fmtKm(km)}
        </div>
      </div>
      <div className="p-4">
        <div className="-mt-10 mb-2 flex items-end justify-between">
          <Avatar src={pro.avatar} name={pro.name} size={56} ring className="relative shadow-md" />
          <Rating value={pro.rating} count={pro.reviewCount} />
        </div>
        <div className="flex items-center gap-1">
          <h3 className="truncate font-bold">{pro.name}</h3>
          {pro.verified && <Verified />}
        </div>
        <p className={`mt-0.5 text-sm text-muted ${compactCard ? 'line-clamp-1' : 'line-clamp-2'}`}>{pro.headline}</p>
        {!compactCard && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {pro.categories.map((c) => (
              <span key={c} className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium ${categoryById[c].tint}`}>
                <CategoryIcon id={c} className="size-3.5" /> {categoryById[c].short}
              </span>
            ))}
          </div>
        )}
        <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-sm">
          <span className="flex items-center gap-1 text-muted">
            <Clock className="size-3.5" /> Replies in {responseLabel(pro.responseMins)}
          </span>
          <span>
            <span className="text-xs text-muted">From </span>
            <span className="font-bold">{money(fromPrice)}</span>
          </span>
        </div>
      </div>
    </Link>
  )
}

export function GigCard({ gig }: { gig: Gig }) {
  const pro = proById[gig.proId]
  const { distanceTo } = useStore()
  return (
    <Link to={`/service/${gig.id}`} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-ink/5">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img src={gig.images[0]} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
        <SaveButton proId={pro.id} className="absolute right-3 top-3" />
        <span className={`absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold ${categoryById[gig.categoryId].tint}`}>
          <CategoryIcon id={gig.categoryId} className="size-3.5" /> {categoryById[gig.categoryId].short}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center gap-2">
          <Avatar src={pro.avatar} name={pro.name} size={26} />
          <span className="truncate text-sm font-semibold">{pro.name}</span>
          {pro.verified && <Verified className="size-3.5" />}
          <span className="ml-auto shrink-0 text-xs text-muted">{fmtKm(distanceTo(pro))}</span>
        </div>
        <h3 className="line-clamp-2 text-[15px] font-medium leading-snug group-hover:text-brand-700">{gig.title}</h3>
        <div className="mt-2">
          <Rating value={gig.rating} count={gig.reviewCount} />
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-line pt-3 mt-3">
          <span className="text-xs text-muted">{compact(gig.orders)} jobs done</span>
          <span className="text-sm">
            <span className="text-xs text-muted">From </span>
            <span className="font-bold">{money(gig.packages[0].price)}</span>
          </span>
        </div>
      </div>
    </Link>
  )
}

export function ProRow({ pro, right }: { pro: Pro; right?: React.ReactNode }) {
  const { distanceTo } = useStore()
  return (
    <div className="flex items-center gap-3">
      <Link to={`/pro/${pro.id}`}>
        <Avatar src={pro.avatar} name={pro.name} size={48} />
      </Link>
      <div className="min-w-0 flex-1">
        <Link to={`/pro/${pro.id}`} className="flex items-center gap-1 font-semibold hover:underline">
          <span className="truncate">{pro.name}</span> {pro.verified && <Verified className="size-3.5" />}
        </Link>
        <div className="flex flex-wrap items-center gap-x-2 text-xs text-muted">
          <Rating value={pro.rating} count={pro.reviewCount} className="!text-xs" />
          <span>·</span>
          <span>{fmtKm(distanceTo(pro))} away</span>
          {pro.insured && (
            <>
              <span>·</span>
              <span className="inline-flex items-center gap-0.5 text-emerald-700">
                <ShieldCheck className="size-3" /> Insured
              </span>
            </>
          )}
        </div>
      </div>
      {right}
    </div>
  )
}
