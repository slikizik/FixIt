import { cityById } from './categories'
import { cover, img } from './images'
import type { CategoryId, PortfolioItem, Pro } from './types'

/** Small deterministic PRNG so dummy data is the same on every load. */
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const portfolioTitles: Record<CategoryId, string[]> = {
  plumbing: ['Geyser replacement, 150L', 'Under-sink pipe rework', 'New mixer & shower valve', 'Burst pipe repair', 'Kitchen sink waste & trap', 'Bathroom re-plumb', 'Water pressure fix'],
  electrical: ['New DB board & breakers', 'Site lighting install', 'Workshop wiring', 'Plug circuits for new kitchen', 'Meter box & conduit runs'],
  handyman: ['Boundary wall patch-up', 'Shelving & storage install', 'Door re-hang & lock fit', 'Kitchen unit repairs', 'Outdoor tap & hose fitting', 'Bathroom fittings refresh'],
  carpentry: ['Solid wood kitchen units', 'Farmhouse kitchen refit', 'Modern kitchen, oak finish', 'Vanity & drawers', 'Wall-mounted spice rack', 'Garden deck build'],
  painting: ['Mural & feature wall', 'Double-storey exterior', 'High-wall repaint', 'Weatherguard exterior', 'Shopfront refresh', 'Cottage repaint', 'Red door & trim'],
  tiling: ['Bathroom floor & wall tiles', 'Full bathroom makeover', 'Tiled bath surround', 'Shower base & walls', 'Pebble-floor shower', 'Bathroom rebuild in progress', 'Feature wall tiles', 'Natural stone floor'],
  welding: ['Stainless fabrication', 'Precision TIG welding', 'Burglar bar panels', 'Structural steel on site', 'Gate hinge repairs', 'Roof truss welding', 'Custom courtyard gate', 'Steel garden gate'],
  roofing: ['IBR sheet re-roof', 'Full roof replacement', 'Gutters & fascia', 'Roof truss install', 'Timber roof framing', 'Rafters & purlins', 'Ridge capping', 'Dormer roof', 'Exposed beam ceiling'],
  solar: ['5kW rooftop PV', 'Home solar array', 'Flat-roof PV mounting', 'Tilted-frame installation', 'Panel hoist & fit', 'Inverter & DB wiring', 'Scaffold & cabling', 'Commercial PV layout'],
  aircon: ['Window unit service', 'Coil deep clean', 'Compressor swap', 'Outdoor unit regas', 'New unit install', 'Shop air-con service'],
  appliances: ['Fridge compressor repair', 'Washer drum fix', 'Stove element swap', 'Aircon PCB repair', 'Wiring fault traced', 'Appliance safety check'],
  building: ['Brickwork for 2-room extension', 'Wall raise on site', 'Block wall build', 'Two-storey shell', 'Concrete mixing & slab', 'Window lintel & frame', 'Bedroom extension', 'Foundation & columns', 'Roof sheet lift', 'Gravel & site prep', 'Finished classroom block'],
  garden: ['Palm garden landscaping', 'Lodge garden & gazebo', 'Lawn restoration', 'Mower service & cut', 'Striped lawn finish'],
  cleaning: ['Move-out deep clean', 'New-build clean', 'Window & sill detail', 'Skylight cleaning', 'Glass door polish', 'High-rise windows', 'Rope-access windows', 'Office façade wash'],
  paving: ['Country driveway', 'Entrance & flower beds', 'Curved driveway', 'Stone feature wall', 'Natural stone floor'],
}

function portfolio(id: string, cats: CategoryId[], offset: number, count: number, area: string, seed: number): PortfolioItem[] {
  const r = rng(seed)
  const items: PortfolioItem[] = []
  for (let i = 0; i < count; i++) {
    const cat = cats[i % cats.length]
    const n = offset + Math.floor(i / cats.length)
    const titles = portfolioTitles[cat]
    items.push({
      id: `${id}-pf${i}`,
      image: img(cat, n),
      title: titles[((n % titles.length) + titles.length) % titles.length],
      location: area,
      price: Math.round((300 + r() * 9000) / 50) * 50,
    })
  }
  return items
}

