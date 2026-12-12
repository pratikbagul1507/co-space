import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Agartala (Tripura) coworking spaces — MyBranch, Qdesq and Office Hub listing data, fetched Nov 6, 2026.
// Ratings, review counts and phone numbers are left out because no source gave a verifiable figure. Qdesq's number is its own sales line.
// deskPrice / cabinPrice are per-seat monthly rates from the listings above; null shows "On request" on the detail page.

export const agartalaSpaces = [
  {
    id: 1,
    name: 'MyBranch Coworking Space',
    area: 'Mantribari Road',
    location: 'Mantribari Road, Agartala',
    address: '2nd Floor, Mantribari Road, Agartala, West Tripura, Tripura 799001',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Fri',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Printer', 'Housekeeping', 'Private Cabins'],
    capacity: 20,
    price: '₹9,000',
    period: '/ month',
    priceFormatted: '₹9,000 / month',
    deskPrice: '₹9,000',
    cabinPrice: '₹9,500',
    priceNote: 'Per desk, Qdesq listing (Office Hub ₹9,500)',
    ctaText: 'Get Quote',
    website: 'https://www.mybranch.co.in/coworking-space-in-agartala-madhyapara',
    images: [
      '/images/agartala/e81b3445a653c6.webp',
      '/images/agartala/70f52cb340707f.webp'
    ]
  },
  {
    // Low confidence: landmark only, and the photos carry a camera stamp — verify before publishing.
    id: 2,
    name: 'Work Studio',
    area: 'Indranagar',
    location: 'Indranagar, Agartala',
    address: 'Near Dhaleswar Road, Indranagar, Agartala, Tripura',
    phone: null,
    hours: '10:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Tea/Coffee'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/agartala/7b23d31e960119.webp',
      '/images/agartala/3797684c39c834.webp',
      '/images/agartala/e8987f0c91832e.webp'
    ]
  }
];

export default agartalaSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const agartalaNeighborhoods = Object.entries(
  agartalaSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const agartalaOfficeCards = agartalaSpaces.slice(0, 8);
export const moreAgartalaOfficeCards = agartalaSpaces.slice(8);

export const agartalaAreas = agartalaNeighborhoods;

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
// Agartala Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allAgartalaOfficeCards = agartalaSpaces;

export const getAgartalaOfficeCardById = (id) => findOfficeBySlug(allAgartalaOfficeCards, id, "agartala");
export const getAgartalaOfficeSlug = (space) => officePath(allAgartalaOfficeCards, space, "agartala");

// ============================================================================
// Top Coworking Locations in Agartala — one tile per area, using a photo from a space in that area
// ============================================================================
export const topAgartalaCoworkingLocations = agartalaNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: agartalaSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
