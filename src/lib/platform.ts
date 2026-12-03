// Device detection for the "Get the app" flows

type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

const ua = typeof navigator === 'undefined' ? '' : navigator.userAgent

/** Running inside the FixIt Android app (Capacitor adds this to the user agent) */
export const isInApp = /FixItApp/.test(ua)
export const isIOS = /iPad|iPhone|iPod/.test(ua) || (typeof navigator !== 'undefined' && navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
export const isAndroid = /Android/i.test(ua)
/** Safari itself (other iOS browsers hide "Add to Home Screen" in different places) */
export const isIOSSafari = isIOS && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA|FBAN|FBAV|Instagram/.test(ua)

/** Opened from the home screen as an installed web app */
export function isStandalone() {
  if (typeof window === 'undefined') return false
  return window.matchMedia?.('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true
}

export const hasTheApp = () => isInApp || isStandalone()

// Android/desktop Chrome lets us trigger the install prompt ourselves
let deferred: InstallPromptEvent | null = null
const listeners = new Set<() => void>()
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferred = e as InstallPromptEvent
    listeners.forEach((l) => l())
  })
  window.addEventListener('appinstalled', () => {
    deferred = null
    listeners.forEach((l) => l())
  })
}
export const canPromptInstall = () => !!deferred
export function onInstallPromptChange(fn: () => void) {
  listeners.add(fn)
  return () => void listeners.delete(fn)
}
export async function promptInstall() {
  if (!deferred) return false
  await deferred.prompt()
  const { outcome } = await deferred.userChoice
  deferred = null
  listeners.forEach((l) => l())
  return outcome === 'accepted'
}

export const APP_PAGE_URL = 'https://fixit.transvantage.net/app'
export const APK_URL = '/downloads/FixIt.apk'
export type ApkInfo = { versionName: string; sizeBytes: number; builtAt: string; commit: string }
export async function fetchApkInfo(): Promise<ApkInfo | null> {
  try {
    const r = await fetch('/downloads/android.json', { cache: 'no-store' })
    if (!r.ok) return null
    const j = await r.json()
    return j && j.versionName ? j : null
  } catch {
    return null
  }
}