interface Seed {
  id: string
  name: string
  gender: 'm' | 'f'
  avatar: string
  categories: CategoryId[]
  cityId: string
  area: string
  headline: string
  bio: string
  years: number
  rate: number
  callout: number
  langs?: string[]
  certs: string[]
  skills: string[]
  topRated?: boolean
  insured?: boolean
  rating: number
  reviews: number
  jobs: number
  followers: number
  since: string
  radius?: number
}

const seeds: Seed[] = [
  {
    id: 'kagiso-molefe', name: 'Kagiso Molefe', gender: 'm', avatar: '/images/avatars/m1.webp', categories: ['plumbing'], cityId: 'gaborone', area: 'Block 6',
    headline: 'Master plumber · geysers, leaks & bathrooms',
    bio: "Dumelang! I've been fixing Gaborone's pipes for 11 years. Burst geysers at 2am, blocked drains before a family function, full bathroom re-plumbs — I've seen it all. I give you a clear written quote before I touch anything, and I clean up after myself.",
    years: 11, rate: 220, callout: 150, certs: ['BQA Plumbing Trade Test (Grade 1)', 'Water Utilities Corporation approved', 'Geyser installer — SABS compliant'], skills: ['Geyser installation', 'Leak detection', 'Drain unblocking', 'Bathroom plumbing', 'Water pumps', 'JoJo tanks'],
    topRated: true, insured: true, rating: 4.9, reviews: 187, jobs: 412, followers: 2840, since: '2021-03-04',
  },
  {
    id: 'neo-sebina', name: 'Neo Sebina', gender: 'f', avatar: '/images/avatars/f1.webp', categories: ['electrical', 'solar'], cityId: 'gaborone', area: 'Phakalane',
    headline: 'Licensed electrician (Wireman Class B) · COCs & DB boards',
    bio: 'I run a small, tidy electrical team in Phakalane. We do compliance certificates for property sales, DB board upgrades, new circuits and fault-finding. Safety first, always — and I explain the problem in plain language so you know exactly what you are paying for.',
    years: 8, rate: 260, callout: 200, certs: ['Electrical Wireman Licence Class B (BERA)', 'Certificate of Compliance issuer', 'Solar PV Installer (BOTEC)'], skills: ['COC inspections', 'DB boards', 'Fault finding', 'Lighting design', 'Inverter backup', 'Prepaid meters'],
    topRated: true, insured: true, rating: 4.95, reviews: 142, jobs: 301, followers: 3920, since: '2021-06-12',
  },
  {
    id: 'thabo-kgosidintsi', name: 'Thabo Kgosidintsi', gender: 'm', avatar: '/images/avatars/m2.webp', categories: ['welding'], cityId: 'mogoditshane', area: 'Nkoyaphiri',
    headline: 'Gates, burglar bars, carports & security doors',
    bio: 'Steel is my language. From a simple burglar bar for one window to motorised sliding gates and double carports, I fabricate everything in my own workshop in Nkoyaphiri and install on site. Galvanised or painted, your choice.',
    years: 13, rate: 200, callout: 0, certs: ['Coded Welder (BQA)', 'Centurion & ET gate motor installer'], skills: ['Sliding gates', 'Gate motors', 'Burglar bars', 'Carports', 'Steel staircases', 'Palisade fencing'],
    topRated: true, insured: false, rating: 4.8, reviews: 96, jobs: 230, followers: 1910, since: '2022-01-18',
  },
  {
    id: 'lesedi-mothibi', name: 'Lesedi Mothibi', gender: 'f', avatar: '/images/avatars/f2.webp', categories: ['painting'], cityId: 'tlokweng', area: 'Kgale View',
    headline: 'Interior & exterior painting · neat lines, zero mess',
    bio: 'Colour changes everything! I lead a crew of four painters. We cover furniture, tape properly, sand and prime — no shortcuts. Ask me for colour advice; I love helping clients pick a palette that suits the Botswana light.',
    years: 7, rate: 180, callout: 0, certs: ['Plascon Approved Applicator', 'Dulux Trade Certified'], skills: ['Interior walls', 'Roof painting', 'Boundary walls', 'Feature walls', 'Damp proofing', 'Colour consults'],
    topRated: true, insured: true, rating: 4.9, reviews: 121, jobs: 264, followers: 4510, since: '2021-09-30',
  },
  {
    id: 'tshepo-dintwe', name: 'Tshepo Dintwe', gender: 'm', avatar: '/images/avatars/m3.webp', categories: ['tiling', 'building'], cityId: 'gaborone', area: 'Gaborone West',
    headline: 'Tiling specialist · bathrooms, kitchens & large-format floors',
    bio: 'Straight lines and level floors are my signature. I tile everything from 60×60 porcelain to small mosaics, and I do complete bathroom makeovers: strip-out, waterproofing, tiling and fittings.',
    years: 9, rate: 190, callout: 100, certs: ['BQA Tiling Trade Test', 'Waterproofing — Abe certified'], skills: ['Porcelain floors', 'Bathroom renovations', 'Waterproofing', 'Mosaics', 'Re-grouting', 'Screeding'],
    rating: 4.8, reviews: 88, jobs: 175, followers: 1540, since: '2022-04-10', insured: true,
  },
  {
    id: 'onalenna-seretse', name: 'Onalenna Seretse', gender: 'f', avatar: '/images/avatars/f3.webp', categories: ['solar', 'electrical'], cityId: 'gaborone', area: 'Broadhurst',
    headline: 'Solar PV, inverters & solar geysers · beat load-shedding',
    bio: 'Electrical engineer turned solar installer. I design systems that match your real usage — no overselling. Every install comes with a monitoring app setup, a written warranty and a free 6-month check-up.',
    years: 6, rate: 280, callout: 250, certs: ['BSc Electrical Engineering (UB)', 'Solar PV Installer (BOTEC)', 'Licensed Wireman Class B'], skills: ['Grid-tie PV', 'Hybrid inverters', 'Lithium batteries', 'Solar geysers', 'Energy audits'],
    topRated: true, insured: true, rating: 4.92, reviews: 74, jobs: 128, followers: 5230, since: '2022-02-02', radius: 120,
  },
  {
    id: 'kabelo-tau', name: 'Kabelo Tau', gender: 'm', avatar: '/images/avatars/m4.webp', categories: ['carpentry'], cityId: 'francistown', area: 'Monarch',
    headline: 'Kitchens, built-in wardrobes & custom furniture',
    bio: 'Third-generation carpenter from Francistown. I make kitchens and built-ins in my workshop and fit them in a day or two. Melamine, solid wood or supawood — I will help you balance budget and finish.',
    years: 15, rate: 210, callout: 0, langs: ['English', 'Setswana', 'Ikalanga'], certs: ['BQA Carpentry & Joinery'], skills: ['Kitchen units', 'Wardrobes', 'Doors & frames', 'Ceilings', 'Decks', 'Custom furniture'],
    topRated: true, rating: 4.85, reviews: 133, jobs: 290, followers: 2210, since: '2021-05-21', insured: true,
  },
  {
    id: 'mpho-gaolathe', name: 'Mpho Gaolathe', gender: 'm', avatar: '/images/avatars/m5.webp', categories: ['roofing'], cityId: 'francistown', area: 'Gerald Estates',
    headline: 'Roof repairs, waterproofing & new roofs before the rains',
    bio: "Don't wait for the first storm. I inspect, waterproof and repair roofs across Francistown and the North-East. Tiles, IBR, corrugated — I also install ceilings and gutters.",
    years: 10, rate: 190, callout: 150, langs: ['English', 'Setswana', 'Ikalanga'], certs: ['BQA Roofing', 'Working at Heights certified'], skills: ['Leak repairs', 'Waterproofing', 'IBR roofing', 'Trusses', 'Gutters', 'Ceilings'],
    rating: 4.7, reviews: 67, jobs: 150, followers: 980, since: '2022-08-14',
  },
  {
    id: 'masego-letsholo', name: 'Masego Letsholo', gender: 'f', avatar: '/images/avatars/f4.webp', categories: ['cleaning'], cityId: 'gaborone', area: 'Extension 12',
    headline: 'Deep cleans, move-in/move-out & post-construction',
    bio: 'Sparkle & Shine is my team of five. We bring our own eco-friendly products and equipment. Landlords and agents love our end-of-lease cleans — deposits come back!',
    years: 5, rate: 120, callout: 0, certs: ['Health & Safety in Cleaning'], skills: ['Deep cleaning', 'End-of-lease', 'Post-construction', 'Windows', 'Carpets', 'Upholstery'],
    rating: 4.88, reviews: 210, jobs: 520, followers: 3380, since: '2021-11-01',
  },
  {
    id: 'goitseone-moremi', name: 'Goitseone Moremi', gender: 'm', avatar: '/images/avatars/m6.webp', categories: ['building'], cityId: 'molepolole', area: 'Borakalalo',
    headline: 'Builder · extensions, boundary walls & renovations',
    bio: 'I have built over 60 homes and extensions around Molepolole and Gaborone. I can manage your full project — plans, materials, team and council inspections — or just do the brickwork.',
    years: 16, rate: 200, callout: 0, certs: ['CIPA registered contractor', 'PPADB Grade OC'], skills: ['Extensions', 'Boundary walls', 'Plastering', 'Foundations', 'Project management'],
    topRated: true, rating: 4.75, reviews: 58, jobs: 96, followers: 1720, since: '2021-08-09', radius: 80, insured: true,
  },
  {
    id: 'refilwe-ntshole', name: 'Refilwe Ntshole', gender: 'f', avatar: '/images/avatars/f5.webp', categories: ['garden', 'paving'], cityId: 'gaborone', area: 'Mokolodi',
    headline: 'Water-wise gardens, lawns & landscaping',
    bio: 'I design gardens that thrive in our heat with less water: indigenous plants, drip irrigation and smart layouts. Weekly maintenance plans available.',
    years: 6, rate: 150, callout: 0, certs: ['Diploma in Horticulture'], skills: ['Landscaping', 'Irrigation', 'Lawn care', 'Indigenous plants', 'Tree trimming'],
    rating: 4.86, reviews: 77, jobs: 210, followers: 2650, since: '2022-03-17',
  },
  {
    id: 'tumelo-kebonang', name: 'Tumelo Kebonang', gender: 'm', avatar: '/images/avatars/m7.webp', categories: ['aircon', 'appliances'], cityId: 'gaborone', area: 'Block 8',
    headline: 'Air-con install, service & regas · fridges too',
    bio: 'October heat is no joke. I service, regas and install split and window units for homes and offices. Fridge or freezer stopped cooling? I fix those too.',
    years: 8, rate: 210, callout: 150, certs: ['Refrigeration & Air-conditioning (BQA)', 'F-Gas safe handling'], skills: ['Split units', 'Regas', 'Coil cleaning', 'Cold rooms', 'Fridge repair'],
    rating: 4.82, reviews: 103, jobs: 340, followers: 1490, since: '2021-10-05', insured: true,
  },
  {
    id: 'oratile-motsumi', name: 'Oratile Motsumi', gender: 'm', avatar: '/images/avatars/m8.webp', categories: ['handyman', 'plumbing', 'carpentry'], cityId: 'gaborone', area: 'Village',
    headline: 'Your all-round handyman · no job too small',
    bio: 'TV mounting, curtain rails, leaking taps, sticky doors, flat-pack furniture — book me for an hour or a day. I carry most parts in my bakkie so the job gets done in one visit.',
    years: 6, rate: 150, callout: 80, certs: ['Basic Plumbing (BQA)'], skills: ['TV mounting', 'Furniture assembly', 'Minor plumbing', 'Door repairs', 'Curtain rails', 'Shelving'],
    rating: 4.78, reviews: 156, jobs: 610, followers: 1180, since: '2022-05-25',
  },
  {
    id: 'keabetswe-segokgo', name: 'Keabetswe Segokgo', gender: 'f', avatar: '/images/avatars/f6.webp', categories: ['plumbing'], cityId: 'francistown', area: 'Tatitown',
    headline: 'Plumbing & borehole pumps · Francistown & surrounds',
    bio: "Francistown's go-to plumber for homes and small businesses. I install and repair borehole pumps, JoJo tanks and pressure systems — water when you need it.",
    years: 7, rate: 200, callout: 120, langs: ['English', 'Setswana', 'Ikalanga'], certs: ['BQA Plumbing Trade Test', 'Grundfos pump technician'], skills: ['Borehole pumps', 'Pressure systems', 'Geysers', 'Leak repairs', 'Water tanks'],
    rating: 4.87, reviews: 64, jobs: 158, followers: 1320, since: '2022-06-03',
  },
  {
    id: 'katlego-phiri', name: 'Katlego Phiri', gender: 'm', avatar: '/images/avatars/m9.webp', categories: ['electrical'], cityId: 'maun', area: 'Matlapana',
    headline: 'Electrician for homes, lodges & safari camps',
    bio: 'Based in Maun, I work across Ngamiland — from village homes to remote lodges. Generator change-overs, solar hybrid systems and full camp wiring.',
    years: 12, rate: 240, callout: 200, certs: ['Electrical Wireman Licence Class A (BERA)', 'Generator change-over installer'], skills: ['Lodge wiring', 'Generators', 'Hybrid systems', 'Fault finding', 'Lighting'],
    rating: 4.8, reviews: 49, jobs: 120, followers: 860, since: '2022-09-12', radius: 200,
  },
  {
    id: 'bontle-mmolai', name: 'Bontle Mmolai', gender: 'f', avatar: '/images/avatars/f7.webp', categories: ['paving', 'tiling'], cityId: 'lobatse', area: 'Woodhall',
    headline: 'Paving, driveways & outdoor tiling',
    bio: 'Driveways that last. I lay paving bricks, cobbles and outdoor tiles with proper base preparation and drainage, so your yard stays flat for years.',
    years: 8, rate: 170, callout: 0, certs: ['BQA Paving'], skills: ['Driveways', 'Yard paving', 'Outdoor tiles', 'Kerbing', 'Drainage'],
    rating: 4.76, reviews: 41, jobs: 88, followers: 760, since: '2022-11-08', radius: 90,
  },
  {
    id: 'phenyo-tshekiso', name: 'Phenyo Tshekiso', gender: 'm', avatar: '/images/avatars/m10.webp', categories: ['painting', 'handyman'], cityId: 'palapye', area: 'Lotsane',
    headline: 'Painting & home repairs · Palapye & Serowe',
    bio: 'Affordable, reliable painting and small repairs in the Central District. I also do crack repairs and damp treatment before painting so the finish lasts.',
    years: 5, rate: 140, callout: 0, certs: ['Plascon Approved Applicator'], skills: ['Interior painting', 'Exterior painting', 'Crack repair', 'Damp treatment'],
    rating: 4.7, reviews: 38, jobs: 92, followers: 540, since: '2023-02-14', radius: 70,
  },
  {
    id: 'wame-sechele', name: 'Wame Sechele', gender: 'm', avatar: '/images/avatars/m11.webp', categories: ['solar'], cityId: 'maun', area: 'Disaneng',
    headline: 'Off-grid solar for homes, cattle posts & camps',
    bio: 'No grid? No problem. I design off-grid solar systems with battery storage for homes, cattle posts and tourism camps. Solar water pumping too.',
    years: 9, rate: 250, callout: 250, certs: ['Solar PV Installer (BOTEC)', 'Off-grid systems design'], skills: ['Off-grid PV', 'Solar pumping', 'Battery banks', 'System maintenance'],
    rating: 4.9, reviews: 36, jobs: 71, followers: 1270, since: '2022-07-19', radius: 300,
  },
  {
    id: 'gaone-modise', name: 'Gaone Modise', gender: 'f', avatar: '/images/avatars/f8.webp', categories: ['carpentry', 'handyman'], cityId: 'gaborone', area: 'Broadhurst',
    headline: 'Furniture maker & joiner · custom pieces, repairs',
    bio: 'I build custom furniture and fix the pieces you love. Vanities, shelving, beds, decks — designed with you and built to last.',
    years: 6, rate: 180, callout: 0, certs: ['Diploma in Furniture Design (BTI)'], skills: ['Custom furniture', 'Vanities', 'Decks', 'Shelving', 'Restoration'],
    rating: 4.93, reviews: 52, jobs: 104, followers: 3010, since: '2022-01-26', insured: true, topRated: true,
  },
  {
    id: 'boitumelo-mosweu', name: 'Boitumelo Mosweu', gender: 'm', avatar: '/images/avatars/m12.webp', categories: ['roofing', 'building'], cityId: 'serowe', area: 'Botalaote',
    headline: 'Roofing, trusses & ceilings · Central District',
    bio: 'From timber trusses to the final ridge cap, I build roofs that stand up to Serowe storms. Also ceilings, fascia boards and gutters.',
    years: 14, rate: 180, callout: 100, certs: ['BQA Roofing', 'Timber truss design'], skills: ['Trusses', 'Roof sheeting', 'Ceilings', 'Fascia & gutters'],
    rating: 4.72, reviews: 44, jobs: 101, followers: 620, since: '2022-10-02', radius: 100,
  },
  {
    id: 'kgomotso-ramaphane', name: 'Kgomotso Ramaphane', gender: 'm', avatar: '/images/avatars/m13.webp', categories: ['appliances', 'aircon'], cityId: 'selebi-phikwe', area: 'Botshabelo',
    headline: 'Appliance repairs · fridges, washers, stoves & air-cons',
    bio: "Don't replace it — repair it. I fix most major brands and carry common spares. 3-month warranty on all repairs.",
    years: 10, rate: 160, callout: 100, certs: ['Refrigeration (BQA)', 'Samsung & LG service partner'], skills: ['Fridges', 'Washing machines', 'Stoves', 'Microwaves', 'Air-cons'],
    rating: 4.74, reviews: 81, jobs: 260, followers: 710, since: '2022-03-29', radius: 60,
  },
  {
    id: 'imran-desai', name: 'Imran Desai', gender: 'm', avatar: '/images/avatars/m14.webp', categories: ['building', 'handyman', 'tiling'], cityId: 'gaborone', area: 'Gaborone North',
    headline: 'Renovation contractor · kitchens, bathrooms & extensions',
    bio: 'Full-service renovations with one point of contact. I coordinate builders, plumbers, electricians and tilers, and give you a fixed-price quote with a timeline you can hold me to.',
    years: 12, rate: 260, callout: 0, certs: ['CIPA registered contractor', 'NHBRC-style workmanship guarantee'], skills: ['Renovations', 'Project management', 'Kitchens', 'Bathrooms', 'Extensions'],
    rating: 4.68, reviews: 47, jobs: 83, followers: 1350, since: '2021-12-11', insured: true,
  },
]

