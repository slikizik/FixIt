import { img } from './images'
import { pros, rng } from './pros'
import type { CategoryId, Gig, Package } from './types'

type Tpl = { title: string; description: string; tiers: [number, number, number]; names: [string, string, string]; desc: [string, string, string]; days: [number, number, number]; features: string[]; inc: [number, number, number] }

// Each tier gets the first N features ticked (inc), so packages compare cleanly like a marketplace listing.
const templates: Record<CategoryId, Tpl[]> = {
  plumbing: [
    { title: 'I will fix leaking taps, toilets and blocked drains', description: 'Fast, tidy repairs for everyday plumbing headaches. I arrive with common parts (washers, cisterns, mixers, traps), find the cause and fix it properly — not just a patch.', tiers: [250, 550, 950], names: ['Quick fix', 'Home repair', 'Full check'], desc: ['1 tap, toilet or drain issue (up to 1 hr)', 'Up to 3 issues + drain unblocking', 'Whole-home plumbing inspection + 5 fixes'], days: [1, 1, 2], features: ['Labour included', 'Basic parts carried', 'Drain unblocking', 'Leak detection', 'Written report & photos'], inc: [2, 4, 5] },
    { title: 'I will install or replace your geyser (100–200L)', description: 'Burst geyser? I remove the old unit, install the new one with all safety valves, test pressure and dispose of the old geyser responsibly.', tiers: [900, 1800, 4800], names: ['Labour only', 'Install + valves', 'Supply & install'], desc: ['You supply the geyser & parts', 'Includes new valves, drip tray & pressure test', 'New 150L geyser supplied, fitted and certified'], days: [1, 1, 2], features: ['Old geyser removal', 'Pressure & thermostat test', 'Safety valves & drip tray', 'New 150L geyser supplied', '12-month workmanship warranty'], inc: [2, 3, 5] },
  ],
  electrical: [
    { title: 'I will install lights, plugs and fix your DB board', description: 'Licensed electrical work for homes and small shops. New plug points, light fittings, isolators and DB board breaker replacements — all to code.', tiers: [300, 700, 1500], names: ['Small job', 'Room upgrade', 'DB overhaul'], desc: ['1–2 lights or plugs', 'Up to 6 points + new circuit', 'DB board upgrade with earth-leakage'], days: [1, 1, 2], features: ['Licensed wireman', 'Materials quoted upfront', 'New circuit', 'Earth-leakage protection', 'Compliance check'], inc: [2, 3, 5] },
    { title: 'I will rewire your house and issue a COC certificate', description: 'Selling or buying? I inspect your installation, fix any faults and issue a Certificate of Compliance. Full rewires for older homes also available.', tiers: [1500, 4500, 9500], names: ['COC inspection', 'Inspect + fix', 'Full rewire'], desc: ['Inspection & COC if compliant', 'Inspection, repairs and COC', 'Complete rewire of a 3-bedroom home'], days: [1, 3, 7], features: ['Full inspection report', 'Certificate of Compliance', 'Fault repairs', 'New wiring & conduits', 'New DB board'], inc: [2, 3, 5] },
  ],
  handyman: [
    { title: 'I will mount TVs, shelves, curtains and do small repairs', description: 'That list of small jobs you keep putting off? Book me for an hour or half a day and I will tick them off with my own tools.', tiers: [200, 450, 850], names: ['1 hour', 'Half day', 'Full day'], desc: ['1 task, e.g. TV mount', 'Up to 4 hours of tasks', 'Up to 8 hours of tasks'], days: [1, 1, 1], features: ['Own tools', 'Wall plugs & screws', 'Clean-up', 'Furniture assembly', 'Minor plumbing & electrical'], inc: [2, 4, 5] },
    { title: 'I will assemble furniture and fix doors and locks', description: 'Flat-pack beds, wardrobes and desks assembled quickly. Sticking doors planed and re-hung; locks and handles replaced.', tiers: [180, 400, 750], names: ['1 item', '3 items', 'Move-in pack'], desc: ['1 piece of furniture', 'Up to 3 pieces', 'Up to 6 pieces + 2 door/lock fixes'], days: [1, 1, 2], features: ['Assembly', 'Packaging removed', 'Wall anchoring', 'Door planing', 'Lock replacement'], inc: [2, 3, 5] },
  ],
  carpentry: [
    { title: 'I will build and fit built-in wardrobes and kitchen cupboards', description: 'Made-to-measure units built in my workshop and installed in 1–2 days. Choose melamine, supawood or solid wood finishes.', tiers: [2500, 6500, 14000], names: ['Single wardrobe', 'Main bedroom', 'Full kitchen'], desc: ['1.2m built-in wardrobe', 'Wall-to-wall wardrobe with drawers', 'Kitchen units up to 4m with tops'], days: [5, 10, 18], features: ['Site measure & 3D sketch', 'Soft-close hinges', 'Installation', 'Worktops included', 'Handles & lighting'], inc: [3, 3, 5] },
    { title: 'I will repair and re-hang doors, skirting and ceilings', description: 'Doors that drag, broken skirting, sagging ceiling boards — I repair or replace them neatly and match existing finishes.', tiers: [350, 800, 1600], names: ['Door fix', 'Room refresh', 'Ceiling job'], desc: ['1 door planed & re-hung', 'Doors + skirting for 1 room', 'Ceiling boards for 1 room'], days: [1, 2, 3], features: ['Labour', 'Hinges & screws', 'Skirting replacement', 'Ceiling boards', 'Paint-ready finish'], inc: [2, 3, 5] },
  ],
  painting: [
    { title: 'I will paint your rooms or your whole home inside', description: 'Proper preparation — filling, sanding, priming — then two coats of quality paint. Furniture covered, lines taped, everything cleaned after.', tiers: [900, 2800, 6500], names: ['1 room', '3 rooms', 'Whole home'], desc: ['1 room up to 16m² floor', '3 rooms + passage', '3-bed home, walls & ceilings'], days: [1, 3, 6], features: ['Crack filling', 'Two coats', 'Ceilings', 'Paint supplied', 'Colour consultation'], inc: [2, 3, 5] },
    { title: 'I will paint exterior walls, boundary walls and roofs', description: 'Weather-resistant exterior coatings that handle Botswana sun and storms. High-pressure wash, repair and paint.', tiers: [2200, 5500, 12000], names: ['Boundary wall', 'House exterior', 'Exterior + roof'], desc: ['Up to 40m of boundary wall', 'Single-storey exterior', 'Exterior walls + roof paint'], days: [2, 4, 7], features: ['Pressure wash', 'Crack repair', 'Weatherguard paint', 'Roof paint', 'Scaffolding'], inc: [2, 3, 5] },
  ],
  tiling: [
    { title: 'I will tile your floors and walls (supply or labour only)', description: 'Level, straight, well-grouted tiling for floors and walls. I can supply tiles at trade prices or install yours.', tiers: [1200, 3000, 6500], names: ['Up to 10m²', 'Up to 30m²', 'Up to 70m²'], desc: ['Small room or splashback', 'Large room or open-plan area', 'Most of a home'], days: [1, 3, 6], features: ['Levelling', 'Adhesive & grout', 'Skirting tiles', 'Old tile removal', 'Tile supply at trade price'], inc: [2, 3, 5] },
    { title: 'I will renovate your bathroom from strip-out to finish', description: 'Complete bathroom makeovers: strip-out, waterproofing, tiling, new fittings and a sparkling finish.', tiers: [600, 2500, 8500], names: ['Re-grout', 'Shower redo', 'Full makeover'], desc: ['Re-grout & seal one bathroom', 'Re-tile shower walls & base', 'Strip-out, waterproof, tile & fit'], days: [1, 3, 8], features: ['Grout & silicone', 'Waterproofing', 'Shower tiling', 'New fittings installed', 'Strip-out & rubble removal'], inc: [1, 3, 5] },
  ],
  welding: [
    { title: 'I will make and install a custom sliding gate with motor', description: 'Workshop-fabricated sliding gates in your choice of design, with Centurion or ET motor, remotes and track.', tiers: [3500, 7500, 14500], names: ['Gate repair', 'New gate', 'Gate + motor'], desc: ['Repair wheels, track & welds', 'New 4m sliding gate, painted', 'New gate + motor + 2 remotes'], days: [2, 7, 10], features: ['Site measure', 'Primer & paint', 'New track & wheels', 'Gate motor', 'Remotes & anti-theft bracket'], inc: [2, 3, 5] },
    { title: 'I will install burglar bars, security doors and carports', description: 'Security that looks good. Burglar bars, trellis doors and shade-net or IBR carports built to last.', tiers: [1200, 3800, 8500], names: ['2 windows', '6 windows', 'Double carport'], desc: ['Burglar bars for 2 windows', 'Bars for 6 windows + 1 security door', 'Steel double carport with IBR roof'], days: [3, 6, 8], features: ['Galvanised steel', 'Painted finish', 'Installation', 'Security door', 'Carport structure'], inc: [3, 4, 5] },
  ],
  roofing: [
    { title: 'I will repair roof leaks and waterproof your roof', description: 'I find the leak, replace damaged sheets or tiles and apply proper waterproofing to keep the rain out this season.', tiers: [650, 1800, 4200], names: ['Leak fix', 'Waterproof', 'Full treatment'], desc: ['Locate & fix 1 leak', 'Waterproof problem areas', 'Whole roof waterproofing & repairs'], days: [1, 2, 4], features: ['Roof inspection', 'Sheet/tile replacement', 'Waterproofing membrane', 'Gutter clean', '2-year guarantee'], inc: [2, 3, 5] },
    { title: 'I will build a new IBR or corrugated roof with ceilings', description: 'New roofs for extensions or full re-roofs: trusses, sheeting, insulation, fascia and ceilings.', tiers: [4500, 12000, 28000], names: ['Re-sheet', 'Extension roof', 'Full roof'], desc: ['Re-sheet up to 40m²', 'New roof for 1–2 rooms', 'Full roof for a 3-bed home'], days: [3, 6, 12], features: ['Sheeting', 'Trusses', 'Insulation', 'Ceilings', 'Fascia & gutters'], inc: [1, 3, 5] },
  ],
  solar: [
    { title: 'I will install a solar geyser (150L–300L)', description: 'Cut your electricity bill. Solar geyser supply and installation, or convert your existing geyser with a solar kit.', tiers: [1200, 6500, 9800], names: ['Install only', '150L system', '300L system'], desc: ['You supply the solar geyser', '150L direct system supplied & fitted', '300L system for big families'], days: [1, 2, 2], features: ['Installation & plumbing', 'Roof mounting', 'Solar geyser supplied', 'Electrical backup element', '5-year tank warranty'], inc: [2, 4, 5] },
    { title: 'I will design and install your home solar & backup power', description: 'Stay powered through outages. Hybrid inverter + lithium battery + panels, sized for your actual use.', tiers: [8500, 24000, 48000], names: ['Backup kit', '3kW hybrid', '8kW hybrid'], desc: ['Inverter + battery for lights & Wi-Fi', '3kW inverter, 5kWh battery, 4 panels', '8kW inverter, 10kWh battery, 12 panels'], days: [1, 2, 4], features: ['Load assessment', 'Inverter & battery', 'Solar panels', 'Monitoring app', 'COC certificate'], inc: [2, 3, 5] },
  ],
  aircon: [
    { title: 'I will service, regas and clean your air-conditioner', description: 'Keep cool and cut power use. Filter & coil cleaning, gas top-up and a full performance check.', tiers: [350, 650, 1200], names: ['1 unit', '2 units', '4 units'], desc: ['Service 1 split unit', 'Service 2 split units', 'Service 4 split units'], days: [1, 1, 1], features: ['Filter clean', 'Coil deep clean', 'Gas top-up', 'Drain line flush', 'Performance report'], inc: [2, 4, 5] },
    { title: 'I will supply and install split air-conditioners', description: 'Inverter split units supplied and installed with neat trunking and drainage. Popular brands at good prices.', tiers: [1200, 7800, 14500], names: ['Install only', '12000 BTU', '2 × 12000 BTU'], desc: ['You supply the unit', '12000 BTU inverter supplied & fitted', 'Two units supplied & fitted'], days: [1, 2, 2], features: ['Bracket & trunking', 'Up to 3m piping', 'Unit supplied', 'Vacuum & commissioning', '12-month warranty'], inc: [2, 4, 5] },
  ],
  appliances: [
    { title: 'I will repair your fridge, washing machine or stove', description: 'Diagnose and repair at your home. Common spares carried; 3-month warranty on every repair.', tiers: [250, 600, 1100], names: ['Diagnosis', 'Standard repair', 'Major repair'], desc: ['Fault diagnosis & quote', 'Repair incl. small parts', 'Compressor, motor or PCB repair'], days: [1, 2, 3], features: ['Home visit', 'Fault diagnosis', 'Small parts included', 'Major parts', '3-month warranty'], inc: [2, 3, 5] },
  ],
  building: [
    { title: 'I will build extensions, rooms and boundary walls', description: 'Quality brickwork from foundations to wall plate. I can manage the whole project or work with your plans and team.', tiers: [3500, 18000, 45000], names: ['Boundary wall', 'Room extension', 'Two-room extension'], desc: ['Up to 20m of boundary wall', '1 room to wall-plate height', '2 rooms incl. foundations & slab'], days: [5, 14, 28], features: ['Site setting out', 'Foundations', 'Brickwork', 'Lintels & slab', 'Project management'], inc: [3, 4, 5] },
    { title: 'I will plaster, screed and renovate your rooms', description: 'Smooth plaster, level screeds and general renovation work to get rooms ready for paint and tiles.', tiers: [1500, 4500, 9500], names: ['Patch & plaster', 'Room renovation', 'Multi-room'], desc: ['Patch & plaster up to 15m²', '1 room plaster + screed', '3 rooms plaster + screed'], days: [2, 4, 8], features: ['Crack repair', 'Plastering', 'Screeding', 'Rubble removal', 'Materials sourcing'], inc: [2, 4, 5] },
  ],
  garden: [
    { title: 'I will maintain your garden and lawn', description: 'Mowing, edging, weeding and pruning to keep your yard neat all year — once-off or on a monthly plan.', tiers: [250, 700, 1800], names: ['Once-off', 'Monthly (2 visits)', 'Monthly (weekly)'], desc: ['One visit, small yard', 'Two visits a month', 'Four visits a month'], days: [1, 30, 30], features: ['Mowing & edging', 'Weeding', 'Pruning', 'Garden refuse removal', 'Irrigation check'], inc: [2, 4, 5] },
    { title: 'I will design water-wise landscaping and irrigation', description: 'New gardens designed for our climate: indigenous plants, drip irrigation, paving accents and lighting.', tiers: [2500, 7500, 18000], names: ['Design', 'Small garden', 'Full landscape'], desc: ['Site visit & garden design', 'Design + planting up to 50m²', 'Design, irrigation, plants & paving'], days: [3, 7, 14], features: ['Garden design', 'Indigenous plants', 'Drip irrigation', 'Paving accents', 'Garden lighting'], inc: [1, 3, 5] },
  ],
  cleaning: [
    { title: 'I will deep clean your home or do a move-out clean', description: 'A top-to-bottom clean with our own eco products and equipment. Ideal for move-ins, move-outs and after renovations.', tiers: [350, 750, 1500], names: ['Studio / 1 bed', '2–3 bed', '4+ bed / post-build'], desc: ['Up to 1 bedroom', '2–3 bedroom home', 'Large homes or post-construction'], days: [1, 1, 2], features: ['Kitchen & bathrooms', 'Floors & skirting', 'Inside cupboards & oven', 'Windows (inside)', 'Post-construction dust'], inc: [2, 4, 5] },
    { title: 'I will clean windows, carpets and upholstery', description: 'Streak-free windows and fresh carpets and couches with professional machines.', tiers: [300, 650, 1200], names: ['Windows', 'Carpets', 'Full package'], desc: ['Up to 15 windows in & out', 'Carpets in 3 rooms', 'Windows + carpets + 3-seater couch'], days: [1, 1, 1], features: ['Windows', 'Carpet shampoo', 'Upholstery', 'Stain treatment', 'Fast-dry'], inc: [1, 3, 5] },
  ],
  paving: [
    { title: 'I will lay paving for your driveway or yard', description: 'Proper base preparation, compaction and edging, so your paving stays level and drains well.', tiers: [3000, 9000, 18000], names: ['Up to 20m²', 'Up to 60m²', 'Up to 120m²'], desc: ['Walkway or small patio', 'Standard driveway', 'Driveway + yard'], days: [2, 5, 9], features: ['Excavation', 'Base & compaction', 'Paving bricks supplied', 'Kerbing', 'Drainage channels'], inc: [2, 4, 5] },
  ],
}

