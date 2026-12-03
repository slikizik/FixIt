import { List, Map as MapIcon, Search, SlidersHorizontal, X } from 'lucide-react'
import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { GigCard, ProCard } from '../components/cards'
import { CategoryIcon, Chip, Empty, Modal, btn } from '../components/ui'
import { categories, categoryById, cityById } from '../data/categories'
import { gigs, gigsByPro } from '../data/gigs'
import { pros, proById } from '../data/pros'
import type { CategoryId, Pro } from '../data/types'
import { useStore } from '../lib/store'

const MapView = lazy(() => import('../components/MapView'))

type Sort = 'nearest' | 'rating' | 'price' | 'jobs'

const synonyms: Record<string, CategoryId> = {
  geyser: 'plumbing', leak: 'plumbing', tap: 'plumbing', toilet: 'plumbing', drain: 'plumbing', borehole: 'plumbing',
  coc: 'electrical', wiring: 'electrical', light: 'electrical', plug: 'electrical',
  gate: 'welding', 'burglar': 'welding', carport: 'welding', steel: 'welding',
  inverter: 'solar', backup: 'solar', 'load-shedding': 'solar', panel: 'solar',
  kitchen: 'carpentry', wardrobe: 'carpentry', cupboard: 'carpentry', door: 'carpentry',
  fridge: 'appliances', washing: 'appliances', stove: 'appliances',
  aircon: 'aircon', 'air-con': 'aircon', 'air con': 'aircon',
  lawn: 'garden', irrigation: 'garden', driveway: 'paving', brick: 'building', extension: 'building', wall: 'building',
  tv: 'handyman', mount: 'handyman', furniture: 'handyman', roof: 'roofing', ceiling: 'roofing', tile: 'tiling', bathroom: 'tiling', paint: 'painting', clean: 'cleaning',
}

function matches(pro: Pro, q: string) {
  if (!q) return true
  const t = q.toLowerCase()
  const syn = Object.entries(synonyms).find(([k]) => t.includes(k))?.[1]
  if (syn && pro.categories.includes(syn)) return true
  const hay = [pro.name, pro.headline, pro.area, cityById[pro.cityId].name, ...pro.skills, ...pro.categories.map((c) => categoryById[c].name), ...gigsByPro(pro.id).map((g) => g.title)].join(' ').toLowerCase()
  return t.split(/\s+/).every((w) => hay.includes(w))
}

