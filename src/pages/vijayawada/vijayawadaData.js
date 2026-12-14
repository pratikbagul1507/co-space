import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Vijayawada, ordered area by area.
// Sources: Google Maps first (listing, rating, address, photos), then myHQ, GoFloaters, Qdesq,
// workin.space and Office Hub for prices. Every photo belongs to that specific space and was
// checked visually: people, events, promo graphics, logos-only shots and duplicates were removed.
// Closed listings, study halls and non-coworking businesses are excluded. Checked 12 Nov 2026.

const MAPS = (cid) => `https://maps.google.com/?cid=${cid}`;

export const vijayawadaCoworking = [
  // ───────────── Benz Circle ─────────────
  // [hidden: photos not available]
  // {
    // id: 1,
    // name: 'Coworking Studio',
    // badge: 'Top Rated',
    // rating: 4.9,
    // area: 'Benz Circle',
    // location: 'Benz Circle, Vijayawada',
    // address: '4th Floor, Matha Tower, Guru Nanak Colony Rd, above Axis Bank, K P Nagar, Benz Circle, 520010, Vijayawada, Andhra Pradesh',
    // // 4th Floor, Matha Tower, Guru Nanak Colony Rd, above Axis Bank, K P Nagar, Benz Circle, 520010 · 90 Google reviews · coworkingstudio.in
    // price: '₹7,000',
    // period: '/ Month',
    // priceFormatted: '₹7,000 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('17765652278898489129'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 2,
    // name: 'The Cowork Spaces – Benz Circle',
    // badge: 'Top Rated',
    // rating: 4.9,
    // area: 'Benz Circle',
    // location: 'Bhagat Singh Nagar, Benz Circle, Vijayawada',
    // address: 'R S Towers, near Screw Bridge signal, beside NH 16, Bhagat Singh Nagar, 520010, Vijayawada, Andhra Pradesh',
    // // R S Towers, near Screw Bridge signal, beside NH 16, Bhagat Singh Nagar, 520010 · 400 Google reviews · thecoworkspaces.com
    // price: '₹8,000',
    // period: '/ Month',
    // priceFormatted: '₹8,000 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('13567595231032964517'),
    // images: ['/images/placeholder.svg']
  // },
  {
    id: 3,
    name: 'MyBranch – KK Towers',
    badge: 'Popular',
    rating: 4.9,
    area: 'Benz Circle',
    location: 'Acharya Ranga Nagar, Benz Circle, Vijayawada',
    address: '3rd Floor, KK Towers, 40-1-52/C, MG Road, opp. HDFC Bank, Acharya Ranga Nagar, Benz Circle, 520010, Vijayawada, Andhra Pradesh',
    // 3rd Floor, KK Towers, 40-1-52/C, MG Road, opp. HDFC Bank, Acharya Ranga Nagar, Benz Circle, 520010 · 39 Google reviews
    price: '₹9,000',
    period: '/ Month',
    priceFormatted: '₹9,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('8684349962129932786'),
    images: [
      '/images/vijayawada/36b664c463ca0b.webp',
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 4,
    // name: 'iSprout Business Centre',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Benz Circle',
    // location: 'Chandra Mouli Puram, Benz Circle, Vijayawada',
    // address: 'Mouli Towers, 40-14-8/2, near Jyothi Convention Hall, Chandra Mouli Puram, Benz Circle, 520010, Vijayawada, Andhra Pradesh',
    // // Mouli Towers, 40-14-8/2, near Jyothi Convention Hall, Chandra Mouli Puram, Benz Circle, 520010 · 94 Google reviews
    // price: '₹9,000',
    // period: '/ Month',
    // priceFormatted: '₹9,000 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('13389674081454363198'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 5,
    // name: 'iKushal Coworking Spaces',
    // badge: 'Popular',
    // rating: 4.7,
    // area: 'Benz Circle',
    // location: 'Koneru Lakshmaiah Veedhi, Benz Circle, Vijayawada',
    // address: '5th Floor, Prasad Plaza, Brooks backside lane, Koneru Lakshmaiah Gari Veedhi, 520010, Vijayawada, Andhra Pradesh',
    // // 5th Floor, Prasad Plaza, Brooks backside lane, Koneru Lakshmaiah Gari Veedhi, 520010 · 75 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('14290158450630591415'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Guru Nanak Colony / NH 16 ─────────────
  // [hidden: photos not available]
  // {
    // id: 6,
    // name: 'The Cowork Spaces – Sai Odyssey',
    // badge: 'Top Rated',
    // rating: 4.9,
    // area: 'Guru Nanak Colony',
    // location: 'Guru Nanak Colony, Vijayawada',
    // address: '4th & 5th Floor, Sai Odyssey, NH 16 Service Rd, beside KFC, Guru Nanak Colony, 520008, Vijayawada, Andhra Pradesh',
    // // 4th & 5th Floor, Sai Odyssey, NH 16 Service Rd, beside KFC, Guru Nanak Colony, 520008 · 369 Google reviews · thecoworkspaces.com
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('6924994841613367045'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── MG Road / Brindavan Colony ─────────────
  // [hidden: photos not available]
  // {
    // id: 7,
    // name: 'The Cowork Spaces – Corporate Centre',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Brindavan Colony',
    // location: 'MG Road, Brindavan Colony, Vijayawada',
    // address: '4th Floor, Corporate Centre, 40-1-144, MG Road, beside Chandana Grand, Brindavan Colony, 520010, Vijayawada, Andhra Pradesh',
    // // 4th Floor, Corporate Centre, 40-1-144, MG Road, beside Chandana Grand, Brindavan Colony, 520010 · 47 Google reviews · Google listing is named "Politha Smart Solutions"
    // price: '₹6,000',
    // period: '/ Month',
    // priceFormatted: '₹6,000 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('7082120317227113328'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Moghalrajpuram / Labbipet ─────────────
  // [hidden: photos not available]
  // {
    // id: 8,
    // name: 'PCS Business Centre',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Moghalrajpuram',
    // location: 'Moghalrajpuram, Labbipet, Vijayawada',
    // address: '40-6/3-3, Co-operative Bank Colony, opp. Gravity College, Moghalrajpuram, 520010, Vijayawada, Andhra Pradesh',
    // // 40-6/3-3, Co-operative Bank Colony, opp. Gravity College, Moghalrajpuram, 520010 · 91 Google reviews
    // price: '₹7,200',
    // period: '/ Month',
    // priceFormatted: '₹7,200 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('4704608977416470003'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 9,
    // name: 'PROACTIVE Co-Working',
    // badge: 'Standard',
    // rating: 5.0,
    // area: 'Moghalrajpuram',
    // location: 'Lakshmi Nagar, Moghalrajpuram, Vijayawada',
    // address: '40-1/1-30A, Lakshmi Nagar, Moghalrajpuram, Labbipet, 520010, Vijayawada, Andhra Pradesh',
    // // 40-1/1-30A, Lakshmi Nagar, Moghalrajpuram, Labbipet, 520010 · 4 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('14041405389917978040'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Kanuru / Sri Ramachandra Nagar ─────────────
  // [hidden: photos not available]
  // {
    // id: 10,
    // name: 'K Business Spaces',
    // badge: 'Standard',
    // rating: 4.5,
    // area: 'Kanuru',
    // location: 'Sri Ramachandra Nagar, Kanuru, Vijayawada',
    // address: 'APEITA IT Tech Park, Sri Ramachandra Nagar, Kanuru, 520007, Vijayawada, Andhra Pradesh',
    // // APEITA IT Tech Park, Sri Ramachandra Nagar, Kanuru, 520007 · 62 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('7322406984691800989'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Gannavaram ─────────────
  // [hidden: photos not available]
  // {
    // id: 11,
    // name: 'iSprout – Medha Towers',
    // badge: 'Premium',
    // rating: 4.9,
    // area: 'Gannavaram',
    // location: 'Kesarapalli IT Park, Gannavaram, Vijayawada',
    // address: 'Medha Towers, Sy No 53, IT Park Rd, Kesarapalli, Gannavaram, Vijayawada, Andhra Pradesh',
    // // Medha Towers, Sy No 53, IT Park Rd, Kesarapalli, Gannavaram · 23 Google reviews
    // price: '₹9,000',
    // period: '/ Month',
    // priceFormatted: '₹9,000 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('5372049163263082015'),
    // images: ['/images/placeholder.svg']
  // }
];

// Operating, but no genuine photos of the space published yet.
export const vijayawadaCoworkingPendingPhotos = [
  // [hidden: photos not available]
  // {
    // id: 12,
    // name: 'HQ by Regus – Bricks & Palms',
    // badge: 'Premium',
    // rating: 1.0,
    // area: 'Labbipet',
    // location: 'Mogalrajapuram, Labbipet, Vijayawada',
    // // Bricks & Palms, 36-14-3/2, Mogalrajapuram Rd, Shanti Nagar, Labbipet, 520010 · 1 Google review · only photos of other Regus centres published
    // price: '₹10,990',
    // period: '/ Month',
    // priceFormatted: '₹10,990 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('847299417804108113'),
    // images: []
  // },
  // [hidden: photos not available]
  // {
    // id: 13,
    // name: 'IndiQube Pushkar',
    // badge: 'Premium',
    // rating: null,
    // area: 'Gunadala',
    // location: 'Gunadala, Vijayawada',
    // // NH 16 Service Rd, beside Bank of Baroda Regional Office, Gunadala, 520008 · not on Google Maps yet · only IndiQube brand photos from other cities published
    // price: '₹9,000',
    // period: '/ Month',
    // priceFormatted: '₹9,000 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=IndiQube+Pushkar+NH+16+Service+Rd+Gunadala+Vijayawada',
    // images: []
  // }
];

// Single listing page: the first 8 spaces show on top, the rest fill the sections below (Pune layout).
export const vijayawadaSpaces = vijayawadaCoworking;

// True when a space has a real price; 'On Request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const vijayawadaNeighborhoods = Object.entries(
  vijayawadaSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const vijayawadaOfficeCards = vijayawadaSpaces.slice(0, 8);
export const moreVijayawadaOfficeCards = vijayawadaSpaces.slice(8, 16);
export const finalVijayawadaOfficeCards = vijayawadaSpaces.slice(16, 24);
export const featuredVijayawadaOfficeCards = vijayawadaSpaces.slice(24);

export const vijayawadaAreas = vijayawadaNeighborhoods;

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
// Vijayawada Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allVijayawadaOfficeCards = vijayawadaSpaces;

export const getVijayawadaOfficeCardById = (id) => findOfficeBySlug(allVijayawadaOfficeCards, id, "vijayawada");
export const getVijayawadaOfficeSlug = (space) => officePath(allVijayawadaOfficeCards, space, "vijayawada");

// ============================================================================
// Top Coworking Locations in Vijayawada (Explore by Neighborhood)
// One tile for each of the busiest areas (up to 10), using a photo from a space in that area
// ============================================================================
export const topVijayawadaCoworkingLocations = vijayawadaNeighborhoods.slice(0, 10).map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: vijayawadaSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
