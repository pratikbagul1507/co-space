import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Raipur.
// Space list, ratings, prices and Google Maps photos come from the supplied data. Every photo was checked visually: promo graphics,
// renders, shots with people, close-ups and street views were dropped. DevX Raipur and Premisin Lalpur were left out (no genuine photos).
// Addresses are left blank where none could be verified. Google place IDs were converted to standard Maps links. Checked 17 Nov 2026.

const MAPS = (cid) => `https://maps.google.com/?cid=${cid}`;

export const raipurCoworking = [
  {
    id: 1,
    name: 'Zenith Coworking',
    badge: 'Popular',
    rating: 4.6,
    area: 'VIP Road, Telibandha',
    location: 'VIP Road, Telibandha, Raipur',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('10709170694418440179'),
    images: [
      '/images/raipur/15704018062a1b.webp'
    ]
  },
  {
    id: 2,
    name: 'FirstUp Spaces',
    badge: 'Verified',
    rating: 4.6,
    area: 'Civil Lines',
    location: 'Civil Lines, Raipur',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('5002069126166939044'),
    images: [
      '/images/raipur/66422608ede84a.webp',
      '/images/raipur/b747f992648a37.webp',
      '/images/raipur/5c723698375753.webp'
    ]
  },
  {
    id: 3,
    name: 'S.PACE',
    badge: 'Verified',
    rating: 4.5,
    area: 'Indravati Colony',
    location: 'Indravati Colony, Raipur',
    price: '₹6,000',
    period: '/ Month',
    priceFormatted: '₹6,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('2451517873893668874'),
    images: [
      '/images/raipur/d4cc1631a1010e.webp',
      '/images/raipur/45d47524f11773.webp',
      '/images/raipur/f200b5adbf7455.webp'
    ]
  },
  {
    id: 4,
    name: 'Premisin Kamal Vihar',
    badge: 'Top Rated',
    rating: 4.9,
    area: 'Kamal Vihar',
    location: 'Kamal Vihar, Raipur',
    price: '₹5,000',
    period: '/ Month',
    priceFormatted: '₹5,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('3317102013369278919'),
    images: [
      '/images/raipur/4f09b3f9b5e984.webp'
    ]
  },
  {
    id: 5,
    name: 'Kursi Cowork - GE Road',
    badge: 'Verified',
    rating: 5.0,
    area: 'Choubey Colony',
    location: 'Choubey Colony, Raipur',
    price: '₹6,000',
    period: '/ Month',
    priceFormatted: '₹6,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kursi+Cowork+GE+Road+Choubey+Colony+Raipur',
    images: [
      '/images/raipur/149e062c01e10d.webp',
      '/images/raipur/7091769cab6e4f.webp',
      '/images/raipur/04c4bbb358f737.webp'
    ]
  },
  {
    id: 6,
    name: 'Kursi Cowork - LK Corporate Park',
    badge: 'Popular',
    rating: 4.6,
    area: 'Shankar Nagar',
    location: 'Shankar Nagar, Raipur',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('899753061610422349'),
    images: [
      '/images/raipur/746d4992b3ea40.webp',
      '/images/raipur/4478abcd2f023b.webp',
      '/images/raipur/8d2357195ea37c.webp'
    ]
  },
  {
    id: 7,
    name: 'Vibe Coworking',
    badge: 'Budget Friendly',
    rating: 4.3,
    area: 'Shankar Nagar',
    location: 'Shankar Nagar, Raipur',
    price: '₹3,499',
    period: '/ Month',
    priceFormatted: '₹3,499 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('9598091627297304689'),
    images: [
      '/images/raipur/045123af2a0046.webp',
      '/images/raipur/50d0df89b4d0f7.webp',
      '/images/raipur/6c8b175cdd5514.webp'
    ]
  },
  {
    id: 8,
    name: '1857 Community',
    badge: 'Verified',
    rating: 4.5,
    area: 'Kachana',
    location: 'Kachana, Raipur',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('10812615891844488829'),
    images: [
      '/images/raipur/73242f21fe14a1.webp',
      '/images/raipur/7c2293e3a01562.webp'
    ]
  },
  {
    id: 9,
    name: 'Deven Co-Work',
    badge: 'Top Rated',
    rating: 4.8,
    area: 'VIP Colony',
    location: 'VIP Colony, Raipur',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('13374449049325983814'),
    images: [
      '/images/raipur/1ec38683a1cc06.webp',
      '/images/raipur/903c81b1d867cc.webp',
      '/images/raipur/1ba1192904b683.webp'
    ]
  },
  {
    id: 10,
    name: 'Innov8 Raipur',
    badge: 'Verified',
    rating: 4.7,
    area: 'Bhatagaon',
    location: 'Bhatagaon, Raipur',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('13143195841005316855'),
    images: [
      '/images/raipur/c425e0ca486785.webp',
      '/images/raipur/e0eb1b49e644d4.webp',
      '/images/raipur/99fe03ec464203.webp'
    ]
  },
  {
    id: 11,
    name: 'Qube CoWork 1.0',
    badge: 'Verified',
    rating: 4.7,
    area: 'Rajeev Nagar',
    location: 'Rajeev Nagar, Raipur',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('6675434205124312737'),
    images: [
      '/images/raipur/1bd9f7532a5be0.webp',
      '/images/raipur/711f0bbab19c6a.webp',
      '/images/raipur/9e711c86289969.webp'
    ]
  },
  {
    id: 12,
    name: 'Qube CoWork 2.0',
    badge: 'Verified',
    rating: 2.0,
    area: 'Rajeev Nagar',
    location: 'Rajeev Nagar, Raipur',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('4580824740773316920'),
    images: [
      '/images/raipur/1a46ff8a024e4f.webp',
      '/images/raipur/ec11781d2a9018.webp',
      '/images/raipur/8f2861f0e7e434.webp'
    ]
  },
  {
    id: 13,
    name: 'MyBranch Raipur',
    badge: 'New Listing',
    rating: null,
    area: 'Telibandha',
    location: 'Telibandha, Raipur',
    price: '₹7,000',
    period: '/ Month',
    priceFormatted: '₹7,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=MyBranch+Telibandha+Raipur',
    images: [
      '/images/raipur/5a25b5663777b5.webp',
      '/images/raipur/f238fe17cab5c2.webp',
      '/images/raipur/9ace424efaffec.webp',
      '/images/raipur/d885b6e6f154a8.webp',
      '/images/raipur/e1dd9ad6f7dfea.webp'
    ]
  },
  {
    id: 14,
    name: 'ARB Co-Working',
    badge: 'Budget Friendly',
    rating: null,
    area: 'Shankar Nagar',
    location: 'Shankar Nagar, Raipur',
    price: '₹3,333',
    period: '/ Month',
    priceFormatted: '₹3,333 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=ARB+Co-Working+Shankar+Nagar+Raipur',
    images: [
      '/images/raipur/dea5d16c418ac0.webp'
    ]
  },
  {
    id: 15,
    name: 'Aarambh Coworking',
    badge: 'New Listing',
    rating: null,
    area: 'Moudhapara',
    location: 'Moudhapara, Raipur',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Aarambh+coworking+Moudhapara+Raipur',
    images: [
      '/images/raipur/9bc963aa3fb956.webp',
      '/images/raipur/73e03b262f88c7.webp'
    ]
  },
  {
    id: 16,
    name: 'Deep Into The Zone',
    badge: 'Budget Friendly',
    rating: null,
    area: 'Devendra Nagar',
    location: 'Devendra Nagar, Raipur',
    price: '₹2,190',
    period: '/ Month',
    priceFormatted: '₹2,190 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Deep+Into+The+Zone+Devendra+Nagar+Raipur',
    images: [
      '/images/raipur/b61dea2b8071c4.webp',
      '/images/raipur/455805b9b1bfa7.webp',
      '/images/raipur/1da10c63aff037.webp'
    ]
  },
  {
    id: 18,
    name: 'Premisin Vallabh Nagar',
    badge: 'New Listing',
    rating: null,
    area: 'Vallabh Nagar',
    location: 'Vallabh Nagar, Raipur',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Premisin+Vallabh+Nagar+Raipur',
    images: [
      '/images/raipur/96dc5699787e06.webp',
      '/images/raipur/bdc8e06d8d3d05.webp'
    ]
  },
  {
    id: 19,
    name: 'Premisin Bhatagaon',
    badge: 'New Listing',
    rating: null,
    area: 'Bhatagaon',
    location: 'Bhatagaon, Raipur',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Premisin+Bhatagaon+Raipur',
    images: [
      '/images/raipur/24935abf797e57.webp',
      '/images/raipur/bc2a4d8911a85c.webp'
    ]
  },
  {
    id: 20,
    name: 'Premisin Agrasen Chowk',
    badge: 'New Listing',
    rating: null,
    area: 'Agrasen Chowk',
    location: 'Agrasen Chowk, Raipur',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Premisin+Agrasen+Chowk+Raipur',
    images: [
      '/images/raipur/5f1d1e674e8be5.webp',
      '/images/raipur/200785062b0994.webp',
      '/images/raipur/f900252fba5dc6.webp'
    ]
  },
  {
    id: 22,
    name: 'Premisin Progressive Point',
    badge: 'New Listing',
    rating: null,
    area: 'Progressive Point',
    location: 'Progressive Point, Raipur',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Premisin+Progressive+Point+Raipur',
    images: [
      '/images/raipur/93ed9364f431e2.webp',
      '/images/raipur/c58a74013595a8.webp',
      '/images/raipur/ca08a27d37ec7a.webp'
    ]
  },
  {
    id: 23,
    name: 'Regus Raipur',
    badge: 'New Listing',
    rating: null,
    area: 'Raipur',
    location: 'Raipur, Raipur',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Regus+Raipur',
    images: [
      '/images/raipur/f0d1b1db7aca2f.webp'
    ]
  }
];

