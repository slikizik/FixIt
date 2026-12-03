import { ago, ahead } from './time'
import type { Booking, Conversation, Job, Quote } from './types'

export const seedJobs: Job[] = [
  {
    id: 'j1', title: 'Geyser leaking in main bathroom', categoryId: 'plumbing',
    description: 'Our 150L geyser in the ceiling is dripping through the bathroom ceiling and the overflow pipe runs constantly. It is about 8 years old. Would like a repair if possible, or replacement quote.',
    cityId: 'gaborone', area: 'Phakalane', budget: 2000, when: 'As soon as possible', photos: ['/images/work/plumbing-6.webp'], createdAt: ago(30), status: 'open',
  },
  {
    id: 'j2', title: 'Paint 3 bedrooms, lounge and passage', categoryId: 'painting',
    description: 'Interior repaint before the holidays. Walls only, ceilings are fine. Some small cracks in the lounge need filling. We will choose light neutral colours.',
    cityId: 'gaborone', area: 'Phakalane', budget: 5000, when: 'Before 18 December', photos: [], createdAt: ago(52), status: 'open',
  },
  {
    id: 'j3', title: 'Burglar bars for 6 windows + security door', categoryId: 'welding',
    description: 'Galvanised and painted black. Front door trellis security gate.',
    cityId: 'gaborone', area: 'Phakalane', budget: 4000, when: 'Next week', photos: [], createdAt: ago(240), status: 'booked',
  },
  {
    id: 'j4', title: 'Service 2 split air-cons', categoryId: 'aircon',
    description: 'Lounge and main bedroom units, not serviced in 2 years.',
    cityId: 'gaborone', area: 'Phakalane', when: 'This week', photos: [], createdAt: ago(600), status: 'completed',
  },
]

export const seedQuotes: Quote[] = [
  {
    id: 'q1', jobId: 'j1', proId: 'kagiso-molefe', amount: 1650, status: 'pending', createdAt: ago(26), startDate: 'Tomorrow, 08:00', duration: '3–4 hours',
    breakdown: [{ label: 'Labour — remove & refit geyser connections', amount: 700 }, { label: 'New pressure control valve (400kPa)', amount: 520 }, { label: 'Vacuum breakers ×2 + drip tray', amount: 280 }, { label: 'Call-out fee', amount: 150 }],
    message: 'Dumela Lorato! From your photo it looks like the pressure valve has failed, which is why the overflow runs. The tank itself may still be fine. I will replace the valve set and drip tray and pressure-test. If the tank is leaking, I will quote a replacement on site before doing anything.',
  },
  {
    id: 'q2', jobId: 'j1', proId: 'oratile-motsumi', amount: 1350, status: 'pending', createdAt: ago(22), startDate: 'Friday, 10:00', duration: 'Half day',
    breakdown: [{ label: 'Labour', amount: 600 }, { label: 'Pressure valve + vacuum breakers', amount: 670 }, { label: 'Call-out fee', amount: 80 }],
    message: 'Hi, I can replace the valves and check for tank leaks. I have the parts in stock.',
  },
  {
    id: 'q3', jobId: 'j1', proId: 'imran-desai', amount: 4950, status: 'pending', createdAt: ago(18), startDate: 'Monday, 09:00', duration: '1 day',
    breakdown: [{ label: 'New 150L geyser (Kwikot)', amount: 3400 }, { label: 'Valves, drip tray & fittings', amount: 750 }, { label: 'Labour & disposal', amount: 800 }],
    message: 'At 8 years old I recommend full replacement for peace of mind. Includes a 5-year tank warranty and 12 months on workmanship.',
  },
  {
    id: 'q4', jobId: 'j2', proId: 'lesedi-mothibi', amount: 4200, status: 'pending', createdAt: ago(40), startDate: 'Mon 8 Dec', duration: '3 days',
    breakdown: [{ label: 'Prep: crack filling & sanding', amount: 450 }, { label: 'Plascon Double Velvet, 2 coats (paint incl.)', amount: 2350 }, { label: 'Labour — 4 painters × 3 days', amount: 1400 }],
    message: "Hi Lorato! Happy to help you get the house holiday-ready 🎄 Price includes all paint. I'll bring colour cards on day one so you can finalise the shades.",
  },
  {
    id: 'q5', jobId: 'j2', proId: 'phenyo-tshekiso', amount: 3600, status: 'pending', createdAt: ago(35), startDate: 'Wed 10 Dec', duration: '4 days',
    breakdown: [{ label: 'Labour', amount: 1900 }, { label: 'Paint & materials', amount: 1500 }, { label: 'Travel from Palapye', amount: 200 }],
    message: 'I can travel to Gaborone for this job. Neat work guaranteed.',
  },
  {
    id: 'q6', jobId: 'j3', proId: 'thabo-kgosidintsi', amount: 3800, status: 'accepted', createdAt: ago(230), startDate: 'Mon 8 Dec', duration: '2 days install',
    breakdown: [{ label: 'Burglar bars ×6 (galvanised + painted)', amount: 2700 }, { label: 'Trellis security door', amount: 900 }, { label: 'Installation', amount: 200 }],
    message: 'Fabrication takes 5 working days, then installation in one day.',
  },
]

