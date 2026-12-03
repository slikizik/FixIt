import { Bookmark, ChevronLeft, ChevronRight, Heart, MapPin, MessageCircle, Send, Share2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { categoryById } from '../data/categories'
import { proById } from '../data/pros'
import { author, stories } from '../data/social'
import type { Post } from '../data/types'
import { compact, money, timeAgo } from '../lib/format'
import { useStore } from '../lib/store'
import { Avatar, Badge, CategoryIcon, Verified, btn } from './ui'

export function BeforeAfter({ before, after, className = '' }: { before: string; after: string; className?: string }) {
  const [pos, setPos] = useState(50)
  const ref = useRef<HTMLDivElement>(null)
  const move = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect()
    if (r) setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)))
  }
  return (
    <div
      ref={ref}
      className={`relative select-none overflow-hidden bg-slate-200 ${className}`}
      onPointerDown={(e) => {
        ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
        move(e.clientX)
      }}
      onPointerMove={(e) => e.buttons && move(e.clientX)}
      style={{ touchAction: 'pan-y' }}
    >
      <img src={after} alt="After" className="absolute inset-0 size-full object-cover" draggable={false} />
      <img src={before} alt="Before" className="absolute inset-0 size-full object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} draggable={false} />
      <span className="absolute left-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 text-xs font-semibold text-white">Before</span>
      <span className="absolute right-3 top-3 rounded-full bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white">After</span>
      <div className="absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg">
          <ChevronLeft className="size-4" />
          <ChevronRight className="-ml-1 size-4" />
        </div>
      </div>
    </div>
  )
}

function Carousel({ images }: { images: string[] }) {
  const [i, setI] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div className="relative">
      <div
        ref={ref}
        className="no-scrollbar flex aspect-[4/3] snap-x snap-mandatory overflow-x-auto bg-slate-100"
        onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {images.map((src) => (
          <img key={src} src={src} alt="" loading="lazy" className="size-full shrink-0 snap-center object-cover" />
        ))}
      </div>
      {images.length > 1 && (
        <>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((_, k) => (
              <span key={k} className={`size-1.5 rounded-full transition ${k === i ? 'w-4 bg-white' : 'bg-white/60'}`} />
            ))}
          </div>
          <span className="absolute right-3 top-3 rounded-full bg-ink/60 px-2 py-0.5 text-xs font-semibold text-white">
            {i + 1}/{images.length}
          </span>
        </>
      )}
    </div>
  )
}

