import { CreditCard, Landmark, Lock, ShieldCheck, Smartphone } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Avatar, Empty, Verified, btn } from '../components/ui'
import { cityById } from '../data/categories'
import { gigById } from '../data/gigs'
import { proById } from '../data/pros'
import type { Package, PaymentMethod } from '../data/types'
import { money, SERVICE_FEE_RATE } from '../lib/format'
import { useStore, type CheckoutDraft } from '../lib/store'
import { Field, input } from './ProProfile'

const methods: { id: PaymentMethod; name: string; sub: string; logo: React.ReactNode }[] = [
  { id: 'card', name: 'Debit / credit card', sub: 'Visa, Mastercard', logo: <CreditCard className="size-5" /> },
  { id: 'orange', name: 'Orange Money', sub: 'Approve on your phone', logo: <span className="flex size-5 items-center justify-center rounded bg-[#ff7900] text-[9px] font-black text-white">OM</span> },
  { id: 'myzaka', name: 'MyZaka (Mascom)', sub: 'Approve on your phone', logo: <span className="flex size-5 items-center justify-center rounded bg-[#e30613] text-[9px] font-black text-white">MZ</span> },
  { id: 'smega', name: 'Smega (BTC)', sub: 'Approve on your phone', logo: <span className="flex size-5 items-center justify-center rounded bg-[#0a8a3c] text-[9px] font-black text-white">S</span> },
  { id: 'eft', name: 'Bank transfer (EFT)', sub: 'FNB, Absa, Stanbic, BBS…', logo: <Landmark className="size-5" /> },
]

const tomorrow = () => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().slice(0, 10)
}

