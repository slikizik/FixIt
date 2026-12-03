import { Check, ChevronRight, Clock, MessageCircle, RefreshCw, ShieldCheck, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { GigCard, ProRow, SaveButton } from '../components/cards'
import { CategoryIcon, Empty, Rating, btn } from '../components/ui'
import { categoryById } from '../data/categories'
import { allFeatures, gigById, gigsByPro } from '../data/gigs'
import { proById } from '../data/pros'
import { reviewsForPro } from '../data/social'
import type { Package } from '../data/types'
import { money } from '../lib/format'
import { ReviewItem } from './ProProfile'

export default function GigDetail() {
  const { id = '' } = useParams()
  const gig = gigById[id]
  const nav = useNavigate()
  const [tier, setTier] = useState<Package['tier']>('Standard')
  const [img, setImg] = useState(0)
  if (!gig) return <div className="mx-auto max-w-3xl px-4 py-20"><Empty icon={<X />} title="Service not found" text="It may have been removed." /></div>
  const pro = proById[gig.proId]
  const pkg = gig.packages.find((p) => p.tier === tier)!
  const reviews = reviewsForPro(pro.id).filter((r) => r.gigId === gig.id).slice(0, 4)
  const more = gigsByPro(pro.id).filter((g) => g.id !== gig.id)
  const cat = categoryById[gig.categoryId]

  const PackageBox = (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-ink/5">
      <div className="grid grid-cols-3 border-b border-line">
        {gig.packages.map((p) => (
          <button key={p.tier} onClick={() => setTier(p.tier)} className={`relative py-3.5 text-sm font-bold transition ${tier === p.tier ? 'text-ink' : 'text-muted hover:text-ink'}`}>
            {p.tier}
            {tier === p.tier && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-600" />}
          </button>
        ))}
      </div>
      <div className="p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-bold">{pkg.title}</h3>
          <span className="text-2xl font-extrabold">{money(pkg.price)}</span>
        </div>
        <p className="mt-2 text-sm text-muted">{pkg.description}</p>
        <div className="mt-4 flex gap-4 text-sm font-semibold">
          <span className="flex items-center gap-1.5"><Clock className="size-4" /> {pkg.days} day{pkg.days > 1 ? 's' : ''}</span>
          <span className="flex items-center gap-1.5"><RefreshCw className="size-4" /> Workmanship guarantee</span>
        </div>
        <ul className="mt-4 space-y-2">
          {allFeatures(gig).map((f) => {
            const has = pkg.features.includes(f)
            return (
              <li key={f} className={`flex items-center gap-2 text-sm ${has ? '' : 'text-muted/60 line-through'}`}>
                <Check className={`size-4 ${has ? 'text-emerald-600' : 'text-slate-300'}`} /> {f}
              </li>
            )
          })}
        </ul>
        <button onClick={() => nav(`/checkout?gig=${gig.id}&tier=${tier}`)} className={`${btn.primary} mt-6 w-full`}>
          Continue <ChevronRight className="size-4" />
        </button>
        <Link to={`/pro/${pro.id}?quote=1`} className={`${btn.outline} mt-2 w-full`}>Need something custom? Get a quote</Link>
        <p className="mt-4 flex items-start gap-2 text-xs text-muted">
          <ShieldCheck className="size-4 shrink-0 text-emerald-600" /> Paid through SafePay. {pro.name.split(' ')[0]} gets paid only after you confirm the job is done.
        </p>
      </div>
    </div>
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted">
        <Link to="/explore?tab=services" className="hover:text-ink">Services</Link>
        <ChevronRight className="size-4" />
        <Link to={`/explore?tab=services&cat=${cat.id}`} className="flex items-center gap-1 hover:text-ink"><CategoryIcon id={cat.id} className="size-4" /> {cat.short}</Link>
      </nav>
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0">
          <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{gig.title}</h1>
          <div className="mt-4">
            <ProRow pro={pro} right={<SaveButton proId={pro.id} className="ring-1 ring-line" />} />
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl bg-slate-100">
            <img src={gig.images[img]} alt="" className="aspect-[16/10] w-full object-cover" />
          </div>
          <div className="mt-2 flex gap-2">
            {gig.images.map((s, i) => (
              <button key={s + i} onClick={() => setImg(i)} className={`overflow-hidden rounded-xl ring-2 transition ${i === img ? 'ring-brand-600' : 'ring-transparent opacity-70 hover:opacity-100'}`}>
                <img src={s} alt="" className="h-16 w-24 object-cover" />
              </button>
            ))}
          </div>

          <div className="mt-6 lg:hidden">{PackageBox}</div>

          <section className="mt-8">
            <h2 className="mb-2 text-xl font-bold">About this service</h2>
            <p className="leading-relaxed text-ink/85">{gig.description}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <Rating value={gig.rating} count={gig.reviewCount} />
              <span className="text-muted">{gig.orders} times booked</span>
            </div>
          </section>

          <section className="mt-8">
            <h2 className="mb-3 text-xl font-bold">Compare packages</h2>
            <div className="overflow-x-auto rounded-3xl border border-line bg-white">
              <table className="w-full min-w-[520px] text-sm">
                <thead>
                  <tr className="border-b border-line">
                    <th className="p-4 text-left font-semibold text-muted">Package</th>
                    {gig.packages.map((p) => (
                      <th key={p.tier} className="p-4 text-left">
                        <div className="text-lg font-extrabold">{money(p.price)}</div>
                        <div className="font-bold">{p.tier}</div>
                        <div className="font-normal text-muted">{p.title}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {allFeatures(gig).map((f) => (
                    <tr key={f} className="border-b border-line last:border-0">
                      <td className="p-4">{f}</td>
                      {gig.packages.map((p) => (
                        <td key={p.tier} className="p-4">{p.features.includes(f) ? <Check className="size-5 text-emerald-600" /> : <span className="text-slate-300">-</span>}</td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="p-4 font-semibold">Duration</td>
                    {gig.packages.map((p) => <td key={p.tier} className="p-4">{p.days} day{p.days > 1 ? 's' : ''}</td>)}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {reviews.length > 0 && (
            <section className="mt-8">
              <h2 className="mb-3 text-xl font-bold">Reviews for this service</h2>
              <ul className="space-y-4">{reviews.map((r) => <ReviewItem key={r.id} r={r} pro={pro} />)}</ul>
            </section>
          )}

          <section className="mt-8 rounded-3xl border border-line bg-white p-6">
            <h2 className="mb-4 text-xl font-bold">About the pro</h2>
            <ProRow pro={pro} />
            <p className="mt-4 text-sm leading-relaxed text-ink/85">{pro.bio}</p>
            <div className="mt-4 flex gap-2">
              <Link to={`/pro/${pro.id}`} className={btn.outline}>View full profile</Link>
              <Link to={`/messages/${pro.id}`} className={btn.ghost}><MessageCircle className="size-4" /> Message</Link>
            </div>
          </section>

          {more.length > 0 && (
            <section className="mt-8">
              <h2 className="mb-3 text-xl font-bold">More from {pro.name.split(' ')[0]}</h2>
              <div className="grid gap-4 sm:grid-cols-2">{more.map((g) => <GigCard key={g.id} gig={g} />)}</div>
            </section>
          )}
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-24">{PackageBox}</div>
        </aside>
      </div>
    </div>
  )
}
