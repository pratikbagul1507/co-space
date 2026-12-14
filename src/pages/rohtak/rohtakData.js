import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Rohtak (Haryana). 4 spaces, supplied data (ratings, prices, Google Maps links and photos).
// Spaces with no published price show "Price on request". Nestaa Cowork has no photos yet,
// so it uses the placeholder image below until real ones are added.

export const rohtakFallbackImage = '/images/components/99a9b342837750.webp';

export const rohtakCoworking = [
  {
    id: 1,
    name: 'Co Working Space in Rohtak',
    badge: 'Top Rated',
    rating: 4.9,
    area: 'Model Town',
    location: 'Model Town, Rohtak',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJY6qU4QGFDTkR0Km0xj3o2wQ',
    images: [
      '/images/rohtak/816ee9cd70cb3e.webp',
      '/images/rohtak/47aef2877d1985.webp',
      '/images/rohtak/6832568460903b.webp'
    ]
  },
  {
    id: 2,
    name: 'Kubepods Coworking',
    badge: 'Verified',
    rating: 4.6,
    area: 'DLF Colony',
    location: 'DLF Colony, Rohtak',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJtxCdF5NJraQRh91-VM1_4FA',
    images: [
      '/images/rohtak/5da2c0decc40b4.webp',
      '/images/rohtak/2a0327faaebd7e.webp'
    ]
  },
  {
    id: 3,
    name: 'Co-Working Floor',
    badge: 'Verified',
    rating: 5,
    area: 'Sector 2',
    location: 'Sector 2, Rohtak',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJpeqPn-eFDTkRihwJPNwmiQA',
    images: [
      '/images/rohtak/fc420b856465eb.webp',
      '/images/rohtak/2046c03eface0e.webp',
      '/images/rohtak/ff91b8b8d9f4ac.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 4,
    // name: 'Nestaa Cowork',
    // badge: 'New Listing',
    // rating: null,
    // area: 'Mansarover Colony, Delhi Road',
    // location: 'Mansarover Colony, Delhi Road, Rohtak',
    // price: 'On Request',
    // period: '',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJhzzwU_CFDTkRkRzTEGEBSNY',
    // images: []
  // }
];

export const rohtakSpaces = rohtakCoworking;

// True when a space has a real price; 'On Request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const rohtakNeighborhoods = Object.entries(
  rohtakSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const rohtakOfficeCards = rohtakSpaces.slice(0, 8);
export const moreRohtakOfficeCards = rohtakSpaces.slice(8, 16);
export const finalRohtakOfficeCards = rohtakSpaces.slice(16, 24);
export const featuredRohtakOfficeCards = rohtakSpaces.slice(24);

export const rohtakAreas = rohtakNeighborhoods;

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
// Rohtak Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allRohtakOfficeCards = rohtakSpaces;

export const getRohtakOfficeCardById = (id) => findOfficeBySlug(allRohtakOfficeCards, id, "rohtak");
export const getRohtakOfficeSlug = (space) => officePath(allRohtakOfficeCards, space, "rohtak");

// ============================================================================
// Top Coworking Locations in Rohtak (Explore by Neighborhood)
// One tile for each of the busiest areas (up to 10), using a photo from a space in that area
// ============================================================================
export const topRohtakCoworkingLocations = rohtakNeighborhoods.slice(0, 10).map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: rohtakSpaces.find((space) => space.area === area).images[0] || rohtakFallbackImage,
  ctaText: 'Explore Spaces'
}));
