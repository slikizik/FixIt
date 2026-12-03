import { ArrowLeft, Briefcase, Calendar, CheckCircle2, ChevronDown, Clock, Hourglass, Lock, MapPin, MessageCircle, Plus, ShieldCheck, Star } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ProRow } from '../components/cards'
import { Avatar, Badge, CategoryIcon, Empty, Modal, Verified, btn } from '../components/ui'
import { categoryById, cityById } from '../data/categories'
import { proById } from '../data/pros'
import type { Booking, Job, Quote } from '../data/types'
import { fullDate, money, timeAgo } from '../lib/format'
import { useStore } from '../lib/store'

const statusBadge: Record<Job['status'], React.ReactNode> = {
  open: <Badge tone="accent">Receiving quotes</Badge>,
  booked: <Badge tone="brand">Booked</Badge>,
  in_progress: <Badge tone="brand">In progress</Badge>,
  completed: <Badge tone="green">Completed</Badge>,
  cancelled: <Badge tone="gray">Cancelled</Badge>,
}

export const bookingStatus: Record<Booking['status'], { label: string; tone: 'accent' | 'brand' | 'green' }> = {
  paid_held: { label: 'Paid · held in SafePay', tone: 'brand' },
  in_progress: { label: 'In progress', tone: 'brand' },
  completed: { label: 'Awaiting your confirmation', tone: 'accent' },
  released: { label: 'Completed & paid', tone: 'green' },
}

export function Jobs() {
  const { state } = useStore()
  const [tab, setTab] = useState<'requests' | 'bookings' | 'history'>('requests')
  const open = state.jobs.filter((j) => j.status === 'open')
  const active = state.bookings.filter((b) => b.status !== 'released')
  const history = state.bookings.filter((b) => b.status === 'released')

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">My jobs</h1>
          <p className="mt-1 text-sm text-muted">Track quotes, bookings and payments in one place.</p>
        </div>
        <Link to="/post-job" className={btn.primary}><Plus className="size-4" /> <span className="hidden sm:inline">Post a job</span></Link>
      </div>

      <div className="mt-6 flex gap-1 rounded-2xl bg-slate-100 p-1">
        {(
          [
            ['requests', `Requests (${open.length})`],
            ['bookings', `Active (${active.length})`],
            ['history', `Completed (${history.length})`],
          ] as const
        ).map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={`flex-1 rounded-xl px-3 py-2 text-sm font-semibold transition ${tab === k ? 'bg-white shadow-sm' : 'text-muted'}`}>
            {l}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {tab === 'requests' &&
          (open.length ? open.map((j) => <JobCard key={j.id} job={j} quotes={state.quotes.filter((q) => q.jobId === j.id)} />) : <Empty icon={<Briefcase />} title="No open requests" text="Post a job and nearby pros will send you quotes, usually within minutes." action={<Link to="/post-job" className={btn.primary}>Post a job</Link>} />)}
        {tab === 'bookings' &&
          (active.length ? active.map((b) => <BookingCard key={b.id} b={b} />) : <Empty icon={<Calendar />} title="No active bookings" text="When you accept a quote or book a service it will show up here." />)}
        {tab === 'history' &&
          (history.length ? history.map((b) => <BookingCard key={b.id} b={b} />) : <Empty icon={<CheckCircle2 />} title="Nothing here yet" text="Completed jobs appear here." />)}
      </div>
    </div>
  )
}

