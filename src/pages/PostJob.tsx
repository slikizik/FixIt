import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { CategoryIcon, btn } from '../components/ui'
import { categories, categoryById, cities, cityById } from '../data/categories'
import { pros } from '../data/pros'
import type { CategoryId } from '../data/types'
import { distanceKm, money } from '../lib/format'
import { useStore } from '../lib/store'
import { Field, PhotoPicker, input } from './ProProfile'

const ideas: Partial<Record<CategoryId, string[]>> = {
  plumbing: ['Geyser leaking', 'Blocked kitchen drain', 'Toilet keeps running', 'Install new mixer tap'],
  electrical: ['COC for house sale', 'Plugs not working', 'Install outside lights', 'DB board keeps tripping'],
  welding: ['Sliding gate with motor', 'Burglar bars for windows', 'Double carport'],
  solar: ['Backup power for load-shedding', 'Solar geyser installation'],
  painting: ['Paint 3 bedrooms', 'Repaint boundary wall', 'Exterior repaint'],
  aircon: ['Service 2 air-cons', 'Install new split unit'],
  handyman: ['Mount TV on wall', 'Assemble furniture', 'Fix sticking doors'],
}

export default function PostJob() {
  const [params] = useSearchParams()
  const { state, createJob } = useStore()
  const nav = useNavigate()
  const [step, setStep] = useState(params.get('cat') ? 1 : 0)
  const [cat, setCat] = useState<CategoryId | null>((params.get('cat') as CategoryId) ?? null)
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [photos, setPhotos] = useState<string[]>([])
  const [cityId, setCityId] = useState(state.cityId)
  const [area, setArea] = useState(state.cityId === 'gaborone' ? 'Phakalane' : cityById[state.cityId].areas[0])
  const [when, setWhen] = useState('This week')
  const [budget, setBudget] = useState('')

  const nearbyCount = cat ? pros.filter((p) => p.categories.includes(cat) && distanceKm(cityById[cityId], p) <= p.serviceRadiusKm + 20).length : 0
  const canNext = [!!cat, title.trim().length > 3 && desc.trim().length > 10, !!area, true][step]
  const steps = ['Trade', 'Details', 'Where & when', 'Review']

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Post a job, get quotes</h1>
        <p className="mt-1 text-sm text-muted">Free, no obligation. Nearby pros usually respond within minutes.</p>
        <div className="mt-6 flex gap-2">
          {steps.map((s, i) => (
            <div key={s} className="flex-1">
              <div className={`h-1.5 rounded-full transition ${i <= step ? 'bg-brand-600' : 'bg-line'}`} />
              <div className={`mt-1.5 text-xs font-semibold ${i <= step ? 'text-ink' : 'text-muted'}`}>{s}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="animate-fade-up rounded-3xl border border-line bg-white p-6" key={step}>
        {step === 0 && (
          <>
            <h2 className="mb-4 text-lg font-bold">What kind of help do you need?</h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setCat(c.id)
                    setStep(1)
                  }}
                  className={`flex items-center gap-3 rounded-2xl border-2 p-3 text-left text-sm font-semibold transition ${cat === c.id ? 'border-brand-600 bg-brand-50' : 'border-line hover:border-ink/20'}`}
                >
                  <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${c.tint}`}><CategoryIcon id={c.id} className="size-5" /></span>
                  {c.short}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 1 && cat && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold">Tell pros about the job</h2>
            {ideas[cat] && (
              <div className="flex flex-wrap gap-2">
                {ideas[cat]!.map((t) => (
                  <button key={t} onClick={() => setTitle(t)} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold hover:bg-slate-200">{t}</button>
                ))}
              </div>
            )}
            <Field label="Job title"><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={`e.g. ${ideas[cat]?.[0] ?? 'Describe the job in a few words'}`} className={input} /></Field>
            <Field label="Details" hint="The more detail, the more accurate your quotes.">
              <textarea rows={5} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="What's the problem? Sizes, quantities, materials, access…" className={input} />
            </Field>
            <PhotoPicker photos={photos} setPhotos={setPhotos} />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold">Where and when?</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Town">
                <select value={cityId} onChange={(e) => { setCityId(e.target.value); setArea(cityById[e.target.value].areas[0]) }} className={input}>
                  {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </Field>
              <Field label="Area / suburb">
                <select value={area} onChange={(e) => setArea(e.target.value)} className={input}>
                  {cityById[cityId].areas.map((a) => <option key={a}>{a}</option>)}
                </select>
              </Field>
            </div>
            <Field label="When do you need it?">
              <div className="flex flex-wrap gap-2">
                {['As soon as possible', 'This week', 'Next week', 'This month', "I'm flexible"].map((w) => (
                  <button type="button" key={w} onClick={() => setWhen(w)} className={`rounded-full px-3.5 py-2 text-sm font-semibold ${when === w ? 'bg-ink text-white' : 'bg-slate-100'}`}>{w}</button>
                ))}
              </div>
            </Field>
            <Field label="Budget (optional)" hint="Leave blank if you're not sure; pros will suggest a price.">
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-semibold text-muted">P</span>
                <input inputMode="numeric" value={budget} onChange={(e) => setBudget(e.target.value.replace(/\D/g, ''))} placeholder="e.g. 2500" className={`${input} pl-8`} />
              </div>
            </Field>
          </div>
        )}

        {step === 3 && cat && (
          <div>
            <h2 className="mb-4 text-lg font-bold">Ready to post?</h2>
            <dl className="divide-y divide-line rounded-2xl border border-line text-sm">
              {[
                ['Trade', categoryById[cat].name],
                ['Job', title],
                ['Details', desc],
                ['Location', `${area}, ${cityById[cityId].name}`],
                ['When', when],
                ['Budget', budget ? money(+budget) : 'Open to quotes'],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[90px_1fr] gap-3 p-3"><dt className="text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>
              ))}
            </dl>
            {photos.length > 0 && <div className="mt-3 flex gap-2">{photos.map((p) => <img key={p} src={p} alt="" className="size-16 rounded-xl object-cover" />)}</div>}
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-brand-50 p-4 text-sm text-brand-800">
              <Sparkles className="size-5 shrink-0" /> <span><b>{Math.max(nearbyCount, 3)} {categoryById[cat].short.toLowerCase()} pros</b> serve {cityById[cityId].name}. We'll notify them right away.</span>
            </div>
          </div>
        )}

        <div className="mt-6 flex gap-2">
          {step > 0 && <button onClick={() => setStep(step - 1)} className={btn.outline}><ArrowLeft className="size-4" /> Back</button>}
          {step < 3 ? (
            step > 0 && <button disabled={!canNext} onClick={() => setStep(step + 1)} className={`${btn.primary} flex-1`}>Continue <ArrowRight className="size-4" /></button>
          ) : (
            <button
              onClick={() => {
                const id = createJob({ title, categoryId: cat!, description: desc, cityId, area, budget: budget ? +budget : undefined, when, photos })
                nav(`/jobs/${id}`)
              }}
              className={`${btn.primary} flex-1`}
            >
              <Check className="size-4" /> Post job & get quotes
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
