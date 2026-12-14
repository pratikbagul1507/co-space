import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Sangli.
// Ratna Coworking Space: photos from its own Google Sites page, price (₹4,500 seat) from its own price graphic, address from Justdial.
// CoDesk Coworking Spaces: two real office photos, price and address from its LetMeSeat listing. Google place IDs were converted to
// standard Maps links. Left out: BICS Co-Working Space (Vishrambag) is a software company (BiCS Infotech), not a coworking space.
// Checked 17 Nov 2026.

const MAPS = (cid) => `https://maps.google.com/?cid=${cid}`;

export const sangliCoworking = [
  // [hidden: photos not available]
  // {
    // id: 117,
    // name: 'Ratna Coworking Space',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'South Shivaji Nagar',
    // location: 'South Shivaji Nagar, Sangli',
    // address: 'Nishant Colony, South Shivaji Nagar, Sangli 416416',
    // price: '₹4,500',
    // period: '/ Month',
    // priceFormatted: '₹4,500 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('14034910727306010616'),
    // images: ['/images/placeholder.svg']
  // },
  {
    id: 119,
    name: 'CoDesk Coworking Spaces',
    badge: 'Verified',
    rating: 4.5,
    area: 'Vijaynagar',
    location: 'Vijaynagar, Sangli',
    address: '2nd Floor, Office No. 203, Govind Mali\'s Icon Building, Sangli Miraj Road, Vijaynagar, Sangli',
    price: '₹4,200',
    period: '/ Month',
    priceFormatted: '₹4,200 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('1286455354207566706'),
    images: [
      '/images/sangli/99145399f72ba5.webp',
      '/images/sangli/69bf02f3e9be0c.webp'
    ]
  }
];

// Spaces with no genuine photos found are left out of the site entirely.
// Operating, but no genuine photos of the space published yet.
export const sangliCoworkingPendingPhotos = [];

// Single listing page: the first 8 spaces show on top, the rest fill the sections below (Pune layout).
export const sangliSpaces = sangliCoworking;

// True when a space has a real price; 'On Request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const sangliNeighborhoods = Object.entries(
  sangliSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const sangliOfficeCards = sangliSpaces.slice(0, 8);
export const moreSangliOfficeCards = sangliSpaces.slice(8, 16);
export const finalSangliOfficeCards = sangliSpaces.slice(16, 24);
export const featuredSangliOfficeCards = sangliSpaces.slice(24);

export const sangliAreas = sangliNeighborhoods;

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
// Sangli Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allSangliOfficeCards = sangliSpaces;

export const getSangliOfficeCardById = (id) => findOfficeBySlug(allSangliOfficeCards, id, "sangli");
export const getSangliOfficeSlug = (space) => officePath(allSangliOfficeCards, space, "sangli");

// ============================================================================
// Top Coworking Locations in Sangli (Explore by Neighborhood)
// One tile for each of the busiest areas (up to 10), using a photo from a space in that area
// ============================================================================
export const topSangliCoworkingLocations = sangliNeighborhoods.slice(0, 10).map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: sangliSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
