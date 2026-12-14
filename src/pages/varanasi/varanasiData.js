import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Varanasi, ordered area by area.
// Sources: Google Maps first (listing, rating, address, photos), then myHQ, Office Hub and Coworkingers
// for prices. Every photo belongs to that specific space and was
// checked visually: people, events, promo graphics, logos-only shots and duplicates were removed.
// Closed listings, study halls and non-coworking businesses are excluded. Checked 12 Nov 2026.

const MAPS = (cid) => `https://maps.google.com/?cid=${cid}`;

export const varanasiCoworking = [
  // ───────────── Sigra ─────────────
  // [hidden: photos not available]
  // {
    // id: 1,
    // name: 'VHV Coworks',
    // badge: 'Top Rated',
    // rating: 4.9,
    // area: 'Sigra',
    // location: 'Sigra, Varanasi',
    // address: '5th Floor, VHV Tower, near Sajan Cinema, Sigra, 221010, Varanasi, Uttar Pradesh',
    // // 5th Floor, VHV Tower, near Sajan Cinema, Sigra, 221010 · 18 Google reviews · vhvcoworks.com
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('12053890290818599404'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 2,
    // name: 'MyBranch – Anant Complex',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Sigra',
    // location: 'Chhittupura, Sigra, Varanasi',
    // address: '4th Floor, Anant Complex, Chhittupura, Sigra, 221010, Varanasi, Uttar Pradesh',
    // // 4th Floor, Anant Complex, Chhittupura, Sigra, 221010 · 76 Google reviews
    // price: '₹9,500',
    // period: '/ Month',
    // priceFormatted: '₹9,500 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('17638873253738310757'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 3,
    // name: 'U&I Co Working Studio',
    // badge: 'Standard',
    // rating: 4.6,
    // area: 'Sigra',
    // location: 'Shivpurwa, Sigra, Varanasi',
    // address: 'D-64/98-A, Madhopur, Shivpurwa, Sigra, Varanasi, Uttar Pradesh',
    // // D-64/98-A, Madhopur, Shivpurwa, Sigra · 37 Google reviews
    // price: '₹6,300',
    // period: '/ Month',
    // priceFormatted: '₹6,300 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('14591050923068069319'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Cantonment / Phulwaria ─────────────
  // [hidden: photos not available]
  // {
    // id: 4,
    // name: 'S3 Workspace – Cantt',
    // badge: 'Top Rated',
    // rating: 4.9,
    // area: 'Cantonment',
    // location: 'Phulwaria, Varanasi Cantt, Varanasi',
    // address: 'Near Vaibhav Sweets, Varunapuri Colony, Phulwaria, Varanasi Cantonment, Varanasi, Uttar Pradesh',
    // // Near Vaibhav Sweets, Varunapuri Colony, Phulwaria, Varanasi Cantonment · 26 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('329772619273409237'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Lahartara ─────────────
  // [hidden: photos not available]
  // {
    // id: 5,
    // name: 'S3 Workspace – Lahartara',
    // badge: 'Standard',
    // rating: 5.0,
    // area: 'Lahartara',
    // location: 'Lahartara, Varanasi',
    // address: '2nd Floor, Harihar Tower, D65/429-C-1-A, above SBI, Lahartara, Bazardiha, Varanasi, Uttar Pradesh',
    // // 2nd Floor, Harihar Tower, D65/429-C-1-A, above SBI, Lahartara, Bazardiha · 1 Google review · s3workspace.com
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('13202597380559616675'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── BHU / Lanka ─────────────
  // [hidden: photos not available]
  // {
    // id: 6,
    // name: 'Atal Incubation Centre – BHU',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'BHU',
    // location: 'Banaras Hindu University, Varanasi',
    // address: '5th Floor, CDC Building, Banaras Hindu University, Varanasi, Uttar Pradesh',
    // // 5th Floor, CDC Building, Banaras Hindu University · 127 Google reviews · startup incubator (AIC-Mahamana Foundation) with coworking seats for incubated startups
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('3222686737967785464'),
    // images: ['/images/placeholder.svg']
  // }
];

// Operating, but no genuine photos of the space published yet.
export const varanasiCoworkingPendingPhotos = [
  // [hidden: photos not available]
  // {
    // id: 7,
    // name: 'Co-working Varanasi',
    // badge: 'New',
    // rating: null,
    // area: 'Shivpurwa',
    // location: 'Annapurna Nagar Colony, Shivpurwa, Varanasi',
    // // Annapurna Nagar Colony, Vidya Vihar Colony, Shivpurwa · no reviews and no photos yet
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('9960235460941432018'),
    // images: []
  // }
];

// Single listing page: the first 8 spaces show on top, the rest fill the sections below (Pune layout).
export const varanasiSpaces = varanasiCoworking;

// True when a space has a real price; 'On Request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const varanasiNeighborhoods = Object.entries(
  varanasiSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const varanasiOfficeCards = varanasiSpaces.slice(0, 8);
export const moreVaranasiOfficeCards = varanasiSpaces.slice(8, 16);
export const finalVaranasiOfficeCards = varanasiSpaces.slice(16, 24);
export const featuredVaranasiOfficeCards = varanasiSpaces.slice(24);

export const varanasiAreas = varanasiNeighborhoods;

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
// Varanasi Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allVaranasiOfficeCards = varanasiSpaces;

export const getVaranasiOfficeCardById = (id) => findOfficeBySlug(allVaranasiOfficeCards, id, "varanasi");
export const getVaranasiOfficeSlug = (space) => officePath(allVaranasiOfficeCards, space, "varanasi");

// ============================================================================
// Top Coworking Locations in Varanasi (Explore by Neighborhood)
// One tile for each of the busiest areas (up to 10), using a photo from a space in that area
// ============================================================================
export const topVaranasiCoworkingLocations = varanasiNeighborhoods.slice(0, 10).map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: varanasiSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
