import { Award, BadgeCheck, Banknote, Bell, Camera, CheckCircle2, ChevronRight, Heart, HelpCircle, Lock, LogOut, MapPin, RotateCcw, ShieldCheck, Smartphone, TrendingUp, Users, Wrench } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ProCard } from '../components/cards'
import { LocationButton } from '../components/Layout'
import { Avatar, CategoryIcon, Empty, btn } from '../components/ui'
import { categories, cities } from '../data/categories'
import credits from '../data/credits.json'
import { proById, pros } from '../data/pros'
import { money } from '../lib/format'
import { useStore } from '../lib/store'
import { Field, input } from './ProProfile'

export function Profile() {
  const { state, signIn, signOut, resetDemo, toast } = useStore()
  const [tab, setTab] = useState<'saved' | 'following'>('saved')
  if (!state.signedIn) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-3xl border border-line bg-white p-8 text-center">
          <h1 className="text-2xl font-extrabold">Welcome to FixIt</h1>
          <p className="mt-1 text-sm text-muted">Sign in to post jobs, chat with pros and pay safely.</p>
          <div className="mt-6 space-y-2">
            <button onClick={signIn} className={`${btn.primary} w-full`}><Smartphone className="size-4" /> Continue with phone number</button>
            <button onClick={signIn} className={`${btn.outline} w-full`}>Continue with Google</button>
            <button onClick={signIn} className={`${btn.outline} w-full`}>Continue with Facebook</button>
          </div>
          <p className="mt-4 text-xs text-muted">Demo: any option signs you in as Lorato.</p>
        </div>
      </div>
    )
  }
  const spent = state.bookings.reduce((n, b) => n + b.total, 0)
  const list = (tab === 'saved' ? state.savedPros : state.following).map((id) => proById[id]).filter(Boolean)
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="overflow-hidden rounded-3xl border border-line bg-white">
        <div className="h-28 bg-gradient-to-r from-brand-600 via-brand-500 to-accent-500" />
        <div className="px-6 pb-6">
          <div className="-mt-10 flex flex-wrap items-end gap-4">
            <Avatar name="Lorato Kgosi" size={88} className="ring-4 ring-white" />
            <div className="flex-1">
              <h1 className="text-2xl font-extrabold">Lorato Kgosi</h1>
              <p className="flex items-center gap-1 text-sm text-muted"><MapPin className="size-4" /> Phakalane, Gaborone · Member since 2023</p>
            </div>
            <LocationButton />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['Jobs posted', state.jobs.length],
              ['Bookings', state.bookings.length],
              ['Following', state.following.length],
              ['Spent via SafePay', money(spent)],
            ].map(([l, v]) => (
              <div key={l as string} className="rounded-2xl bg-slate-50 p-4">
                <div className="text-xl font-extrabold">{v}</div>
                <div className="text-xs text-muted">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_300px]">
        <div>
          <div className="mb-4 flex gap-1 rounded-2xl bg-slate-100 p-1">
            <button onClick={() => setTab('saved')} className={`flex-1 rounded-xl py-2 text-sm font-semibold ${tab === 'saved' ? 'bg-white shadow-sm' : 'text-muted'}`}>Saved pros ({state.savedPros.length})</button>
            <button onClick={() => setTab('following')} className={`flex-1 rounded-xl py-2 text-sm font-semibold ${tab === 'following' ? 'bg-white shadow-sm' : 'text-muted'}`}>Following ({state.following.length})</button>
          </div>
          {list.length ? (
            <div className="grid gap-4 sm:grid-cols-2">{list.map((p) => <ProCard key={p.id} pro={p} compactCard />)}</div>
          ) : (
            <Empty icon={<Heart />} title="Nothing saved yet" text="Tap the heart on any pro to save them for later." action={<Link to="/explore" className={btn.primary}>Explore pros</Link>} />
          )}
        </div>
        <aside className="space-y-2">
          {[
            { to: '/jobs', icon: Wrench, l: 'My jobs & bookings' },
            { to: '/messages', icon: Bell, l: 'Messages' },
            { to: '/how-it-works', icon: ShieldCheck, l: 'How SafePay works' },
            { to: '/become-a-pro', icon: Award, l: 'Become a pro' },
            { to: '/app', icon: Smartphone, l: 'Get the FixIt app' },
            { to: '/credits', icon: Camera, l: 'Photo credits' },
          ].map(({ to, icon: Icon, l }) => (
            <Link key={to} to={to} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4 text-sm font-semibold hover:bg-slate-50">
              <Icon className="size-5 text-brand-600" /> <span className="flex-1">{l}</span> <ChevronRight className="size-4 text-muted" />
            </Link>
          ))}
          <button
            onClick={() => {
              resetDemo()
              toast('Demo data reset')
            }}
            className="flex w-full items-center gap-3 rounded-2xl border border-line bg-white p-4 text-sm font-semibold hover:bg-slate-50"
          >
            <RotateCcw className="size-5 text-muted" /> Reset demo data
          </button>
          <button onClick={signOut} className="flex w-full items-center gap-3 rounded-2xl border border-line bg-white p-4 text-sm font-semibold text-red-600 hover:bg-red-50">
            <LogOut className="size-5" /> Sign out
          </button>
        </aside>
      </div>
    </div>
  )
}

