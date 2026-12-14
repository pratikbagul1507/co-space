import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Anand (Gujarat) coworking spaces — Google Maps + Office Hub data, fetched Nov 2, 2026.
// Excluded: WorkforME HQ (company office) and "Customized embroidery designs" (mis-tagged business).
// Google photo URLs can expire — refresh via the Places API before production.

export const anandSpaces = [
  // [hidden: photos not available]
  // {
    // id: 1,
    // name: 'MyBranch - Coworking Space in Anand',
    // badge: 'Top Rated',
    // rating: 5.0,
    // reviewCount: 5,
    // area: 'Railway Station Road',
    // location: 'Ganesh Chokdi, Anand',
    // address: '205/206, B Block, Shree Ram Arcade, Railway Station Rd, Ganesh Chokdi, Sardar Ganj, Anand, Gujarat 388001',
    // phone: '+91 84519 99506',
    // hours: '9:00 AM – 8:00 PM, Mon–Sat',
    // amenities: ['Coworking Desks', 'Private Cabins', 'Coffee & Tea', 'Parking'],
    // price: '₹7,000',
    // period: '/ month',
    // priceFormatted: '₹7,000 / month',
    // priceNote: 'Per desk, Office Hub listing (12-month term)',
    // ctaText: 'Get Quote',
    // website: 'https://bit.ly/4n6x2w1',
    // googleMapsUrl: 'https://maps.google.com/?cid=16904313333536719632',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 2,
    // name: 'Business Boxx',
    // badge: 'Popular',
    // rating: 4.9,
    // reviewCount: 9,
    // area: 'Vallabh Vidyanagar',
    // location: 'Vallabh Vidyanagar, Anand',
    // address: 'F-16, Mahadev Road, Vallabh Vidyanagar, Anand, Gujarat 388120',
    // phone: null,
    // hours: null,
    // amenities: ['Furnished Offices', 'Staff Support'],
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=16827560600191692044',
    // images: ['/images/placeholder.svg']
  // }
];

export default anandSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const anandNeighborhoods = Object.entries(
  anandSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const anandOfficeCards = anandSpaces.slice(0, 8);
export const moreAnandOfficeCards = anandSpaces.slice(8);

export const anandAreas = anandNeighborhoods;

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
// Anand Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allAnandOfficeCards = anandSpaces;

export const getAnandOfficeCardById = (id) => findOfficeBySlug(allAnandOfficeCards, id, "anand");
export const getAnandOfficeSlug = (space) => officePath(allAnandOfficeCards, space, "anand");

// ============================================================================
// Top Coworking Locations in Anand — one tile per area, using a photo from a space in that area
// ============================================================================
export const topAnandCoworkingLocations = anandNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: anandSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
