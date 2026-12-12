import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Rajkot.
// Space list, ratings, prices and Google Maps photos come from the supplied data. Every photo was checked visually:
// promo posters, testimonial graphics, renders, street views and skyline views were dropped. Work Ville was left out (no photos found).
// Addresses are left blank where none could be verified. Google place IDs were converted to standard Maps links. Checked 17 Nov 2026.

const MAPS = (cid) => `https://maps.google.com/?cid=${cid}`;

export const rajkotCoworking = [
  {
    id: 1,
    name: 'MeetNWork',
    badge: 'Popular',
    rating: 4.9,
    area: '150 Feet Ring Road, Ayodhya Chowk',
    location: '150 Feet Ring Road, Ayodhya Chowk, Rajkot',
    price: '₹4,999',
    period: '/ Month',
    priceFormatted: '₹4,999 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('7940061326483726615'),
    images: [
      '/images/rajkot/0400ebbb647c79.webp',
      '/images/rajkot/b9f1e8227b206e.webp',
      '/images/rajkot/d99cfcc559f97a.webp',
      '/images/rajkot/2e942cccfafc54.webp',
      '/images/rajkot/cd53a309eaa167.webp'
    ]
  },
  {
    id: 2,
    name: 'WorkEasy',
    badge: 'Popular',
    rating: 4.9,
    area: 'Kalawad Road, Nana Mava',
    location: 'Kalawad Road, Nana Mava, Rajkot',
    price: '₹6,500',
    period: '/ Month',
    priceFormatted: '₹6,500 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('15591187710335537643'),
    images: [
      '/images/rajkot/2408846afa61d0.webp'
    ]
  },
  {
    id: 3,
    name: 'WorkNConnect',
    badge: 'Verified',
    rating: 4.9,
    area: 'Raiya Road',
    location: 'Raiya Road, Rajkot',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('443450269484646806'),
    images: [
      '/images/rajkot/7b5726d6bd0bb5.webp'
    ]
  },
  {
    id: 4,
    name: 'WorkEasy Sardar Nagar',
    badge: 'Top Rated',
    rating: 4.9,
    area: 'Sardar Nagar',
    location: 'Sardar Nagar, Rajkot',
    price: '₹4,500',
    period: '/ Month',
    priceFormatted: '₹4,500 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('13766091493186753744'),
    images: [
      '/images/rajkot/19c78f2dccf0bb.webp'
    ]
  },
  {
    id: 5,
    name: 'DevX Rajkot',
    badge: 'Verified',
    rating: 4.3,
    area: 'Nana Mava, 150 Feet Ring Road',
    location: 'Nana Mava, 150 Feet Ring Road, Rajkot',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('2280936948836680930'),
    images: [
      '/images/rajkot/ff4d4b18eae789.webp',
      '/images/rajkot/25dfa60b56e667.webp'
    ]
  },
  {
    id: 6,
    name: 'Vision Co-Working Space',
    badge: 'Verified',
    rating: 5.0,
    area: 'Nana Mava',
    location: 'Nana Mava, Rajkot',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('1493404370987661295'),
    images: [
      '/images/rajkot/06e3941aef7171.webp',
      '/images/rajkot/9e21197dbbe4cf.webp'
    ]
  },
  {
    id: 7,
    name: 'Tradora Co-working',
    badge: 'Verified',
    rating: 5.0,
    area: 'Kalawad Road',
    location: 'Kalawad Road, Rajkot',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('8443635319306607962'),
    images: [
      '/images/rajkot/de7c0b02a19e4e.webp',
      '/images/rajkot/8bf8a8ce807c82.webp',
      '/images/rajkot/b442127b67f702.webp'
    ]
  },
  {
    id: 8,
    name: 'Rajkot Startup Studio',
    badge: 'Verified',
    rating: 4.6,
    area: 'Mavdi',
    location: 'Mavdi, Rajkot',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('3663945715296638488'),
    images: [
      '/images/rajkot/0af887b183780a.webp',
      '/images/rajkot/44ef6b628a53e4.webp',
      '/images/rajkot/ff6641cdad5779.webp'
    ]
  },
  {
    id: 9,
    name: 'GloCal CoWorking',
    badge: 'New Listing',
    rating: null,
    area: 'Chandreshnagar',
    location: 'Chandreshnagar, Rajkot',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=GloCal+CoWorking+Rajkot',
    images: [
      '/images/rajkot/f52cda70136352.webp',
      '/images/rajkot/365fac6c0fd604.webp',
      '/images/rajkot/ec90fc4af4273f.webp'
    ]
  },
  {
    id: 10,
    name: 'The Space Coworking',
    badge: 'New Listing',
    rating: null,
    area: 'Sardar Nagar',
    location: 'Sardar Nagar, Rajkot',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Space+Coworking+Sardar+Nagar+Rajkot',
    images: [
      '/images/rajkot/2b59958ef60fce.webp',
      '/images/rajkot/d6e3dd4e84b822.webp',
      '/images/rajkot/6febc378dd177c.webp'
    ]
  },
  {
    id: 12,
    name: 'Sarson Coworking',
    badge: 'New Listing',
    rating: null,
    area: 'Bajrang Wadi',
    location: 'Bajrang Wadi, Rajkot',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sarson+Coworking+Rajkot',
    images: [
      '/images/rajkot/1b543240ec29f4.webp',
      '/images/rajkot/575df12bf23583.webp',
      '/images/rajkot/6f0c6a5200732f.webp'
    ]
  },
  {
    id: 13,
    name: '7Circle CoWorking',
    badge: 'New Listing',
    rating: null,
    area: 'Rajkot',
    location: 'Rajkot, Rajkot',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=7Circle+CoWorking+Rajkot',
    images: [
      '/images/rajkot/47bb9236021518.webp'
    ]
  },
  {
    id: 14,
    name: 'YellowPass Cafe + Cowork',
    badge: 'New Listing',
    rating: null,
    area: 'Akshar Marg',
    location: 'Akshar Marg, Rajkot',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=YellowPass+Cafe+Cowork+Akshar+Marg+Rajkot',
    images: [
      '/images/rajkot/13583e6900367b.webp',
      '/images/rajkot/7fc722b80bb243.webp',
      '/images/rajkot/cc4d42dc37d14e.webp'
    ]
  },
  {
    id: 15,
    name: 'Rushabh Business Centre',
    badge: 'New Listing',
    rating: null,
    area: 'Bhaktinagar',
    location: 'Bhaktinagar, Rajkot',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rushabh+Business+Centre+Bhaktinagar+Rajkot',
    images: [
      '/images/rajkot/1cfa5643abbebc.webp'
    ]
  },
  {
    id: 16,
    name: 'India Accelerator - RK Iconic',
    badge: 'Verified',
    rating: 4.8,
    area: '150 Feet Ring Road, Bajrang Wadi',
    location: '150 Feet Ring Road, Bajrang Wadi, Rajkot',
    price: '₹6,500',
    period: '/ Month',
    priceFormatted: '₹6,500 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=IA+Spaces+RK+Iconic+150+Feet+Ring+Road+Rajkot',
    images: [
      '/images/rajkot/34c116985d229e.webp',
      '/images/rajkot/82a93b3f4bdd56.webp',
      '/images/rajkot/141929067c6c2a.webp'
    ]
  }
];

