import { ArrowRight, BadgeCheck, FileText, Heart, Lock, MessageCircle, Search, ShieldCheck, Star, Users } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GigCard, ProCard } from '../components/cards'
import { LocationButton } from '../components/Layout'
import { StoriesRail } from '../components/social'
import { Avatar, CategoryIcon, Rating, SectionHeader, Verified, btn } from '../components/ui'
import { categories, cityById } from '../data/categories'
import { gigs } from '../data/gigs'
import { pros, proById } from '../data/pros'
import { author, posts, reviews } from '../data/social'
import { compact } from '../lib/format'
import { useStore } from '../lib/store'

const popular = ['Geyser repair', 'Burglar bars', 'Solar backup', 'Painting', 'Air-con service', 'Tiling']

export default function Home() {
  const nav = useNavigate()
  const { state, distanceTo } = useStore()
  const [q, setQ] = useState('')
  const nearby = useMemo(() => [...pros].sort((a, b) => distanceTo(a) - distanceTo(b)).slice(0, 8), [distanceTo])
  const topGigs = useMemo(() => [...gigs].sort((a, b) => distanceTo(proById[a.proId]) - distanceTo(proById[b.proId]) || b.orders - a.orders).slice(0, 8), [distanceTo])
  const highlights = useMemo(() => reviews.filter((r) => r.rating === 5 && r.text.length > 110).slice(0, 3), [])
  const city = cityById[state.cityId].name

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 opacity-40">
          <div className="grid h-full grid-cols-3 gap-1 sm:grid-cols-5">
            {['/images/work/welding-1.webp', '/images/work/painting-4.webp', '/images/work/solar-1.webp', '/images/work/building-5.webp', '/images/work/roofing-1.webp', '/images/work/plumbing-4.webp', '/images/work/tiling-1.webp', '/images/work/carpentry-1.webp', '/images/work/electrical-1.webp', '/images/work/garden-2.webp'].map((s, i) => (
              <img key={s} src={s} alt="" className={`size-full object-cover ${i > 5 ? 'hidden sm:block' : ''}`} />
            ))}
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/90 to-brand-900/80" />
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:pb-20 sm:pt-20">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur">
              <span className="size-2 rounded-full bg-emerald-400" /> {nearby.filter((p) => p.availableToday).length} pros available today near {city}
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Trusted hands,
              <br />
              <span className="bg-gradient-to-r from-brand-300 to-accent-400 bg-clip-text text-transparent">right around the corner.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/75">Find verified handymen and handywomen near you. See their real work, compare upfront quotes and pay safely: your money is only released when the job is done.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                nav(`/explore?q=${encodeURIComponent(q)}`)
              }}
              className="mt-8 flex flex-col gap-2 rounded-3xl bg-white p-2 shadow-2xl sm:flex-row sm:items-center sm:rounded-full"
            >
              <div className="flex flex-1 items-center gap-2 px-3">
                <Search className="size-5 shrink-0 text-muted" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="What do you need fixed?" className="w-full bg-transparent py-3 text-ink outline-none placeholder:text-muted" />
              </div>
              <div className="flex items-center gap-2">
                <div className="text-ink">
                  <LocationButton />
                </div>
                <button className={`${btn.primary} flex-1 !rounded-full sm:flex-none`}>Search</button>
              </div>
            </form>
            <div className="mt-4 flex flex-wrap gap-2">
              {popular.map((p) => (
                <Link key={p} to={`/explore?q=${encodeURIComponent(p)}`} className="rounded-full border border-white/20 px-3 py-1 text-sm text-white/85 transition hover:bg-white/10">
                  {p}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { n: '2,400+', l: 'Verified pros', i: BadgeCheck },
              { n: '4.8 ★', l: 'Average rating', i: Star },
              { n: '18,000+', l: 'Jobs completed', i: Users },
              { n: '100%', l: 'SafePay protected', i: ShieldCheck },
            ].map(({ n, l, i: Icon }) => (
              <div key={l} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur">
                <Icon className="mb-2 size-5 text-accent-400" />
                <div className="text-2xl font-extrabold">{n}</div>
                <div className="text-sm text-white/60">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 pt-12">
        {/* CATEGORIES */}
        <section>
          <SectionHeader title="What do you need done?" subtitle="Browse by trade" to="/explore" action="All services" />
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-8">
            {categories.slice(0, 15).map((c) => (
              <Link key={c.id} to={`/explore?cat=${c.id}`} className="group flex flex-col items-center gap-2 rounded-2xl border border-line bg-white p-3 text-center transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-600/5">
                <span className={`flex size-12 items-center justify-center rounded-2xl ${c.tint} transition group-hover:scale-110`}>
                  <CategoryIcon id={c.id} className="size-6" />
                </span>
                <span className="text-xs font-semibold leading-tight sm:text-sm">{c.short}</span>
              </Link>
            ))}
            <Link to="/post-job" className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-brand-300 bg-brand-50 p-3 text-center text-brand-700 transition hover:bg-brand-100">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-white">
                <FileText className="size-6" />
              </span>
              <span className="text-xs font-semibold sm:text-sm">Something else?</span>
            </Link>
          </div>
        </section>

        {/* STORIES + NEARBY */}
        <section>
          <SectionHeader title="Live from the community" subtitle="Tap a story to see what pros are working on today" to="/feed" action="Open feed" />
          <StoriesRail />
        </section>

        <section>
          <SectionHeader title={`Top pros near ${city}`} subtitle="Sorted by distance from you" to="/explore" />
          <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {nearby.map((p) => (
              <div key={p.id} className="w-[80vw] max-w-[320px] shrink-0 snap-start sm:w-auto sm:max-w-none">
                <ProCard pro={p} />
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="overflow-hidden rounded-[2rem] bg-white ring-1 ring-line">
          <div className="grid lg:grid-cols-2">
            <div className="p-6 sm:p-10">
              <span className="text-sm font-bold uppercase tracking-wider text-brand-600">How FixIt works</span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight">Get it fixed in 3 simple steps</h2>
              <ol className="mt-8 space-y-6">
                {[
                  { t: 'Post your job or pick a service', d: 'Describe the problem and add photos, or book a fixed-price package straight from a pro’s profile.', i: FileText },
                  { t: 'Compare quotes & portfolios', d: 'Nearby pros send itemised quotes. Check their work, reviews, badges and response times, and chat before you decide.', i: MessageCircle },
                  { t: 'Pay safely with SafePay', d: 'Pay by card, Orange Money, MyZaka or Smega. We hold the money and only release it when you confirm the job is done.', i: Lock },
                ].map((s, k) => (
                  <li key={s.t} className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white">
                      <s.i className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-bold">
                        {k + 1}. {s.t}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/post-job" className={btn.primary}>
                  Post a job, it's free <ArrowRight className="size-4" />
                </Link>
                <Link to="/how-it-works" className={btn.outline}>
                  Learn about SafePay
                </Link>
              </div>
            </div>
            <div className="relative min-h-[320px] bg-brand-50">
              <img src="/images/work/building-7.webp" alt="" className="absolute inset-0 size-full object-cover" />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur sm:inset-x-8 sm:bottom-8">
                <div className="mb-3 flex items-center justify-between text-sm">
                  <span className="font-bold">3 quotes received</span>
                  <span className="text-muted">Geyser leaking · Phakalane</span>
                </div>
                {['kagiso-molefe', 'oratile-motsumi', 'imran-desai'].map((id, k) => {
                  const p = proById[id]
                  return (
                    <div key={id} className="flex items-center gap-3 border-t border-line py-2">
                      <Avatar src={p.avatar} name={p.name} size={32} />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold">{p.name}</div>
                        <Rating value={p.rating} className="!text-xs" />
                      </div>
                      <span className="font-bold">{['P1,650', 'P1,350', 'P4,950'][k]}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section>
          <SectionHeader title="Popular fixed-price services" subtitle="Clear packages, no surprises. Book instantly." to="/explore?tab=services" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topGigs.map((g) => (
              <GigCard key={g.id} gig={g} />
            ))}
          </div>
        </section>

        {/* FEED PREVIEW */}
        <section>
          <SectionHeader title="Fresh work from local pros" subtitle="Follow pros, like their work and get inspired" to="/feed" action="See the feed" />
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {posts
              .filter((p) => p.kind !== 'request' && p.images.length)
              .slice(0, 6)
              .map((p) => {
                const a = author(p.authorId)
                return (
                  <Link key={p.id} to="/feed" className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100">
                    <img src={p.images[p.kind === 'beforeAfter' ? 1 : 0]} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                      <div className="flex items-center gap-1.5">
                        <Avatar src={a.avatar} name={a.name} size={22} />
                        <span className="truncate text-xs font-semibold">{a.name}</span>
                      </div>
                      <div className="mt-1 flex items-center gap-1 text-xs text-white/80">
                        <Heart className="size-3 fill-white" /> {compact(p.likes)}
                      </div>
                    </div>
                  </Link>
                )
              })}
          </div>
        </section>

        {/* REVIEWS */}
        <section>
          <SectionHeader title="What Batswana are saying" subtitle="Real reviews from completed, paid jobs" />
          <div className="grid gap-4 md:grid-cols-3">
            {highlights.map((r) => {
              const a = author(r.authorId)
              const p = proById[r.proId]
              return (
                <figure key={r.id} className="flex flex-col rounded-3xl border border-line bg-white p-6">
                  <Rating value={r.rating} />
                  <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed">“{r.text}”</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                    <Avatar src={a.avatar} name={a.name} size={36} />
                    <div className="min-w-0 text-sm">
                      <div className="font-semibold">{a.name}</div>
                      <Link to={`/pro/${p.id}`} className="flex items-center gap-1 truncate text-muted hover:text-brand-600">
                        hired {p.name} <Verified className="size-3" />
                      </Link>
                    </div>
                  </figcaption>
                </figure>
              )
            })}
          </div>
        </section>

        {/* PRO CTA */}
        <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 to-brand-900 p-8 text-white sm:p-12">
          <div className="absolute -right-10 -top-10 size-64 rounded-full bg-accent-500/20 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-accent-400">For handymen & handywomen</span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Turn your skills into a booked-out calendar.</h2>
              <p className="mt-3 text-white/75">Build a profile that shows off your best work, get job requests from customers near you, and get paid on time, every time. Free to join.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/become-a-pro" className={btn.accent}>
                  Join as a pro <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
            <div className="flex -space-x-3">
              {pros.slice(0, 7).map((p) => (
                <Avatar key={p.id} src={p.avatar} name={p.name} size={64} ring className="ring-4 !ring-brand-800" />
              ))}
              <span className="flex size-16 items-center justify-center rounded-full bg-accent-500 text-sm font-bold text-ink ring-4 ring-brand-800">+2k</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
