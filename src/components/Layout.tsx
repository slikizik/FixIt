import { Bell, Briefcase, ChevronDown, Compass, House, LocateFixed, MapPin, MessageCircle, Newspaper, Plus, Search, User, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { categories, cities, cityById } from '../data/categories'
import { hasTheApp, isAndroid, isIOS } from '../lib/platform'
import { useStore } from '../lib/store'
import { Avatar, Logo, Modal, Toasts, btn } from './ui'

export function LocationButton({ dark = false }: { dark?: boolean }) {
  const { state, setCity, setCoords, toast } = useStore()
  const [open, setOpen] = useState(false)
  const [locating, setLocating] = useState(false)
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold transition ${dark ? 'bg-white/15 text-white hover:bg-white/25' : 'bg-slate-100 hover:bg-slate-200'}`}
      >
        <MapPin className="size-4" />
        <span className="max-w-[120px] truncate">{state.coords ? `Near ${cityById[state.cityId].name}` : cityById[state.cityId].name}</span>
        <ChevronDown className="size-4 opacity-60" />
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="Where do you need help?">
        <button
          className={`${btn.primary} mb-4 w-full`}
          disabled={locating}
          onClick={() => {
            if (!navigator.geolocation) return toast('Location not available on this device', 'info')
            setLocating(true)
            navigator.geolocation.getCurrentPosition(
              (p) => {
                setCoords({ lat: p.coords.latitude, lng: p.coords.longitude })
                setLocating(false)
                setOpen(false)
                toast('Showing pros near your location')
              },
              () => {
                setLocating(false)
                toast('Could not get your location — pick a town instead', 'info')
              },
              { timeout: 8000 },
            )
          }}
        >
          <LocateFixed className="size-4" /> {locating ? 'Finding you…' : 'Use my current location'}
        </button>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Or choose a town</p>
        <div className="grid grid-cols-2 gap-2">
          {cities.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setCity(c.id)
                setOpen(false)
              }}
              className={`rounded-xl border px-3 py-2.5 text-left text-sm font-medium transition ${state.cityId === c.id && !state.coords ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-line hover:border-ink/30'}`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </Modal>
    </>
  )
}

function HeaderSearch() {
  const nav = useNavigate()
  const [q, setQ] = useState('')
  return (
    <form
      className="relative hidden w-full max-w-md md:block"
      onSubmit={(e) => {
        e.preventDefault()
        nav(`/explore?q=${encodeURIComponent(q)}`)
      }}
    >
      <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Try “geyser”, “burglar bars”, “solar”…"
        list="cat-suggest"
        className="w-full rounded-full border border-line bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100"
      />
      <datalist id="cat-suggest">
        {categories.map((c) => (
          <option key={c.id} value={c.short} />
        ))}
      </datalist>
    </form>
  )
}

const tabs = [
  { to: '/', label: 'Home', icon: House, end: true },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/feed', label: 'Feed', icon: Newspaper },
  { to: '/jobs', label: 'My Jobs', icon: Briefcase },
  { to: '/messages', label: 'Inbox', icon: MessageCircle },
]

export default function Layout() {
  const { state } = useStore()
  const loc = useLocation()
  const unread = state.conversations.reduce((n, c) => n + c.unread, 0)
  const pendingQuotes = state.quotes.filter((q) => q.status === 'pending' && state.jobs.find((j) => j.id === q.jobId)?.status === 'open').length
  const isChat = /^\/messages\/.+/.test(loc.pathname)
  const isInbox = loc.pathname.startsWith('/messages')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [loc.pathname])

  return (
    <div className="min-h-dvh">
      <Toasts />
      <header className="sticky top-0 z-[500] border-b border-line bg-white/90 pt-[env(safe-area-inset-top)] backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 lg:gap-6">
          <Link to="/" aria-label="FixIt home">
            <Logo />
          </Link>
          <div className="hidden sm:block">
            <LocationButton />
          </div>
          <HeaderSearch />
          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {tabs.slice(1).map((t) => (
              <NavLink key={t.to} to={t.to} className={({ isActive }) => `relative rounded-full px-3.5 py-2 text-sm font-semibold transition ${isActive ? 'bg-brand-50 text-brand-700' : 'text-ink hover:bg-slate-100'}`}>
                {t.label}
                {t.to === '/messages' && unread > 0 && <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">{unread}</span>}
                {t.to === '/jobs' && pendingQuotes > 0 && <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-accent-500 text-[10px] text-ink">{pendingQuotes}</span>}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <Link to="/post-job" className={`${btn.primary} !py-2.5 max-sm:!hidden`}>
              <Plus className="size-4" /> Post a job
            </Link>
            <Link to="/jobs" className="relative rounded-full p-2 hover:bg-slate-100 lg:hidden" aria-label="Notifications">
              <Bell className="size-5" />
              {pendingQuotes + unread > 0 && <span className="absolute right-1 top-1 size-2.5 rounded-full bg-red-500 ring-2 ring-white" />}
            </Link>
            <Link to="/profile" aria-label="My profile" className="rounded-full ring-brand-200 transition hover:ring-4">
              {state.signedIn ? <Avatar name="Lorato Kgosi" size={36} /> : <span className="flex size-9 items-center justify-center rounded-full bg-slate-100"><User className="size-5" /></span>}
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-2 border-t border-line px-4 py-2 sm:hidden">
          <LocationButton />
          <Link to="/explore" className="flex flex-1 items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm text-muted">
            <Search className="size-4" /> Search services
          </Link>
        </div>
      </header>

      <main className={isInbox ? '' : 'pb-24 lg:pb-0'}>
        {loc.pathname === '/' && <AppBanner />}
        <Outlet />
      </main>

      {!isInbox && <Footer />}

      {/* Mobile app-style tab bar */}
      {!isChat && (
        <nav className="safe-bottom fixed inset-x-0 bottom-0 z-[500] border-t border-line bg-white/95 backdrop-blur-lg lg:hidden">
          <div className="mx-auto grid max-w-lg grid-cols-5">
            {tabs.slice(0, 2).map((t) => (
              <TabLink key={t.to} {...t} />
            ))}
            <Link to="/post-job" className="flex flex-col items-center justify-center" aria-label="Post a job">
              <span className="-mt-5 flex size-14 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
                <Plus className="size-7" />
              </span>
            </Link>
            {tabs.slice(2, 3).map((t) => (
              <TabLink key={t.to} {...t} />
            ))}
            <TabLink to="/messages" label="Inbox" icon={MessageCircle} badge={unread} />
          </div>
        </nav>
      )}
    </div>
  )
}

const BANNER_KEY = 'fixit.appBanner.dismissed'

function AppBanner() {
  const [show, setShow] = useState(() => {
    if (!(isIOS || isAndroid) || hasTheApp()) return false
    try {
      return !localStorage.getItem(BANNER_KEY)
    } catch {
      return true
    }
  })
  if (!show) return null
  const close = () => {
    setShow(false)
    try {
      localStorage.setItem(BANNER_KEY, '1')
    } catch {
      /* private mode */
    }
  }
  return (
    <div className="mx-auto max-w-7xl px-4 pt-3">
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-sm">
        <img src="/apple-touch-icon.png" alt="" className="size-10 rounded-xl" />
        <div className="min-w-0 flex-1">
          <div className="text-sm font-bold">Get the FixIt app</div>
          <div className="truncate text-xs text-muted">Free · {isIOS ? 'Add it to your Home Screen' : 'Install in under a minute'}</div>
        </div>
        <Link to="/app" onClick={close} className="rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white">Get</Link>
        <button onClick={close} aria-label="Dismiss" className="rounded-full p-1.5 text-muted hover:bg-slate-100"><X className="size-4" /></button>
      </div>
    </div>
  )
}

function TabLink({ to, label, icon: Icon, end, badge }: { to: string; label: string; icon: typeof House; end?: boolean; badge?: number }) {
  return (
    <NavLink to={to} end={end} className={({ isActive }) => `relative flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold ${isActive ? 'text-brand-600' : 'text-muted'}`}>
      <Icon className="size-6" />
      {label}
      {!!badge && <span className="absolute right-[22%] top-1.5 flex size-4 items-center justify-center rounded-full bg-red-500 text-[9px] text-white">{badge}</span>}
    </NavLink>
  )
}

function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted">Botswana's community of trusted handymen and handywomen. Real portfolios, honest reviews, upfront quotes and safe payments, from Gaborone to Kasane.</p>
          <p className="mt-4 text-xs text-muted">Payments: Visa · Mastercard · Orange Money · MyZaka · Smega</p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">For customers</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link to="/explore" className="hover:text-ink">Find a pro</Link></li>
            <li><Link to="/post-job" className="hover:text-ink">Post a job & get quotes</Link></li>
            <li><Link to="/feed" className="hover:text-ink">Community feed</Link></li>
            <li><Link to="/how-it-works" className="hover:text-ink">How SafePay works</Link></li>
            <li><Link to="/app" className="hover:text-ink">Get the app</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">For pros</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link to="/become-a-pro" className="hover:text-ink">Join as a pro</Link></li>
            <li><Link to="/become-a-pro" className="hover:text-ink">Verification & badges</Link></li>
            <li><Link to="/become-a-pro" className="hover:text-ink">Pricing for pros</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">Popular towns</h4>
          <ul className="space-y-2 text-sm text-muted">
            {['gaborone', 'francistown', 'maun', 'palapye', 'kasane'].map((id) => (
              <li key={id}><Link to={`/explore?city=${id}`} className="hover:text-ink">Handymen in {cityById[id].name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs text-muted">
          <span>© {new Date().getFullYear()} FixIt Botswana. Demo build: all people, prices and reviews are sample data.</span>
          <Link to="/credits" className="hover:text-ink">Photo credits</Link>
        </div>
      </div>
    </footer>
  )
}
