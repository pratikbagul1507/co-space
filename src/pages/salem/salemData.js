import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Salem.
// Namma Office - Anushka Towers and Rajeshwari Towers: photos, address and hours come from their own NammaOffice centre pages.
// Tidel Neo, Happy Office and MyBranch: photos from the supplied data (Coworking Cafe / Office Hub); Happy Office and Tidel Neo
// localities from their Qdesq listings. Prices left as "on request" because listings disagree. Google place IDs were converted to
// standard Maps links. Checked 17 Nov 2026.

const MAPS = (cid) => `https://maps.google.com/?cid=${cid}`;

export const salemCoworking = [
  {
    id: 120,
    name: 'NammaOffice - Anushka Towers',
    badge: 'Top Rated',
    rating: 4.8,
    area: 'Fairlands, Brindavan Road',
    location: 'Fairlands, Brindavan Road, Salem',
    address: '5th Floor, Anushka Tower, Brindavan Road (above LIC, opposite IBACO), Fairlands, Salem 636016',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('14484936244850267957'),
    images: [
      '/images/salem/2c9e9e7cf72736.webp',
      '/images/salem/397bf6c94be149.webp',
      '/images/salem/3d35dbc55c1acc.webp',
      '/images/salem/61e379190dd7f4.webp'
    ]
  },
  {
    id: 121,
    name: 'Namma Office - Rajeshwari Towers',
    badge: 'Top Rated',
    rating: 4.9,
    area: 'Seerangapalayam',
    location: 'Seerangapalayam, Salem',
    address: '4th Floor, Rajeshwari Towers, 69/4 Ramakrishna Road, Seerangapalayam, Salem 636007',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('11981501128689849944'),
    images: [
      '/images/salem/7a2779201b06a3.webp',
      '/images/salem/463e74de73f530.webp',
      '/images/salem/9305f357fea6da.webp',
      '/images/salem/f0f02f2e81b80d.webp',
      '/images/salem/384d10aa65dc82.webp'
    ]
  },
  {
    id: 122,
    name: 'Namma Office - Tidel Neo',
    badge: 'Verified',
    rating: 4.6,
    area: 'Karuppur',
    location: 'Karuppur, Salem',
    address: 'Tidel Neo, Kullagoundanoor, Salem',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('16409684445398271613'),
    images: [
      '/images/salem/8dc285da526bbf.webp',
      '/images/salem/85dc431a4d7a81.webp',
      '/images/salem/b5dd9cb5b04f99.webp',
      '/images/salem/e06de7af4ac562.webp',
      '/images/salem/034fbfaf4175d8.webp'
    ]
  },
  {
    id: 123,
    name: 'Happy Office',
    badge: 'Top Rated',
    rating: 5.0,
    area: 'Meyyanur',
    location: 'Meyyanur, Salem',
    address: 'Near Itteri Road, Meyyanur, Salem',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('1318034277829078847'),
    images: [
      '/images/salem/bcc2ce4a43f71c.webp',
      '/images/salem/b15e7efa3b1995.webp',
      '/images/salem/e3d883d196b41f.webp',
      '/images/salem/56223241df9a9f.webp',
      '/images/salem/13aba8041af0b5.webp'
    ]
  },
  {
    id: 124,
    name: 'MyBranch - Salem',
    badge: 'Top Rated',
    rating: 5.0,
    area: 'Fairlands',
    location: 'Fairlands, Salem',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('14724734659911489420'),
    images: [
      '/images/salem/8db79c599fb03f.webp',
      '/images/salem/4d66f6eac4613e.webp',
      '/images/salem/911f4eb55b88db.webp',
      '/images/salem/dac40eb1dd8285.webp',
      '/images/salem/8fdea7c3946452.webp'
    ]
  }
];

// Spaces with no genuine photos found are left out of the site entirely.
// Operating, but no genuine photos of the space published yet.
export const salemCoworkingPendingPhotos = [];

// Single listing page: the first 8 spaces show on top, the rest fill the sections below (Pune layout).
export const salemSpaces = salemCoworking;

// True when a space has a real price; 'On Request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const salemNeighborhoods = Object.entries(
  salemSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const salemOfficeCards = salemSpaces.slice(0, 8);
export const moreSalemOfficeCards = salemSpaces.slice(8, 16);
export const finalSalemOfficeCards = salemSpaces.slice(16, 24);
export const featuredSalemOfficeCards = salemSpaces.slice(24);

export const salemAreas = salemNeighborhoods;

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
// Salem Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allSalemOfficeCards = salemSpaces;

export const getSalemOfficeCardById = (id) => findOfficeBySlug(allSalemOfficeCards, id, "salem");
export const getSalemOfficeSlug = (space) => officePath(allSalemOfficeCards, space, "salem");

// ============================================================================
// Top Coworking Locations in Salem (Explore by Neighborhood)
// One tile for each of the busiest areas (up to 10), using a photo from a space in that area
// ============================================================================
export const topSalemCoworkingLocations = salemNeighborhoods.slice(0, 10).map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: salemSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
