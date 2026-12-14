import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Aizawl (Mizoram) coworking spaces — MyBranch, Qdesq, CoworkingCafe and Office Hub listing data, fetched Nov 6, 2026.
// Ratings, review counts and phone numbers are left out because no source gave a verifiable figure. Qdesq's number is its own sales line.
// deskPrice / cabinPrice are per-seat monthly rates from the listings above; null shows "On request" on the detail page.

export const aizawlSpaces = [
  // [hidden: photos not available]
  // {
    // // PIN from CoworkingCafe and Office Hub; MyBranch's own page prints 796001.
    // id: 1,
    // name: 'MyBranch Coworking Space',
    // area: 'Zarkawt',
    // location: 'Zarkawt, Aizawl',
    // address: '1st Floor, Plot No-60/1969, House No-TN 62, Varte Plaza, Zarkawt Main Road, Zarkawt, Aizawl, Mizoram 796007',
    // phone: null,
    // hours: null,
    // amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Housekeeping', 'Private Cabins'],
    // price: '₹9,500',
    // period: '/ month',
    // priceFormatted: '₹9,500 / month',
    // deskPrice: null,
    // cabinPrice: '₹9,500',
    // priceNote: '1-person private office, Office Hub listing (12-month term)',
    // ctaText: 'Get Quote',
    // website: 'https://www.mybranch.co.in/coworking-space-in-aizawl-varte-plaza',
    // images: ['/images/placeholder.svg']
  // },
  {
    // Low confidence: landmark only, and this looks like desks inside a consultancy office rather than a dedicated coworking centre — verify before publishing.
    id: 2,
    name: 'LB Associates',
    area: 'Bungkawn Veng',
    location: 'Bungkawn Veng, Aizawl',
    address: 'Near HLL Lifecare Ltd, Bungkawn Veng, Aizawl, Mizoram',
    phone: null,
    hours: '10:00 AM – 8:00 PM, Mon–Fri',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Tea/Coffee', 'Car / Bike Parking', 'Mail Handling'],
    capacity: 24,
    price: '₹9,500',
    period: '/ month',
    priceFormatted: '₹9,500 / month',
    deskPrice: '₹9,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/aizawl/c91dc83ad0f593.webp',
      '/images/aizawl/abb1b1ed3c005c.webp',
      '/images/aizawl/8ef0d352b947ea.webp'
    ]
  }
];

export default aizawlSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const aizawlNeighborhoods = Object.entries(
  aizawlSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const aizawlOfficeCards = aizawlSpaces.slice(0, 8);
export const moreAizawlOfficeCards = aizawlSpaces.slice(8);

export const aizawlAreas = aizawlNeighborhoods;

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
// Aizawl Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allAizawlOfficeCards = aizawlSpaces;

export const getAizawlOfficeCardById = (id) => findOfficeBySlug(allAizawlOfficeCards, id, "aizawl");
export const getAizawlOfficeSlug = (space) => officePath(allAizawlOfficeCards, space, "aizawl");

// ============================================================================
// Top Coworking Locations in Aizawl — one tile per area, using a photo from a space in that area
// ============================================================================
export const topAizawlCoworkingLocations = aizawlNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: aizawlSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
