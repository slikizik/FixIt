import { ArrowLeft, Camera, FileText, MessageCircle, Phone, Search, Send } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Avatar, Empty, Verified, btn } from '../components/ui'
import { proById } from '../data/pros'
import { money, timeAgo } from '../lib/format'
import { useStore } from '../lib/store'

function ConversationList({ activeProId }: { activeProId?: string }) {
  const { state } = useStore()
  const [q, setQ] = useState('')
  const convs = useMemo(
    () =>
      [...state.conversations]
        .filter((c) => proById[c.proId].name.toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => +new Date(b.messages.at(-1)?.date ?? 0) - +new Date(a.messages.at(-1)?.date ?? 0)),
    [state.conversations, q],
  )
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-line p-4">
        <h1 className="text-xl font-extrabold">Inbox</h1>
        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search messages" className="w-full rounded-full bg-slate-100 py-2 pl-9 pr-3 text-sm outline-none" />
        </div>
      </div>
      <ul className="flex-1 overflow-y-auto">
        {convs.map((c) => {
          const pro = proById[c.proId]
          const last = c.messages.at(-1)
          return (
            <li key={c.id}>
              <Link to={`/messages/${pro.id}`} className={`flex items-center gap-3 px-4 py-3 transition hover:bg-slate-50 ${activeProId === pro.id ? 'bg-brand-50' : ''}`}>
                <Avatar src={pro.avatar} name={pro.name} size={48} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1 truncate font-semibold">{pro.name} <Verified className="size-3.5" /></span>
                    <span className="shrink-0 text-xs text-muted">{last && timeAgo(last.date)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className={`flex-1 truncate text-sm ${c.unread ? 'font-semibold text-ink' : 'text-muted'}`}>
                      {last?.from === 'me' && 'You: '}
                      {last?.image && !last.text ? '📷 Photo' : last?.text}
                    </p>
                    {c.unread > 0 && <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">{c.unread}</span>}
                  </div>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Chat({ proId }: { proId: string }) {
  const { state, sendMessage, markRead } = useStore()
  const nav = useNavigate()
  const pro = proById[proId]
  const conv = state.conversations.find((c) => c.proId === proId)
  const [text, setText] = useState('')
  const end = useRef<HTMLDivElement>(null)

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: 'smooth' })
    if (conv?.unread) markRead(conv.id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conv?.messages.length, conv?.unread])

  if (!pro) return null
  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-3 border-b border-line bg-white px-3 py-3">
        <button onClick={() => nav('/messages')} className="rounded-full p-1.5 hover:bg-slate-100 md:hidden" aria-label="Back"><ArrowLeft className="size-5" /></button>
        <Link to={`/pro/${pro.id}`} className="flex min-w-0 flex-1 items-center gap-3">
          <Avatar src={pro.avatar} name={pro.name} size={40} />
          <div className="min-w-0">
            <div className="flex items-center gap-1 truncate font-semibold">{pro.name} <Verified className="size-3.5" /></div>
            <div className="text-xs text-emerald-600">{pro.availableToday ? '● Online' : `Replies in ~${pro.responseMins} min`}</div>
          </div>
        </Link>
        <a href="tel:+26771234567" className="rounded-full p-2 hover:bg-slate-100" aria-label="Call"><Phone className="size-5" /></a>
        <Link to={`/pro/${pro.id}?quote=1`} className={`${btn.primary} !px-3 !py-2 text-xs`}><FileText className="size-4" /> Quote</Link>
      </header>
      <div className="flex-1 space-y-3 overflow-y-auto bg-canvas p-4">
        <div className="mx-auto max-w-sm rounded-2xl bg-white p-3 text-center text-xs text-muted ring-1 ring-line">
          🔒 Keep payments on FixIt. SafePay only protects jobs paid through the app.
        </div>
        {conv?.messages.map((m) => {
          const quote = m.quoteId && state.quotes.find((q) => q.id === m.quoteId)
          return (
            <div key={m.id} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] ${m.from === 'me' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                {m.image && <img src={m.image} alt="" className="w-56 rounded-2xl object-cover" />}
                {m.text && (
                  <div className={`rounded-2xl px-4 py-2.5 text-[15px] ${m.from === 'me' ? 'rounded-br-md bg-brand-600 text-white' : 'rounded-bl-md bg-white ring-1 ring-line'}`}>{m.text}</div>
                )}
                {quote && (
                  <Link to={`/jobs/${quote.jobId}`} className="w-64 rounded-2xl bg-white p-4 ring-1 ring-line hover:ring-brand-300">
                    <div className="text-xs font-semibold uppercase tracking-wide text-muted">Quote</div>
                    <div className="mt-1 text-2xl font-extrabold">{money(quote.amount)}</div>
                    <div className="text-xs text-muted">Start {quote.startDate} · {quote.duration}</div>
                    <div className="mt-3 text-sm font-semibold text-brand-600">{quote.status === 'pending' ? 'Review & accept →' : quote.status === 'accepted' ? '✓ Accepted' : 'Not selected'}</div>
                  </Link>
                )}
                <span className="px-1 text-[11px] text-muted">{timeAgo(m.date)}</span>
              </div>
            </div>
          )
        })}
        {!conv && <p className="pt-10 text-center text-sm text-muted">Say dumela 👋 Ask {pro.name.split(' ')[0]} anything about your job.</p>}
        <div ref={end} />
      </div>
      <form
        className="safe-bottom flex items-center gap-2 border-t border-line bg-white p-3"
        onSubmit={(e) => {
          e.preventDefault()
          if (!text.trim()) return
          sendMessage(pro.id, text.trim())
          setText('')
        }}
      >
        <label className="cursor-pointer rounded-full p-2 text-muted hover:bg-slate-100" aria-label="Send photo">
          <Camera className="size-5" />
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) sendMessage(pro.id, '', URL.createObjectURL(f))
            }}
          />
        </label>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message…" className="min-w-0 flex-1 rounded-full bg-slate-100 px-4 py-2.5 text-[15px] outline-none focus:bg-white focus:ring-2 focus:ring-brand-200" />
        <button disabled={!text.trim()} className="flex size-10 items-center justify-center rounded-full bg-brand-600 text-white disabled:opacity-40" aria-label="Send"><Send className="size-5" /></button>
      </form>
    </div>
  )
}

