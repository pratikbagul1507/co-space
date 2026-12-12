import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Navi Mumbai (Maharashtra) coworking spaces, compiled 13 Nov 2026 from mybranch.co.in, qdesq.com, coworkingers.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// Excluded:
//  - PixDig Marketing (company office or outside the city)
//  - Ambience Business Conference Center &#038; Co-Working Cubes (address not in Navi Mumbai: none)
//  - ZoomStart India (closed)
//  - 91springboard Turbhe (closed)
//  - CO-WORKING SPACE AP ENTERPRISES (not an office)
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const naviMumbaiSpaces = [
  {
    // Sources: https://www.mybranch.co.in/coworking-space-in-navimumbai-cbd-belapur , https://www.qdesq.com/brand/my-branch/cbd-belapur-mumbai-mum005
    id: 1,
    name: 'MyBranch Coworking Space',
    area: 'Cbd belapur',
    location: 'Cbd belapur, Navi Mumbai',
    address: 'T-361, 6th Floor, Tower 8, ITC Park, CBD Belapur, Navi Mumbai- 400614',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Housekeeping', 'Private Cabins'],
    price: '₹15,400',
    period: '/ month',
    priceFormatted: '₹15,400 / month',
    deskPrice: '₹15,400',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/5a04bc1127c63f.webp',
      '/images/navi-mumbai/e58b83f4890aae.webp',
      '/images/navi-mumbai/2458ff43555b84.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/coworks-by-stm/nerul-navi-mumbai-mum687
    id: 2,
    name: 'Coworks BY STM',
    area: 'Nerul',
    location: 'Nerul, Navi Mumbai',
    address: 'Near Plan S Business Park, Nerul, Navi Mumbai, Maharashtra',
    phone: null,
    hours: '10:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 50,
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mumbai/e62902419d71dc.webp',
      '/images/navi-mumbai/88480c0c72da04.webp',
      '/images/navi-mumbai/6f3cf46179087b.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/enjoy-co-working/cbd-belapur-mumbai-mum650
    id: 3,
    name: 'Enjoy Co Working',
    area: 'CBD Belapur',
    location: 'CBD Belapur, Navi Mumbai',
    address: 'Near Sector 11, CBD Belapur, Navi Mumbai, Maharashtra',
    phone: null,
    hours: '8:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 300,
    price: '₹8,500',
    period: '/ month',
    priceFormatted: '₹8,500 / month',
    deskPrice: '₹8,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/46ce7e62d3f0ac.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/trackster-spaces/nerul-mumbai-mum606
    id: 4,
    name: 'Trackster Spaces',
    area: 'Nerul',
    location: 'Nerul, Navi Mumbai',
    address: 'Near Kamdhenu Business Bay, Nerul, Navi Mumbai, Maharashtra',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 20,
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    deskPrice: '₹5,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/0925a8a2b51fde.webp',
      '/images/navi-mumbai/2945916d460f00.webp',
      '/images/mumbai/e62902419d71dc.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/workloft/cbd-belapur-navi-mumbai-mum491
    id: 5,
    name: 'WorkLoft',
    area: 'CBD Belapur',
    location: 'CBD Belapur, Navi Mumbai',
    address: 'Near CBD Belapur station, CBD Belapur, Navi Mumbai, Maharashtra',
    phone: null,
    hours: '10:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    capacity: 180,
    price: '₹9,000',
    period: '/ month',
    priceFormatted: '₹9,000 / month',
    deskPrice: '₹9,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/8ca978c159942f.webp',
      '/images/navi-mumbai/253bb39c2402ff.webp',
      '/images/navi-mumbai/4aca246eccf71d.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/ellora-fiesta/sanpada-navi-mumbai-mum600
    id: 6,
    name: 'Ellora Fiesta',
    area: 'Sanpada',
    location: 'Sanpada, Navi Mumbai',
    address: 'Near Juinagar Station, Sanpada, Navi Mumbai, Maharashtra',
    phone: null,
    hours: '8:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'Mail Handling', 'Air Conditioning', 'High Speed WiFi', 'Lounge'],
    capacity: 30,
    price: '₹8,000',
    period: '/ month',
    priceFormatted: '₹8,000 / month',
    deskPrice: '₹8,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/3f70f11e0d974f.webp',
      '/images/navi-mumbai/11e24116f4b2ee.webp',
      '/images/navi-mumbai/b5c66729862cc4.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/coworks-by-stm/sector-12-navi-mumbai-mum692
    id: 7,
    name: 'Coworks BY STM',
    area: 'Sector 12',
    location: 'Sector 12, Navi Mumbai',
    address: 'Near Goodwill Infinity, Sector 12, Navi Mumbai, Maharashtra',
    phone: null,
    hours: '10:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 50,
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/097d91049008fe.webp',
      '/images/navi-mumbai/acd77026a2471c.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/collaborate-hub/
    id: 8,
    name: 'Collaborate Hub',
    area: 'Sector 25',
    location: 'Sector 25, Navi Mumbai',
    address: 'Akshar Business Park, Janta Market Road, opposite APMC Fruits and Vegetable Market, Sector 25, Vashi, Navi Mumbai, Maharashtra 400703',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Pantry', 'Car / Bike Parking', 'Printer'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/7e83f2a0d1fa15.webp',
      '/images/navi-mumbai/4352746d5899e5.webp',
      '/images/navi-mumbai/f9d33cac2f4f47.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/india/maharashtra/mumbai/navi-mumbai/awfis-vashi-cyber-one/
    id: 9,
    name: 'Awfis Vashi',
    area: 'Sector 30',
    location: 'Sector 30, Navi Mumbai',
    address: '18th Floor, Cyber One, Opp CIDCO Exhibition Centre, Sector 30, Vashi, Navi Mumbai, Maharashtra 400703',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Housekeeping', 'Mail Handling', 'Car / Bike Parking', 'Tea/Coffee', 'High Speed WiFi', 'Lounge', 'Storage'],
    price: '₹13,000',
    period: '/ month',
    priceFormatted: '₹13,000 / month',
    deskPrice: '₹13,000',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mumbai/fcaab24f97615c.webp',
      '/images/mumbai/d333c40e800711.webp',
      '/images/mumbai/b359f7757ac7e5.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/india/maharashtra/mumbai/navi-mumbai/wegrow-group/
    id: 10,
    name: 'WeGrow Group',
    area: 'Sector 30A',
    location: 'Sector 30A, Navi Mumbai',
    address: 'PLOT NO.- 88, 8th Floor, Proxima, Arunachal Bhavan, 19, Sector 30A, Vashi, Navi Mumbai, Maharashtra 400703',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Pantry', 'Tea/Coffee', 'High Speed WiFi', 'Printer'],
    price: '₹8,249',
    period: '/ month',
    priceFormatted: '₹8,249 / month',
    deskPrice: '₹8,249',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mumbai/40d91df7e8ccd2.webp',
      '/images/mumbai/e6d51a21f74a1d.webp',
      '/images/mumbai/b45c151d175dc9.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/india/maharashtra/mumbai/navi-mumbai/wework-seawoods-grand-central/
    id: 11,
    name: 'WeWork Seawoods Grand Central',
    area: 'Navi Mumbai',
    location: 'Navi Mumbai, Navi Mumbai',
    address: 'Tower 1, Seawoods Grand Central Sector 40, Seawoods Railway Station 10th Floor, Navi Mumbai, Maharashtra 400706',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Pantry', 'Housekeeping', 'Mail Handling', 'Tea/Coffee', 'High Speed WiFi', 'Storage'],
    price: '₹12,000',
    period: '/ month',
    priceFormatted: '₹12,000 / month',
    deskPrice: '₹12,000',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mumbai/e419497c08da4a.webp',
      '/images/mumbai/b197ed8dface0c.webp',
      '/images/mumbai/4df8c7dda31ef7.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/india/maharashtra/mumbai/navi-mumbai/arch-n-rock-coworking/
    id: 12,
    name: 'Arch n Rock Coworking',
    area: 'Millennium Business Park',
    location: 'Millennium Business Park, Navi Mumbai',
    address: '203 Rupa Solitaire, Millennium Business Park, Mahape, Navi Mumbai, Maharashtra 400710',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Pantry', 'Car / Bike Parking', 'High Speed WiFi'],
    price: '₹10,000',
    period: '/ month',
    priceFormatted: '₹10,000 / month',
    deskPrice: '₹10,000',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mumbai/a5463eb2ee0f8c.webp',
      '/images/mumbai/1d4490f1416873.webp',
      '/images/mumbai/fceec55617bf43.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/india/maharashtra/mumbai/navi-mumbai/triggerxchange/
    id: 13,
    name: 'TriggerXchange',
    area: 'Sector – 19 D',
    location: 'Sector – 19 D, Navi Mumbai',
    address: 'Bhanti Solitaire, Plot No 29, Sector – 19 D, Behind Satra Plaza, Vashi, Navi Mumbai, Maharashtra 400705',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Car / Bike Parking', 'Tea/Coffee', 'High Speed WiFi', 'Storage', 'Printer'],
    price: '₹9,000',
    period: '/ month',
    priceFormatted: '₹9,000 / month',
    deskPrice: '₹9,000',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mumbai/4d55b36cb9d781.webp',
      '/images/mumbai/fbae5820e00912.webp',
      '/images/mumbai/8c94e535740653.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/india/maharashtra/mumbai/navi-mumbai/the-workspace/
    id: 14,
    name: 'The Workspace',
    area: 'Sector 40',
    location: 'Sector 40, Navi Mumbai',
    address: 'Tower 1, Seawoods Grand Central, Railway Station, 10th Floor, Sector 40, Seawoods, Navi Mumbai, Maharashtra 400706',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Pantry', 'High Speed WiFi'],
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    deskPrice: '₹5,000',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/c90e11312dfe58.webp',
      '/images/navi-mumbai/35d39e071d8525.webp',
      '/images/navi-mumbai/3c6e2d0c479cb6.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/awfis-the-empire-tower/
    id: 15,
    name: 'Awfis The Empire Tower',
    area: 'MIDC',
    location: 'MIDC, Navi Mumbai',
    address: 'Reliable Tech Park, Thane - Belapur Road, Gavate Wadi, MIDC, Airoli, Navi Mumbai, Maharashtra',
    phone: null,
    hours: null,
    amenities: ['Mail Handling', 'Tea/Coffee', 'High Speed WiFi', 'Car / Bike Parking', 'Printer'],
    price: '₹26,000',
    period: '/ month',
    priceFormatted: '₹26,000 / month',
    deskPrice: '₹26,000',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/685b91ccde8bd4.webp',
      '/images/navi-mumbai/8e1950cf7f7d55.webp',
      '/images/navi-mumbai/8f7567d71ed935.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/empire-business-centre-empire-tower/
    id: 16,
    name: 'Empire Business Centre – Empire Tower',
    area: 'MIDC',
    location: 'MIDC, Navi Mumbai',
    address: 'Cloud City Campus, Gavate Wadi, MIDC, Airoli, Navi Mumbai, Maharashtra',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Pantry', 'Car / Bike Parking', 'Printer'],
    price: '₹13,499',
    period: '/ month',
    priceFormatted: '₹13,499 / month',
    deskPrice: '₹13,499',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/5ecac288e757e0.webp',
      '/images/navi-mumbai/d4da659787bc5b.webp',
      '/images/navi-mumbai/cb099fdceadcbd.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/inspire-cospaces/
    id: 17,
    name: 'Inspire Cospaces',
    area: 'MIDC Industrial Area',
    location: 'MIDC Industrial Area, Navi Mumbai',
    address: 'D-33, Turbhe Midc Rd, TTC Industrial Area, MIDC Industrial Area, Turbhe, Navi Mumbai, Maharashtra 400705',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Tea/Coffee', 'High Speed WiFi', 'Pantry'],
    price: '₹7,200',
    period: '/ month',
    priceFormatted: '₹7,200 / month',
    deskPrice: '₹7,200',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/d9f82c6b150b01.webp',
      '/images/navi-mumbai/524646cecaf1a6.webp',
      '/images/navi-mumbai/414771f87a4535.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/co-works-by-stm/
    id: 18,
    name: 'CO-Works By STM',
    area: 'MIDC Industrial Area',
    location: 'MIDC Industrial Area, Navi Mumbai',
    address: 'Plan S Business Park, opp. DY Patil Stadium, MIDC Industrial Area, Nerul, Navi Mumbai, Maharashtra',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Mail Handling', 'Car / Bike Parking'],
    price: '₹2,999',
    period: '/ month',
    priceFormatted: '₹2,999 / month',
    deskPrice: '₹2,999',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/93a58fba9659a1.webp',
      '/images/navi-mumbai/9bd5255a5c5e52.webp',
      '/images/navi-mumbai/3ec2960bcdef2d.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/pro-coworking-office/
    id: 19,
    name: 'Pro Coworking Office',
    area: 'Sector 14',
    location: 'Sector 14, Navi Mumbai',
    address: 'Office No - 1910, Kamdhenu Commerz, next to Raghunath Vihar, Block J, Raghunath Vihar, Sector 14, Kharghar, Navi Mumbai, Maharashtra 410210',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Pantry', 'Car / Bike Parking'],
    price: '₹13,499',
    period: '/ month',
    priceFormatted: '₹13,499 / month',
    deskPrice: '₹13,499',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/a49129adb18313.webp',
      '/images/navi-mumbai/f8c5b3194d49a6.webp',
      '/images/navi-mumbai/24bd2b94086a71.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/co-works-by-stm-2/
    id: 20,
    name: 'Co-Works by STM',
    area: 'Sector 14',
    location: 'Sector 14, Navi Mumbai',
    address: 'Kamdhenu, Raghunath Road, Block G, Sector 14, Kharghar, Navi Mumbai, Maharashtra 410210',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Mail Handling', 'Pantry', 'Car / Bike Parking'],
    price: '₹2,999',
    period: '/ month',
    priceFormatted: '₹2,999 / month',
    deskPrice: '₹2,999',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/0c91f225b9836b.webp',
      '/images/navi-mumbai/9e2774dfb6da7b.webp',
      '/images/navi-mumbai/9cacf433abc61f.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/awfis-qparc/
    id: 21,
    name: 'Awfis QParc',
    area: 'MIDC Industrial Area',
    location: 'MIDC Industrial Area, Navi Mumbai',
    address: 'Aurum Q Islands, Thane - Belapur Road, Reliance Corporate Park, MIDC Industrial Area, Ghansoli, Navi Mumbai, Maharashtra',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Mail Handling', 'Tea/Coffee', 'High Speed WiFi', 'Car / Bike Parking', 'Printer'],
    price: '₹36,000',
    period: '/ month',
    priceFormatted: '₹36,000 / month',
    deskPrice: '₹36,000',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/fc2a04d44feb9e.webp',
      '/images/navi-mumbai/377cf6f6d7af87.webp',
      '/images/navi-mumbai/7e9b478d47f80c.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/officebing-mahape-navi-mumbai/
    id: 22,
    name: 'OfficeBing Mahape, Navi Mumbai',
    area: 'TTC Industrial Area',
    location: 'TTC Industrial Area, Navi Mumbai',
    address: 'Building, Plot X-4, 101, 1st Floor, Technocity, 5-A, TTC Industrial Area, Mahape, Navi Mumbai, Maharashtra 400701',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Pantry', 'Tea/Coffee', 'High Speed WiFi', 'Lounge', 'Car / Bike Parking', 'Storage', 'Printer'],
    price: '₹999',
    period: '/ month',
    priceFormatted: '₹999 / month',
    deskPrice: '₹999',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/56afde37586995.webp',
      '/images/navi-mumbai/142206245a85a6.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/officebing-rupa-solitaire/
    id: 23,
    name: 'OfficeBing: Rupa Solitaire',
    area: 'Sector 2',
    location: 'Sector 2, Navi Mumbai',
    address: 'OfficeBing: Rupa Solitaire, MILLENNIUM BUSINESS PARK, Millenium Business Park, Sector 2, Mahape, Navi Mumbai, Maharashtra 400710',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Pantry', 'Housekeeping', 'Tea/Coffee', 'High Speed WiFi', 'Lounge', 'Car / Bike Parking', 'Printer'],
    price: '₹999',
    period: '/ month',
    priceFormatted: '₹999 / month',
    deskPrice: '₹999',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/navi-mumbai/3cd097e39171bc.webp',
      '/images/navi-mumbai/de8eafaed9d6b4.webp',
      '/images/navi-mumbai/37fef84687dede.webp'
    ]
  }
];

