import type { Category, CategoryId, City } from './types'

export const categories: Category[] = [
  { id: 'plumbing', name: 'Plumbing', short: 'Plumbing', icon: 'Droplets', tint: 'bg-sky-100 text-sky-700', image: '/images/work/plumbing-4.webp', blurb: 'Leaks, geysers, drains and bathrooms' },
  { id: 'electrical', name: 'Electrical', short: 'Electrical', icon: 'Zap', tint: 'bg-amber-100 text-amber-700', image: '/images/work/electrical-1.webp', blurb: 'Wiring, DB boards, lights and COCs' },
  { id: 'handyman', name: 'General Handyman', short: 'Handyman', icon: 'Wrench', tint: 'bg-brand-100 text-brand-700', image: '/images/work/building-3.webp', blurb: 'Small jobs, mounting, fixing and assembly' },
  { id: 'carpentry', name: 'Carpentry & Cupboards', short: 'Carpentry', icon: 'Hammer', tint: 'bg-orange-100 text-orange-700', image: '/images/work/carpentry-1.webp', blurb: 'Built-ins, kitchens, doors and ceilings' },
  { id: 'painting', name: 'Painting', short: 'Painting', icon: 'PaintRoller', tint: 'bg-rose-100 text-rose-700', image: '/images/work/painting-4.webp', blurb: 'Interior, exterior and boundary walls' },
  { id: 'tiling', name: 'Tiling', short: 'Tiling', icon: 'Grid3x3', tint: 'bg-teal-100 text-teal-700', image: '/images/work/tiling-1.webp', blurb: 'Floors, walls and bathroom makeovers' },
  { id: 'welding', name: 'Welding & Steel', short: 'Welding', icon: 'Flame', tint: 'bg-red-100 text-red-700', image: '/images/work/welding-1.webp', blurb: 'Gates, burglar bars and carports' },
  { id: 'roofing', name: 'Roofing & Ceilings', short: 'Roofing', icon: 'House', tint: 'bg-stone-200 text-stone-700', image: '/images/work/roofing-1.webp', blurb: 'Leaks, waterproofing and new roofs' },
  { id: 'solar', name: 'Solar & Backup Power', short: 'Solar', icon: 'Sun', tint: 'bg-yellow-100 text-yellow-700', image: '/images/work/solar-1.webp', blurb: 'Solar geysers, PV and inverters' },
  { id: 'aircon', name: 'Air-con & Refrigeration', short: 'Air-con', icon: 'AirVent', tint: 'bg-cyan-100 text-cyan-700', image: '/images/work/aircon-4.webp', blurb: 'Service, regas and installation' },
  { id: 'appliances', name: 'Appliance Repair', short: 'Appliances', icon: 'WashingMachine', tint: 'bg-indigo-100 text-indigo-700', image: '/images/work/aircon-3.webp', blurb: 'Fridges, washers and stoves' },
  { id: 'building', name: 'Building & Renovations', short: 'Building', icon: 'BrickWall', tint: 'bg-orange-100 text-orange-800', image: '/images/work/building-5.webp', blurb: 'Brickwork, extensions and plaster' },
  { id: 'garden', name: 'Garden & Landscaping', short: 'Garden', icon: 'Trees', tint: 'bg-green-100 text-green-700', image: '/images/work/garden-2.webp', blurb: 'Lawns, irrigation and landscaping' },
  { id: 'cleaning', name: 'Cleaning', short: 'Cleaning', icon: 'Sparkles', tint: 'bg-fuchsia-100 text-fuchsia-700', image: '/images/work/cleaning-3.webp', blurb: 'Deep cleans, windows and carpets' },
  { id: 'paving', name: 'Paving & Driveways', short: 'Paving', icon: 'LayoutGrid', tint: 'bg-lime-100 text-lime-700', image: '/images/work/paving-1.webp', blurb: 'Driveways, yards and walkways' },
]

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<CategoryId, Category>

export const cities: City[] = [
  { id: 'gaborone', name: 'Gaborone', lat: -24.6282, lng: 25.9231, areas: ['Block 6', 'Block 8', 'Phakalane', 'Broadhurst', 'Gaborone West', 'Extension 12', 'Village', 'Mokolodi', 'Phase 2', 'Gaborone North', 'CBD'] },
  { id: 'mogoditshane', name: 'Mogoditshane', lat: -24.6269, lng: 25.8656, areas: ['Mogoditshane Central', 'Nkoyaphiri', 'Mmopane Road'] },
  { id: 'tlokweng', name: 'Tlokweng', lat: -24.6667, lng: 25.9667, areas: ['Tlokweng Central', 'Kgale View', 'Mafitlhakgosi'] },
  { id: 'molepolole', name: 'Molepolole', lat: -24.4167, lng: 25.5333, areas: ['Borakalalo', 'Ntloedibe', 'Mafhikana'] },
  { id: 'lobatse', name: 'Lobatse', lat: -25.2167, lng: 25.6667, areas: ['Peleng', 'Woodhall', 'Lobatse CBD'] },
  { id: 'kanye', name: 'Kanye', lat: -24.9667, lng: 25.3333, areas: ['Kanye Central', 'Mmamokhasi'] },
  { id: 'mahalapye', name: 'Mahalapye', lat: -23.1, lng: 26.8167, areas: ['Xhosa 1', 'Madiba', 'Mahalapye Central'] },
  { id: 'palapye', name: 'Palapye', lat: -22.55, lng: 27.1333, areas: ['Lotsane', 'Palapye Central', 'Serowe Road'] },
  { id: 'serowe', name: 'Serowe', lat: -22.3875, lng: 26.7108, areas: ['Serowe Central', 'Botalaote', 'Mannonye'] },
  { id: 'francistown', name: 'Francistown', lat: -21.17, lng: 27.507, areas: ['Monarch', 'Gerald Estates', 'Tatitown', 'Somerset', 'Area W', 'Satellite'] },
  { id: 'selebi-phikwe', name: 'Selebi-Phikwe', lat: -21.9786, lng: 27.8433, areas: ['Botshabelo', 'Phikwe Central', 'Tsomaya'] },
  { id: 'maun', name: 'Maun', lat: -19.9833, lng: 23.4167, areas: ['Matlapana', 'Disaneng', 'Boseja', 'Maun Village'] },
  { id: 'kasane', name: 'Kasane', lat: -17.8167, lng: 25.15, areas: ['Plateau', 'Kazungula Road'] },
]

export const cityById = Object.fromEntries(cities.map((c) => [c.id, c])) as Record<string, City>
