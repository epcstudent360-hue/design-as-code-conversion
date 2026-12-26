// Text for the landing page sections. Wording is from the approved design.

// Case studies. "img" is the file name start in public/assets/img/
// (both NAME.webp for desktop and NAME-m.webp for phones).
export const featuredCases = [
  {
    label: 'COMMERCIAL BUILDING · THANISANDRA MAIN ROAD', tag: 'FULLY SOLD',
    big: '₹16 Cr', title: 'A G+5 commercial building, fully sold.',
    img: 'commercial', size: [916, 189], sizeM: [598, 189], alt: 'Meta Ads results for the commercial building',
    text: 'Restaurant on the ground floor, a party hall, and air-conditioned hotel rooms above. Large buyers, including Empire Hotel, enquired before it sold.',
    facts: [['4,800', 'sq. ft.'], ['₹10 L', 'rental income'], ['90', 'buyer enquiries']],
  },
  {
    label: 'PLOTTED DEVELOPMENT · SOUKYA ROAD, WHITEFIELD SIDE', tag: 'RERA APPROVED',
    big: '13 of 39', title: 'Srivaru Orchids: 13 plots sold in one layout.',
    img: 'srivaru', size: [916, 235], sizeM: [598, 235], alt: 'Meta Ads results for Srivaru Orchids',
    text: 'About 15 minutes from Hope Farm, Whitefield. Plots from 911 to 2,510 sq. ft., priced ₹41 L to ₹1.13 Cr.',
    facts: [['13', 'plots sold'], ['₹41 L – 1.13 Cr', 'price range'], ['663', 'buyer enquiries']],
    plots: { sold: 13, total: 39 },
  },
  {
    label: 'INDEPENDENT VILLA · YELAHANKA', tag: 'SOLD',
    big: '₹3.5 Cr', title: 'A customizable premium villa, sold.',
    img: 'yelahanka', size: [721, 125], sizeM: [388, 125], alt: 'Meta Ads results for the Yelahanka villa',
    text: 'A fully customizable independent villa, sold through buyer enquiries from our Meta Ads.',
    facts: [['256', 'buyer enquiries'], ['Custom', 'built to order']],
    chips: ['Premium jacuzzi', 'Solar power system', 'Private spaces', 'Fully customizable'],
  },
];

export const moreCases = [
  {
    label: 'PLOTTED DEVELOPMENT · NEAR MANYATA TECH PARK', tag: 'SOLD',
    big: '₹1.63 – 3.05 Cr', title: 'Meghana Enclave',
    img: 'meghana', size: [916, 233], sizeM: [598, 233], alt: 'Meta Ads results for Meghana Enclave',
    text: 'Khata plots of 1,500 and 2,800 sq. ft. at ₹10,900 per sq. ft. Both sizes sold.',
    facts: [['1,500 & 2,800', 'sq. ft. plots'], ['₹10,900', 'per sq. ft.'], ['333', 'buyer enquiries']],
  },
  {
    label: 'INDEPENDENT VILLA · JAKKUR, NORTH BENGALURU',
    big: '₹4.75 Cr', title: 'Villa in Jakkur',
    img: 'jakkur', size: [721, 123], sizeM: [388, 123], alt: 'Meta Ads results for the Jakkur villa',
    text: 'A premium independent villa in North Bengaluru, marketed to serious end-user buyers.',
    facts: [['54', 'buyer enquiries'], ['Independent', 'villa']],
  },
  {
    label: 'INDEPENDENT VILLA · 20 MIN FROM ELECTRONIC CITY',
    big: '₹3 Cr', title: 'Villa near Electronic City',
    img: 'ecity', size: [721, 123], sizeM: [388, 123], alt: 'Meta Ads results for the villa near Electronic City',
    text: 'An independent villa on the city’s south side, marketed to families and end users.',
    facts: [['125', 'buyer enquiries'], ['Independent', 'villa']],
  },
  {
    label: 'PLOTTED DEVELOPMENT · GAURIBIDANUR',
    big: '₹21 – 31.5 L', title: 'Green City Layout',
    img: 'greencity', size: [916, 233], sizeM: [597, 233], alt: 'Meta Ads results for Green City Layout',
    text: 'Plots of 30×40, 30×50 and 30×60, from ₹21 L.',
    facts: [['₹21 L', '30×40 plot'], ['₹26.25 L', '30×50 plot'], ['₹31.5 L', '30×60 plot'], ['154', 'buyer enquiries']],
  },
];

export const pains = [
  ['Leads, but no site visits', 'Window shoppers, not buyers.'],
  ['Too dependent on channel partners', 'Sales move at their pace.'],
  ['Inventory that must sell on time', 'Loans and deadlines don’t wait.'],
  ['Agencies that don’t get real estate', 'They chase likes, not site visits.'],
];

export const agenda = [
  ['01', 'Your inventory and pricing', 'What is left to sell, your price points, and which units will move first.'],
  ['02', 'Who really buys your project', 'End users, investors or NRIs, and exactly where to find them.'],
  ['03', 'Reaching buyers directly on Meta', 'How to put your project in front of serious buyers, so enquiries come straight to your sales team.'],
  ['04', 'Creatives that sell property', 'Drone shots, walkthroughs and voice-overs that build trust for land, villas and commercial space.'],
  ['05', 'Handling enquiries in-house', 'How your team should qualify leads fast and turn them into site visits.'],
];

export const steps = [
  ['01', 'Pay ₹49', 'A small fee that confirms your private slot.'],
  ['02', 'Pick a slot', 'Our team will contact you within 24 hours to fix a date and time.'],
  ['03', 'Speak with Deepak', 'One-on-one, about your project and your buyers.'],
  ['04', 'Leave with a plan', 'Clear next steps to market your project and bring in buyers.'],
];

export const doBook = [
  'You are the developer or landowner of the project you want to sell.',
  'You want a steady flow of serious buyer enquiries to your own sales team.',
  'You are ready to invest in a proper marketing campaign.',
];
export const dontBook = [
  'You are a channel partner, broker or property agent.',
  'You are selling someone else’s project.',
  'You expect premium property sales on a small trial budget.',
];

export const faqs = [
  ['I am a channel partner. Can I book?', 'No. This call is only for developers and landowners selling their own projects. If you are a broker or channel partner, please don’t book.'],
  ['Why do you charge ₹49 for the call?', 'It keeps the calendar for developers who are serious about selling. Every call is with me, so I keep the slots for people who really need them.'],
  ['Do you sell the property for us?', 'No. We are your digital marketing partner, not a broker or channel partner. We run the Meta Ads that bring buyer enquiries to your team, and your team closes the sale.'],
  ['What if I am not happy with the call?', 'Tell us after the call and your ₹49 comes back.'],
  ['What kind of projects have you sold?', 'Plotted layouts, independent villas from ₹3 Cr to ₹4.75 Cr, and a ₹16 Cr commercial building, in and around Bengaluru.'],
  ['What will we talk about?', 'Your inventory and pricing, who really buys your project, how to reach them on Meta, the creatives you need, and how your team should handle enquiries.'],
  ['Can you guarantee sales?', 'No one honestly can. Results vary by project. What I can show you is what has worked on similar projects and a practical plan for yours.'],
  ['How do I book a slot?', 'Tap Unlock My Property Sales Strategy and pay ₹49 through Razorpay. Our team will contact you within 24 hours to fix a date and time for your call.'],
];
