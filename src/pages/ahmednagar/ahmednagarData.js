import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Ahilyanagar (Ahmednagar) coworking — Google Maps data, fetched Nov 2, 2026.
// Only one verified coworking space exists in the city. No published price, phone or hours.
// Google photo URLs can expire — refresh via the Places API before production.

export const ahmednagarSpaces = [
  // [hidden: photos not available]
  // {
    // id: 1,
    // name: 'Cozy Coworking',
    // badge: 'Top Rated',
    // rating: 5.0,
    // reviewCount: 6,
    // area: 'Sahakar Nagar',
    // location: 'Sahakar Nagar, Ahilyanagar',
    // address: '1st Floor, Bhagawati Towers, Pipeline Rd, near Bharat Gas Godown, Meghraj Colony, Sahakar Nagar, Ahilyanagar, Maharashtra 414003',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=7109497752792594117',
    // images: ['/images/placeholder.svg']
  // }
];

export default ahmednagarSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const ahmednagarNeighborhoods = Object.entries(
  ahmednagarSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const ahmednagarOfficeCards = ahmednagarSpaces.slice(0, 8);
export const moreAhmednagarOfficeCards = ahmednagarSpaces.slice(8);

export const ahmednagarAreas = ahmednagarNeighborhoods;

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
// Ahmednagar Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allAhmednagarOfficeCards = ahmednagarSpaces;

export const getAhmednagarOfficeCardById = (id) => findOfficeBySlug(allAhmednagarOfficeCards, id, "ahmednagar");
export const getAhmednagarOfficeSlug = (space) => officePath(allAhmednagarOfficeCards, space, "ahmednagar");

// ============================================================================
// Top Coworking Locations in Ahmednagar — one tile per area, using a photo from a space in that area
// ============================================================================
export const topAhmednagarCoworkingLocations = ahmednagarNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: ahmednagarSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