export function BecomePro() {
  const [step, setStep] = useState(0)
  const [cats, setCats] = useState<string[]>([])
  const { toast } = useStore()
  return (
    <div>
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-accent-400">FixIt for Pros</span>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Grow your trade business with customers near you.</h1>
            <p className="mt-4 text-lg text-white/70">Show off your portfolio, collect reviews, send quotes from your phone and get paid on time, with no chasing.</p>
            <div className="mt-8 grid max-w-md grid-cols-3 gap-4">
              {[['P0', 'to join'], ['10%', 'fee per job'], ['48h', 'payout']].map(([n, l]) => (
                <div key={l}><div className="text-3xl font-extrabold text-accent-400">{n}</div><div className="text-sm text-white/60">{l}</div></div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {pros.slice(0, 9).map((p, i) => (
              <div key={p.id} className={`relative aspect-[3/4] overflow-hidden rounded-2xl ${i % 2 ? 'translate-y-4' : ''}`}>
                <img src={p.portfolio[1].image} alt="" className="size-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 bg-gradient-to-t from-black/80 p-2">
                  <Avatar src={p.avatar} name={p.name} size={22} />
                  <span className="truncate text-[11px] font-semibold">{p.name.split(' ')[0]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: Users, t: 'Customers come to you', d: 'Get job requests from people within your service radius.' },
            { i: Camera, t: 'Your work, showcased', d: 'A social-style profile with portfolio, stories and before/after posts.' },
            { i: Banknote, t: 'Guaranteed payment', d: 'Customers pay upfront into SafePay. Payouts to your bank, Orange Money or MyZaka.' },
            { i: TrendingUp, t: 'Build your reputation', d: 'Verified reviews and badges like Top Rated help you win better jobs.' },
          ].map(({ i: Icon, t, d }) => (
            <div key={t} className="rounded-3xl border border-line bg-white p-6">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"><Icon className="size-5" /></span>
              <h3 className="mt-4 font-bold">{t}</h3>
              <p className="mt-1 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>

        <div id="apply" className="mx-auto mt-14 max-w-2xl rounded-3xl border border-line bg-white p-6 sm:p-8">
          {step < 2 ? (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (step === 0 && !cats.length) return toast('Pick at least one trade', 'info')
                setStep(step + 1)
              }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-extrabold">{step === 0 ? 'Create your pro profile' : 'Verify your identity'}</h2>
              <p className="text-sm text-muted">Step {step + 1} of 2</p>
              {step === 0 ? (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Full name"><input required className={input} placeholder="e.g. Thato Molefi" /></Field>
                    <Field label="Mobile number"><input required className={input} placeholder="+267 7X XXX XXX" /></Field>
                    <Field label="Town">
                      <select className={input}>{cities.map((c) => <option key={c.id}>{c.name}</option>)}</select>
                    </Field>
                    <Field label="Years of experience"><input type="number" min={0} className={input} placeholder="5" /></Field>
                  </div>
                  <div>
                    <span className="mb-2 block text-sm font-semibold">Your trades</span>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((c) => (
                        <button type="button" key={c.id} onClick={() => setCats(cats.includes(c.id) ? cats.filter((x) => x !== c.id) : [...cats, c.id])} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold ${cats.includes(c.id) ? 'bg-ink text-white' : 'bg-slate-100'}`}>
                          <CategoryIcon id={c.id} className="size-4" /> {c.short}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <Field label="Omang / passport number"><input required className={input} placeholder="e.g. 123456789" /></Field>
                  <Field label="Upload Omang (front)" hint="Used for verification only, never shown publicly."><input type="file" accept="image/*" className={input} /></Field>
                  <Field label="Trade certificates (optional)" hint="BQA trade test, wireman licence, etc. Earns you the Certified badge."><input type="file" multiple className={input} /></Field>
                  <label className="flex items-start gap-2 text-sm"><input required type="checkbox" className="mt-1 accent-brand-600" /> I agree to the FixIt Pro terms and code of conduct.</label>
                </>
              )}
              <button className={`${btn.primary} w-full`}>{step === 0 ? 'Continue' : 'Submit for verification'}</button>
            </form>
          ) : (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto size-14 text-emerald-500" />
              <h2 className="mt-4 text-2xl font-extrabold">Application received!</h2>
              <p className="mt-2 text-muted">We'll verify your details within 24 hours and send you an SMS. Meanwhile, start preparing photos of your best work for your portfolio.</p>
              <Link to="/" className={`${btn.primary} mt-6`}>Back to home</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function HowItWorks() {
  const faqs = [
    ['When is my money released to the pro?', 'Only after you tap "Job done: release payment". If you don’t respond within 72 hours of the scheduled completion, we remind you twice before auto-releasing.'],
    ['What if the pro doesn’t show up?', 'You get a full refund to your original payment method, usually within 2 working days.'],
    ['What if I’m not happy with the work?', 'Tap "Report a problem". Payment stays frozen while our team mediates. Most issues are resolved by the pro returning to fix it.'],
    ['Which payment methods can I use?', 'Visa and Mastercard debit or credit cards, Orange Money, MyZaka, Smega and bank transfer (EFT).'],
    ['How are pros verified?', 'Every pro uploads their Omang and a selfie. Trade certificates (BQA, wireman licences) are checked against the issuer before a Certified badge is shown.'],
    ['What does FixIt cost?', 'Posting jobs and getting quotes is free. A 5% SafePay fee is added at checkout to cover payment protection and support.'],
  ]
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600"><ShieldCheck className="size-7" /></span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">SafePay: pay with confidence</h1>
        <p className="mx-auto mt-3 max-w-xl text-muted">Your money is held securely and only released to the pro when you confirm the job is done.</p>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-4">
        {[
          { i: Lock, t: 'You pay FixIt', d: 'Card or mobile money at booking' },
          { i: ShieldCheck, t: 'We hold it', d: 'Funds sit safely in trust' },
          { i: Wrench, t: 'Pro does the job', d: 'Chat & track progress' },
          { i: BadgeCheck, t: 'You release it', d: 'Pro is paid within 48h' },
        ].map(({ i: Icon, t, d }, k) => (
          <div key={t} className="relative rounded-3xl border border-line bg-white p-5 text-center">
            <span className="absolute -top-3 left-1/2 flex size-6 -translate-x-1/2 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">{k + 1}</span>
            <Icon className="mx-auto size-7 text-brand-600" />
            <h3 className="mt-3 font-bold">{t}</h3>
            <p className="mt-1 text-sm text-muted">{d}</p>
          </div>
        ))}
      </div>
      <h2 className="mb-4 mt-14 text-2xl font-extrabold">Questions</h2>
      <div className="space-y-2">
        {faqs.map(([q, a]) => (
          <details key={q} className="group rounded-2xl border border-line bg-white p-5">
            <summary className="flex cursor-pointer list-none items-center gap-3 font-semibold">
              <HelpCircle className="size-5 shrink-0 text-brand-600" /> <span className="flex-1">{q}</span>
              <ChevronRight className="size-4 transition group-open:rotate-90" />
            </summary>
            <p className="mt-3 pl-8 text-sm leading-relaxed text-muted">{a}</p>
          </details>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link to="/post-job" className={btn.primary}>Post your first job</Link>
      </div>
    </div>
  )
}

export function Credits() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-extrabold tracking-tight">Photo credits</h1>
      <p className="mt-2 text-muted">
        FixIt's demo uses openly licensed photos found via Openverse. All people, businesses, prices and reviews on this site are fictional sample data. Profile portraits are placeholder images from randomuser.me. Replace all of them with real, consented photos before launch.
      </p>
      <ul className="mt-8 divide-y divide-line rounded-3xl border border-line bg-white">
        {credits.map((c) => (
          <li key={c.file} className="flex items-center gap-4 p-4">
            <img src={c.file} alt="" loading="lazy" className="size-16 shrink-0 rounded-xl object-cover" />
            <div className="min-w-0 text-sm">
              <div className="truncate font-semibold">{c.title || 'Untitled'}</div>
              <div className="text-muted">
                by {c.creator || 'Unknown'} · {c.license} ·{' '}
                <a href={c.source} target="_blank" rel="noreferrer" className="text-brand-600 hover:underline">source</a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <div className="text-7xl font-extrabold text-brand-600">404</div>
      <h1 className="mt-3 text-2xl font-bold">This page needs a handyman</h1>
      <p className="mt-2 text-muted">We couldn't find what you were looking for.</p>
      <Link to="/" className={`${btn.primary} mt-6`}>Go home</Link>
    </div>
  )
}

