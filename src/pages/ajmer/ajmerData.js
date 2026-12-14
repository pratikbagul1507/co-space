import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Ajmer workspaces — sourced from Google Maps (Places) data + Office Hub listing, Nov 2026.
// Price is only filled where a public listing shows it; everything else is "Price on request".
// Ratings are Google ratings at time of fetch. Badges are editorial labels based on rating/review count.
// NOTE: Google photo URLs (lh3.googleusercontent.com) can expire; refresh them via the Places API before production.

export const ajmerSpaces = [
  // ---------- Dedicated coworking ----------
  // [hidden: photos not available]
  // {
    // id: 1,
    // name: 'MyBranch - Coworking Space in Ajmer',
    // badge: 'Top Rated',
    // rating: 4.9,
    // area: 'Aravali Vihar',
    // location: '3rd Floor, Kamleshwaram, Plot No 88, behind Vaishali Petrol Pump, Aravali Vihar Colony, Ajmer',
    // price: '₹6,500',
    // period: '/ month',
    // priceFormatted: '₹6,500 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=12720813406357861888',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 2,
    // name: 'Chhaon Co-Working',
    // badge: 'Lake View',
    // rating: 5.0,
    // area: 'Ana Sagar',
    // location: 'Third Floor, Plot-14, Ana Sagar Circular Rd, opp. Anasagar Chaupati Garden, Ganapati Nagar, Ajmer',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=1766221743610384731',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // Low confidence: only 2 Google reviews, no phone listed — verify before publishing.
    // id: 3,
    // name: 'Ajmer Co Working Space',
    // badge: 'New',
    // rating: 5.0,
    // area: 'Vaishali Nagar',
    // location: 'C21, Vaishali Rd, near Bikaner Mishthan Bhandar, Saket Colony, Vaishali Nagar, Ajmer',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=770113030089553859',
    // images: ['/images/placeholder.svg']
  // },
];

export default ajmerSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const ajmerNeighborhoods = Object.entries(
  ajmerSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const ajmerOfficeCards = ajmerSpaces.slice(0, 8);
export const moreAjmerOfficeCards = ajmerSpaces.slice(8);

export const ajmerAreas = ajmerNeighborhoods;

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
// Ajmer Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allAjmerOfficeCards = ajmerSpaces;

export const getAjmerOfficeCardById = (id) => findOfficeBySlug(allAjmerOfficeCards, id, "ajmer");
export const getAjmerOfficeSlug = (space) => officePath(allAjmerOfficeCards, space, "ajmer");

// ============================================================================
// Top Coworking Locations in Ajmer — one tile per area, using a photo from a space in that area
// ============================================================================
export const topAjmerCoworkingLocations = ajmerNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: ajmerSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
