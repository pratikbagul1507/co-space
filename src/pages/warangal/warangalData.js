import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Warangal Tri-City (Warangal, Hanamkonda, Kazipet), ordered area by area.
// Sources: Google Maps first (listing, rating, photos), then Office Hub, workin.space and operator sites.
// Every photo belongs to that specific space; Google photos were checked visually and
// graphics, blurry shots and duplicates were removed. Checked 6 Nov 2026.

const MAPS = (cid) => `https://maps.google.com/?cid=${cid}`;

export const warangalCoworking = [
  // ───────────── Warangal — Kothawada / Pochamma Maidan ─────────────
  {
    id: 1,
    name: 'Secure Studio',
    badge: 'Top Rated',
    rating: 4.9,
    area: 'Pochamma Maidan',
    location: 'Pochamma Maidan, Warangal',
    address: '3rd Floor, Jakotia Complex, Hanamkonda Road, Pochamma Maidan, Vasavi Colony, Kothawada, Warangal, Telangana 506002',
    price: '₹6,500',
    period: '/ Month',
    priceFormatted: '₹6,500 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('5629530477326164576'),
    images: [
      '/images/warangal/2f706e76c7122f.webp',
      '/images/warangal/02a7b28902ef73.webp'
    ]
  },

  // ───────────── Hanamkonda — Nakkalagutta ─────────────
  {
    id: 2,
    name: 'GROWORK – Kapil Kakatiya Tower',
    badge: 'Premium',
    rating: null,
    area: 'Nakkalagutta',
    location: 'Nakkalagutta, Hanamkonda',
    // Not listed on Google Maps by itself — link points to the Kapil Kakatiya Tower building
    address: 'Kapil Kakatiya Tower, 1-8-552/B, Nakkala Gutta, Hanamkonda, Telangana 506001',
    price: '₹10,500',
    period: '/ Month',
    priceFormatted: '₹10,500 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('3480706974671832493'),
    images: [
      '/images/warangal/918156df2ab193.webp',
      '/images/warangal/9113cd067f2b22.webp',
      '/images/warangal/8ced5601cc365e.webp'
    ]
  },

  // ───────────── Hanamkonda — Naim Nagar / KU Cross Road ─────────────
  // [hidden: photos not available]
  // {
    // id: 3,
    // name: 'MyBranch – KSR Sastry Business Park',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Naim Nagar',
    // location: 'Naim Nagar, KU Cross Road, Hanamkonda',
    // address: 'H No. 2, Dr. KSR Sastry Business Park, 2nd Floor, 1/583/1, KUC X Road, Nayeem Nagar, Lashkar Singaram, Hanamkonda, Telangana 506001',
    // price: 'On Request',
    // period: '',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('15513695847319381570'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 4,
    // name: 'MyBranch – Kandakatla Gateway',
    // badge: 'Top Rated',
    // rating: 5.0,
    // area: 'KU Cross Road',
    // location: 'KU Cross Road, Hanamkonda',
    // address: '3rd Floor, Kandakatla Gateway, H No. 5-11-503/504, Kakatiya University Cross Road, Lashkar Singaram, Hanamkonda, Telangana 506001',
    // price: 'On Request',
    // period: '',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('10785135931623062155'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 5,
    // name: 'Nexpreneur',
    // badge: 'New',
    // rating: 5.0,
    // area: 'Naim Nagar',
    // location: 'Jagruti Colony, Naim Nagar, Hanamkonda',
    // address: '2H83+QHF, Jagruti Colony, Naim Nagar, Hanamkonda, Telangana 506009',
    // price: 'On Request',
    // period: '',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('8800534868006300212'),
    // images: ['/images/placeholder.svg']
  // }
];

// Confirmed coworking-style listings with NO genuine photos.
// Kept separate (and out of every listing, grid and area tile) so the UI never renders an
// empty or wrong gallery. Move an entry into the array above once real photos are found.
export const warangalCoworkingPendingPhotos = [
  // [hidden: photos not available]
  // {
    // id: 101,
    // name: 'SHS Business Center Co-working Office',
    // badge: null,
    // rating: null,
    // area: 'Subedari',
    // location: 'Subedari, Hanamkonda, Warangal',
    // address: 'SHS Business Center, Subedari, Hanamkonda, Warangal, Telangana',
    // price: '₹70,000',
    // period: '/ Month',
    // priceFormatted: '₹70,000 / Month',
    // ctaText: 'Get Quote',
    // images: []
  // }
];

// Only spaces with real photos are listed.
export const warangalSpaces = warangalCoworking;

export default warangalSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const warangalNeighborhoods = Object.entries(
  warangalSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const warangalOfficeCards = warangalSpaces.slice(0, 8);
export const moreWarangalOfficeCards = warangalSpaces.slice(8);

export const warangalAreas = warangalNeighborhoods;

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
// Warangal Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allWarangalOfficeCards = warangalSpaces;

export const getWarangalOfficeCardById = (id) => findOfficeBySlug(allWarangalOfficeCards, id, "warangal");
export const getWarangalOfficeSlug = (space) => officePath(allWarangalOfficeCards, space, "warangal");

// ============================================================================
// Top Coworking Locations in Warangal — one tile per area, using a photo from a space in that area
// ============================================================================
export const topWarangalCoworkingLocations = warangalNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: warangalSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