// Spaces with no genuine photos found are left out of the site entirely.
// Operating, but no genuine photos of the space published yet.
export const raipurCoworkingPendingPhotos = [];

// Single listing page: the first 8 spaces show on top, the rest fill the sections below (Pune layout).
export const raipurSpaces = raipurCoworking;

// True when a space has a real price; 'On Request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const raipurNeighborhoods = Object.entries(
  raipurSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const raipurOfficeCards = raipurSpaces.slice(0, 8);
export const moreRaipurOfficeCards = raipurSpaces.slice(8, 16);
export const finalRaipurOfficeCards = raipurSpaces.slice(16, 24);
export const featuredRaipurOfficeCards = raipurSpaces.slice(24);

export const raipurAreas = raipurNeighborhoods;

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
// Raipur Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allRaipurOfficeCards = raipurSpaces;

export const getRaipurOfficeCardById = (id) => findOfficeBySlug(allRaipurOfficeCards, id, "raipur");
export const getRaipurOfficeSlug = (space) => officePath(allRaipurOfficeCards, space, "raipur");

// ============================================================================
// Top Coworking Locations in Raipur (Explore by Neighborhood)
// One tile for each of the busiest areas (up to 10), using a photo from a space in that area
// ============================================================================
export const topRaipurCoworkingLocations = raipurNeighborhoods.slice(0, 10).map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: raipurSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