function JobCard({ job, quotes }: { job: Job; quotes: Quote[] }) {
  const low = quotes.length ? Math.min(...quotes.map((q) => q.amount)) : 0
  return (
    <Link to={`/jobs/${job.id}`} className="block rounded-3xl border border-line bg-white p-5 transition hover:shadow-lg hover:shadow-ink/5">
      <div className="flex items-start gap-4">
        <span className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${categoryById[job.categoryId].tint}`}>
          <CategoryIcon id={job.categoryId} className="size-6" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-bold">{job.title}</h3>
            {statusBadge[job.status]}
          </div>
          <p className="mt-1 line-clamp-1 text-sm text-muted">{job.description}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
            <span className="flex items-center gap-1"><MapPin className="size-3.5" /> {job.area}, {cityById[job.cityId].name}</span>
            <span className="flex items-center gap-1"><Clock className="size-3.5" /> Posted {timeAgo(job.createdAt)} ago</span>
            {job.budget && <span>Budget {money(job.budget)}</span>}
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
        {quotes.length ? (
          <>
            <div className="flex -space-x-2">
              {quotes.map((q) => (
                <Avatar key={q.id} src={proById[q.proId].avatar} name={proById[q.proId].name} size={32} ring />
              ))}
            </div>
            <span className="text-sm">
              <b>{quotes.length} quote{quotes.length > 1 ? 's' : ''}</b> <span className="text-muted">from</span> <b>{money(low)}</b>
            </span>
          </>
        ) : (
          <span className="flex items-center gap-2 text-sm text-muted"><Hourglass className="size-4 animate-pulse" /> Waiting for pros to respond…</span>
        )}
      </div>
    </Link>
  )
}

function BookingCard({ b }: { b: Booking }) {
  const pro = proById[b.proId]
  const s = bookingStatus[b.status]
  return (
    <Link to={`/booking/${b.id}`} className="block rounded-3xl border border-line bg-white p-5 transition hover:shadow-lg hover:shadow-ink/5">
      <div className="flex items-center justify-between gap-3">
        <Badge tone={s.tone}>{s.label}</Badge>
        <span className="text-sm font-bold">{money(b.total)}</span>
      </div>
      <h3 className="mt-3 font-bold">{b.title}</h3>
      <div className="mt-3 flex items-center gap-3">
        <Avatar src={pro.avatar} name={pro.name} size={36} />
        <div className="text-sm">
          <div className="flex items-center gap-1 font-semibold">{pro.name} <Verified className="size-3.5" /></div>
          <div className="text-muted">{b.status === 'released' ? 'Completed' : 'Scheduled'} {fullDate(b.date)}</div>
        </div>
      </div>
    </Link>
  )
}

export function JobDetail() {
  const { id = '' } = useParams()
  const { state } = useStore()
  const nav = useNavigate()
  const [sort, setSort] = useState<'price' | 'rating'>('price')
  const job = state.jobs.find((j) => j.id === id)
  if (!job) return <div className="mx-auto max-w-3xl px-4 py-20"><Empty icon={<Briefcase />} title="Job not found" text="It may have been removed." action={<Link to="/jobs" className={btn.primary}>My jobs</Link>} /></div>
  const quotes = state.quotes
    .filter((q) => q.jobId === job.id)
    .sort((a, b) => (sort === 'price' ? a.amount - b.amount : proById[b.proId].rating - proById[a.proId].rating))
  const booking = state.bookings.find((b) => b.jobId === job.id)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <button onClick={() => nav('/jobs')} className="mb-4 flex items-center gap-1 text-sm font-semibold text-muted hover:text-ink"><ArrowLeft className="size-4" /> My jobs</button>
      <div className="rounded-3xl border border-line bg-white p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold ${categoryById[job.categoryId].tint}`}><CategoryIcon id={job.categoryId} className="size-3.5" /> {categoryById[job.categoryId].short}</span>
          {statusBadge[job.status]}
        </div>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight">{job.title}</h1>
        <p className="mt-2 leading-relaxed text-ink/85">{job.description}</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          <span className="flex items-center gap-1"><MapPin className="size-4" /> {job.area}, {cityById[job.cityId].name}</span>
          <span className="flex items-center gap-1"><Calendar className="size-4" /> {job.when}</span>
          {job.budget && <span>Budget <b className="text-ink">{money(job.budget)}</b></span>}
        </div>
        {job.photos.length > 0 && (
          <div className="mt-4 flex gap-2">{job.photos.map((p) => <img key={p} src={p} alt="" className="size-24 rounded-xl object-cover" />)}</div>
        )}
      </div>

      {booking && (
        <Link to={`/booking/${booking.id}`} className="mt-4 flex items-center gap-3 rounded-3xl bg-brand-600 p-5 text-white">
          <ShieldCheck className="size-6" />
          <div className="flex-1">
            <div className="font-bold">Booked with {proById[booking.proId].name}</div>
            <div className="text-sm text-white/80">{bookingStatus[booking.status].label} · {money(booking.total)}</div>
          </div>
          <span className="text-sm font-semibold">View →</span>
        </Link>
      )}

      <div className="mb-3 mt-8 flex items-center justify-between">
        <h2 className="text-xl font-bold">Quotes ({quotes.length})</h2>
        <div className="flex gap-1 rounded-full bg-slate-100 p-1 text-sm">
          {(['price', 'rating'] as const).map((k) => (
            <button key={k} onClick={() => setSort(k)} className={`rounded-full px-3 py-1 font-semibold ${sort === k ? 'bg-white shadow-sm' : 'text-muted'}`}>{k === 'price' ? 'Lowest price' : 'Best rated'}</button>
          ))}
        </div>
      </div>

      {quotes.length === 0 ? (
        <div className="flex flex-col items-center rounded-3xl border border-dashed border-line bg-white p-10 text-center">
          <Hourglass className="size-8 animate-pulse text-brand-600" />
          <h3 className="mt-3 font-bold">Pros are reviewing your job…</h3>
          <p className="mt-1 text-sm text-muted">Quotes usually arrive within minutes. We'll notify you.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {quotes.map((q, i) => (
            <QuoteCard key={q.id} q={q} best={sort === 'price' && i === 0 && quotes.length > 1} jobOpen={job.status === 'open'} />
          ))}
        </div>
      )}
    </div>
  )
}