// Spaces with no genuine photos found are left out of the site entirely.
// Operating, but no genuine photos of the space published yet.
export const rajkotCoworkingPendingPhotos = [];

// Single listing page: the first 8 spaces show on top, the rest fill the sections below (Pune layout).
export const rajkotSpaces = rajkotCoworking;

// True when a space has a real price; 'On Request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const rajkotNeighborhoods = Object.entries(
  rajkotSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const rajkotOfficeCards = rajkotSpaces.slice(0, 8);
export const moreRajkotOfficeCards = rajkotSpaces.slice(8, 16);
export const finalRajkotOfficeCards = rajkotSpaces.slice(16, 24);
export const featuredRajkotOfficeCards = rajkotSpaces.slice(24);

export const rajkotAreas = rajkotNeighborhoods;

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
// Rajkot Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allRajkotOfficeCards = rajkotSpaces;

export const getRajkotOfficeCardById = (id) => findOfficeBySlug(allRajkotOfficeCards, id, "rajkot");
export const getRajkotOfficeSlug = (space) => officePath(allRajkotOfficeCards, space, "rajkot");

// ============================================================================
// Top Coworking Locations in Rajkot (Explore by Neighborhood)
// One tile for each of the busiest areas (up to 10), using a photo from a space in that area
// ============================================================================
export const topRajkotCoworkingLocations = rajkotNeighborhoods.slice(0, 10).map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: rajkotSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