export const pros: Pro[] = seeds.map((s, i) => {
  const city = cityById[s.cityId]
  const r = rng(1000 + i * 17)
  const primary = s.categories[0]
  return {
    id: s.id,
    name: s.name,
    gender: s.gender,
    avatar: s.avatar,
    cover: cover(primary, i),
    headline: s.headline,
    bio: s.bio,
    categories: s.categories,
    cityId: s.cityId,
    area: s.area,
    lat: city.lat + (r() - 0.5) * 0.06,
    lng: city.lng + (r() - 0.5) * 0.06,
    rating: s.rating,
    reviewCount: s.reviews,
    jobsDone: s.jobs,
    yearsExp: s.years,
    responseMins: [8, 12, 15, 20, 30, 45, 60][Math.floor(r() * 7)],
    hourlyRate: s.rate,
    calloutFee: s.callout,
    languages: s.langs ?? ['English', 'Setswana'],
    verified: true,
    topRated: !!s.topRated,
    insured: !!s.insured,
    availableToday: r() > 0.35,
    followers: s.followers,
    following: Math.floor(40 + r() * 300),
    memberSince: s.since,
    certifications: s.certs,
    skills: s.skills,
    serviceRadiusKm: s.radius ?? 40,
    portfolio: portfolio(s.id, s.categories, i, 9, `${s.area}, ${city.name}`, 77 + i),
  }
})

// A couple of before/after showcase items
const tsh = pros.find((p) => p.id === 'tshepo-dintwe')!
tsh.portfolio[0] = { id: 'tshepo-ba1', image: '/images/work/tiling-1.webp', beforeImage: '/images/work/tiling-6.webp', title: 'Bathroom makeover — before & after', location: 'Gaborone West', price: 14500 }
const tum = pros.find((p) => p.id === 'tumelo-kebonang')!
tum.portfolio[0] = { id: 'tumelo-ba1', image: '/images/work/aircon-5.webp', beforeImage: '/images/work/aircon-3.webp', title: 'Air-con deep clean — before & after', location: 'Block 8, Gaborone', price: 650 }

export const proById = Object.fromEntries(pros.map((p) => [p.id, p])) as Record<string, Pro>
