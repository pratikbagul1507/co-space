import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Udaipur, ordered area by area.
// Sources: Google Maps first (listing, rating, address, photos), then myHQ, Coworkingers and Coworker
// for prices (two prices come from the spaces' own Google price cards). Every photo belongs to that specific space and was
// checked visually: people, events, promo graphics, logos-only shots and duplicates were removed.
// Closed listings, study halls and non-coworking businesses are excluded. Checked 12 Nov 2026.

const MAPS = (cid) => `https://maps.google.com/?cid=${cid}`;

export const udaipurCoworking = [
  // ───────────── Hiran Magri ─────────────
  // [hidden: photos not available]
  // {
    // id: 1,
    // name: 'Habitus Co-Working Space',
    // badge: 'Popular',
    // rating: 4.7,
    // area: 'Hiran Magri',
    // location: 'Sector 4, Hiran Magri, Udaipur',
    // address: 'Rajlaxmi Prime Building, 5A Nakoda Complex, Hansa Palace Rd, Sector 4, Pooja Nagar, Hiran Magri, 313002, Udaipur, Rajasthan',
    // // Rajlaxmi Prime Building, 5A Nakoda Complex, Hansa Palace Rd, Sector 4, Pooja Nagar, Hiran Magri, 313002 · 99 Google reviews
    // price: '₹6,500',
    // period: '/ Month',
    // priceFormatted: '₹6,500 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('689785790221372189'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 2,
    // name: 'Elite CoWorking Space',
    // badge: 'New',
    // rating: null,
    // area: 'Hiran Magri',
    // location: 'Sector 4, Hiran Magri, Udaipur',
    // address: '5A Nakoda Complex, Sector 4, Pooja Nagar, Hiran Magri, Udaipur, Rajasthan',
    // // 5A Nakoda Complex, Sector 4, Pooja Nagar, Hiran Magri · no reviews yet
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('2358269494710232191'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Bhupalpura ─────────────
  // [hidden: photos not available]
  // {
    // id: 3,
    // name: 'House of Words',
    // badge: 'Budget',
    // rating: 4.3,
    // area: 'Bhupalpura',
    // location: 'O Road, Bhupalpura, Udaipur',
    // address: '169, 2nd Floor, Bhupalpura O Road, in front of Matt Park, above Cox and Kings office, Bhupalpura, 313001, Udaipur, Rajasthan',
    // // 169, 2nd Floor, Bhupalpura O Road, in front of Matt Park, above Cox and Kings office, Bhupalpura, 313001 · 58 Google reviews
    // price: '₹2,750',
    // period: '/ Month',
    // priceFormatted: '₹2,750 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('14300035215804344102'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── University Road / Shakti Nagar ─────────────
  // [hidden: photos not available]
  // {
    // id: 4,
    // name: 'MyBranch – Amrit Shree',
    // badge: 'Top Rated',
    // rating: 4.8,
    // area: 'University Road',
    // location: 'University Road, Shakti Nagar, Udaipur',
    // address: 'Units 106–108, 1st Floor, Amrit Shree, University Rd, near Digamber Jain Mandir, Shakti Nagar, Udaipur, Rajasthan',
    // // Units 106–108, 1st Floor, Amrit Shree, University Rd, near Digamber Jain Mandir, Shakti Nagar · 20 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('7298494661073789696'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Railway Colony ─────────────
  // [hidden: photos not available]
  // {
    // id: 5,
    // name: 'DevX',
    // badge: 'Premium',
    // rating: 4.8,
    // area: 'Railway Colony',
    // location: 'Paras Prime, Railway Colony, Udaipur',
    // address: '501–510, 5th Floor, Paras Prime, Sahar revenue village, Railway Colony, Udaipur, Rajasthan',
    // // 501–510, 5th Floor, Paras Prime, Sahar revenue village, Railway Colony · 28 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('2865438166905234046'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Shobhagpura ─────────────
  {
    id: 6,
    name: 'Orbkraft Co-Working – Shobhagpura',
    badge: 'Top Rated',
    rating: 4.9,
    area: 'Shobhagpura',
    location: 'DPS Road, Shobhagpura, Udaipur',
    address: '2A, 2nd Floor, Shri Bhairav Plaza, DPS Rd, Shobhagpura, Udaipur, Rajasthan',
    // 2A, 2nd Floor, Shri Bhairav Plaza, DPS Rd, Shobhagpura · 46 Google reviews
    price: 'On Request',
    period: '/ Month',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('13923262924300949939'),
    images: [
      '/images/udaipur/41d5b100264bd4.webp',
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 7,
    // name: 'Utility Co-Working Space',
    // badge: 'New',
    // rating: null,
    // area: 'Shobhagpura',
    // location: 'Vivekanand Vihar, Shobhagpura, Udaipur',
    // address: '10-E, Vivekanand Vihar, behind Miraj Malhar, near Zudio, Shobhagpura, Udaipur, Rajasthan',
    // // 10-E, Vivekanand Vihar, behind Miraj Malhar, near Zudio, Shobhagpura · no reviews yet · only one photo published
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('452620392220178239'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Chitrakoot Nagar ─────────────
  // [hidden: photos not available]
  // {
    // id: 8,
    // name: 'Orbkraft Co-Working – Chitrakoot Nagar',
    // badge: 'Standard',
    // rating: 4.8,
    // area: 'Chitrakoot Nagar',
    // location: 'Shyam Nagar, Chitrakoot Nagar, Udaipur',
    // address: 'Shyam Nagar, Chitrakoot Nagar, Roopnagar, Udaipur, Rajasthan',
    // // Shyam Nagar, Chitrakoot Nagar, Roopnagar · 5 Google reviews · monthly plan price from its own Google price card
    // price: '₹6,500',
    // period: '/ Month',
    // priceFormatted: '₹6,500 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('6035632927222103153'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Fatehpura / Pulla Bhuwana ─────────────
  // [hidden: photos not available]
  // {
    // id: 9,
    // name: 'Collab Workspace',
    // badge: 'Standard',
    // rating: 5.0,
    // area: 'Fatehpura',
    // location: 'Pulla Bhuwana, Fatehpura, Udaipur',
    // address: '1st Floor, Hotel Kari Inn, near Galaxy Apartment, Adinath Colony, Pulla Bhuwana, Fatehpura, Udaipur, Rajasthan',
    // // 1st Floor, Hotel Kari Inn, near Galaxy Apartment, Adinath Colony, Pulla Bhuwana, Fatehpura · 10 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('9128208125560768368'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Sunderwas / Ganapati Nagar ─────────────
  // [hidden: photos not available]
  // {
    // id: 10,
    // name: 'Eighty Two Spaces',
    // badge: 'Top Rated',
    // rating: 5.0,
    // area: 'Sunderwas',
    // location: 'Padmini Marg, Sunderwas, Udaipur',
    // address: '16, Padmini Marg, near HDFC Bank, Sunderwas, Ganapati Nagar, Udaipur, Rajasthan',
    // // 16, Padmini Marg, near HDFC Bank, Sunderwas, Ganapati Nagar · 21 Google reviews · monthly price from its own Google price card
    // price: '₹4,200',
    // period: '/ Month',
    // priceFormatted: '₹4,200 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('6828970741551868489'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Sector 12 / Goverdhan Vilas ─────────────
  // [hidden: photos not available]
  // {
    // id: 11,
    // name: 'Executive CoWork Udaipur',
    // badge: 'Standard',
    // rating: 3.7,
    // area: 'Sector 12',
    // location: 'Nela Talab Road, Sector 12, Udaipur',
    // address: '1st Floor, Plot 2, Nela Talab Rd, opp. St. Teresa School, Jyoti Nagar, Sector 12, Goverdhan Vilas, Udaipur, Rajasthan',
    // // 1st Floor, Plot 2, Nela Talab Rd, opp. St. Teresa School, Jyoti Nagar, Sector 12, Goverdhan Vilas · 3 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('17895320929695246516'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Savina ─────────────
  // [hidden: photos not available]
  // {
    // id: 12,
    // name: 'Karyagrah Co-Working Space',
    // badge: 'Top Rated',
    // rating: 5.0,
    // area: 'Savina',
    // location: 'Savina Main Road, Savina, Udaipur',
    // address: '1st Floor, 15 Savina Main Rd, above Jodhpur Sweets and Bakery, New Colony, Savina, Udaipur, Rajasthan',
    // // 1st Floor, 15 Savina Main Rd, above Jodhpur Sweets and Bakery, New Colony, Savina · 26 Google reviews · its Google photos all show members at work
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('9341790898306906312'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Central Area / Delhi Gate ─────────────
  // [hidden: photos not available]
  // {
    // id: 13,
    // name: 'Velflo Coworking',
    // badge: 'New',
    // rating: null,
    // area: 'Central Area',
    // location: 'Parshuram Chouraha, Udaipur',
    // address: '2nd Floor, above Radhey Sweets Namkeen Bakery, Parshuram Chouraha, Gayariawas, Central Area, Udaipur, Rajasthan',
    // // 2nd Floor, above Radhey Sweets Namkeen Bakery, Parshuram Chouraha, Gayariawas, Central Area · no reviews yet
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('5036208355045630562'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 14,
    // name: 'iStart Nest Incubator',
    // badge: 'Standard',
    // rating: 4.7,
    // area: 'Delhi Gate',
    // location: 'Collectorate Road, Delhi Gate, Udaipur',
    // address: 'Collectorate Office campus, near Delhi Gate, Collectorate Rd, Udaipur, Rajasthan',
    // // Collectorate Office campus, near Delhi Gate, Collectorate Rd · 9 Google reviews · Rajasthan government (iStart) startup incubator with coworking seats
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('6882141146191869800'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Transport Nagar ─────────────
  // [hidden: photos not available]
  // {
    // id: 15,
    // name: 'HQ Udaipur',
    // badge: 'Premium',
    // rating: 2.3,
    // area: 'Transport Nagar',
    // location: 'The Keys Hotel, Transport Nagar, Udaipur',
    // address: 'The Keys Hotel, E-263, MIA, Transport Nagar, Udaipur, Rajasthan',
    // // The Keys Hotel, E-263, MIA, Transport Nagar · 3 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('1090659186370719488'),
    // images: ['/images/placeholder.svg']
  // }
];

// Operating, but no genuine photos of the space published yet.
export const udaipurCoworkingPendingPhotos = [
  // [hidden: photos not available]
  // {
    // id: 16,
    // name: 'Vecta Spaces',
    // badge: 'New',
    // rating: null,
    // area: 'Ayad',
    // location: 'Ayad, Udaipur',
    // // Flat 302, III Road, Shree Kanhaiya Enclave, Dhool Kot Choharaya, Ayad · no reviews · only logo graphics published
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('11401093395888212050'),
    // images: []
  // },
  // [hidden: photos not available]
  // {
    // id: 17,
    // name: 'Founder\'sCaffe',
    // badge: 'Standard',
    // rating: 4.7,
    // area: 'Bhuwana',
    // location: 'Garh Magri, Bhuwana, Udaipur',
    // // 4, Garh Magri, Pulla Bhuwana, Shobhagpura · 3 Google reviews · only promo graphics published
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('10384014235394547498'),
    // images: []
  // },
  // [hidden: photos not available]
  // {
    // id: 18,
    // name: 'Co-working Office Space (Gayariawas)',
    // badge: 'Standard',
    // rating: 5.0,
    // area: 'Central Area',
    // location: 'Gayariawas, Udaipur',
    // // Gayariawas, Central Area · 2 Google reviews · single photo could not be confirmed as this space
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('14395999126908932678'),
    // images: []
  // }
];

// Single listing page: the first 8 spaces show on top, the rest fill the sections below (Pune layout).
export const udaipurSpaces = udaipurCoworking;

// True when a space has a real price; 'On Request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const udaipurNeighborhoods = Object.entries(
  udaipurSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const udaipurOfficeCards = udaipurSpaces.slice(0, 8);
export const moreUdaipurOfficeCards = udaipurSpaces.slice(8, 16);
export const finalUdaipurOfficeCards = udaipurSpaces.slice(16, 24);
export const featuredUdaipurOfficeCards = udaipurSpaces.slice(24);

export const udaipurAreas = udaipurNeighborhoods;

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
// Udaipur Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allUdaipurOfficeCards = udaipurSpaces;

export const getUdaipurOfficeCardById = (id) => findOfficeBySlug(allUdaipurOfficeCards, id, "udaipur");
export const getUdaipurOfficeSlug = (space) => officePath(allUdaipurOfficeCards, space, "udaipur");

// ============================================================================
// Top Coworking Locations in Udaipur (Explore by Neighborhood)
// One tile for each of the busiest areas (up to 10), using a photo from a space in that area
// ============================================================================
export const topUdaipurCoworkingLocations = udaipurNeighborhoods.slice(0, 10).map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: udaipurSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
