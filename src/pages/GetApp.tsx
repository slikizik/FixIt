import { CircleCheck, Copy, Download, EllipsisVertical, QrCode, RefreshCw, Share, ShieldCheck, Smartphone, SquarePlus, Wifi } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { btn } from '../components/ui'
import { useStore } from '../lib/store'
import {
  APK_URL,
  APP_PAGE_URL,
  canPromptInstall,
  fetchApkInfo,
  hasTheApp,
  isAndroid,
  isIOS,
  isIOSSafari,
  isInApp,
  onInstallPromptChange,
  promptInstall,
  type ApkInfo,
} from '../lib/platform'

type Tab = 'android' | 'iphone'

export default function GetApp() {
  const [tab, setTab] = useState<Tab>(isIOS ? 'iphone' : 'android')
  const [apk, setApk] = useState<ApkInfo | null | undefined>(undefined)
  const [canInstall, setCanInstall] = useState(canPromptInstall())
  const mobile = isIOS || isAndroid

  useEffect(() => {
    fetchApkInfo().then(setApk)
    return onInstallPromptChange(() => setCanInstall(canPromptInstall()))
  }, [])

  if (hasTheApp()) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <CircleCheck className="mx-auto size-14 text-emerald-500" />
        <h1 className="mt-4 text-2xl font-extrabold">You're using the FixIt app</h1>
        <p className="mt-2 text-sm text-muted">{isInApp ? 'This is the Android app. It updates itself whenever the website does, so there is nothing to reinstall.' : 'FixIt is on your home screen and updates itself automatically.'}</p>
        <Link to="/" className={`${btn.primary} mt-6`}>Back to FixIt</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 px-6 py-10 text-white sm:px-10">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold"><Smartphone className="size-4" /> Android & iPhone</span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">FixIt in your pocket</h1>
            <p className="mt-3 max-w-lg text-white/80">Get quotes, chat with pros and track your bookings from your home screen. Free, no app store account needed, and it updates itself.</p>
            <ul className="mt-5 grid gap-2 text-sm text-white/90 sm:grid-cols-2">
              {['Opens full screen like any app', 'Always the latest version', 'Uses your location to find pros', 'Takes less than a minute'].map((t) => (
                <li key={t} className="flex items-center gap-2"><CircleCheck className="size-4 text-accent-400" /> {t}</li>
              ))}
            </ul>
          </div>
          {!mobile && <QrCard />}
        </div>
      </section>

      <div className="mt-8 flex justify-center">
        <div className="inline-flex rounded-full bg-slate-100 p-1">
          {(
            [
              ['android', 'Android'],
              ['iphone', 'iPhone & iPad'],
            ] as [Tab, string][]
          ).map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`rounded-full px-5 py-2 text-sm font-semibold transition ${tab === k ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink'}`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-2xl">
        {tab === 'android' ? <AndroidSteps apk={apk} canInstall={canInstall} /> : <IphoneSteps />}
      </div>

      <section className="mx-auto mt-12 max-w-2xl space-y-3">
        <h2 className="text-lg font-bold">Questions</h2>
        <Faq q="Why isn't FixIt on Google Play or the App Store yet?">
          FixIt is in its demo stage. We'll publish to both stores at launch. Until then you can install it directly from this page. It's the same app.
        </Faq>
        <Faq q="Is it safe?">
          Yes. The Android app is signed by FixIt and only opens fixit.transvantage.net. On iPhone, the home-screen app is run by Safari itself, with all of Apple's usual protections.
        </Faq>
        <Faq q="Do I need to update it?">
          No. Both versions load the latest FixIt every time you open them.
        </Faq>
      </section>
    </div>
  )
}

function AndroidSteps({ apk, canInstall }: { apk: ApkInfo | null | undefined; canInstall: boolean }) {
  const { toast } = useStore()
  return (
    <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
      <div className="flex items-center gap-4">
        <AppIcon />
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-extrabold">FixIt for Android</h2>
          <p className="text-sm text-muted">
            {apk ? `Version ${apk.versionName} · ${(apk.sizeBytes / 1024 / 1024).toFixed(1)} MB · Android 7 or newer` : apk === null ? 'The Android download is being prepared' : 'Checking the latest version…'}
          </p>
        </div>
      </div>

      {apk ? (
        <a href={APK_URL} download="FixIt.apk" className={`${btn.primary} mt-6 w-full !py-4 text-base`}>
          <Download className="size-5" /> Download the app
        </a>
      ) : (
        <button disabled className={`${btn.primary} mt-6 w-full !py-4 text-base`}>
          <Download className="size-5" /> {apk === null ? 'Coming soon' : 'Loading…'}
        </button>
      )}

      <ol className="mt-6 space-y-4">
        <Step n={1} title="Download the app">Tap the button above. Your phone may warn that this kind of file can be harmful. Tap <b>Download anyway</b>.</Step>
        <Step n={2} title="Open the file">Tap <b>Open</b> when the download finishes, or find <b>FixIt.apk</b> in your notifications or the Downloads folder.</Step>
        <Step n={3} title="Allow the install">The first time, Android asks you to allow installs from your browser. Tap <b>Settings</b>, turn on <b>Allow from this source</b>, then go back.</Step>
        <Step n={4} title="Tap Install">If Play Protect says the app is unrecognised, tap <b>More details → Install anyway</b>. That's because FixIt isn't on Google Play yet.</Step>
      </ol>

      {canInstall && (
        <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm">
          <p className="font-semibold">Prefer not to download a file?</p>
          <p className="mt-1 text-muted">Add the lightweight web version to your home screen instead.</p>
          <button
            onClick={async () => {
              if (await promptInstall()) toast('FixIt added to your home screen')
            }}
            className={`${btn.outline} mt-3 w-full`}
          >
            <SquarePlus className="size-4" /> Add to home screen
          </button>
        </div>
      )}
      {!isAndroid && <p className="mt-6 text-center text-xs text-muted">On a computer? Scan the QR code above with your Android phone to download it there.</p>}
    </div>
  )
}

