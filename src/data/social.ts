import { gigs } from './gigs'
import { img } from './images'
import { pros, proById, rng } from './pros'
import { ago, NOW } from './time'
import type { CategoryId, Person, Post, Review, Story } from './types'

export const ME_ID = 'me'

export const people: Person[] = [
  { id: ME_ID, name: 'Lorato Kgosi', cityId: 'gaborone', area: 'Phakalane' },
  { id: 'c1', name: 'Kitso Mogapi', cityId: 'gaborone', area: 'Block 8' },
  { id: 'c2', name: 'Dikeledi Pule', cityId: 'gaborone', area: 'Broadhurst' },
  { id: 'c3', name: 'Tebogo Mokgwathi', cityId: 'tlokweng', area: 'Tlokweng Central' },
  { id: 'c4', name: 'Naledi Sento', cityId: 'gaborone', area: 'Phase 2' },
  { id: 'c5', name: 'Mei Lin Chen', avatar: '/images/avatars/f10.webp', cityId: 'gaborone', area: 'CBD' },
  { id: 'c6', name: 'Arjun Mehta', avatar: '/images/avatars/m16.webp', cityId: 'francistown', area: 'Somerset' },
  { id: 'c7', name: 'Lame Mphoeng', cityId: 'mogoditshane', area: 'Mogoditshane Central' },
  { id: 'c8', name: 'Peter van Wyk', avatar: '/images/avatars/m17.webp', cityId: 'maun', area: 'Matlapana' },
  { id: 'c9', name: 'Ontiretse Baitshepi', cityId: 'francistown', area: 'Area W' },
  { id: 'c10', name: 'Priya Naidoo', avatar: '/images/avatars/f11.webp', cityId: 'gaborone', area: 'Phakalane' },
  { id: 'c11', name: 'Mothusi Kelapile', cityId: 'molepolole', area: 'Ntloedibe' },
  { id: 'c12', name: 'Sarah Thompson', avatar: '/images/avatars/f9.webp', cityId: 'kasane', area: 'Plateau' },
  { id: 'c13', name: 'Kaone Mosimanegape', cityId: 'gaborone', area: 'Gaborone West' },
  { id: 'c14', name: 'Bakang Ditshwanelo', cityId: 'palapye', area: 'Lotsane' },
  { id: 'c15', name: 'Omar Haddad', avatar: '/images/avatars/m15.webp', cityId: 'gaborone', area: 'Village' },
  { id: 'c16', name: 'Tshiamo Rapula', cityId: 'lobatse', area: 'Peleng' },
  { id: 'c17', name: 'Gorata Mabe', cityId: 'serowe', area: 'Serowe Central' },
  { id: 'c18', name: 'Kefilwe Moatlhodi', cityId: 'selebi-phikwe', area: 'Botshabelo' },
  { id: 'c19', name: 'David Okafor', avatar: '/images/avatars/m20.webp', cityId: 'gaborone', area: 'Block 6' },
  { id: 'c20', name: 'Amantle Seleka', cityId: 'gaborone', area: 'Mokolodi' },
]

export const personById = Object.fromEntries(people.map((p) => [p.id, p])) as Record<string, Person>

/** Anyone who can author content: a person or a pro. */
export function author(id: string): { name: string; avatar?: string; isPro: boolean; id: string } {
  const pro = proById[id]
  if (pro) return { id, name: pro.name, avatar: pro.avatar, isPro: true }
  const p = personById[id]
  return { id, name: p?.name ?? 'FixIt user', avatar: p?.avatar, isPro: false }
}

