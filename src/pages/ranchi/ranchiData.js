import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Ranchi (Jharkhand). 11 spaces, supplied data (ratings, prices, Google Maps links and photos).
// Spaces with no published price show "Price on request". BlueOffice Workspace and Paragon Finance Campus have no photos yet,
// so they use the placeholder image below until real ones are added.

export const ranchiFallbackImage = '/images/components/99a9b342837750.webp';

export const ranchiCoworking = [
  {
    id: 1,
    name: 'TBL CoWorking',
    badge: 'Top Rated',
    rating: 5,
    area: 'Hindpiri',
    location: 'Hindpiri, Ranchi',
    price: '₹5,500',
    period: '/ Month',
    priceFormatted: '₹5,500 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJt1E2-d3h9DkRIL_v5O4UFbc',
    images: [
      '/images/ranchi/f2831350661029.webp',
      '/images/ranchi/634539d821f785.webp'
    ]
  },
  {
    id: 2,
    name: 'Nirvana Co-Working',
    badge: 'Verified',
    rating: 5,
    area: 'Kokar',
    location: 'Kokar, Ranchi',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJO5i9RtLj9DkRJ_4-BOeWM6Y',
    images: [
      '/images/ranchi/f307bae409b761.webp',
      '/images/ranchi/cd35de731a1490.webp'
    ]
  },
  {
    id: 3,
    name: 'Lakshaya Library & Coworking',
    badge: 'Popular',
    rating: 4.8,
    area: 'Lalpur',
    location: 'Lalpur, Ranchi',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJb1RnFa3h9DkR3GoSKNPdIRw',
    images: [
      '/images/ranchi/3baf92492fd23f.webp',
      '/images/ranchi/af7c313c2eb926.webp'
    ]
  },
  {
    id: 4,
    name: 'Work Studio Coworking',
    badge: 'Verified',
    rating: 4.6,
    area: 'Hindpiri Main Road',
    location: 'Hindpiri Main Road, Ranchi',
    price: '₹5,500',
    period: '/ Month',
    priceFormatted: '₹5,500 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJoUDhNXjh9DkR3XJnWSRiYg4',
    images: [
      '/images/ranchi/6ab10deadd10f4.webp',
      '/images/ranchi/dffc013810b341.webp',
      '/images/ranchi/8bef96eb4d4f5e.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 5,
    // name: 'BlueOffice Workspace',
    // badge: 'Top Rated',
    // rating: 4.9,
    // area: 'Kokar Road',
    // location: 'Kokar Road, Ranchi',
    // price: 'On Request',
    // period: '',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJq6prWE_j9DkRzdhI2odlphY',
    // images: []
  // },
  {
    id: 6,
    name: 'Magic Touch CoWorking',
    badge: 'Top Rated',
    rating: 5,
    area: 'Ahirtoli',
    location: 'Ahirtoli, Ranchi',
    price: '₹5,500',
    period: '/ Month',
    priceFormatted: '₹5,500 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJl7cflXPh9DkRFuqiyBZo7Yc',
    images: [
      '/images/ranchi/6ffd100505b902.webp'
    ]
  },
  {
    id: 7,
    name: 'The Modern Cowork Ranchi',
    badge: 'Verified',
    rating: 5,
    area: 'Hindpiri',
    location: 'Hindpiri, Ranchi',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJs9o2WEHh9DkRcr1TIhlTd_k',
    images: [
      '/images/ranchi/3676353859e597.webp',
      '/images/ranchi/78092d2a187bec.webp',
      '/images/ranchi/e01e9a91add0d7.webp'
    ]
  },
  {
    id: 8,
    name: 'Namdhari SPACES',
    badge: 'Top Rated',
    rating: 5,
    area: 'Kadru',
    location: 'Kadru, Ranchi',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJc6asPevh9DkRF_LzKNwGSNQ',
    images: [
      '/images/ranchi/034b3c062d38bc.webp',
      '/images/ranchi/a18278879c7424.webp',
      '/images/ranchi/0fa1a0cfd6d0c9.webp'
    ]
  },
  {
    id: 9,
    name: 'Boxally Ranchi',
    badge: 'New Listing',
    rating: null,
    area: 'Lalpur',
    location: 'Lalpur, Ranchi',
    price: '₹7,000',
    period: '/ Month',
    priceFormatted: '₹7,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Boxally+coworking+Lalpur+Ranchi',
    images: [
      '/images/ranchi/3c0a6da11b2e1a.webp',
      '/images/ranchi/a0c73cd08602d4.webp'
    ]
  },
  {
    id: 10,
    name: 'MyBranch Ranchi',
    badge: 'New Listing',
    rating: null,
    area: 'Kanke Road',
    location: 'Kanke Road, Ranchi',
    price: '₹7,500',
    period: '/ Month',
    priceFormatted: '₹7,500 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=MyBranch+coworking+Kanke+Road+Ranchi',
    images: [
      '/images/ranchi/1a9e95f4a5a677.webp',
      '/images/ranchi/cbd6bb40b013b8.webp',
      '/images/ranchi/c912c8b501b729.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 11,
    // name: 'Paragon Finance Campus',
    // badge: 'New Listing',
    // rating: null,
    // area: 'Lalpur Kokar Road',
    // location: 'Lalpur Kokar Road, Ranchi',
    // price: '₹6,000',
    // period: '/ Month',
    // priceFormatted: '₹6,000 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Paragon+Finance+Campus+coworking+Ranchi',
    // images: []
  // }
];


// Single listing page: the first 8 spaces show on top, the rest fill the sections below.
export const ranchiSpaces = ranchiCoworking;

// True when a space has a real price; 'On Request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const ranchiNeighborhoods = Object.entries(
  ranchiSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const ranchiOfficeCards = ranchiSpaces.slice(0, 8);
export const moreRanchiOfficeCards = ranchiSpaces.slice(8, 16);
export const finalRanchiOfficeCards = ranchiSpaces.slice(16, 24);
export const featuredRanchiOfficeCards = ranchiSpaces.slice(24);

export const ranchiAreas = ranchiNeighborhoods;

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
// Ranchi Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allRanchiOfficeCards = ranchiSpaces;

export const getRanchiOfficeCardById = (id) => findOfficeBySlug(allRanchiOfficeCards, id, "ranchi");
export const getRanchiOfficeSlug = (space) => officePath(allRanchiOfficeCards, space, "ranchi");

// ============================================================================
// Top Coworking Locations in Ranchi (Explore by Neighborhood)
// One tile for each of the busiest areas (up to 10), using a photo from a space in that area
// ============================================================================
export const topRanchiCoworkingLocations = ranchiNeighborhoods.slice(0, 10).map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: ranchiSpaces.find((space) => space.area === area).images[0] || ranchiFallbackImage,
  ctaText: 'Explore Spaces'
}));