export default function Checkout() {
  const [params] = useSearchParams()
  const { state, pay } = useStore()
  const nav = useNavigate()
  const [method, setMethod] = useState<PaymentMethod>('orange')
  const [date, setDate] = useState(tomorrow())
  const [slot, setSlot] = useState('08:00 – 10:00')
  const [phone, setPhone] = useState('71 234 567')
  const [card, setCard] = useState({ num: '4242 4242 4242 4242', exp: '12/28', cvc: '123', name: 'Lorato Kgosi' })
  const [stage, setStage] = useState<'form' | 'processing' | 'approve'>('form')
  const [eftRef] = useState(() => `FIX-${Math.floor(Math.random() * 90000 + 10000)}`)

  const draft = useMemo<CheckoutDraft | null>(() => {
    const q = params.get('quote')
    if (q) {
      const quote = state.quotes.find((x) => x.id === q)
      const job = quote && state.jobs.find((j) => j.id === quote.jobId)
      if (quote && job) return { proId: quote.proId, title: job.title, amount: quote.amount, jobId: job.id, quoteId: quote.id }
    }
    const g = params.get('gig')
    const gig = g ? gigById[g] : undefined
    if (gig) {
      const tier = (params.get('tier') as Package['tier']) || 'Standard'
      const pkg = gig.packages.find((p) => p.tier === tier) ?? gig.packages[1]
      return { proId: gig.proId, title: `${pkg.title}: ${gig.title.replace(/^I will /, '')}`, amount: pkg.price, gigId: gig.id, packageTier: pkg.tier }
    }
    return null
  }, [params, state.quotes, state.jobs])

  if (!draft) return <div className="mx-auto max-w-3xl px-4 py-20"><Empty icon={<Lock />} title="Nothing to pay for" text="Pick a service or accept a quote first." action={<Link to="/explore" className={btn.primary}>Explore</Link>} /></div>

  const pro = proById[draft.proId]
  const fee = Math.round(draft.amount * SERVICE_FEE_RATE)
  const total = draft.amount + fee
  const mobile = method === 'orange' || method === 'myzaka' || method === 'smega'

  const submit = () => {
    setStage(mobile ? 'approve' : 'processing')
    setTimeout(() => {
      const id = pay(draft, method, new Date(`${date}T${slot.slice(0, 5)}`).toISOString())
      nav(`/booking/${id}?new=1`, { replace: true })
    }, mobile ? 3200 : 1800)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Secure checkout</h1>
      <p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><Lock className="size-4" /> Protected by FixIt SafePay</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="rounded-3xl border border-line bg-white p-6">
            <h2 className="mb-4 text-lg font-bold">1. When should {pro.name.split(' ')[0]} come?</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Date">
                <input type="date" value={date} min={tomorrow()} onChange={(e) => setDate(e.target.value)} className={input} />
              </Field>
              <Field label="Time window">
                <select value={slot} onChange={(e) => setSlot(e.target.value)} className={input}>
                  {['08:00 – 10:00', '10:00 – 12:00', '12:00 – 14:00', '14:00 – 16:00', '16:00 – 18:00'].map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Area">
                <input defaultValue={`${state.cityId === 'gaborone' ? 'Phakalane' : cityById[state.cityId].areas[0]}, ${cityById[state.cityId].name}`} className={input} />
              </Field>
              <Field label="Street / plot number">
                <input defaultValue="Plot 54321, Phakalane Golf Estate" className={input} />
              </Field>
            </div>
          </section>

          <section className="rounded-3xl border border-line bg-white p-6">
            <h2 className="mb-4 text-lg font-bold">2. How would you like to pay?</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {methods.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition ${method === m.id ? 'border-brand-600 bg-brand-50' : 'border-line hover:border-ink/20'}`}
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-white ring-1 ring-line">{m.logo}</span>
                  <span className="flex-1">
                    <span className="block text-sm font-bold">{m.name}</span>
                    <span className="block text-xs text-muted">{m.sub}</span>
                  </span>
                  <span className={`size-5 rounded-full border-2 ${method === m.id ? 'border-[6px] border-brand-600' : 'border-line'}`} />
                </button>
              ))}
            </div>

            <div className="mt-5">
              {method === 'card' && (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2"><Field label="Card number"><input value={card.num} onChange={(e) => setCard({ ...card, num: e.target.value.replace(/[^\d]/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim() })} inputMode="numeric" className={input} /></Field></div>
                  <Field label="Expiry"><input value={card.exp} onChange={(e) => setCard({ ...card, exp: e.target.value })} className={input} /></Field>
                  <Field label="CVC"><input value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value })} className={input} /></Field>
                  <div className="sm:col-span-2"><Field label="Name on card"><input value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} className={input} /></Field></div>
                </div>
              )}
              {mobile && (
                <Field label={`${methods.find((m) => m.id === method)!.name} number`} hint="You'll get a prompt on your phone to approve the payment with your PIN.">
                  <div className="flex">
                    <span className="flex items-center rounded-l-xl border border-r-0 border-line bg-slate-50 px-3 text-sm font-semibold">+267</span>
                    <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" className={`${input} rounded-l-none`} />
                  </div>
                </Field>
              )}
              {method === 'eft' && (
                <div className="rounded-2xl bg-slate-50 p-4 text-sm">
                  <div className="grid grid-cols-[110px_1fr] gap-y-1">
                    <span className="text-muted">Bank</span><b>First National Bank Botswana</b>
                    <span className="text-muted">Account</span><b>FixIt SafePay (Trust)</b>
                    <span className="text-muted">Acc. no.</span><b>6200 000 0000</b>
                    <span className="text-muted">Branch</span><b>Gaborone Mall (281467)</b>
                    <span className="text-muted">Reference</span><b>{eftRef}</b>
                  </div>
                  <p className="mt-3 text-xs text-muted">Bookings by EFT are confirmed once the funds clear (usually same day).</p>
                </div>
              )}
            </div>
          </section>
        </div>

        <aside>
          <div className="sticky top-24 rounded-3xl border border-line bg-white p-6 shadow-xl shadow-ink/5">
            <div className="flex items-center gap-3">
              <Avatar src={pro.avatar} name={pro.name} size={48} />
              <div className="min-w-0">
                <div className="flex items-center gap-1 font-bold">{pro.name} <Verified className="size-4" /></div>
                <div className="text-sm text-muted">{draft.packageTier ? `${draft.packageTier} package` : 'Accepted quote'}</div>
              </div>
            </div>
            <p className="mt-4 text-sm font-medium">{draft.title}</p>
            <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-muted">Job price</dt><dd className="font-semibold">{money(draft.amount)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">SafePay service fee (5%)</dt><dd className="font-semibold">{money(fee)}</dd></div>
              <div className="flex justify-between border-t border-line pt-3 text-base"><dt className="font-bold">Total</dt><dd className="font-extrabold">{money(total)}</dd></div>
            </dl>
            <button onClick={submit} disabled={stage !== 'form'} className={`${btn.primary} mt-5 w-full !py-3.5 text-base`}>
              <Lock className="size-4" /> Pay {money(total)}
            </button>
            <div className="mt-4 flex gap-3 rounded-2xl bg-emerald-50 p-3 text-xs text-emerald-900">
              <ShieldCheck className="size-5 shrink-0 text-emerald-600" />
              <span>Your money is held safely by FixIt and released to {pro.name.split(' ')[0]} only after you confirm the job is complete. Full refund if the pro doesn't show.</span>
            </div>
            <p className="mt-3 text-center text-[11px] text-muted">Demo mode: no real money is charged.</p>
          </div>
        </aside>
      </div>

      {stage !== 'form' && (
        <div className="fixed inset-0 z-[1500] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm">
          <div className="animate-fade-up w-full max-w-sm rounded-3xl bg-white p-8 text-center">
            {stage === 'approve' ? (
              <>
                <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"><Smartphone className="size-8 animate-pulse" /></div>
                <h3 className="mt-4 text-lg font-bold">Check your phone</h3>
                <p className="mt-1 text-sm text-muted">Approve the {money(total)} payment request sent to +267 {phone} with your PIN.</p>
              </>
            ) : (
              <>
                <div className="mx-auto size-12 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />
                <h3 className="mt-4 text-lg font-bold">Processing payment…</h3>
                <p className="mt-1 text-sm text-muted">Securing your booking with SafePay</p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
