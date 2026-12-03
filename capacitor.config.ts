import type { CapacitorConfig } from '@capacitor/cli'

// The Android app is a native shell around the live website, so every website
// deploy shows up in the app straight away (no reinstall needed).
// mobile/www only holds the offline page shown when there is no internet.
const config: CapacitorConfig = {
  appId: 'net.transvantage.fixit',
  appName: 'FixIt',
  webDir: 'mobile/www',
  appendUserAgent: 'FixItApp/1.0',
  backgroundColor: '#ffffff',
  server: {
    url: 'https://fixit.transvantage.net',
    errorPath: 'offline.html',
  },
  android: {
    allowMixedContent: false,
  },
  plugins: {
    SystemBars: {
      insetsHandling: 'css',
      initialViewportFitValueHint: 'cover',
      style: 'LIGHT',
    },
  },
}

export default config
