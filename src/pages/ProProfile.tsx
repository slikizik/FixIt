import { Award, BadgeCheck, Briefcase, Calendar, Camera, Clock, Languages, MapPin, MessageCircle, Share2, ShieldCheck, Star, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { GigCard, SaveButton } from '../components/cards'
import { BeforeAfter, PostCard } from '../components/social'
import { Avatar, Badge, CategoryIcon, Empty, Modal, Stars, Verified, btn } from '../components/ui'
import { categoryById, cities, cityById } from '../data/categories'
import { gigsByPro } from '../data/gigs'
import { proById } from '../data/pros'
import { author, posts, reviewsForPro } from '../data/social'
import type { PortfolioItem, Pro, Review } from '../data/types'
import { compact, fmtKm, money, responseLabel, timeAgo } from '../lib/format'
import { useStore } from '../lib/store'

type Tab = 'work' | 'services' | 'reviews' | 'about' | 'posts'

export default function ProProfile() {
  const { id = '' } = useParams()
  const pro = proById[id]
  const [params, setParams] = useSearchParams()
  const { state, toggleFollow, distanceTo, toast } = useStore()
  const [tab, setTab] = useState<Tab>('work')
  const [lightbox, setLightbox] = useState<PortfolioItem | null>(null)
  const nav = useNavigate()

  const reviews = useMemo(() => (pro ? [...state.myReviews.filter((r) => r.proId === pro.id), ...reviewsForPro(pro.id)] : []), [pro, state.myReviews])
  if (!pro) return <div className="mx-auto max-w-3xl px-4 py-20"><Empty icon={<Briefcase />} title="Pro not found" text="This profile may have moved." action={<Link to="/explore" className={btn.primary}>Explore pros</Link>} /></div>

  const following = state.following.includes(pro.id)
  const proGigs = gigsByPro(pro.id)
  const proPosts = posts.filter((p) => p.authorId === pro.id)
  const quoteOpen = params.get('quote') === '1'
  const setQuoteOpen = (v: boolean) => {
    const n = new URLSearchParams(params)
    if (v) n.set('quote', '1')
    else n.delete('quote')
    setParams(n, { replace: true })
  }
  const city = cityById[pro.cityId]
  const followers = pro.followers + (following ? 1 : 0)

  const tabs: [Tab, string, number?][] = [
    ['work', 'Portfolio', pro.portfolio.length],
    ['services', 'Services', proGigs.length],
    ['reviews', 'Reviews', pro.reviewCount],
    ['posts', 'Posts', proPosts.length],
    ['about', 'About'],
  ]

  return (
    <div className="pb-24 lg:pb-0">
      {/* Cover */}
      <div className="relative h-44 bg-slate-200 sm:h-64">
        <img src={pro.cover} alt="" className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
        <div className="absolute right-4 top-4 flex gap-2">
          <button
            onClick={async () => {
              try {
                if (navigator.share) await navigator.share({ title: `${pro.name} on FixIt`, url: location.href })
                else {
                  await navigator.clipboard.writeText(location.href)
                  toast('Profile link copied')
                }
              } catch {
                /* cancelled */
              }
            }}
            className="flex size-9 items-center justify-center rounded-full bg-white/95 shadow-sm"
            aria-label="Share profile"
          >
            <Share2 className="size-[18px]" />
          </button>
          <SaveButton proId={pro.id} />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="min-w-0">
            {/* Header */}
            <div className="relative z-10 -mt-14 flex flex-col gap-3 sm:-mt-16">
              <div className="relative w-fit">
                <Avatar src={pro.avatar} name={pro.name} size={120} className="rounded-full ring-4 ring-white shadow-lg" />
                {pro.availableToday && <span className="absolute bottom-2 right-2 size-5 rounded-full bg-emerald-500 ring-4 ring-white" title="Available today" />}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{pro.name}</h1>
                  <Verified className="size-6" />
                  {pro.topRated && <Badge tone="accent">★ Top rated</Badge>}
                </div>
                <p className="mt-1 text-muted">{pro.headline}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <span className="flex items-center gap-1">
                    <MapPin className="size-4 text-muted" /> {pro.area}, {city.name} · {fmtKm(distanceTo(pro))} away
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="size-4 fill-accent-500 text-accent-500" /> <b>{pro.rating.toFixed(2)}</b> <span className="text-muted">({pro.reviewCount} reviews)</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Social stats + actions */}
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex gap-6 text-sm">
                <span><b className="text-base">{compact(pro.jobsDone)}</b> <span className="text-muted">jobs</span></span>
                <span><b className="text-base">{compact(followers)}</b> <span className="text-muted">followers</span></span>
                <span><b className="text-base">{pro.yearsExp}</b> <span className="text-muted">yrs exp.</span></span>
              </div>
              <div className="flex flex-1 gap-2 sm:flex-none">
                <button
                  onClick={() => {
                    toggleFollow(pro.id)
                    if (!following) toast(`You're following ${pro.name.split(' ')[0]}`)
                  }}
                  className={`${following ? btn.outline : btn.dark} flex-1 !py-2.5 sm:flex-none`}
                >
                  {following ? 'Following' : 'Follow'}
                </button>
                <button onClick={() => nav(`/messages/new?pro=${pro.id}`)} className={`${btn.outline} flex-1 !py-2.5 sm:flex-none`}>
                  <MessageCircle className="size-4" /> Message
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <Badge tone="brand"><BadgeCheck className="size-3.5" /> ID verified</Badge>
              {pro.insured && <Badge tone="green"><ShieldCheck className="size-3.5" /> Insured</Badge>}
              <Badge tone="gray"><Clock className="size-3.5" /> Replies in {responseLabel(pro.responseMins)}</Badge>
              <Badge tone="gray"><Calendar className="size-3.5" /> Member since {new Date(pro.memberSince).getFullYear()}</Badge>
              {pro.categories.map((c) => (
                <span key={c} className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${categoryById[c].tint}`}>
                  <CategoryIcon id={c} className="size-3.5" /> {categoryById[c].short}
                </span>
              ))}
            </div>

            {/* Tabs */}
            <div className="no-scrollbar sticky top-16 z-20 -mx-4 mt-6 flex gap-1 overflow-x-auto border-b border-line bg-canvas/95 px-4 backdrop-blur max-sm:top-[113px]">
              {tabs.map(([k, l, n]) => (
                <button key={k} onClick={() => setTab(k)} className={`relative shrink-0 px-3 py-3 text-sm font-semibold transition ${tab === k ? 'text-ink' : 'text-muted hover:text-ink'}`}>
                  {l} {n !== undefined && <span className="text-muted">{n}</span>}
                  {tab === k && <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-brand-600" />}
                </button>
              ))}
            </div>

            <div className="py-6">
              {tab === 'work' && (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {pro.portfolio.map((item) => (
                    <button key={item.id} onClick={() => setLightbox(item)} className="group relative aspect-square overflow-hidden rounded-2xl bg-slate-100 text-left">
                      <img src={item.image} alt={item.title} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                      {item.beforeImage && <span className="absolute left-2 top-2 rounded-full bg-brand-600 px-2 py-0.5 text-[11px] font-bold text-white">Before / After</span>}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 pt-8 text-white opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                        <div className="text-sm font-semibold leading-tight">{item.title}</div>
                        <div className="text-xs text-white/75">{item.location}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {tab === 'services' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {proGigs.map((g) => (
                    <GigCard key={g.id} gig={g} />
                  ))}
                </div>
              )}

              {tab === 'reviews' && <ReviewsBlock pro={pro} reviews={reviews} />}

              {tab === 'posts' && (
                <div className="mx-auto max-w-xl space-y-6">
                  {proPosts.length ? proPosts.map((p) => <PostCard key={p.id} post={p} />) : <Empty icon={<Camera />} title="No posts yet" text={`${pro.name.split(' ')[0]} hasn't posted to the feed yet.`} />}
                </div>
              )}

              {tab === 'about' && (
                <div className="space-y-6">
                  <section className="rounded-3xl border border-line bg-white p-6">
                    <h3 className="mb-2 font-bold">About</h3>
                    <p className="leading-relaxed text-ink/85">{pro.bio}</p>
                  </section>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <section className="rounded-3xl border border-line bg-white p-6">
                      <h3 className="mb-3 flex items-center gap-2 font-bold"><Award className="size-5 text-brand-600" /> Qualifications</h3>
                      <ul className="space-y-2 text-sm">
                        {pro.certifications.map((c) => (
                          <li key={c} className="flex gap-2"><BadgeCheck className="mt-0.5 size-4 shrink-0 text-emerald-600" /> {c}</li>
                        ))}
                      </ul>
                    </section>
                    <section className="rounded-3xl border border-line bg-white p-6">
                      <h3 className="mb-3 font-bold">Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        {pro.skills.map((s) => (
                          <span key={s} className="rounded-full bg-slate-100 px-3 py-1 text-sm">{s}</span>
                        ))}
                      </div>
                      <h3 className="mb-2 mt-5 flex items-center gap-2 font-bold"><Languages className="size-5 text-brand-600" /> Languages</h3>
                      <p className="text-sm">{pro.languages.join(' · ')}</p>
                    </section>
                  </div>
                  <section className="rounded-3xl border border-line bg-white p-6">
                    <h3 className="mb-2 font-bold">Service area</h3>
                    <p className="text-sm text-muted">
                      Based in {pro.area}, {city.name}. Travels up to <b className="text-ink">{pro.serviceRadiusKm} km</b>, covering{' '}
                      {cities
                        .filter((c) => Math.hypot(c.lat - pro.lat, c.lng - pro.lng) * 105 <= pro.serviceRadiusKm)
                        .map((c) => c.name)
                        .join(', ')}
                      .
                    </p>
                  </section>
                </div>
              )}
            </div>
          </div>

          {/* Sticky booking card */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 mt-6 space-y-4">
              <BookingCard pro={pro} onQuote={() => setQuoteOpen(true)} />
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile sticky CTA */}
      <div className="safe-bottom fixed inset-x-0 bottom-16 z-[400] border-t border-line bg-white/95 p-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-lg items-center gap-3">
          <div className="text-sm">
            <div className="text-muted">From</div>
            <div className="font-bold">{money(Math.min(...proGigs.map((g) => g.packages[0].price)))}</div>
          </div>
          <button onClick={() => setQuoteOpen(true)} className={`${btn.primary} flex-1`}>
            Request a free quote
          </button>
        </div>
      </div>

      <QuoteRequestModal pro={pro} open={quoteOpen} onClose={() => setQuoteOpen(false)} />

      <Modal open={!!lightbox} onClose={() => setLightbox(null)} title={lightbox?.title} wide>
        {lightbox && (
          <div>
            {lightbox.beforeImage ? (
              <BeforeAfter before={lightbox.beforeImage} after={lightbox.image} className="aspect-[4/3] cursor-ew-resize rounded-2xl" />
            ) : (
              <img src={lightbox.image} alt={lightbox.title} className="w-full rounded-2xl" />
            )}
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="flex items-center gap-1 text-muted"><MapPin className="size-4" /> {lightbox.location}</span>
              {lightbox.price && <span>Job value <b>{money(lightbox.price)}</b></span>}
            </div>
            <button onClick={() => { setLightbox(null); setQuoteOpen(true) }} className={`${btn.primary} mt-4 w-full`}>
              Get a quote for something similar
            </button>
          </div>
        )}
      </Modal>
    </div>
  )
}

function BookingCard({ pro, onQuote }: { pro: Pro; onQuote: () => void }) {
  return (
    <div className="rounded-3xl border border-line bg-white p-6 shadow-xl shadow-ink/5">
      <div className="flex items-baseline justify-between">
        <span className="text-sm text-muted">Hourly rate</span>
        <span className="text-2xl font-extrabold">{money(pro.hourlyRate)}<span className="text-sm font-medium text-muted">/hr</span></span>
      </div>
      <div className="mt-1 flex justify-between text-sm">
        <span className="text-muted">Call-out fee</span>
        <span className="font-semibold">{pro.calloutFee ? money(pro.calloutFee) : 'Free'}</span>
      </div>
      <button onClick={onQuote} className={`${btn.primary} mt-5 w-full`}>Request a free quote</button>
      <Link to={`/messages/new?pro=${pro.id}`} className={`${btn.outline} mt-2 w-full`}>
        <MessageCircle className="size-4" /> Message {pro.name.split(' ')[0]}
      </Link>
      <div className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
        <div className="flex gap-3"><ShieldCheck className="size-5 shrink-0 text-emerald-600" /><span><b>SafePay protection.</b> Payment is held until you confirm the job is complete.</span></div>
        <div className="flex gap-3"><Clock className="size-5 shrink-0 text-brand-600" /><span>Usually replies within <b>{responseLabel(pro.responseMins)}</b></span></div>
      </div>
    </div>
  )
}

function ReviewsBlock({ pro, reviews }: { pro: Pro; reviews: Review[] }) {
  const [withPhotos, setWithPhotos] = useState(false)
  const dist = [5, 4, 3, 2, 1].map((s) => (s === 5 ? 0.86 : s === 4 ? 0.11 : s === 3 ? 0.02 : 0.005))
  const shown = withPhotos ? reviews.filter((r) => r.photos.length) : reviews
  return (
    <div className="space-y-6">
      <div className="grid gap-6 rounded-3xl border border-line bg-white p-6 sm:grid-cols-[180px_1fr]">
        <div className="text-center sm:text-left">
          <div className="text-5xl font-extrabold">{pro.rating.toFixed(1)}</div>
          <Stars value={pro.rating} />
          <div className="mt-1 text-sm text-muted">{pro.reviewCount} verified reviews</div>
        </div>
        <div className="space-y-1.5">
          {[5, 4, 3, 2, 1].map((s, i) => (
            <div key={s} className="flex items-center gap-3 text-sm">
              <span className="w-10 shrink-0">{s} star</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-accent-500" style={{ width: `${dist[i] * 100}%` }} />
              </div>
              <span className="w-8 text-right text-muted">{Math.round(dist[i] * pro.reviewCount)}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={() => setWithPhotos(false)} className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${!withPhotos ? 'bg-ink text-white' : 'bg-white ring-1 ring-line'}`}>All</button>
        <button onClick={() => setWithPhotos(true)} className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${withPhotos ? 'bg-ink text-white' : 'bg-white ring-1 ring-line'}`}>With photos</button>
      </div>
      <ul className="space-y-4">
        {shown.map((r) => (
          <ReviewItem key={r.id} r={r} pro={pro} />
        ))}
      </ul>
    </div>
  )
}

export function ReviewItem({ r, pro }: { r: Review; pro: Pro }) {
  const a = author(r.authorId)
  const person = r.authorId === 'me' ? { name: 'Lorato Kgosi (you)', avatar: undefined } : a
  return (
    <li className="rounded-3xl border border-line bg-white p-5">
      <div className="flex items-center gap-3">
        <Avatar src={person.avatar} name={person.name} size={40} />
        <div className="flex-1">
          <div className="font-semibold">{person.name}</div>
          <div className="flex items-center gap-2 text-xs text-muted">
            <Stars value={r.rating} size="size-3.5" /> · {timeAgo(r.date)} · Paid {money(r.price)}
          </div>
        </div>
        <Badge tone="green">Verified job</Badge>
      </div>
      <h4 className="mt-3 font-semibold">{r.title}</h4>
      <p className="mt-1 text-[15px] leading-relaxed text-ink/85">{r.text}</p>
      {r.photos.length > 0 && (
        <div className="mt-3 flex gap-2">
          {r.photos.map((p) => (
            <img key={p} src={p} alt="Customer photo" loading="lazy" className="size-24 rounded-xl object-cover" />
          ))}
        </div>
      )}
      {r.reply && (
        <div className="mt-4 flex gap-3 rounded-2xl bg-slate-50 p-3">
          <Avatar src={pro.avatar} name={pro.name} size={28} />
          <div className="text-sm">
            <span className="font-semibold">{pro.name.split(' ')[0]}</span> <span className="text-muted">replied</span>
            <p>{r.reply}</p>
          </div>
        </div>
      )}
    </li>
  )
}

export function QuoteRequestModal({ pro, open, onClose }: { pro: Pro; open: boolean; onClose: () => void }) {
  const { createJob, state, toast } = useStore()
  const nav = useNavigate()
  const [cat, setCat] = useState(pro.categories[0])
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [when, setWhen] = useState('This week')
  const [budget, setBudget] = useState('')
  const [photos, setPhotos] = useState<string[]>([])

  return (
    <Modal open={open} onClose={onClose} title={`Request a quote from ${pro.name.split(' ')[0]}`}>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          const id = createJob({ title: title || `${categoryById[cat].short} job`, categoryId: cat, description: desc, cityId: state.cityId, area: cityById[state.cityId].areas[0], budget: budget ? +budget : undefined, when, photos, invitedProIds: [pro.id] })
          onClose()
          toast(`Request sent to ${pro.name}`)
          nav(`/jobs/${id}`)
        }}
      >
        <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
          <Avatar src={pro.avatar} name={pro.name} size={40} />
          <div className="text-sm">
            <div className="font-semibold">{pro.name}</div>
            <div className="text-muted">Usually replies in {responseLabel(pro.responseMins)}</div>
          </div>
        </div>
        {pro.categories.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {pro.categories.map((c) => (
              <button type="button" key={c} onClick={() => setCat(c)} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${cat === c ? 'bg-ink text-white' : 'bg-slate-100'}`}>
                {categoryById[c].short}
              </button>
            ))}
          </div>
        )}
        <Field label="What do you need done?">
          <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Replace burst geyser" className={input} />
        </Field>
        <Field label="Describe the job">
          <textarea required rows={4} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Size, materials, access, anything that helps the pro quote accurately…" className={input} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="When?">
            <select value={when} onChange={(e) => setWhen(e.target.value)} className={input}>
              {['As soon as possible', 'This week', 'Next week', 'This month', "I'm flexible"].map((w) => <option key={w}>{w}</option>)}
            </select>
          </Field>
          <Field label="Budget (optional)">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">P</span>
              <input inputMode="numeric" value={budget} onChange={(e) => setBudget(e.target.value.replace(/\D/g, ''))} placeholder="2,000" className={`${input} pl-7`} />
            </div>
          </Field>
        </div>
        <PhotoPicker photos={photos} setPhotos={setPhotos} />
        <button className={`${btn.primary} w-full`}>Send request</button>
        <p className="text-center text-xs text-muted">Free and no obligation. You only pay when you accept a quote.</p>
      </form>
    </Modal>
  )
}

export const input = 'w-full rounded-xl border border-line bg-white px-3.5 py-3 text-[15px] outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100'

export function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  )
}

export function PhotoPicker({ photos, setPhotos }: { photos: string[]; setPhotos: (p: string[]) => void }) {
  return (
    <div>
      <span className="mb-1.5 block text-sm font-semibold">Photos <span className="font-normal text-muted">(help pros quote faster)</span></span>
      <div className="flex flex-wrap gap-2">
        {photos.map((p) => (
          <div key={p} className="relative size-20 overflow-hidden rounded-xl">
            <img src={p} alt="" className="size-full object-cover" />
            <button type="button" onClick={() => setPhotos(photos.filter((x) => x !== p))} className="absolute right-1 top-1 rounded-full bg-ink/70 p-0.5 text-white" aria-label="Remove photo">
              <X className="size-3.5" />
            </button>
          </div>
        ))}
        <label className="flex size-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-line text-xs text-muted hover:border-brand-300 hover:text-brand-600">
          <Camera className="size-5" /> Add
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              const files = Array.from(e.target.files ?? [])
              Promise.all(
                files.slice(0, 6).map(
                  (f) =>
                    new Promise<string>((res) => {
                      // downscale so photos fit comfortably in local storage
                      const img = new Image()
                      img.onload = () => {
                        const c = document.createElement('canvas')
                        const s = Math.min(1, 640 / Math.max(img.width, img.height))
                        c.width = img.width * s
                        c.height = img.height * s
                        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
                        res(c.toDataURL('image/jpeg', 0.7))
                      }
                      img.src = URL.createObjectURL(f)
                    }),
                ),
              ).then((urls) => setPhotos([...photos, ...urls]))
            }}
          />
        </label>
      </div>
    </div>
  )
}