// ---------- Reviews ----------
const reviewBank: Record<CategoryId, { t: string; x: string }[]> = {
  plumbing: [
    { t: 'Geyser sorted the same day', x: 'Our geyser burst on a Sunday morning. Arrived within an hour, explained the options and had a new one in by afternoon. Very neat work.' },
    { t: 'Fixed a leak two others missed', x: 'Two other plumbers could not find the leak under our slab. Found it in 30 minutes with a moisture meter. Honest price too.' },
    { t: 'Professional and clean', x: 'Replaced all the taps in the kitchen and bathroom. Covered the floor, cleaned up afterwards. Will definitely book again.' },
    { t: 'Great value', x: 'Quote was clear and the final price matched exactly. Drain unblocked and he showed me how to avoid it next time. Ke a leboga!' },
  ],
  electrical: [
    { t: 'COC done in time for our sale', x: 'Needed a COC urgently for a property transfer. Inspection, fixes and certificate in two days. Lifesaver.' },
    { t: 'Safe, tidy and explained everything', x: 'Upgraded our old DB board. Explained every breaker and labelled everything. Felt very safe having her in our home.' },
    { t: 'Lights look amazing', x: 'Installed downlights in the lounge and outside security lights. Neat channels, no mess. Highly recommend.' },
    { t: 'Found the fault quickly', x: 'Our earth leakage kept tripping for weeks. Traced it to the outside plug within an hour. Fair callout fee.' },
  ],
  handyman: [
    { t: 'Ticked off my whole list', x: 'TV mounted, curtain rails up, two doors fixed and a dripping tap sorted in one afternoon. Excellent.' },
    { t: 'Reliable and friendly', x: 'On time, polite and fast. Assembled two beds and a wardrobe from the furniture shop. Will use again.' },
    { t: 'Saved me so much time', x: 'Shelves are perfectly level and he even brought the right wall plugs for our brick walls. Great service.' },
  ],
  carpentry: [
    { t: 'Our dream kitchen', x: 'The kitchen units are beautiful and solid. Measured carefully, showed us a sketch and fitted everything in two days.' },
    { t: 'Wardrobes are perfect', x: 'Built-in wardrobes in two bedrooms. Soft-close everything, great finish. Delivered exactly when promised.' },
    { t: 'Skilled craftsmanship', x: 'Repaired our old wooden doors instead of replacing them. They look and close like new. Real skill.' },
  ],
  painting: [
    { t: 'House looks brand new', x: 'Painted the whole outside and the boundary wall. Crisp lines, no drips on the paving. Neighbours keep asking who did it!' },
    { t: 'Amazing colour advice', x: 'Helped me pick colours for the lounge and bedrooms. The team was respectful and finished a day early.' },
    { t: 'Neat and professional', x: 'Furniture fully covered, everything taped. Two even coats. Very happy with the result and the price.' },
  ],
  tiling: [
    { t: 'Bathroom transformed', x: 'Complete bathroom renovation. Waterproofing done properly, tiles perfectly aligned. It feels like a hotel bathroom now.' },
    { t: 'Perfectly level floors', x: 'Large 60×60 tiles in our open-plan area — perfectly level, tight grout lines. Very skilled.' },
    { t: 'Worth every pula', x: 'Re-tiled our shower and re-grouted the whole bathroom. No more leaks into the bedroom. Thank you!' },
  ],
  welding: [
    { t: 'Beautiful sliding gate', x: 'Gate and motor installed. Runs smoothly and quietly, and the design matches our house perfectly. Top workmanship.' },
    { t: 'Strong burglar bars', x: 'Burglar bars for all windows and a trellis door. Solid steel, neatly painted. We feel much safer.' },
    { t: 'Carport built fast', x: 'Double carport done in under a week. Strong structure, good drainage on the roof. Recommended.' },
  ],
  roofing: [
    { t: 'No more leaks!', x: 'Our roof leaked every rainy season for years. Found three problem areas and waterproofed them. Dry through the last storm.' },
    { t: 'Professional roof replacement', x: 'Replaced our old rusted roof with new IBR. Good safety practices and cleaned up all the old sheets.' },
    { t: 'Honest assessment', x: "Told us we didn't need a whole new roof, just repairs. Saved us thousands. Very trustworthy." },
  ],
  solar: [
    { t: 'Load-shedding no longer matters', x: 'Hybrid system installed in a day. Fridge, Wi-Fi, TV and lights all run during outages. Monitoring app is great.' },
    { t: 'Electricity bill halved', x: 'Solar geyser plus 3kW system. Our BPC bill has dropped by more than half. Very knowledgeable installer.' },
    { t: 'Honest sizing', x: 'Recommended a smaller system than another company quoted — and it is exactly right for us. Appreciated the honesty.' },
  ],
  aircon: [
    { t: 'Ice cold again', x: 'Serviced and regassed three units before the October heat. Running like new. Quick and friendly.' },
    { t: 'Neat installation', x: 'New split unit installed with tidy trunking and proper drainage. Explained how to clean the filters.' },
    { t: 'Fridge fixed fast', x: 'Fridge stopped cooling — fixed the same day. Saved me buying a new one!' },
  ],
  appliances: [
    { t: 'Washing machine saved', x: 'Replaced a worn bearing and it is quiet again. Fair price and 3-month warranty.' },
    { t: 'Quick diagnosis', x: 'Stove element and thermostat replaced in one visit. Carries spares, which saved a second trip.' },
  ],
  building: [
    { t: 'Extension finished on schedule', x: 'Two-room extension done on schedule and on budget. Kept us updated with photos every day.' },
    { t: 'Solid boundary wall', x: 'Built a 30m boundary wall with pillars. Straight and strong. Team was disciplined and tidy.' },
    { t: 'Great project manager', x: 'Managed our whole renovation — materials, team and inspections. Took the stress off us completely.' },
  ],
  garden: [
    { t: 'Garden is thriving', x: 'Designed a water-wise garden with indigenous plants and drip irrigation. Looks great and our water bill went down.' },
    { t: 'Reliable monthly service', x: 'Comes every second week, lawn always neat and edges crisp. Very dependable.' },
  ],
  cleaning: [
    { t: 'Got my full deposit back', x: 'End-of-lease clean was so thorough the landlord returned my full deposit. Inside the oven and cupboards spotless.' },
    { t: 'Post-construction miracle', x: 'After our renovation there was dust everywhere. The team made the house spotless in one day.' },
    { t: 'Windows sparkle', x: 'All windows inside and out, streak-free. Friendly team and good value.' },
  ],
  paving: [
    { t: 'Driveway looks fantastic', x: 'New paved driveway with proper drainage. No more mud in the rainy season. Excellent workmanship.' },
    { t: 'Level and neat', x: 'Paved our back yard and walkways. Everything level and the kerbing is perfect.' },
  ],
}