function IphoneSteps() {
  const { toast } = useStore()
  return (
    <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
      <div className="flex items-center gap-4">
        <AppIcon />
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-extrabold">FixIt for iPhone & iPad</h2>
          <p className="text-sm text-muted">Add it to your Home Screen from Safari. No App Store or Apple ID needed.</p>
        </div>
      </div>

      {isIOS && !isIOSSafari && (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm">
          <p className="font-semibold">Open this page in Safari first</p>
          <p className="mt-1 text-amber-900/80">Copy the link, open Safari and paste it in the address bar.</p>
          <button
            onClick={() => {
              navigator.clipboard?.writeText(APP_PAGE_URL).then(() => toast('Link copied'), () => toast(APP_PAGE_URL, 'info'))
            }}
            className={`${btn.outline} mt-3 w-full`}
          >
            <Copy className="size-4" /> Copy link
          </button>
        </div>
      )}

      <ol className="mt-6 space-y-4">
        <Step n={1} title="Open FixIt in Safari">Go to <b>fixit.transvantage.net</b> in Safari.</Step>
        <Step n={2} title={<>Tap the Share button <Share className="inline size-4 align-[-2px] text-brand-600" /></>}>
          It's the square with an arrow at the bottom of the screen (at the top on iPad). On newer iPhones you may need to tap <EllipsisVertical className="inline size-4 align-[-2px]" /> <b>More</b> first.
        </Step>
        <Step n={3} title={<>Choose “Add to Home Screen” <SquarePlus className="inline size-4 align-[-2px] text-brand-600" /></>}>Scroll down the list if you don't see it straight away.</Step>
        <Step n={4} title="Tap Add">The FixIt icon appears on your Home Screen. Open it to use FixIt full screen, just like an app.</Step>
      </ol>

      <div className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
        {[
          [ShieldCheck, 'No App Store needed', 'Nothing to sign up for'],
          [RefreshCw, 'Always up to date', 'Updates by itself'],
          [Wifi, 'Light on data', 'Photos are saved on your phone'],
        ].map(([Icon, t, d]) => {
          const I = Icon as typeof ShieldCheck
          return (
            <div key={t as string} className="rounded-2xl bg-slate-50 p-3">
              <I className="size-5 text-brand-600" />
              <div className="mt-2 font-semibold">{t as string}</div>
              <div className="text-xs text-muted">{d as string}</div>
            </div>
          )
        })}
      </div>
      {!isIOS && <p className="mt-6 text-center text-xs text-muted">On a computer? Scan the QR code above with your iPhone camera to open FixIt in Safari.</p>}
    </div>
  )
}

function Step({ n, title, children }: { n: number; title: ReactNode; children: ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">{n}</span>
      <div className="pt-1">
        <div className="font-semibold">{title}</div>
        <p className="mt-0.5 text-sm text-muted">{children}</p>
      </div>
    </li>
  )
}

function AppIcon() {
  return <img src="/apple-touch-icon.png" alt="FixIt app icon" className="size-16 shrink-0 rounded-2xl shadow-sm" />
}

function QrCard() {
  const [src, setSrc] = useState('')
  useEffect(() => {
    import('qrcode').then((q) => q.toDataURL(APP_PAGE_URL, { margin: 1, width: 360, color: { dark: '#0f172a', light: '#ffffff' } })).then(setSrc)
  }, [])
  return (
    <div className="hidden rounded-2xl bg-white p-4 text-center text-ink md:block">
      {src ? <img src={src} alt="QR code linking to the FixIt app page" className="size-40" /> : <div className="size-40 animate-pulse rounded-xl bg-slate-100" />}
      <p className="mt-2 flex items-center justify-center gap-1.5 text-xs font-semibold text-muted"><QrCode className="size-4" /> Scan with your phone</p>
    </div>
  )
}

function Faq({ q, children }: { q: string; children: ReactNode }) {
  return (
    <details className="group rounded-2xl border border-line bg-white p-4 [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold">
        {q}
        <span className="text-xl leading-none text-muted transition group-open:rotate-45">+</span>
      </summary>
      <p className="mt-2 text-sm text-muted">{children}</p>
    </details>
  )
}