export default naviMumbaiSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const naviMumbaiNeighborhoods = Object.entries(
  naviMumbaiSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const naviMumbaiOfficeCards = naviMumbaiSpaces.slice(0, 8);
export const moreNaviMumbaiOfficeCards = naviMumbaiSpaces.slice(8);

export const naviMumbaiAreas = naviMumbaiNeighborhoods;

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with Mycoworking',
  subtitle: 'Explore Flexible Coworking Solutions, Premium Amenities, and Prime Locations Across India',
  ctaText: 'Enquire Now',
  bgImage: '/images/agartala/cd75d854faa96b.webp'
};

export const customizedOfficeBanner = {
  title: 'Customized office solutions for your team',
  features: [
    { id: 1, text: 'Customized Office Spaces' },
    { id: 2, text: 'Prime Locations' },
    { id: 3, text: 'Free Guided Tours' },
    { id: 4, text: 'Perfect for 50+ Team Size' }
  ],
  ctaText: 'Enquire Now',
  bgImage: '/images/agartala/184759e85441af.webp'
};

export const stillNotFindingBanner = {
  title: 'Still not able to find coworking space?',
  subtitle: 'Our space experts will help you find the perfect coworking space in prime locations',
  ctaText: 'Enquire Now',
  bgImage: '/images/agartala/fff0755762f50b.webp'
};

// ============================================================================
// Navi Mumbai Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allNaviMumbaiOfficeCards = naviMumbaiSpaces;

export const getNaviMumbaiOfficeCardById = (id) => findOfficeBySlug(allNaviMumbaiOfficeCards, id, "navi-mumbai");
export const getNaviMumbaiOfficeSlug = (space) => officePath(allNaviMumbaiOfficeCards, space, "navi-mumbai");

// ============================================================================
// Top Coworking Locations in Navi Mumbai — one tile per area, using a photo from a space in that area
// ============================================================================
export const topNaviMumbaiCoworkingLocations = naviMumbaiNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: naviMumbaiSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
