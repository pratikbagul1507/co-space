import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Chhatrapati Sambhajinagar (Aurangabad), ordered area by area.
// Every image URL comes from that specific space's own listing/website photos
// (myHQ, Justdial business catalogue, Office Hub, OfficeSpace.com, Instant Offices,
// Coworker.com, operator website). No stock, fallback or other-space photos are used.
// Compiled: 4 Nov 2026. Prices are listed/quoted starting prices and can change.


export const chhatrapatiSambhajinagarCoworking = [
  // ───────────── Mondha / Rokadiya Hanuman Colony / Seven Hills ─────────────
  {
    id: 1,
    name: 'Network Coworking',
    badge: 'Budget',
    rating: 5.0,
    area: 'Mondha',
    location: 'Mondha, Chhatrapati Sambhajinagar',
    address: '311, Yash Tower, Rokadiya Hanuman Colony, Shivaji High School Road, Chhatrapati Sambhajinagar, Maharashtra 431001',
    price: '₹399',
    period: '/ Day',
    priceFormatted: '₹399 / Day',
    ctaText: 'Get Quote',
    images: [
      '/images/aurangabad/bb7bf2d2937ad9.webp',
      '/images/aurangabad/846380366e9cc4.webp',
      '/images/chhatrapati-sambhajinagar/c62b86dedc6ecd.webp',
      '/images/chhatrapati-sambhajinagar/c119f0b91970f2.webp',
      '/images/chhatrapati-sambhajinagar/ff706ef51735ee.webp',
      '/images/chhatrapati-sambhajinagar/e118ff6a9a8a57.webp'
    ]
  },
  {
    id: 2,
    name: 'SCALE Coworking – Seven Hills',
    badge: 'Premium',
    rating: 5.0,
    area: 'Seven Hills',
    location: 'Seven Hills, Mondha, Chhatrapati Sambhajinagar',
    address: '301, Seven Hills, MGM Rd, beside HP petrol pump, Venkatesh Nagar, Chhatrapati Sambhajinagar, Maharashtra 431001',
    price: '₹4,500',
    period: '/ Month',
    priceFormatted: '₹4,500 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/chhatrapati-sambhajinagar/e5e5266a3a5ecc.webp',
      '/images/chhatrapati-sambhajinagar/a1c859e94a3630.webp',
      '/images/chhatrapati-sambhajinagar/7471262712bd19.webp',
      '/images/chhatrapati-sambhajinagar/41a5242307ac63.webp',
      '/images/chhatrapati-sambhajinagar/b3a441220bb3ee.webp',
      '/images/chhatrapati-sambhajinagar/9af30ed094af4e.webp'
    ]
  },

  // ───────────── Chikalthana / Prozone Road ─────────────
  {
    id: 3,
    name: 'Absolute CoSpace',
    badge: 'Popular',
    rating: 5.0,
    area: 'Chikalthana',
    location: 'Chikalthana, Chhatrapati Sambhajinagar',
    address: 'Office 217, 2nd Floor, Suvidhi Signature, Prozone Road, Chikalthana, Chhatrapati Sambhajinagar, Maharashtra 431003',
    price: '₹4,000',
    period: '/ Month',
    priceFormatted: '₹4,000 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/chhatrapati-sambhajinagar/8cf6aeb9694f57.webp',
      '/images/chhatrapati-sambhajinagar/2f47c324d0d2d6.webp'
    ]
  },
  {
    id: 4,
    name: 'SCALE Coworking – Golden City Center',
    badge: 'Premium',
    rating: null,
    area: 'Chikalthana',
    location: 'Chikalthana, Chhatrapati Sambhajinagar',
    // Older SCALE address — confirm it is still operating
    address: '213, Golden City Center (GCC), behind Prozone Mall, Chikalthana, Chhatrapati Sambhajinagar, Maharashtra',
    price: '₹4,500',
    period: '/ Month',
    priceFormatted: '₹4,500 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/chhatrapati-sambhajinagar/39b77cf424a764.webp',
      '/images/chhatrapati-sambhajinagar/4ad3bbebb8cbfd.webp',
      '/images/chhatrapati-sambhajinagar/d27feb1ede2c26.webp',
      '/images/chhatrapati-sambhajinagar/bc6294aa3133e7.webp',
      '/images/chhatrapati-sambhajinagar/5f47e47930722c.webp',
      '/images/chhatrapati-sambhajinagar/c9ad2d5f97cd5d.webp'
    ]
  },

  // ───────────── MIDC Chikalthana (opp. Airport) ─────────────
  {
    id: 5,
    name: 'Regus – Khinvasara Headquarters',
    badge: 'Premium',
    rating: null,
    area: 'MIDC Chikalthana',
    location: 'MIDC Chikalthana, Chhatrapati Sambhajinagar',
    address: 'Plot No. 16, MIDC Chikalthana, Opp. Airport, Chhatrapati Sambhajinagar, Maharashtra 431006',
    price: '₹7,401',
    period: '/ Month',
    priceFormatted: '₹7,401 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/chhatrapati-sambhajinagar/097f678cf77bf3.webp',
      '/images/chhatrapati-sambhajinagar/333fe9c52dea93.webp',
      '/images/chhatrapati-sambhajinagar/001be7d8d73d79.webp',
      '/images/chhatrapati-sambhajinagar/de3dd0281a50e6.webp',
      '/images/chhatrapati-sambhajinagar/90336a2f457c1f.webp',
      '/images/chhatrapati-sambhajinagar/2cc22f4890e0cf.webp',
      '/images/chhatrapati-sambhajinagar/cfef0cad8eddbd.webp'
    ]
  },

  // ───────────── Beed Bypass Road (Gadia Vihar) ─────────────
  {
    id: 6,
    name: 'Wabi Sabi Coworking',
    badge: 'Popular',
    rating: 4.4,
    area: 'Beed Bypass Road',
    location: 'Gadia Vihar, Beed Bypass Road, Chhatrapati Sambhajinagar',
    address: 'Beed Bypass Rd, opp. Bank of Baroda, near Maske Petrol Pump, beside Maru Plaza, Gadia Vihar, Chhatrapati Sambhajinagar, Maharashtra 431005',
    price: '₹6,000',
    period: '/ Month',
    priceFormatted: '₹6,000 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/chhatrapati-sambhajinagar/40e4c380f33b34.webp',
      '/images/chhatrapati-sambhajinagar/87a501616a65ce.webp',
      '/images/chhatrapati-sambhajinagar/ec617a4e93ad19.webp',
      '/images/chhatrapati-sambhajinagar/68ffa6a72be7bb.webp',
      '/images/chhatrapati-sambhajinagar/5d6896958c73b0.webp',
      '/images/chhatrapati-sambhajinagar/d2102d30756f87.webp',
      '/images/chhatrapati-sambhajinagar/d73d0a1a42422e.webp'
    ]
  },

  // ───────────── MIDC / Paithan Road (Silk Mill Colony) ─────────────
  {
    id: 7,
    name: 'Shed#2 Coworking',
    badge: 'Top Rated',
    rating: 4.9,
    area: 'MIDC Paithan Road',
    location: 'MIDC, Paithan Road, Chhatrapati Sambhajinagar',
    address: 'Beed Bypass Rd, opp. Vatan Textiles Ltd, Silk Mill Colony, Chhatrapati Sambhajinagar, Maharashtra 431005',
    price: '₹6,000',
    period: '/ Month',
    priceFormatted: '₹6,000 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/chhatrapati-sambhajinagar/f1c8b76db99d56.webp',
      '/images/chhatrapati-sambhajinagar/762326315ba056.webp',
      '/images/chhatrapati-sambhajinagar/52c59554de33a7.webp',
      '/images/chhatrapati-sambhajinagar/17ca694afe1935.webp',
      '/images/chhatrapati-sambhajinagar/5b455a4c255450.webp'
    ]
  },

  // ───────────── CIDCO ─────────────
  {
    id: 8,
    name: 'V Connect Co-Working Space',
    badge: 'Budget',
    rating: 5.0,
    area: 'CIDCO',
    location: 'N-6, CIDCO, Chhatrapati Sambhajinagar',
    address: 'Arun Uday Colony, N-6, CIDCO, Chhatrapati Sambhajinagar, Maharashtra 431001',
    price: '₹2,999',
    period: '/ Month',
    priceFormatted: '₹2,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/chhatrapati-sambhajinagar/64f39f48846de4.webp',
      '/images/chhatrapati-sambhajinagar/598e135c71d3b8.webp',
      '/images/chhatrapati-sambhajinagar/8cf55d971eb5d5.webp'
    ]
  },
  {
    id: 9,
    name: 'Kaarobaar Inception – CIDCO',
    badge: 'Popular',
    rating: 4.1,
    area: 'CIDCO',
    location: 'N-1, CIDCO, Chhatrapati Sambhajinagar',
    address: 'Sector B, near CIDCO Garden, N-1 CIDCO, Chhatrapati Sambhajinagar, Maharashtra',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    images: [
      '/images/chhatrapati-sambhajinagar/a7c78a8bf3ec2c.webp',
      '/images/chhatrapati-sambhajinagar/8c049e6f855679.webp',
      '/images/chhatrapati-sambhajinagar/87059f9579480c.webp',
      '/images/chhatrapati-sambhajinagar/d9c8f1ec160fe8.webp',
      '/images/chhatrapati-sambhajinagar/b915ee334eb73f.webp',
      '/images/chhatrapati-sambhajinagar/5cde067248cc01.webp'
    ]
  },

  // ───────────── Station Road / Konkanwadi ─────────────
  {
    id: 10,
    name: 'Kaarobaar Coworking – Station Road',
    badge: 'Top Rated',
    rating: 4.8,
    area: 'Station Road',
    location: 'Station Road, Chhatrapati Sambhajinagar',
    address: 'Shop 14 & 15, Siddharth Arcade, Station Road, opp. MTDC Resort, Chhatrapati Sambhajinagar, Maharashtra 431005',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    images: [
      '/images/chhatrapati-sambhajinagar/386bfaf2dfff67.webp',
      '/images/chhatrapati-sambhajinagar/13ca8040f6e5b3.webp',
      '/images/chhatrapati-sambhajinagar/d7de554ddca57e.webp',
      '/images/chhatrapati-sambhajinagar/35e1f7fc5dd8f4.webp',
      '/images/chhatrapati-sambhajinagar/0e1ff716f99934.webp',
      '/images/chhatrapati-sambhajinagar/68f1506383532a.webp'
    ]
  },
  {
    id: 11,
    name: 'Kaarobaar Coworking – Konkanwadi',
    badge: 'Budget',
    rating: 4.8,
    area: 'Konkanwadi',
    location: 'Konkanwadi, Chhatrapati Sambhajinagar',
    address: '2A, Mauli Building, Kesharsinghpura, Padampura Rd, Samadhan Colony, Konkanwadi, Chhatrapati Sambhajinagar, Maharashtra 431005',
    price: '₹4,500',
    period: '/ Month',
    priceFormatted: '₹4,500 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/chhatrapati-sambhajinagar/fa85f7dd4cd630.webp',
      '/images/chhatrapati-sambhajinagar/3681ac4c2eb7ab.webp',
      '/images/chhatrapati-sambhajinagar/2ffe00c71dd2ef.webp',
      '/images/chhatrapati-sambhajinagar/0fa0620b32bc88.webp',
      '/images/chhatrapati-sambhajinagar/10d2a6e03de2fa.webp',
      '/images/chhatrapati-sambhajinagar/1dd8717c7d8913.webp',
      '/images/chhatrapati-sambhajinagar/7840b0b8ed95bd.webp'
    ]
  },

  // ───────────── Jalna Road / Akashwani Chowk / Chetan Nagar ─────────────
  {
    id: 12,
    name: 'bk.coworking',
    badge: 'New',
    rating: null,
    area: 'Akashwani Chowk',
    location: 'Akashwani Chowk, Jalna Road, Chhatrapati Sambhajinagar',
    address: 'D-401, Freedom Tower, Akashwani Chowk, Jalna Road, Chhatrapati Sambhajinagar, Maharashtra 431005',
    price: '₹6,000',
    period: '/ Month',
    priceFormatted: '₹6,000 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/chhatrapati-sambhajinagar/d01dc54ab7e252.webp',
      '/images/chhatrapati-sambhajinagar/07a1b2fbabdfaa.webp',
      '/images/chhatrapati-sambhajinagar/c130ad0c721351.webp'
    ]
  },
  {
    id: 13,
    name: 'SAGA Coworking Spaces',
    badge: 'Standard',
    rating: 4.4,
    area: 'Jalna Road',
    location: 'Jalna Road, Chhatrapati Sambhajinagar',
    address: 'Office No. 115, Sagar Trade Centre, Jalna Road, Chhatrapati Sambhajinagar, Maharashtra',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    images: [
      '/images/chhatrapati-sambhajinagar/c4cac16019aaaa.webp',
      '/images/chhatrapati-sambhajinagar/420286c89067a3.webp',
      '/images/chhatrapati-sambhajinagar/c8200ef15981bc.webp',
      '/images/chhatrapati-sambhajinagar/6d30980dbcca24.webp',
      '/images/chhatrapati-sambhajinagar/f3863cd77a8e4c.webp'
    ]
  },
  {
    id: 14,
    name: 'Cubicles Executive Shared Work Space',
    badge: 'Top Rated',
    rating: 4.9,
    area: 'Chetan Nagar',
    location: 'Chetan Nagar, Jalna Road, Chhatrapati Sambhajinagar',
    address: 'Near Kalda Corner, Chetana Nagar Road, off Jalna Road, Chhatrapati Sambhajinagar, Maharashtra',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    images: [
      '/images/chhatrapati-sambhajinagar/997489b84d2fa1.webp',
      '/images/chhatrapati-sambhajinagar/d208461934a730.webp',
      '/images/chhatrapati-sambhajinagar/1c233105ae3321.webp',
      '/images/chhatrapati-sambhajinagar/c1680aea90441b.webp',
      '/images/chhatrapati-sambhajinagar/6e4848c8949450.webp',
      '/images/chhatrapati-sambhajinagar/b5c497b21d7cdb.webp'
    ]
  }
];

