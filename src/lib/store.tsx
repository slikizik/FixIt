import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { cityById } from '../data/categories'
import { gigs } from '../data/gigs'
import { pros, proById } from '../data/pros'
import { seedBookings, seedConversations, seedJobs, seedQuotes } from '../data/seed'
import type { Booking, Comment, Conversation, Job, PaymentMethod, Post, Quote, Review } from '../data/types'
import { distanceKm, SERVICE_FEE_RATE } from './format'

interface State {
  cityId: string
  coords: { lat: number; lng: number } | null
  jobs: Job[]
  quotes: Quote[]
  bookings: Booking[]
  conversations: Conversation[]
  likedPosts: string[]
  savedPros: string[]
  following: string[]
  extraComments: Record<string, Comment[]>
  myPosts: Post[]
  myReviews: Review[]
  signedIn: boolean
}

const KEY = 'fixit-demo-v1'

const initial = (): State => ({
  cityId: 'gaborone',
  coords: null,
  jobs: seedJobs,
  quotes: seedQuotes,
  bookings: seedBookings,
  conversations: seedConversations,
  likedPosts: ['p2', 'p14'],
  savedPros: ['neo-sebina', 'lesedi-mothibi', 'kabelo-tau'],
  following: ['neo-sebina', 'lesedi-mothibi', 'onalenna-seretse', 'kagiso-molefe', 'gaone-modise', 'tshepo-dintwe'],
  extraComments: {},
  myPosts: [],
  myReviews: [],
  signedIn: true,
})

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...initial(), ...JSON.parse(raw) }
  } catch {
    /* storage unavailable: run from defaults */
  }
  return initial()
}

export interface Toast {
  id: number
  text: string
  tone?: 'success' | 'info'
}

export interface CheckoutDraft {
  proId: string
  title: string
  amount: number
  jobId?: string
  quoteId?: string
  gigId?: string
  packageTier?: Booking['packageTier']
}

const uid = () => Math.random().toString(36).slice(2, 9)