export function PostCard({ post }: { post: Post }) {
  const { state, toggleLike, toggleFollow, addComment, toast } = useStore()
  const nav = useNavigate()
  const a = author(post.authorId === 'me' ? 'me' : post.authorId)
  const liked = state.likedPosts.includes(post.id)
  const following = state.following.includes(post.authorId)
  const comments = [...post.comments, ...(state.extraComments[post.id] ?? [])]
  const [showAll, setShowAll] = useState(false)
  const [text, setText] = useState('')
  const [pop, setPop] = useState(false)
  const [saved, setSaved] = useState(false)
  const pro = proById[post.authorId]
  const like = () => {
    toggleLike(post.id)
    setPop(true)
  }
  const visible = showAll ? comments : comments.slice(-2)

  return (
    <article className="overflow-hidden rounded-3xl border border-line bg-white">
      <header className="flex items-center gap-3 p-4">
        <Link to={pro ? `/pro/${pro.id}` : '#'}>
          <Avatar src={a.avatar} name={a.name} size={44} />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <Link to={pro ? `/pro/${pro.id}` : '#'} className="truncate font-semibold hover:underline">
              {a.name}
            </Link>
            {pro?.verified && <Verified className="size-3.5" />}
            {post.kind === 'request' && <Badge tone="accent">Job request</Badge>}
            {post.kind === 'tip' && <Badge tone="green">Pro tip</Badge>}
          </div>
          <div className="flex items-center gap-1 text-xs text-muted">
            <MapPin className="size-3" /> {post.location} · {timeAgo(post.date)}
          </div>
        </div>
        {pro && post.authorId !== 'me' && (
          <button
            onClick={() => {
              toggleFollow(pro.id)
              if (!following) toast(`Following ${pro.name}`)
            }}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${following ? 'bg-slate-100 text-ink' : 'bg-brand-600 text-white hover:bg-brand-700'}`}
          >
            {following ? 'Following' : 'Follow'}
          </button>
        )}
      </header>

      {post.kind === 'beforeAfter' && post.images.length >= 2 ? (
        <BeforeAfter before={post.images[0]} after={post.images[1]} className="aspect-[4/3] cursor-ew-resize" />
      ) : post.images.length > 0 ? (
        <div onDoubleClick={() => !liked && like()}>
          <Carousel images={post.images} />
        </div>
      ) : null}

      <div className="p-4 pt-3">
        <div className="flex items-center gap-1">
          <button onClick={like} className="flex items-center gap-1.5 rounded-full px-2 py-1.5 hover:bg-slate-100" aria-label="Like">
            <Heart className={`size-6 ${pop ? 'animate-pop' : ''} ${liked ? 'fill-red-500 text-red-500' : ''}`} onAnimationEnd={() => setPop(false)} />
            <span className="text-sm font-semibold">{compact(post.likes + (liked ? 1 : 0))}</span>
          </button>
          <button onClick={() => setShowAll(true)} className="flex items-center gap-1.5 rounded-full px-2 py-1.5 hover:bg-slate-100" aria-label="Comments">
            <MessageCircle className="size-6" />
            <span className="text-sm font-semibold">{comments.length}</span>
          </button>
          <button
            onClick={async () => {
              const url = `${location.origin}/pro/${post.authorId}`
              try {
                if (navigator.share) await navigator.share({ title: 'FixIt', text: post.caption.slice(0, 80), url })
                else {
                  await navigator.clipboard.writeText(url)
                  toast('Link copied')
                }
              } catch {
                /* share cancelled */
              }
            }}
            className="rounded-full px-2 py-1.5 hover:bg-slate-100"
            aria-label="Share"
          >
            <Share2 className="size-6" />
          </button>
          <button onClick={() => setSaved(!saved)} className="ml-auto rounded-full px-2 py-1.5 hover:bg-slate-100" aria-label="Save post">
            <Bookmark className={`size-6 ${saved ? 'fill-ink' : ''}`} />
          </button>
        </div>

        <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed">
          <span className="font-semibold">{a.name.split(' ')[0]}</span> {post.caption}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium ${categoryById[post.categoryId].tint}`}>
            <CategoryIcon id={post.categoryId} className="size-3.5" /> {categoryById[post.categoryId].short}
          </span>
          {post.budget && <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold">Budget {money(post.budget)}</span>}
          {pro && post.kind !== 'request' && (
            <Link to={`/pro/${pro.id}?quote=1`} className="ml-auto text-sm font-semibold text-brand-600 hover:text-brand-700">
              Get a quote →
            </Link>
          )}
          {post.kind === 'request' && post.authorId !== 'me' && (
            <button onClick={() => nav('/become-a-pro')} className="ml-auto text-sm font-semibold text-brand-600 hover:text-brand-700">
              I'm a pro — send a quote →
            </button>
          )}
        </div>

        {comments.length > 2 && !showAll && (
          <button onClick={() => setShowAll(true)} className="mt-3 text-sm text-muted hover:text-ink">
            View all {comments.length} comments
          </button>
        )}
        {visible.length > 0 && (
          <ul className="mt-2 space-y-2">
            {visible.map((c) => {
              const ca = author(c.authorId)
              return (
                <li key={c.id} className="flex gap-2 text-sm">
                  <Avatar src={ca.avatar} name={ca.name} size={26} />
                  <div className="rounded-2xl bg-slate-50 px-3 py-2">
                    <span className="font-semibold">{ca.name}</span>
                    {ca.isPro && <Verified className="ml-0.5 inline size-3" />} <span>{c.text}</span>
                    <div className="mt-0.5 text-xs text-muted">{timeAgo(c.date)}</div>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
        <form
          className="mt-3 flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            if (!text.trim()) return
            addComment(post.id, text.trim())
            setText('')
            setShowAll(true)
          }}
        >
          <Avatar name="Lorato Kgosi" size={28} />
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment…"
            className="min-w-0 flex-1 rounded-full border border-line bg-slate-50 px-4 py-2 text-sm outline-none focus:border-brand-400 focus:bg-white"
          />
          <button disabled={!text.trim()} className="rounded-full p-2 text-brand-600 disabled:opacity-30" aria-label="Post comment">
            <Send className="size-5" />
          </button>
        </form>
      </div>
    </article>
  )
}

export function StoriesRail() {
  const [open, setOpen] = useState<number | null>(null)
  const [seen, setSeen] = useState<string[]>([])
  return (
    <>
      <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-1">
        {stories.map((s, i) => {
          const pro = proById[s.proId]
          const isSeen = seen.includes(s.proId)
          return (
            <button
              key={s.proId}
              onClick={() => {
                setOpen(i)
                setSeen((x) => [...x, s.proId])
              }}
              className="flex w-[72px] shrink-0 flex-col items-center gap-1.5"
            >
              <span className={`rounded-full p-[3px] ${isSeen ? 'bg-slate-200' : 'story-ring'}`}>
                <span className="block rounded-full bg-white p-[2px]">
                  <Avatar src={pro.avatar} name={pro.name} size={60} />
                </span>
              </span>
              <span className="w-full truncate text-center text-xs font-medium">{pro.name.split(' ')[0]}</span>
            </button>
          )
        })}
      </div>
      {open !== null && <StoryViewer index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </>
  )
}

function StoryViewer({ index, onClose, onIndex }: { index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const story = stories[index]
  const pro = proById[story.proId]
  const [frame, setFrame] = useState(0)
  const [prevIndex, setPrevIndex] = useState(index)
  if (prevIndex !== index) {
    setPrevIndex(index)
    setFrame(0)
  }
  useEffect(() => {
    const t = setTimeout(() => {
      if (frame < story.images.length - 1) setFrame(frame + 1)
      else if (index < stories.length - 1) onIndex(index + 1)
      else onClose()
    }, 4000)
    return () => clearTimeout(t)
  }, [frame, index, story.images.length, onIndex, onClose])

  const next = () => (frame < story.images.length - 1 ? setFrame(frame + 1) : index < stories.length - 1 ? onIndex(index + 1) : onClose())
  const prev = () => (frame > 0 ? setFrame(frame - 1) : index > 0 ? onIndex(index - 1) : undefined)

  return (
    <div className="fixed inset-0 z-[1500] flex items-center justify-center bg-black/95" onClick={onClose}>
      <div className="relative h-full max-h-[860px] w-full max-w-[480px] overflow-hidden bg-black sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <img src={story.images[frame]} alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent p-4 pb-12">
          <div className="mb-3 flex gap-1">
            {story.images.map((_, k) => (
              <div key={k} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/30">
                <div key={`${index}-${frame}`} className={`h-full bg-white ${k < frame ? 'w-full' : k === frame ? 'w-0 animate-[grow_4s_linear_forwards]' : 'w-0'}`} />
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 text-white">
            <Avatar src={pro.avatar} name={pro.name} size={36} />
            <span className="font-semibold">{pro.name}</span>
            <Verified className="size-4" />
            <button onClick={onClose} className="ml-auto rounded-full p-1 hover:bg-white/10" aria-label="Close story">
              <X className="size-6" />
            </button>
          </div>
        </div>
        <button className="absolute inset-y-0 left-0 w-1/3" onClick={prev} aria-label="Previous" />
        <button className="absolute inset-y-0 right-0 w-2/3" onClick={next} aria-label="Next" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16 text-white">
          <p className="text-lg font-semibold">{story.caption}</p>
          <Link to={`/pro/${pro.id}`} className={`${btn.primary} mt-4 w-full`}>
            View profile & get a quote
          </Link>
        </div>
      </div>
      <style>{`@keyframes grow { from { width: 0 } to { width: 100% } }`}</style>
    </div>
  )
}