const softNotes = [
  ' Started about an hour later than planned, but kept me updated.',
  ' Only small thing: had to come back for one missing part, but no extra charge.',
  ' Took a bit longer than quoted, but the quality was worth it.',
]
const replies = [
  'Thank you so much — it was a pleasure working with you!',
  'Ke a leboga! Call me anytime.',
  'Thanks for the kind words. Enjoy it!',
  'Appreciate you! See you next time.',
]

export const reviews: Review[] = []
const customerIds = people.filter((p) => p.id !== ME_ID).map((p) => p.id)

pros.forEach((pro, pi) => {
  const r = rng(9000 + pi * 13)
  const count = 6 + Math.floor(r() * 4)
  const proGigs = gigs.filter((g) => g.proId === pro.id)
  for (let k = 0; k < count; k++) {
    const cat = pro.categories[k % pro.categories.length]
    const bank = reviewBank[cat]
    const pick = bank[(k + pi) % bank.length]
    const stars = r() < 0.82 ? 5 : 4
    const daysAgo = Math.floor(2 + k * 9 + r() * 8)
    const d = new Date(NOW)
    d.setDate(d.getDate() - daysAgo)
    const gig = proGigs.find((g) => g.categoryId === cat)
    reviews.push({
      id: `${pro.id}-r${k}`,
      proId: pro.id,
      gigId: gig?.id,
      authorId: customerIds[(pi * 3 + k * 5) % customerIds.length],
      rating: stars,
      date: d.toISOString(),
      title: pick.t,
      text: pick.x + (stars === 4 ? softNotes[(k + pi) % softNotes.length] : ''),
      photos: r() < 0.45 ? [img(cat, pi + k + 4), ...(r() < 0.4 ? [img(cat, pi + k + 5)] : [])] : [],
      price: gig ? gig.packages[Math.floor(r() * 3)].price : Math.round(pro.hourlyRate * (2 + r() * 6)),
      reply: r() < 0.5 ? replies[(k + pi) % replies.length] : undefined,
    })
  }
})