// Confirmed coworking spaces with NO genuine photos published anywhere we could reach.
// Kept separate (and out of every listing, grid and area tile) so the UI never renders an
// empty or wrong gallery. Move an entry into the array above once real photos are found.
export const chhatrapatiSambhajinagarCoworkingPendingPhotos = [
  // [hidden: photos not available]
  // {
    // id: 15,
    // name: 'Regus – Tayal Business Park',
    // badge: 'Premium',
    // rating: null,
    // area: 'Adalat Road',
    // location: 'Adalat Road, Chhatrapati Sambhajinagar',
    // address: 'Satish Motors (P) Ltd, Adalat Rd, opp. District Court, Chintamani Colony, Chhatrapati Sambhajinagar, Maharashtra 431001',
    // price: '₹4,050',
    // period: '/ Month',
    // priceFormatted: '₹4,050 / Month',
    // ctaText: 'Get Quote',
    // images: [] // Regus shows only generic photos from other cities for this centre — excluded
  // },
  // [hidden: photos not available]
  // {
    // id: 16,
    // name: 'Cubex Coworks',
    // badge: 'New',
    // rating: 5.0,
    // area: 'CIDCO',
    // location: 'Connaught Place, CIDCO, Chhatrapati Sambhajinagar',
    // address: 'C-201, Kailash Arcade, Connaught Place, CIDCO, Chhatrapati Sambhajinagar, Maharashtra 431003',
    // price: 'On Request',
    // period: '',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // images: []
  // },
  // [hidden: photos not available]
  // {
    // id: 17,
    // name: 'Tipping Point Coworking Space',
    // badge: 'Standard',
    // rating: 4.0,
    // area: 'MIDC Chikalthana',
    // location: 'MIDC Chikalthana, Chhatrapati Sambhajinagar',
    // address: 'STPI building, MIDC Chikalthana, Chhatrapati Sambhajinagar, Maharashtra 431006',
    // price: 'On Request',
    // period: '',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // images: []
  // },
  // [hidden: photos not available]
  // {
    // id: 18,
    // name: 'Core IT Solutions Co-Working Space',
    // badge: 'Budget',
    // rating: null,
    // area: 'CIDCO',
    // location: 'Connaught Place, CIDCO, Chhatrapati Sambhajinagar',
    // address: 'Shop No. 5, Tulsi Arcade, Connaught Place, CIDCO, Chhatrapati Sambhajinagar, Maharashtra 431003',
    // price: '₹4,499',
    // period: '/ Month',
    // priceFormatted: '₹4,499 / Month',
    // ctaText: 'Get Quote',
    // images: []
  // }
];

