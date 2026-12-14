import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Ayodhya (incl. Faizabad) coworking spaces — Google Maps + Office Hub data, fetched Nov 2, 2026.
// Google photo URLs can expire — refresh via the Places API before production.

export const ayodhyaSpaces = [
  // [hidden: photos not available]
  // {
    // id: 1,
    // name: 'Cubicles | Co-Working Spaces',
    // badge: 'Top Rated',
    // rating: 4.8,
    // reviewCount: 12,
    // area: 'Deokali',
    // location: 'Deokali, Ayodhya',
    // address: 'Avdhut Nagar, near Prem Kunj Garden, Deokali, Faizabad (Ayodhya), Uttar Pradesh 224135',
    // phone: '+91 90268 15200',
    // hours: '10:00 AM – 8:00 PM, daily',
    // amenities: ['Dedicated Desks', 'Meeting Areas', 'Coffee', 'Printing', 'Mail Handling', 'Storage', 'Reception'],
    // capacity: 16,
    // price: '₹3,000',
    // period: '/ month',
    // priceFormatted: '₹3,000 / month',
    // priceNote: 'Per desk, Office Hub listing (1–16 desks available)',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=3170817257395596178',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // Low confidence: only 1 review, no phone or hours listed — verify before publishing.
    // id: 2,
    // name: 'Mooz Offices India Pvt Ltd',
    // badge: 'New',
    // rating: 5.0,
    // reviewCount: 1,
    // area: 'Saketpuri',
    // location: 'Saketpuri, Ayodhya',
    // address: 'Q5GG+2V6, Saketpuri, Ayodhya Rd, Ashapur, Faizabad (Ayodhya), Uttar Pradesh 224001',
    // phone: null,
    // hours: null,
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=7538111381281412080',
    // images: ['/images/placeholder.svg']
  // }
];

export default ayodhyaSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const ayodhyaNeighborhoods = Object.entries(
  ayodhyaSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const ayodhyaOfficeCards = ayodhyaSpaces.slice(0, 8);
export const moreAyodhyaOfficeCards = ayodhyaSpaces.slice(8);

export const ayodhyaAreas = ayodhyaNeighborhoods;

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
// Ayodhya Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allAyodhyaOfficeCards = ayodhyaSpaces;

export const getAyodhyaOfficeCardById = (id) => findOfficeBySlug(allAyodhyaOfficeCards, id, "ayodhya");
export const getAyodhyaOfficeSlug = (space) => officePath(allAyodhyaOfficeCards, space, "ayodhya");

// ============================================================================
// Top Coworking Locations in Ayodhya — one tile per area, using a photo from a space in that area
// ============================================================================
export const topAyodhyaCoworkingLocations = ayodhyaNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: ayodhyaSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