export const reviewsForPro = (proId: string) => reviews.filter((r) => r.proId === proId)

// ---------- Feed posts ----------
const c = (id: string, authorId: string, text: string, hours: number) => ({ id, authorId, text, date: ago(hours) })

export const posts: Post[] = [
  { id: 'p1', kind: 'beforeAfter', authorId: 'tshepo-dintwe', images: ['/images/work/tiling-6.webp', '/images/work/tiling-1.webp'], caption: 'Before ➜ after. Full bathroom makeover in Gaborone West: strip-out, waterproofing, wall & floor tiles, new bath. 8 working days. Swipe the slider to see the difference 👀', categoryId: 'tiling', location: 'Gaborone West', date: ago(3), likes: 842, comments: [c('p1c1', 'c4', 'This is beautiful! Are you available in January?', 2), c('p1c2', 'tshepo-dintwe', '@Naledi yes! Send me a quote request and I will come measure 🙏', 2), c('p1c3', 'c13', 'Those grout lines 🔥', 1)] },
  { id: 'p2', kind: 'work', authorId: 'onalenna-seretse', images: ['/images/work/solar-1.webp', '/images/work/solar-2.webp'], caption: "5kW hybrid system + 10kWh lithium battery installed in Broadhurst today ☀️ This family won't notice the next outage. Ask me how to size a system for YOUR house.", categoryId: 'solar', location: 'Broadhurst, Gaborone', date: ago(5), likes: 1290, comments: [c('p2c1', 'c2', 'How much for something like this roughly?', 4), c('p2c2', 'onalenna-seretse', 'Systems like this start around P42,000 installed. DM me your monthly BPC bill and I will size it for free.', 4), c('p2c3', 'c19', 'Best investment we made this year honestly', 3)] },
  { id: 'p3', kind: 'request', authorId: 'c7', images: ['/images/work/welding-7.webp'], caption: 'Looking for a welder in Mogoditshane to build a sliding gate similar to this one, about 4.5m wide, with a motor. Budget around P9,000. Please send quotes 🙏', categoryId: 'welding', location: 'Mogoditshane', date: ago(6), likes: 34, budget: 9000, comments: [c('p3c1', 'thabo-kgosidintsi', 'Dumela Lame, I am 5 minutes from you in Nkoyaphiri. Sent you a quote 👍', 5)] },
  { id: 'p4', kind: 'work', authorId: 'lesedi-mothibi', images: ['/images/work/painting-4.webp', '/images/work/painting-3.webp', '/images/work/painting-7.webp'], caption: 'Yellow is the new happy 💛 Exterior repaint with Weatherguard + white trims. Proper prep = paint that lasts through the rainy season.', categoryId: 'painting', location: 'Tlokweng', date: ago(9), likes: 2034, comments: [c('p4c1', 'c10', 'Love this colour!', 8), c('p4c2', 'c3', 'Do you do boundary walls too?', 7), c('p4c3', 'lesedi-mothibi', 'Yes we do! Check my "Exterior walls" service on my profile 😊', 7)] },
  { id: 'p5', kind: 'tip', authorId: 'kagiso-molefe', images: ['/images/work/plumbing-4.webp'], caption: "💡 Plumber tip: if your geyser's overflow pipe drips constantly, your pressure valve may be faulty. Don't ignore it — it wastes water and money. Turn the geyser isolator off and call a pro before it bursts.", categoryId: 'plumbing', location: 'Block 6, Gaborone', date: ago(14), likes: 1567, comments: [c('p5c1', 'c1', 'Mine has been dripping for weeks 😬 booking you now', 12), c('p5c2', 'kagiso-molefe', 'Good call Kitso! See you tomorrow.', 11)] },
  { id: 'p6', kind: 'work', authorId: 'kabelo-tau', images: ['/images/work/carpentry-3.webp', '/images/work/carpentry-1.webp'], caption: 'Delivered and installed this kitchen in Francistown this week. Oak-look doors, soft-close everything, and a breakfast nook 🍳 Built in my Monarch workshop.', categoryId: 'carpentry', location: 'Monarch, Francistown', date: ago(20), likes: 1876, comments: [c('p6c1', 'c6', 'Superb finish Kabelo!', 18), c('p6c2', 'c9', 'How long from order to install?', 16), c('p6c3', 'kabelo-tau', 'Usually 2–3 weeks depending on size 👍', 15)] },
  { id: 'p7', kind: 'beforeAfter', authorId: 'tumelo-kebonang', images: ['/images/work/aircon-3.webp', '/images/work/aircon-5.webp'], caption: "This is what a 3-year-old unserviced air-con looks like inside 😷 After a deep clean it's cooling like new and using less power. Book your service before the October heat!", categoryId: 'aircon', location: 'Block 8, Gaborone', date: ago(26), likes: 967, comments: [c('p7c1', 'c15', 'Wow I need to book this', 24)] },
  { id: 'p8', kind: 'work', authorId: 'thabo-kgosidintsi', images: ['/images/work/welding-1.webp', '/images/work/welding-3.webp'], caption: 'Workshop day 🔥 Fabricating burglar bar panels for a 6-window job in Mogoditshane. Galvanised steel, then two coats of enamel.', categoryId: 'welding', location: 'Nkoyaphiri, Mogoditshane', date: ago(30), likes: 743, comments: [] },
  { id: 'p9', kind: 'request', authorId: 'c12', images: [], caption: 'Need an electrician in Kasane to check our lodge generator change-over switch — it keeps tripping. Can anyone travel from Maun this week?', categoryId: 'electrical', location: 'Kasane', date: ago(33), likes: 12, budget: 2500, comments: [c('p9c1', 'katlego-phiri', 'Hi Sarah, I work on lodge systems regularly and can be there Thursday. Sending a quote now.', 31)] },
  { id: 'p10', kind: 'work', authorId: 'refilwe-ntshole', images: ['/images/work/garden-1.webp', '/images/work/garden-2.webp'], caption: 'Lush without wasting water 🌿 This Mokolodi garden runs on drip irrigation and 80% indigenous plants. Lower water bills, happier garden.', categoryId: 'garden', location: 'Mokolodi', date: ago(40), likes: 1422, comments: [c('p10c1', 'c20', 'Refilwe did ours too and it is still gorgeous a year later 💚', 38)] },
  { id: 'p11', kind: 'work', authorId: 'masego-letsholo', images: ['/images/work/cleaning-1.webp'], caption: 'Move-out clean complete ✨ Landlord inspection passed with zero comments. Another deposit saved! Booking for December is filling up.', categoryId: 'cleaning', location: 'Extension 12', date: ago(46), likes: 688, comments: [] },
  { id: 'p12', kind: 'work', authorId: 'mpho-gaolathe', images: ['/images/work/roofing-1.webp', '/images/work/roofing-2.webp'], caption: 'Rainy season prep in Gerald Estates 🌧️ Replaced 14 rusted IBR sheets and sealed all the screws. Book your roof inspection before the storms come.', categoryId: 'roofing', location: 'Gerald Estates, Francistown', date: ago(52), likes: 534, comments: [c('p12c1', 'c9', 'Please check mine too, it leaked last year', 50)] },
  { id: 'p13', kind: 'tip', authorId: 'neo-sebina', images: ['/images/work/electrical-5.webp'], caption: '⚡ Selling your house? You need a valid electrical Certificate of Compliance (COC) for transfer. Book the inspection EARLY — fixing faults can take a few days. Happy to answer questions below 👇', categoryId: 'electrical', location: 'Phakalane', date: ago(60), likes: 1103, comments: [c('p13c1', 'c2', 'How long is a COC valid?', 58), c('p13c2', 'neo-sebina', 'Generally 2 years for a transfer, as long as no changes are made to the installation.', 57)] },
  { id: 'p14', kind: 'work', authorId: 'gaone-modise', images: ['/images/work/carpentry-4.webp', '/images/work/carpentry-6.webp'], caption: 'Custom vanity + garden deck for a client in Broadhurst 🪵 Hand-finished and sealed for outdoor use. Women in trades, let\'s go! 💪🏾', categoryId: 'carpentry', location: 'Broadhurst', date: ago(70), likes: 2310, comments: [c('p14c1', 'c4', 'Inspiring!! Beautiful work', 69), c('p14c2', 'lesedi-mothibi', 'Proud of you sis 👏🏾', 68)] },
  { id: 'p15', kind: 'work', authorId: 'goitseone-moremi', images: ['/images/work/building-5.webp', '/images/work/building-2.webp'], caption: 'Slab day on our 2-room extension in Molepolole 🧱 Foundations to wall plate in 12 working days. Next: roof.', categoryId: 'building', location: 'Borakalalo, Molepolole', date: ago(80), likes: 612, comments: [] },
  { id: 'p16', kind: 'request', authorId: 'c14', images: [], caption: 'Anyone in Palapye who can paint a 3-bedroom house inside? Looking to start mid-December. Budget P5,000.', categoryId: 'painting', location: 'Palapye', date: ago(85), likes: 9, budget: 5000, comments: [c('p16c1', 'phenyo-tshekiso', "Hi Bakang, I'm in Lotsane — happy to come quote this week.", 83)] },
  { id: 'p17', kind: 'work', authorId: 'wame-sechele', images: ['/images/work/solar-4.webp'], caption: 'Off-grid solar for a cattle post outside Maun: 8 panels, 10kWh battery and a solar borehole pump. No more diesel runs! 🐄☀️', categoryId: 'solar', location: 'Disaneng, Maun', date: ago(96), likes: 1580, comments: [c('p17c1', 'c8', 'Brilliant work Wame', 95)] },
]

