import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Alwar & Bhiwadi coworking spaces — Google Maps data, fetched Nov 2, 2026.
// Coworking operators only (no cafes / libraries). Collabspace excluded (tax/accounting office, not coworking).
// No public pricing exists for any of these — all set to "Price on request".
// Google photo URLs can expire — refresh via the Places API before production.

export const alwarSpaces = [
  // [hidden: photos not available]
  // {
    // id: 1,
    // name: 'Dhanu Workspace',
    // badge: 'Popular',
    // rating: 3.8,
    // reviewCount: 5,
    // area: 'Daudpur',
    // location: 'Daudpur, Alwar',
    // address: '200 Ft Rd, near Sundarvan Resort, Daudpur, Alwar, Rajasthan 301001',
    // phone: '+91 96360 34734',
    // hours: '10:00 AM – 7:00 PM, Mon–Sat',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=1216634106982811601',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // Only 1 review, no phone listed — verify before publishing.
    // id: 2,
    // name: 'Som Prabha Work Space',
    // badge: 'New',
    // rating: 5.0,
    // reviewCount: 1,
    // area: 'Katori Wala Tibara',
    // location: 'Katori Wala Tibara, Alwar',
    // address: 'Som Prabha Tower, Gate No 3, Katori Wala Tibara, opposite Shalimar, Alwar, Rajasthan 301001',
    // phone: null,
    // hours: '9:30 AM – 7:00 PM, Mon–Sat',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=10138683932203161606',
    // images: ['/images/placeholder.svg']
  // }
];

export const bhiwadiSpaces = [
  // [hidden: photos not available]
  // {
    // // No reviews; Google also tags it as a real-estate agency — verify by phone.
    // id: 1,
    // name: 'Co Working Space - AR Complex',
    // badge: 'New',
    // rating: null,
    // reviewCount: 0,
    // area: 'Alwar Bypass Road',
    // location: 'Alwar Bypass Road, Bhiwadi',
    // address: 'Shop No. 301, 3rd Floor, AR Complex, Bhiwadi Alwar Bypass Rd, near Cosmos, Bhiwadi, Rajasthan 301019',
    // phone: '+91 70090 90300',
    // hours: 'Open 24 hours',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=9129963996296330791',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // Not affiliated with WeWork. No reviews; also tagged as real-estate agency — verify by phone.
    // id: 2,
    // name: 'WeWork Together - CoWorking Space',
    // badge: 'New',
    // rating: null,
    // reviewCount: 0,
    // area: 'Alwar Bypass Road',
    // location: 'Alwar Bypass Road, Bhiwadi',
    // address: 'Near Genesis Mall, Alwar Bypass Rd, Bhiwadi, Rajasthan 301019',
    // phone: '+91 78911 28115',
    // hours: '9:00 AM – 9:00 PM, daily',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=13520633085721244161',
    // images: ['/images/placeholder.svg']
  // }
];

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Shown for spaces with no photos yet (same placeholder the Noida / Chennai pages use).
const FALLBACK_IMAGE = '/images/components/99a9b342837750.webp';

// Both lists start at id 1, so the page uses one combined list with unique ids (Alwar first, then Bhiwadi)
// and a `city` field, so each card says which city it is in.
const toCards = (spaces, city, firstId) =>
  spaces.map((space, index) => ({
    ...space,
    id: firstId + index,
    city,
    images: space.images.length > 0 ? space.images : [FALLBACK_IMAGE]
  }));

const alwarCards = toCards(alwarSpaces, 'Alwar', 1);
const bhiwadiCards = toCards(bhiwadiSpaces, 'Bhiwadi', alwarSpaces.length + 1);

export const allAlwarBhiwadiOfficeCards = [...alwarCards, ...bhiwadiCards];
export const alwarBhiwadiSpaces = allAlwarBhiwadiOfficeCards;
export default alwarBhiwadiSpaces;

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const alwarBhiwadiNeighborhoods = Object.entries(
  alwarBhiwadiSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const alwarBhiwadiOfficeCards = alwarBhiwadiSpaces.slice(0, 8);
export const moreAlwarBhiwadiOfficeCards = alwarBhiwadiSpaces.slice(8);

export const alwarBhiwadiAreas = alwarBhiwadiNeighborhoods;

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
// Alwar & Bhiwadi Office Lookup Helpers — slugs end in each space's own city ("-alwar" / "-bhiwadi")
// ============================================================================
export const getAlwarBhiwadiOfficeCardById = (id) =>
  findOfficeBySlug(alwarCards, id, "alwar") || findOfficeBySlug(bhiwadiCards, id, "bhiwadi");
export const getAlwarBhiwadiOfficeSlug = (space) =>
  space.city === 'Bhiwadi' ? officePath(bhiwadiCards, space, "bhiwadi") : officePath(alwarCards, space, "alwar");

// ============================================================================
// Top Coworking Locations in Alwar & Bhiwadi — one tile per area, using a photo from a space in that area
// ============================================================================
export const topAlwarBhiwadiCoworkingLocations = alwarBhiwadiNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: alwarBhiwadiSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
