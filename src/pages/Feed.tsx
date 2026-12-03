import { ImagePlus, Megaphone, TrendingUp } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PostCard, StoriesRail } from '../components/social'
import { Avatar, CategoryIcon, Chip, Empty, Modal, Rating, Verified, btn } from '../components/ui'
import { categories, cityById } from '../data/categories'
import { pros } from '../data/pros'
import { posts } from '../data/social'
import type { CategoryId } from '../data/types'
import { compact } from '../lib/format'
import { useStore } from '../lib/store'
import { Field, PhotoPicker, input } from './ProProfile'

type Filter = 'all' | 'following' | 'requests' | 'tips'

export default function Feed() {
  const { state, toggleFollow, addPost, toast } = useStore()
  const [filter, setFilter] = useState<Filter>('all')
  const [composer, setComposer] = useState(false)
  const all = useMemo(() => [...state.myPosts, ...posts], [state.myPosts])
  const shown = all.filter((p) =>
    filter === 'following' ? state.following.includes(p.authorId) : filter === 'requests' ? p.kind === 'request' : filter === 'tips' ? p.kind === 'tip' : true,
  )
  const suggestions = pros.filter((p) => !state.following.includes(p.id)).slice(0, 5)

  // composer state
  const [cat, setCat] = useState<CategoryId>('handyman')
  const [caption, setCaption] = useState('')
  const [budget, setBudget] = useState('')
  const [photos, setPhotos] = useState<string[]>([])

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="mx-auto w-full min-w-0 max-w-xl space-y-6">
        <StoriesRail />

        <button onClick={() => setComposer(true)} className="flex w-full items-center gap-3 rounded-3xl border border-line bg-white p-4 text-left">
          <Avatar name="Lorato Kgosi" size={40} />
          <span className="flex-1 rounded-full bg-slate-100 px-4 py-2.5 text-sm text-muted">Need something fixed? Ask the community…</span>
          <ImagePlus className="size-6 text-brand-600" />
        </button>

        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
          {(
            [
              ['all', 'For you'],
              ['following', 'Following'],
              ['requests', 'Job requests'],
              ['tips', 'Pro tips'],
            ] as [Filter, string][]
          ).map(([k, l]) => (
            <Chip key={k} active={filter === k} onClick={() => setFilter(k)}>{l}</Chip>
          ))}
        </div>

        {shown.length ? shown.map((p) => <PostCard key={p.id} post={p} />) : <Empty icon={<Megaphone />} title="Nothing here yet" text="Follow more pros to fill up this feed." />}
      </div>

      <aside className="hidden lg:block">
        <div className="sticky top-24 space-y-6">
          <section className="rounded-3xl border border-line bg-white p-5">
            <h3 className="mb-4 font-bold">Pros to follow</h3>
            <ul className="space-y-4">
              {suggestions.map((p) => (
                <li key={p.id} className="flex items-center gap-3">
                  <Link to={`/pro/${p.id}`}><Avatar src={p.avatar} name={p.name} size={40} /></Link>
                  <div className="min-w-0 flex-1">
                    <Link to={`/pro/${p.id}`} className="flex items-center gap-1 truncate text-sm font-semibold hover:underline">{p.name} <Verified className="size-3.5" /></Link>
                    <div className="truncate text-xs text-muted">{compact(p.followers)} followers · {cityById[p.cityId].name}</div>
                  </div>
                  <button
                    onClick={() => {
                      toggleFollow(p.id)
                      toast(`Following ${p.name}`)
                    }}
                    className="rounded-full bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
                  >
                    Follow
                  </button>
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-3xl border border-line bg-white p-5">
            <h3 className="mb-4 flex items-center gap-2 font-bold"><TrendingUp className="size-5 text-brand-600" /> Trending this week</h3>
            <div className="flex flex-wrap gap-2">
              {['solar', 'aircon', 'roofing', 'welding', 'painting', 'plumbing'].map((id) => {
                const c = categories.find((x) => x.id === id)!
                return (
                  <Link key={id} to={`/explore?cat=${id}`} className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${c.tint}`}>
                    <CategoryIcon id={c.id} className="size-3.5" /> #{c.short.replace(/\W/g, '')}
                  </Link>
                )
              })}
            </div>
            <p className="mt-4 text-xs text-muted">🌧️ Rainy season: roof inspections are up 64% in Gaborone.</p>
          </section>
          <section className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-5 text-white">
            <h3 className="font-bold">Top rated this month</h3>
            {pros.filter((p) => p.topRated).slice(0, 3).map((p) => (
              <Link key={p.id} to={`/pro/${p.id}`} className="mt-3 flex items-center gap-3">
                <Avatar src={p.avatar} name={p.name} size={36} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">{p.name}</div>
                  <Rating value={p.rating} className="!text-xs [&_.text-muted]:text-white/70" />
                </div>
              </Link>
            ))}
          </section>
        </div>
      </aside>

      <Modal open={composer} onClose={() => setComposer(false)} title="Post a job request">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            addPost({ kind: 'request', images: photos, caption, categoryId: cat, location: cityById[state.cityId].name, budget: budget ? +budget : undefined })
            setComposer(false)
            setCaption('')
            setPhotos([])
            setBudget('')
            setFilter('all')
            toast('Posted! Pros nearby can now reply')
          }}
        >
          <Field label="Trade">
            <select value={cat} onChange={(e) => setCat(e.target.value as CategoryId)} className={input}>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <Field label="What do you need?">
            <textarea required rows={4} value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="e.g. Looking for someone to fix a leaking roof in Block 8 before Friday's rain…" className={input} />
          </Field>
          <Field label="Budget (optional)">
            <input inputMode="numeric" value={budget} onChange={(e) => setBudget(e.target.value.replace(/\D/g, ''))} placeholder="P" className={input} />
          </Field>
          <PhotoPicker photos={photos} setPhotos={setPhotos} />
          <button className={`${btn.primary} w-full`}>Post to community</button>
          <p className="text-center text-xs text-muted">
            Want private quotes instead? <Link to="/post-job" className="font-semibold text-brand-600">Post a job</Link>
          </p>
        </form>
      </Modal>
    </div>
  )
}