export const stories: Story[] = [
  { proId: 'onalenna-seretse', images: ['/images/work/solar-5.webp', '/images/work/solar-6.webp'], caption: 'Today on site in Broadhurst ☀️' },
  { proId: 'lesedi-mothibi', images: ['/images/work/painting-2.webp', '/images/work/painting-5.webp'], caption: 'Prep is everything 🎨' },
  { proId: 'thabo-kgosidintsi', images: ['/images/work/welding-2.webp'], caption: 'Workshop sparks 🔥' },
  { proId: 'kagiso-molefe', images: ['/images/work/plumbing-1.webp', '/images/work/plumbing-5.webp'], caption: 'Emergency call-out, Block 6' },
  { proId: 'gaone-modise', images: ['/images/work/carpentry-2.webp'], caption: 'New piece drying 🪵' },
  { proId: 'tshepo-dintwe', images: ['/images/work/tiling-3.webp', '/images/work/tiling-4.webp'], caption: 'Bath surround progress' },
  { proId: 'refilwe-ntshole', images: ['/images/work/garden-3.webp'], caption: 'Fresh lawn 🌱' },
  { proId: 'neo-sebina', images: ['/images/work/electrical-2.webp'], caption: 'Lighting job, Phakalane' },
  { proId: 'kabelo-tau', images: ['/images/work/carpentry-5.webp'], caption: 'Spice rack for a client' },
  { proId: 'masego-letsholo', images: ['/images/work/cleaning-6.webp'], caption: 'Windows day 🧽' },
]
