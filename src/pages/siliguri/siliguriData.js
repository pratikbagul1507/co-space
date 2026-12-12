import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Siliguri (Sevoke Road).
// Space list, ratings, prices and the MyBranch / AKASA photos come from the supplied data (Office Hub listings).
// Wownooks' photos and address come from its myHQ listing; MyBranch and AKASA addresses from their myHQ listings.
// Google place IDs were converted to standard Google Maps links. HQ Home Square (Salugara) is left out: the only
// image found online is a text graphic, no genuine photos. Checked 17 Nov 2026.

const MAPS = (cid) => `https://maps.google.com/?cid=${cid}`;

export const siliguriCoworking = [
  {
    id: 106,
    name: 'Wownooks - Premium Coworking',
    badge: 'Top Rated',
    rating: 4.9,
    area: 'Don Bosco More, Sevoke Road',
    location: 'Don Bosco More, Sevoke Road, Siliguri',
    address: '4th Floor, D L Infiniti, Don Bosco More, Sevoke Road, Ward 43, Siliguri 734001',
    price: '₹8,000',
    period: '/ Month',
    priceFormatted: '₹8,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('17844410339343476230'),
    images: [
      '/images/siliguri/d5c97163b4287e.webp',
      '/images/siliguri/d23a37d04089f7.webp'
    ]
  },
  {
    id: 107,
    name: 'MyBranch - Siliguri',
    badge: 'Top Rated',
    rating: 4.9,
    area: 'Bhanu Nagar, Sevoke Road',
    location: 'Bhanu Nagar, Sevoke Road, Siliguri',
    address: '2nd Floor, Goyal Plaza, Office 3, Sevoke Road, opposite Sachitra Hotel, Siliguri 734001',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('9949722014253690281'),
    images: [
      '/images/siliguri/718b16020ace23.webp',
      '/images/siliguri/098ff090284ef8.webp',
      '/images/siliguri/e9a840a0dc7969.webp',
      '/images/siliguri/f287446c956039.webp',
      '/images/siliguri/18a09112f23745.webp'
    ]
  },
  {
    id: 108,
    name: 'AKASA Coworking',
    badge: 'Verified',
    rating: 3.0,
    area: 'Chayan Para, Sevoke Road',
    location: 'Chayan Para, Sevoke Road, Siliguri',
    address: '3rd Floor, Orchid Tower, Sevoke Road, near Check Post, opp. Vega Circle Mall, Chayan Para, Siliguri 734001',
    price: '₹6,000',
    period: '/ Month',
    priceFormatted: '₹6,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('5603291975658830726'),
    images: [
      '/images/siliguri/7ba3f98b30957a.webp',
      '/images/siliguri/bbbc5485c8ab09.webp',
      '/images/siliguri/667224a53b0f7e.webp',
      '/images/siliguri/d7ecdb4b6ec11b.webp',
      '/images/siliguri/9051bd30c12c75.webp'
    ]
  }
];

// Spaces with no genuine photos found are left out of the site entirely.
// Operating, but no genuine photos of the space published yet.
export const siliguriCoworkingPendingPhotos = [];

// Single listing page: the first 8 spaces show on top, the rest fill the sections below (Pune layout).
export const siliguriSpaces = siliguriCoworking;

// True when a space has a real price; 'On Request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const siliguriNeighborhoods = Object.entries(
  siliguriSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const siliguriOfficeCards = siliguriSpaces.slice(0, 8);
export const moreSiliguriOfficeCards = siliguriSpaces.slice(8, 16);
export const finalSiliguriOfficeCards = siliguriSpaces.slice(16, 24);
export const featuredSiliguriOfficeCards = siliguriSpaces.slice(24);

export const siliguriAreas = siliguriNeighborhoods;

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
// Siliguri Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allSiliguriOfficeCards = siliguriSpaces;

export const getSiliguriOfficeCardById = (id) => findOfficeBySlug(allSiliguriOfficeCards, id, "siliguri");
export const getSiliguriOfficeSlug = (space) => officePath(allSiliguriOfficeCards, space, "siliguri");

// ============================================================================
// Top Coworking Locations in Siliguri (Explore by Neighborhood)
// One tile for each of the busiest areas (up to 10), using a photo from a space in that area
// ============================================================================
export const topSiliguriCoworkingLocations = siliguriNeighborhoods.slice(0, 10).map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: siliguriSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
