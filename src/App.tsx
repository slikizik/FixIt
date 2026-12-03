import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { StoreProvider } from './lib/store'
import Home from './pages/Home'

const Explore = lazy(() => import('./pages/Explore'))
const Feed = lazy(() => import('./pages/Feed'))
const ProProfile = lazy(() => import('./pages/ProProfile'))
const GigDetail = lazy(() => import('./pages/GigDetail'))
const Checkout = lazy(() => import('./pages/Checkout'))
const PostJob = lazy(() => import('./pages/PostJob'))
const Messages = lazy(() => import('./pages/Messages'))
const Jobs = lazy(() => import('./pages/Jobs').then((m) => ({ default: m.Jobs })))
const JobDetail = lazy(() => import('./pages/Jobs').then((m) => ({ default: m.JobDetail })))
const BookingPage = lazy(() => import('./pages/Jobs').then((m) => ({ default: m.BookingPage })))
const Profile = lazy(() => import('./pages/Misc').then((m) => ({ default: m.Profile })))
const BecomePro = lazy(() => import('./pages/Misc').then((m) => ({ default: m.BecomePro })))
const HowItWorks = lazy(() => import('./pages/Misc').then((m) => ({ default: m.HowItWorks })))
const Credits = lazy(() => import('./pages/Misc').then((m) => ({ default: m.Credits })))
const GetApp = lazy(() => import('./pages/GetApp'))
const NotFound = lazy(() => import('./pages/Misc').then((m) => ({ default: m.NotFound })))

const Loading = () => (
  <div className="flex min-h-[50vh] items-center justify-center">
    <div className="size-10 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />
  </div>
)

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="explore" element={<Explore />} />
              <Route path="feed" element={<Feed />} />
              <Route path="pro/:id" element={<ProProfile />} />
              <Route path="service/:id" element={<GigDetail />} />
              <Route path="checkout" element={<Checkout />} />
              <Route path="post-job" element={<PostJob />} />
              <Route path="jobs" element={<Jobs />} />
              <Route path="jobs/:id" element={<JobDetail />} />
              <Route path="booking/:id" element={<BookingPage />} />
              <Route path="messages" element={<Messages />} />
              <Route path="messages/:proId" element={<Messages />} />
              <Route path="profile" element={<Profile />} />
              <Route path="become-a-pro" element={<BecomePro />} />
              <Route path="how-it-works" element={<HowItWorks />} />
              <Route path="credits" element={<Credits />} />
              <Route path="app" element={<GetApp />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </StoreProvider>
  )
}