export default function Explore() {
  const [params, setParams] = useSearchParams()
  const { distanceTo, setCity, state } = useStore()
  const cat = (params.get('cat') as CategoryId | null) ?? null
  const q = params.get('q') ?? ''
  const tab = params.get('tab') === 'services' ? 'services' : 'pros'
  const [view, setView] = useState<'list' | 'map'>('list')
  const [sort, setSort] = useState<Sort>('nearest')
  const [availableToday, setAvailableToday] = useState(false)
  const [topRated, setTopRated] = useState(false)
  const [insured, setInsured] = useState(false)
  const [women, setWomen] = useState(false)
  const [maxKm, setMaxKm] = useState(500)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [query, setQuery] = useState(q)

  // A ?city= link (e.g. from the footer) switches location
  const cityParam = params.get('city')
  useEffect(() => {
    if (!cityParam) return
    if (cityById[cityParam]) setCity(cityParam)
    const n = new URLSearchParams(params)
    n.delete('city')
    setParams(n, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cityParam])

  const set = (k: string, v: string | null) => {
    const n = new URLSearchParams(params)
    if (v) n.set(k, v)
    else n.delete(k)
    n.delete('city')
    setParams(n, { replace: true })
  }

  const fromPrice = (p: Pro) => Math.min(...gigsByPro(p.id).map((g) => g.packages[0].price))

  const list = useMemo(() => {
    const r = pros.filter(
      (p) =>
        (!cat || p.categories.includes(cat)) &&
        matches(p, q) &&
        (!availableToday || p.availableToday) &&
        (!topRated || p.topRated) &&
        (!insured || p.insured) &&
        (!women || p.gender === 'f') &&
        distanceTo(p) <= maxKm,
    )
    const by: Record<Sort, (a: Pro, b: Pro) => number> = {
      nearest: (a, b) => distanceTo(a) - distanceTo(b),
      rating: (a, b) => b.rating - a.rating,
      price: (a, b) => fromPrice(a) - fromPrice(b),
      jobs: (a, b) => b.jobsDone - a.jobsDone,
    }
    return r.sort(by[sort])
  }, [cat, q, availableToday, topRated, insured, women, maxKm, sort, distanceTo])

  const gigList = useMemo(() => {
    const ids = new Set(list.map((p) => p.id))
    return gigs
      .filter((g) => ids.has(g.proId) && (!cat || g.categoryId === cat))
      .sort((a, b) => (sort === 'price' ? a.packages[0].price - b.packages[0].price : sort === 'rating' ? b.rating - a.rating : sort === 'jobs' ? b.orders - a.orders : distanceTo(proById[a.proId]) - distanceTo(proById[b.proId])))
  }, [list, cat, sort, distanceTo])

  const activeFilters = [availableToday, topRated, insured, women, maxKm < 500].filter(Boolean).length

  const Filters = (
    <div className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-bold">Sort by</label>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['nearest', 'Nearest'],
              ['rating', 'Top rated'],
              ['price', 'Lowest price'],
              ['jobs', 'Most jobs'],
            ] as [Sort, string][]
          ).map(([k, l]) => (
            <Chip key={k} active={sort === k} onClick={() => setSort(k)}>
              {l}
            </Chip>
          ))}
        </div>
      </div>
      <div>
        <label className="mb-2 flex items-center justify-between text-sm font-bold">
          Distance <span className="font-semibold text-brand-600">{maxKm >= 500 ? 'Any' : `Within ${maxKm} km`}</span>
        </label>
        <input type="range" min={5} max={500} step={5} value={maxKm} onChange={(e) => setMaxKm(+e.target.value)} className="w-full accent-brand-600" />
      </div>
      <div className="space-y-2">
        {(
          [
            ['Available today', availableToday, setAvailableToday],
            ['Top rated only', topRated, setTopRated],
            ['Insured pros', insured, setInsured],
            ['Women-owned businesses', women, setWomen],
          ] as [string, boolean, (v: boolean) => void][]
        ).map(([l, v, fn]) => (
          <label key={l} className="flex cursor-pointer items-center justify-between rounded-xl border border-line px-3 py-2.5 text-sm font-medium">
            {l}
            <input type="checkbox" checked={v} onChange={(e) => fn(e.target.checked)} className="size-4 accent-brand-600" />
          </label>
        ))}
      </div>
    </div>
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <form
          className="relative flex-1"
          onSubmit={(e) => {
            e.preventDefault()
            set('q', query || null)
          }}
        >
          <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pros, skills or services…"
            className="w-full rounded-2xl border border-line bg-white py-3.5 pl-12 pr-10 outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                set('q', null)
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 hover:bg-slate-100"
              aria-label="Clear search"
            >
              <X className="size-4" />
            </button>
          )}
        </form>
        <div className="flex gap-2">
          <button onClick={() => setFiltersOpen(true)} className={`${btn.outline} relative lg:hidden`}>
            <SlidersHorizontal className="size-4" /> Filters
            {activeFilters > 0 && <span className="flex size-5 items-center justify-center rounded-full bg-brand-600 text-[10px] text-white">{activeFilters}</span>}
          </button>
          {tab === 'pros' && (
            <div className="flex rounded-xl border border-line bg-white p-1">
              <button onClick={() => setView('list')} className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold ${view === 'list' ? 'bg-ink text-white' : ''}`}>
                <List className="size-4" /> List
              </button>
              <button onClick={() => setView('map')} className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold ${view === 'map' ? 'bg-ink text-white' : ''}`}>
                <MapIcon className="size-4" /> Map
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="no-scrollbar -mx-4 mb-5 flex gap-2 overflow-x-auto px-4">
        <Chip active={!cat} onClick={() => set('cat', null)}>
          All trades
        </Chip>
        {categories.map((c) => (
          <Chip key={c.id} active={cat === c.id} onClick={() => set('cat', cat === c.id ? null : c.id)}>
            <CategoryIcon id={c.id} className="size-4" /> {c.short}
          </Chip>
        ))}
      </div>

      <div className="flex gap-8">
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24 rounded-3xl border border-line bg-white p-5">{Filters}</div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex rounded-full bg-slate-100 p-1">
              {(['pros', 'services'] as const).map((t) => (
                <button key={t} onClick={() => set('tab', t === 'pros' ? null : t)} className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize transition ${tab === t ? 'bg-white shadow-sm' : 'text-muted'}`}>
                  {t === 'pros' ? `Pros (${list.length})` : `Services (${gigList.length})`}
                </button>
              ))}
            </div>
            <p className="text-sm text-muted">
              {cat ? categoryById[cat].name : 'All trades'} near <span className="font-semibold text-ink">{cityById[state.cityId].name}</span>
              {q && (
                <>
                  {' '}
                  matching “<span className="font-semibold text-ink">{q}</span>”
                </>
              )}
            </p>
          </div>

          {(tab === 'pros' ? list.length : gigList.length) === 0 ? (
            <Empty
              icon={<Search className="size-6" />}
              title="No matches nearby"
              text="Try widening the distance, removing a filter, or post your job and let pros come to you."
              action={
                <a href="/post-job" className={btn.primary}>
                  Post a job instead
                </a>
              }
            />
          ) : tab === 'services' ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {gigList.map((g) => (
                <GigCard key={g.id} gig={g} />
              ))}
            </div>
          ) : view === 'map' ? (
            <div className="grid gap-4 xl:grid-cols-[1fr_340px]">
              <Suspense fallback={<div className="h-[70vh] animate-pulse rounded-3xl bg-slate-200" />}>
                <MapView pros={list} className="h-[60vh] xl:h-[75vh]" />
              </Suspense>
              <div className="space-y-3 xl:max-h-[75vh] xl:overflow-y-auto">
                {list.slice(0, 12).map((p) => (
                  <ProCard key={p.id} pro={p} compactCard />
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((p) => (
                <ProCard key={p.id} pro={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal open={filtersOpen} onClose={() => setFiltersOpen(false)} title="Filters">
        {Filters}
        <button onClick={() => setFiltersOpen(false)} className={`${btn.primary} mt-6 w-full`}>
          Show {tab === 'pros' ? list.length : gigList.length} results
        </button>
      </Modal>
    </div>
  )
}