export default function Messages() {
  const { proId } = useParams()
  const [params] = useSearchParams()
  const nav = useNavigate()
  const target = proId === 'new' ? params.get('pro') ?? undefined : proId
  useEffect(() => {
    if (proId === 'new' && target) nav(`/messages/${target}`, { replace: true })
  }, [proId, target, nav])

  return (
    <div className={`mx-auto max-w-6xl md:p-4 ${target ? 'h-[calc(100dvh-113px-env(safe-area-inset-top))] sm:h-[calc(100dvh-64px-env(safe-area-inset-top))]' : 'h-[calc(100dvh-185px-env(safe-area-inset-top)-env(safe-area-inset-bottom))] sm:h-[calc(100dvh-136px-env(safe-area-inset-top)-env(safe-area-inset-bottom))] lg:h-[calc(100dvh-64px-env(safe-area-inset-top))]'}`}>
      <div className="grid h-full overflow-hidden bg-white md:grid-cols-[340px_1fr] md:rounded-3xl md:border md:border-line">
        <div className={`border-r border-line ${target ? 'hidden md:block' : ''}`}>
          <ConversationList activeProId={target} />
        </div>
        <div className={`${target ? '' : 'hidden md:flex'} min-h-0`}>
          {target && proById[target] ? (
            <Chat key={target} proId={target} />
          ) : (
            <div className="flex size-full items-center justify-center p-8">
              <Empty icon={<MessageCircle />} title="Your messages" text="Chat with pros, share photos and receive quotes, all in one place." action={<Link to="/explore" className={btn.primary}>Find a pro</Link>} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