function useStoreValue() {
  const [s, setS] = useState<State>(load)
  const [toasts, setToasts] = useState<Toast[]>([])
  const timers = useRef<number[]>([])

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s))
    } catch {
      /* ignore */
    }
  }, [s])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const toast = useCallback((text: string, tone: Toast['tone'] = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, text, tone }])
    timers.current.push(window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200))
  }, [])

  const origin = useMemo(() => s.coords ?? cityById[s.cityId] ?? cityById.gaborone, [s.coords, s.cityId])
  const distanceTo = useCallback((p: { lat: number; lng: number }) => distanceKm(origin, p), [origin])

  const toggle = (key: 'likedPosts' | 'savedPros' | 'following', id: string) =>
    setS((st) => ({ ...st, [key]: st[key].includes(id) ? st[key].filter((x) => x !== id) : [...st[key], id] }))

  const actions = {
    setCity: (cityId: string) => setS((st) => ({ ...st, cityId, coords: null })),
    setCoords: (coords: { lat: number; lng: number }) => {
      // snap the label to the nearest town
      const nearest = Object.values(cityById).sort((a, b) => distanceKm(coords, a) - distanceKm(coords, b))[0]
      setS((st) => ({ ...st, coords, cityId: nearest.id }))
    },
    toggleLike: (id: string) => toggle('likedPosts', id),
    toggleSave: (id: string) => {
      toggle('savedPros', id)
    },
    toggleFollow: (id: string) => toggle('following', id),
    addComment: (postId: string, text: string) =>
      setS((st) => ({
        ...st,
        extraComments: { ...st.extraComments, [postId]: [...(st.extraComments[postId] ?? []), { id: uid(), authorId: 'me', text, date: new Date().toISOString() }] },
      })),
    addPost: (post: Omit<Post, 'id' | 'date' | 'likes' | 'comments' | 'authorId'>) =>
      setS((st) => ({ ...st, myPosts: [{ ...post, id: 'mp' + uid(), authorId: 'me', date: new Date().toISOString(), likes: 0, comments: [] }, ...st.myPosts] })),

    createJob: (job: Omit<Job, 'id' | 'createdAt' | 'status'>) => {
      const id = 'j' + uid()
      const newJob: Job = { ...job, id, createdAt: new Date().toISOString(), status: 'open' }
      setS((st) => ({ ...st, jobs: [newJob, ...st.jobs] }))
      // Simulate nearby pros responding with quotes over the next few seconds
      const city = cityById[job.cityId]
      const invited = job.invitedProIds?.length ? pros.filter((p) => job.invitedProIds!.includes(p.id)) : null
      const matches =
        invited ??
        pros
          .filter((p) => p.categories.includes(job.categoryId))
          .sort((a, b) => distanceKm(city, a) - distanceKm(city, b))
          .slice(0, 3)
      matches.forEach((pro, i) => {
        const gig = gigs.find((g) => g.proId === pro.id && g.categoryId === job.categoryId) ?? gigs.find((g) => g.proId === pro.id)
        const base = job.budget ?? gig?.packages[1].price ?? pro.hourlyRate * 4
        const amount = Math.round((base * (0.82 + i * 0.13 + Math.random() * 0.1)) / 10) * 10
        const labour = Math.round((amount * 0.55) / 10) * 10
        const q: Quote = {
          id: 'q' + uid(), jobId: id, proId: pro.id, amount, status: 'pending', createdAt: new Date().toISOString(),
          startDate: ['Tomorrow, 08:00', 'Friday, 09:00', 'Monday, 10:00'][i], duration: ['Half day', '1 day', '1–2 days'][i],
          breakdown: [{ label: 'Labour', amount: labour }, { label: 'Materials & parts', amount: amount - labour - pro.calloutFee }, ...(pro.calloutFee ? [{ label: 'Call-out fee', amount: pro.calloutFee }] : [])],
          message: [
            `Dumela! I'm ${Math.round(distanceKm(city, pro))} km away in ${pro.area} and can help with "${job.title}". Price includes labour and standard materials.`,
            `Hi! I've done many jobs like this. Happy to come and confirm on site before starting.`,
            `Good day. I can do this properly with a workmanship guarantee. Let me know if you have questions.`,
          ][i],
        }
        timers.current.push(
          window.setTimeout(() => {
            setS((st) => ({ ...st, quotes: [...st.quotes, q] }))
            toast(`New quote from ${pro.name}: P${amount.toLocaleString()}`, 'info')
          }, 2500 + i * 2800),
        )
      })
      return id
    },

    pay: (d: CheckoutDraft, method: PaymentMethod, date: string) => {
      const serviceFee = Math.round(d.amount * SERVICE_FEE_RATE)
      const b: Booking = { id: 'b' + uid(), proId: d.proId, title: d.title, jobId: d.jobId, quoteId: d.quoteId, gigId: d.gigId, packageTier: d.packageTier, amount: d.amount, serviceFee, total: d.amount + serviceFee, method, date, createdAt: new Date().toISOString(), status: 'paid_held' }
      setS((st) => ({
        ...st,
        bookings: [b, ...st.bookings],
        quotes: d.quoteId ? st.quotes.map((q) => (q.jobId === d.jobId ? { ...q, status: q.id === d.quoteId ? 'accepted' : 'declined' } : q)) : st.quotes,
        jobs: d.jobId ? st.jobs.map((j) => (j.id === d.jobId ? { ...j, status: 'booked' } : j)) : st.jobs,
      }))
      return b.id
    },

    releasePayment: (bookingId: string, review?: { rating: number; text: string }) =>
      setS((st) => {
        const b = st.bookings.find((x) => x.id === bookingId)
        if (!b) return st
        const myReviews = review
          ? [...st.myReviews, { id: 'r' + uid(), proId: b.proId, gigId: b.gigId, authorId: 'me', rating: review.rating, date: new Date().toISOString(), title: b.title, text: review.text, photos: [], price: b.amount }]
          : st.myReviews
        return {
          ...st,
          myReviews,
          bookings: st.bookings.map((x) => (x.id === bookingId ? { ...x, status: 'released', reviewed: !!review } : x)),
          jobs: b.jobId ? st.jobs.map((j) => (j.id === b.jobId ? { ...j, status: 'completed' } : j)) : st.jobs,
        }
      }),

    sendMessage: (proId: string, text: string, image?: string) => {
      const msg = { id: uid(), from: 'me' as const, text, image, date: new Date().toISOString() }
      let convId = ''
      setS((st) => {
        const existing = st.conversations.find((c) => c.proId === proId)
        convId = existing?.id ?? 'cv' + uid()
        const conversations = existing
          ? st.conversations.map((c) => (c.proId === proId ? { ...c, messages: [...c.messages, msg] } : c))
          : [{ id: convId, proId, unread: 0, messages: [msg] }, ...st.conversations]
        return { ...st, conversations }
      })
      const pro = proById[proId]
      const replies = [
        `Thanks for your message! I'll get back to you with details shortly.`,
        `Dumela! Yes, I can help with that. When would suit you?`,
        `Sure thing 👍 Could you send a photo so I can give an accurate quote?`,
      ]
      timers.current.push(
        window.setTimeout(() => {
          setS((st) => ({
            ...st,
            conversations: st.conversations.map((c) =>
              c.proId === proId ? { ...c, unread: c.unread + 1, messages: [...c.messages, { id: uid(), from: 'them', text: replies[Math.floor(Math.random() * replies.length)], date: new Date().toISOString() }] } : c,
            ),
          }))
          toast(`${pro?.name.split(' ')[0] ?? 'Pro'} replied`, 'info')
        }, 2200),
      )
    },
    markRead: (convId: string) => setS((st) => ({ ...st, conversations: st.conversations.map((c) => (c.id === convId ? { ...c, unread: 0 } : c)) })),
    signIn: () => setS((st) => ({ ...st, signedIn: true })),
    signOut: () => setS((st) => ({ ...st, signedIn: false })),
    resetDemo: () => setS(initial()),
    toast,
  }

  return { state: s, toasts, origin, distanceTo, ...actions }
}

type Store = ReturnType<typeof useStoreValue>
const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const value = useStoreValue()
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const v = useContext(Ctx)
  if (!v) throw new Error('StoreProvider missing')
  return v
}
