import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Rishikesh (Uttarakhand). 6 spaces, supplied data (ratings, prices, Google Maps links and photos).
// Spaces with no published price show "Price on request". Alt Space has no photos yet,
// so it uses the placeholder image below until real ones are added.

export const rishikeshFallbackImage = '/images/components/99a9b342837750.webp';

export const rishikeshCoworking = [
  {
    id: 1,
    name: 'Kohi Co Working Cafe',
    badge: 'Top Rated',
    rating: 4.9,
    area: 'Nirmal Block B',
    location: 'Nirmal Block B, Rishikesh',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJ2wOnzvQ_CTkREa8qo-LyoGU',
    images: [
      '/images/rishikesh/c34f6e679a178d.webp',
      '/images/rishikesh/e58da06f26460a.webp',
      '/images/rishikesh/6b01e5c0f2e843.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 2,
    // name: 'Alt Space',
    // badge: 'New Listing',
    // rating: null,
    // area: 'Tapovan',
    // location: 'Tapovan, Rishikesh',
    // price: '₹8,000',
    // period: '/ Month',
    // priceFormatted: '₹8,000 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Alt+Space+coworking+Tapovan+Rishikesh',
    // images: []
  // },
  {
    id: 3,
    name: 'Himalayan Yoga Cafe (Cowork Cafe)',
    badge: 'Popular',
    rating: 4.8,
    area: 'Nirmal Block B',
    location: 'Nirmal Block B, Rishikesh',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJw_6TkxE_CTkRJhnsR-v__XQ',
    images: [
      '/images/rishikesh/204f40a71b9bdd.webp',
      '/images/rishikesh/a93bb85fb0cabf.webp'
    ]
  },
  {
    id: 4,
    name: 'The Blue Art Cafe (Cowork Cafe)',
    badge: 'Popular',
    rating: 4.8,
    area: 'Upper Tapovan',
    location: 'Upper Tapovan, Rishikesh',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJuZ-N3c0XCTkRTje-V2oz8CA',
    images: [
      '/images/rishikesh/1e2fa848825b0f.webp'
    ]
  },
  {
    id: 5,
    name: 'Serendipity Cafe (Cowork Cafe)',
    badge: 'Popular',
    rating: 4.5,
    area: 'Laxman Jhula',
    location: 'Laxman Jhula, Rishikesh',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJXVPnPsEXCTkReT7MHdubGCA',
    images: [
      '/images/rishikesh/ec6fe047170122.webp',
      '/images/rishikesh/1cc4c8869708fb.webp'
    ]
  },
  {
    id: 6,
    name: 'Rishikesh Artshala',
    badge: 'Verified',
    rating: 4.4,
    area: 'Tapovan',
    location: 'Tapovan, Rishikesh',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJ0xxr2lgXCTkRMW0ktMgDJT0',
    images: [
      '/images/rishikesh/a680e4295a3ccc.webp',
      '/images/rishikesh/a64cc13926fded.webp',
      '/images/rishikesh/a1db7733ca3f89.webp'
    ]
  }
];

export const rishikeshSpaces = rishikeshCoworking;

// True when a space has a real price; 'On Request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const rishikeshNeighborhoods = Object.entries(
  rishikeshSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const rishikeshOfficeCards = rishikeshSpaces.slice(0, 8);
export const moreRishikeshOfficeCards = rishikeshSpaces.slice(8, 16);
export const finalRishikeshOfficeCards = rishikeshSpaces.slice(16, 24);
export const featuredRishikeshOfficeCards = rishikeshSpaces.slice(24);

export const rishikeshAreas = rishikeshNeighborhoods;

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
// Rishikesh Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allRishikeshOfficeCards = rishikeshSpaces;

export const getRishikeshOfficeCardById = (id) => findOfficeBySlug(allRishikeshOfficeCards, id, "rishikesh");
export const getRishikeshOfficeSlug = (space) => officePath(allRishikeshOfficeCards, space, "rishikesh");

// ============================================================================
// Top Coworking Locations in Rishikesh (Explore by Neighborhood)
// One tile for each of the busiest areas (up to 10), using a photo from a space in that area
// ============================================================================
export const topRishikeshCoworkingLocations = rishikeshNeighborhoods.slice(0, 10).map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: rishikeshSpaces.find((space) => space.area === area).images[0] || rishikeshFallbackImage,
  ctaText: 'Explore Spaces'
}));
