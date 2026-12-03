export type CategoryId =
  | 'plumbing'
  | 'electrical'
  | 'handyman'
  | 'carpentry'
  | 'painting'
  | 'tiling'
  | 'welding'
  | 'roofing'
  | 'solar'
  | 'aircon'
  | 'appliances'
  | 'building'
  | 'garden'
  | 'cleaning'
  | 'paving'

export interface Category {
  id: CategoryId
  name: string
  short: string
  icon: string
  tint: string // tailwind bg/text classes for icon chip
  image: string
  blurb: string
}

export interface City {
  id: string
  name: string
  lat: number
  lng: number
  areas: string[]
}

export interface Package {
  tier: 'Basic' | 'Standard' | 'Premium'
  title: string
  price: number
  description: string
  days: number
  features: string[]
}

export interface Gig {
  id: string
  proId: string
  categoryId: CategoryId
  title: string
  images: string[]
  description: string
  packages: Package[]
  orders: number
  rating: number
  reviewCount: number
}

export interface PortfolioItem {
  id: string
  image: string
  title: string
  location: string
  price?: number
  beforeImage?: string
}

export interface Pro {
  id: string
  name: string
  gender: 'm' | 'f'
  avatar: string
  cover: string
  headline: string
  bio: string
  categories: CategoryId[]
  cityId: string
  area: string
  lat: number
  lng: number
  rating: number
  reviewCount: number
  jobsDone: number
  yearsExp: number
  responseMins: number
  hourlyRate: number
  calloutFee: number
  languages: string[]
  verified: boolean
  topRated: boolean
  insured: boolean
  availableToday: boolean
  followers: number
  following: number
  memberSince: string
  certifications: string[]
  skills: string[]
  serviceRadiusKm: number
  portfolio: PortfolioItem[]
}

export interface Person {
  id: string
  name: string
  avatar?: string
  cityId: string
  area: string
}

export interface Review {
  id: string
  proId: string
  gigId?: string
  authorId: string
  rating: number
  date: string // ISO
  title: string
  text: string
  photos: string[]
  price: number
  reply?: string
}

export interface Comment {
  id: string
  authorId: string // pro id or person id
  text: string
  date: string
}

export interface Post {
  id: string
  kind: 'work' | 'tip' | 'beforeAfter' | 'request'
  authorId: string // pro id for work/tip/beforeAfter, person id for request
  images: string[]
  caption: string
  categoryId: CategoryId
  location: string
  date: string
  likes: number
  comments: Comment[]
  budget?: number
}

export interface Story {
  proId: string
  images: string[]
  caption: string
}

export type JobStatus = 'open' | 'booked' | 'in_progress' | 'completed' | 'cancelled'

export interface Job {
  id: string
  title: string
  categoryId: CategoryId
  description: string
  cityId: string
  area: string
  budget?: number
  when: string
  photos: string[]
  createdAt: string
  status: JobStatus
  invitedProIds?: string[]
}

export interface Quote {
  id: string
  jobId: string
  proId: string
  amount: number
  breakdown: { label: string; amount: number }[]
  message: string
  startDate: string
  duration: string
  createdAt: string
  status: 'pending' | 'accepted' | 'declined'
}

export type PaymentMethod = 'card' | 'orange' | 'myzaka' | 'smega' | 'eft'

export interface Booking {
  id: string
  proId: string
  title: string
  jobId?: string
  quoteId?: string
  gigId?: string
  packageTier?: Package['tier']
  amount: number
  serviceFee: number
  total: number
  method: PaymentMethod
  date: string // scheduled date
  createdAt: string
  status: 'paid_held' | 'in_progress' | 'completed' | 'released'
  reviewed?: boolean
}

export interface Message {
  id: string
  from: 'me' | 'them'
  text: string
  date: string
  image?: string
  quoteId?: string
}

export interface Conversation {
  id: string
  proId: string
  messages: Message[]
  unread: number
}