function QuoteCard({ q, best, jobOpen }: { q: Quote; best: boolean; jobOpen: boolean }) {
  const pro = proById[q.proId]
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  return (
    <div className={`animate-fade-up rounded-3xl border bg-white p-5 ${q.status === 'accepted' ? 'border-emerald-300 ring-4 ring-emerald-50' : 'border-line'}`}>
      <ProRow
        pro={pro}
        right={
          <div className="text-right">
            <div className="text-xl font-extrabold">{money(q.amount)}</div>
            {best && <Badge tone="green">Lowest</Badge>}
            {q.status === 'accepted' && <Badge tone="green">Accepted</Badge>}
            {q.status === 'declined' && <Badge tone="gray">Not selected</Badge>}
          </div>
        }
      />
      <p className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed">{q.message}</p>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        <span className="flex items-center gap-1"><Calendar className="size-4 text-muted" /> Can start: <b>{q.startDate}</b></span>
        <span className="flex items-center gap-1"><Clock className="size-4 text-muted" /> Takes: <b>{q.duration}</b></span>
      </div>
      <button onClick={() => setOpen(!open)} className="mt-3 flex items-center gap-1 text-sm font-semibold text-brand-600">
        {open ? 'Hide' : 'View'} price breakdown <ChevronDown className={`size-4 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <dl className="mt-2 space-y-1.5 rounded-2xl border border-line p-4 text-sm">
          {q.breakdown.map((b) => (
            <div key={b.label} className="flex justify-between gap-4"><dt className="text-muted">{b.label}</dt><dd className="font-semibold">{money(b.amount)}</dd></div>
          ))}
          <div className="flex justify-between border-t border-line pt-2 font-bold"><dt>Total</dt><dd>{money(q.amount)}</dd></div>
        </dl>
      )}
      {jobOpen && q.status === 'pending' && (
        <div className="mt-4 flex gap-2">
          <button onClick={() => nav(`/checkout?quote=${q.id}`)} className={`${btn.primary} flex-1`}><Lock className="size-4" /> Accept & pay</button>
          <Link to={`/messages/${pro.id}`} className={btn.outline}><MessageCircle className="size-4" /> <span className="hidden sm:inline">Chat</span></Link>
        </div>
      )}
    </div>
  )
}

export function BookingPage() {
  const { id = '' } = useParams()
  const [params] = useSearchParams()
  const { state, releasePayment, toast } = useStore()
  const [reviewOpen, setReviewOpen] = useState(false)
  const [rating, setRating] = useState(5)
  const [text, setText] = useState('')
  const b = state.bookings.find((x) => x.id === id)
  if (!b) return <div className="mx-auto max-w-3xl px-4 py-20"><Empty icon={<Briefcase />} title="Booking not found" text="" action={<Link to="/jobs" className={btn.primary}>My jobs</Link>} /></div>
  const pro = proById[b.proId]
  const isNew = params.get('new') === '1'
  const steps = [
    { t: 'Payment secured', d: `${money(b.total)} held safely in SafePay`, done: true },
    { t: 'Job scheduled', d: fullDate(b.date), done: true },
    { t: 'Work completed', d: b.status === 'released' ? 'Confirmed by you' : 'Confirm once you are happy with the work', done: b.status === 'released' },
    { t: 'Pro paid', d: b.status === 'released' ? `${pro.name.split(' ')[0]} received ${money(b.amount)}` : 'Released after your confirmation', done: b.status === 'released' },
  ]

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      {isNew && (
        <div className="animate-fade-up mb-6 rounded-3xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 text-center text-white">
          <CheckCircle2 className="mx-auto size-12" />
          <h1 className="mt-3 text-2xl font-extrabold">Booking confirmed!</h1>
          <p className="mt-1 text-white/85">{pro.name} has been notified and will confirm the arrival time shortly.</p>
        </div>
      )}
      <div className="rounded-3xl border border-line bg-white p-6">
        <div className="flex items-center justify-between">
          <Badge tone={bookingStatus[b.status].tone}>{bookingStatus[b.status].label}</Badge>
          <span className="text-xs text-muted">#{b.id.toUpperCase()}</span>
        </div>
        <h2 className="mt-3 text-xl font-bold">{b.title}</h2>
        <div className="mt-4"><ProRow pro={pro} right={<Link to={`/messages/${pro.id}`} className={btn.outline}><MessageCircle className="size-4" /></Link>} /></div>

        <ol className="mt-6 space-y-0">
          {steps.map((s, i) => (
            <li key={s.t} className="relative flex gap-4 pb-6 last:pb-0">
              {i < steps.length - 1 && <span className={`absolute left-[15px] top-8 h-[calc(100%-24px)] w-0.5 ${s.done && steps[i + 1].done ? 'bg-emerald-500' : 'bg-line'}`} />}
              <span className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full ${s.done ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-muted'}`}>
                {s.done ? <CheckCircle2 className="size-5" /> : <span className="text-sm font-bold">{i + 1}</span>}
              </span>
              <div>
                <div className="font-semibold">{s.t}</div>
                <div className="text-sm text-muted">{s.d}</div>
              </div>
            </li>
          ))}
        </ol>

        <dl className="mt-6 space-y-1.5 rounded-2xl bg-slate-50 p-4 text-sm">
          <div className="flex justify-between"><dt className="text-muted">Job price</dt><dd>{money(b.amount)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Service fee</dt><dd>{money(b.serviceFee)}</dd></div>
          <div className="flex justify-between font-bold"><dt>Total paid</dt><dd>{money(b.total)}</dd></div>
          <div className="flex justify-between text-xs text-muted"><dt>Method</dt><dd className="capitalize">{({ card: 'Card', orange: 'Orange Money', myzaka: 'MyZaka', smega: 'Smega', eft: 'Bank transfer' } as const)[b.method]}</dd></div>
        </dl>

        {b.status !== 'released' ? (
          <button onClick={() => setReviewOpen(true)} className={`${btn.primary} mt-6 w-full`}>
            <CheckCircle2 className="size-4" /> Job done: release payment
          </button>
        ) : (
          <div className="mt-6 rounded-2xl bg-emerald-50 p-4 text-center text-sm font-semibold text-emerald-800">This job is complete. Thanks for using FixIt! 🎉</div>
        )}
        <div className="mt-3 flex justify-center gap-4 text-sm">
          <Link to="/jobs" className="font-semibold text-muted hover:text-ink">Back to my jobs</Link>
          <button onClick={() => toast('Our support team will contact you within 2 hours', 'info')} className="font-semibold text-muted hover:text-ink">Report a problem</button>
        </div>
      </div>

      <Modal open={reviewOpen} onClose={() => setReviewOpen(false)} title="How did it go?">
        <div className="text-center">
          <Avatar src={pro.avatar} name={pro.name} size={64} />
          <p className="mt-2 font-semibold">Rate {pro.name}</p>
          <div className="mt-3 flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <button key={s} onClick={() => setRating(s)} aria-label={`${s} stars`}>
                <Star className={`size-9 transition ${s <= rating ? 'fill-accent-500 text-accent-500' : 'text-line'}`} />
              </button>
            ))}
          </div>
        </div>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} placeholder="Tell others about the quality, punctuality and value…" className="mt-4 w-full rounded-xl border border-line p-3 outline-none focus:border-brand-400" />
        <button
          onClick={() => {
            releasePayment(b.id, { rating, text: text || 'Great job, thank you!' })
            setReviewOpen(false)
            toast(`Payment released to ${pro.name.split(' ')[0]}. Thanks for your review!`)
          }}
          className={`${btn.primary} mt-4 w-full`}
        >
          Release {money(b.amount)} & post review
        </button>
        <p className="mt-2 text-center text-xs text-muted">Only release payment if you're satisfied with the work.</p>
      </Modal>
    </div>
  )
}
