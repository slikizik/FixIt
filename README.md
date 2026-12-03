# FixIt: trusted local pros, near you

FixIt is a marketplace and social app for finding competent handymen and handywomen in Botswana. Customers can browse pros by trade and distance, see real portfolios and reviews, get itemised quotes, chat, and pay safely online through **SafePay** (escrow: the pro is paid only after the customer confirms the job is done).

> **Status: demo / prototype.** All people, prices, reviews and payments are sample data stored in the browser. No real money moves.

## Features

- **Home**: search, trades, live "stories" from pros, nearby pros, fixed-price services, community highlights.
- **Explore**: filter by trade, distance, availability, top rated, insured, and women-owned businesses. List or **map** view (OpenStreetMap). Set your location by GPS or by picking a town.
- **Pro profiles**: social-style profile with followers, portfolio (including before/after sliders), services, reviews with photos and replies, qualifications, and service area.
- **Services (gigs)**: Basic / Standard / Premium packages with a comparison table.
- **Post a job**: a 4-step wizard. Nearby pros respond with itemised quotes (simulated live in the demo).
- **Quote comparison**: accept a quote and pay.
- **Checkout**: Card, Orange Money, MyZaka, Smega and EFT (simulated), with a 5% SafePay fee.
- **Booking tracker**: release payment and leave a review.
- **Inbox**: chat with pros, send photos, and see quote cards inside the conversation.
- **Community feed**: posts, likes, comments, follows, pro tips and customer job requests.
- **Pro sign-up**: onboarding with ID and certificate verification.

## Tech

React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Leaflet and lucide icons. The output is a static site: `npm run build` produces `dist/`. An `.htaccess` file is included so deep links work on Apache (IONOS).

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

Sample data lives in `src/data/`. Demo state (jobs, bookings, likes and so on) is stored in `localStorage`. Use **Profile → Reset demo data** to start over.

## Deploying to IONOS (auto-deploy from GitHub)

The site deploys to IONOS Standard Webhosting over SFTP using GitHub Actions (`.github/workflows/deploy.yml`). Every push to `main` builds the site and uploads `dist/` to the webspace. You can also run it by hand: **Actions → Deploy to IONOS → Run workflow**.

Setup, in the repo under **Settings → Secrets and variables → Actions**:

| Name | Type | Value |
|---|---|---|
| `SFTP_HOST` | Secret | IONOS SFTP server, e.g. `access-5012345678.webspace-host.com` |
| `SFTP_USER` | Secret | SFTP username from IONOS (Hosting → SFTP & SSH) |
| `SFTP_PASSWORD` | Secret | That SFTP user's password |
| `SFTP_REMOTE_DIR` | Variable (optional) | Folder to deploy into, relative to the SFTP user's login folder. Defaults to `.`, the login folder itself (the FixIt SFTP user logs straight into `fixitv1`) |
| `SFTP_PORT` | Variable (optional) | Defaults to `22` |

Safety checks on every deploy:

- It only deploys into a folder that is empty or already holds a FixIt build. A folder with anything else in it (for example the webspace root with other sites' folders) is refused, and the run fails.
- It writes `/version.json` with the commit, then reads it back from the server. If it doesn't match, the run fails, so a green run means the site was really updated.
- It only adds and overwrites files. Old script bundles are deleted only inside the site's own `assets/` folder.

**Versions are themes, not releases.** All updates go to `fixitv1` until the owner explicitly decides to switch to another theme folder. Nothing switches automatically. To set up another theme (`fixitv2`, …): create the folder in IONOS, point a subdomain at it, and either create an SFTP user for that folder (and update the `SFTP_*` secrets) or, with an SFTP user that can see both folders, set `SFTP_REMOTE_DIR` to `fixitv2`.

## Mobile apps

Users get both apps from the **Get the app** page at `/app`. It detects the device, and on a computer it shows a QR code.

**Android.** A native app built with Capacitor (`android/`, `capacitor.config.ts`). It opens the live website, so every website deploy shows up in the app straight away with nothing to reinstall. With no internet it shows `mobile/www/offline.html`. `.github/workflows/android.yml` builds a signed APK and publishes it to `/downloads/FixIt.apk`. That workflow only runs when the app shell changes (icon, name, permissions, plugins), or by hand from the Actions tab. Signing uses the repository secrets `ANDROID_KEYSTORE_BASE64` and `ANDROID_KEYSTORE_PASSWORD`. **Keep a safe copy of the keystore.** Updates install over an existing app only if they are signed with the same key.

**iPhone and iPad.** Installed from Safari with **Share → Add to Home Screen**. It opens full screen with the FixIt icon and needs no App Store or Apple account. A file-based iPhone app (.ipa) can't be installed outside the App Store without Apple's signing. TestFlight or the App Store needs an Apple Developer account (US$99/year) and a Mac build, and the Capacitor project can add iOS when that time comes.

Icons and splash screens are generated from `assets/` with `npx @capacitor/assets generate --android`.

## Before a real launch

- Replace the sample photos (Openverse CC images and randomuser.me portraits) with real, consented photos. The credits are listed at `/credits`.
- Add a backend for accounts, jobs, chat and payments, and a payment provider that works in Botswana (for example DPO Pay, or Orange Money / MyZaka merchant APIs).
- Mobile apps: publish to Google Play and the App Store. Bundle the web build inside the app instead of loading the live site (Apple requires more than a website wrapper), and add push notifications.