export const seedBookings: Booking[] = [
  { id: 'b1', proId: 'thabo-kgosidintsi', title: 'Burglar bars for 6 windows + security door', jobId: 'j3', quoteId: 'q6', amount: 3800, serviceFee: 190, total: 3990, method: 'orange', date: ahead(5), createdAt: ago(220), status: 'paid_held' },
  { id: 'b2', proId: 'tumelo-kebonang', title: 'Service 2 split air-cons', jobId: 'j4', gigId: 'tumelo-kebonang-g1', packageTier: 'Standard', amount: 650, serviceFee: 33, total: 683, method: 'card', date: ago(500), createdAt: ago(590), status: 'released', reviewed: true },
]

export const seedConversations: Conversation[] = [
  {
    id: 'cv1', proId: 'kagiso-molefe', unread: 1,
    messages: [
      { id: 'm1', from: 'me', text: 'Hi Kagiso, I posted a job about my geyser leaking. Can you have a look?', date: ago(28) },
      { id: 'm2', from: 'them', text: 'Dumela! Yes I saw it. Can you send a photo of the valves on top of the geyser?', date: ago(27.5) },
      { id: 'm3', from: 'me', text: 'Here you go', image: '/images/work/plumbing-6.webp', date: ago(27) },
      { id: 'm4', from: 'them', text: "Thanks. That's the pressure valve. I've sent you a quote — I can come tomorrow at 8am.", date: ago(26), quoteId: 'q1' },
    ],
  },
  {
    id: 'cv2', proId: 'thabo-kgosidintsi', unread: 0,
    messages: [
      { id: 'm1', from: 'them', text: 'Payment received via FixIt SafePay, thank you! Fabrication has started 🔥', date: ago(200) },
      { id: 'm2', from: 'them', text: 'Progress photo — your burglar bars are ready for paint.', image: '/images/work/welding-3.webp', date: ago(48) },
      { id: 'm3', from: 'me', text: 'Looks great! See you Monday.', date: ago(47) },
    ],
  },
  {
    id: 'cv3', proId: 'lesedi-mothibi', unread: 2,
    messages: [
      { id: 'm1', from: 'them', text: "Hi Lorato! I've sent through my quote for the painting 🎨", date: ago(40), quoteId: 'q4' },
      { id: 'm2', from: 'them', text: 'Also — if you book this week I can include the passage ceiling at no extra cost.', date: ago(20) },
    ],
  },
  {
    id: 'cv4', proId: 'tumelo-kebonang', unread: 0,
    messages: [
      { id: 'm1', from: 'them', text: 'All done! Both units cleaned and regassed. Remember to wash the filters every 2 months.', date: ago(500) },
      { id: 'm2', from: 'me', text: 'Thank you, they are so much colder now! Left you a review ⭐️', date: ago(498) },
    ],
  },
]