const tiers: Package['tier'][] = ['Basic', 'Standard', 'Premium']

export const gigs: Gig[] = []

pros.forEach((pro, pi) => {
  const r = rng(5000 + pi * 31)
  // Priced around each pro's level: +/- 15%
  const factor = 0.88 + r() * 0.27
  const picks: { cat: CategoryId; t: Tpl }[] = []
  const [first, second] = pro.categories
  templates[first].forEach((t) => picks.push({ cat: first, t }))
  if (second && templates[second][0]) picks.push({ cat: second, t: templates[second][0] })
  picks.slice(0, 3).forEach(({ cat, t }, gi) => {
    const orders = Math.floor(pro.jobsDone * (0.2 + r() * 0.35))
    gigs.push({
      id: `${pro.id}-g${gi + 1}`,
      proId: pro.id,
      categoryId: cat,
      title: t.title,
      description: t.description,
      images: [img(cat, pi + gi * 3), img(cat, pi + gi * 3 + 1), img(cat, pi + gi * 3 + 2)],
      packages: tiers.map((tier, k) => ({
        tier,
        title: t.names[k],
        price: Math.round((t.tiers[k] * factor) / 10) * 10,
        description: t.desc[k],
        days: t.days[k],
        features: t.features.slice(0, t.inc[k]),
      })),
      orders,
      rating: Math.min(5, Math.round((pro.rating - 0.1 + r() * 0.15) * 10) / 10),
      reviewCount: Math.floor(orders * (0.4 + r() * 0.3)),
    })
  })
})

export const allFeatures = (g: Gig) => g.packages[2].features
export const gigById = Object.fromEntries(gigs.map((g) => [g.id, g])) as Record<string, Gig>
export const gigsByPro = (proId: string) => gigs.filter((g) => g.proId === proId)