// Only spaces with real photos are listed.
export const chhatrapatiSambhajinagarSpaces = chhatrapatiSambhajinagarCoworking;

export default chhatrapatiSambhajinagarSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const chhatrapatiSambhajinagarNeighborhoods = Object.entries(
  chhatrapatiSambhajinagarSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const chhatrapatiSambhajinagarOfficeCards = chhatrapatiSambhajinagarSpaces.slice(0, 8);
export const moreChhatrapatiSambhajinagarOfficeCards = chhatrapatiSambhajinagarSpaces.slice(8);

export const chhatrapatiSambhajinagarAreas = chhatrapatiSambhajinagarNeighborhoods;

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
// Chhatrapati Sambhajinagar Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allChhatrapatiSambhajinagarOfficeCards = chhatrapatiSambhajinagarSpaces;

export const getChhatrapatiSambhajinagarOfficeCardById = (id) => findOfficeBySlug(allChhatrapatiSambhajinagarOfficeCards, id, "chhatrapati-sambhajinagar");
export const getChhatrapatiSambhajinagarOfficeSlug = (space) => officePath(allChhatrapatiSambhajinagarOfficeCards, space, "chhatrapati-sambhajinagar");

// ============================================================================
// Top Coworking Locations in Chhatrapati Sambhajinagar — one tile per area, using a photo from a space in that area
// ============================================================================
export const topChhatrapatiSambhajinagarCoworkingLocations = chhatrapatiSambhajinagarNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: chhatrapatiSambhajinagarSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
