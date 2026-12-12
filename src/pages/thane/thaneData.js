import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Thane, ordered area by area.
// Space list, areas, ratings, prices and photos come from the supplied data (Office Hub and Coworking Cafe
// listings of each centre). Google place IDs were converted to standard Google Maps links (maps.google.com/?cid=...).
// Spaces with no genuine photos found were left out. Checked 17 Nov 2026.

const MAPS = (cid) => `https://maps.google.com/?cid=${cid}`;

export const thaneCoworking = [
  {
    id: 33,
    name: 'Collab Cospace - Wagle Estate',
    badge: 'Top Rated',
    rating: 4.8,
    area: 'Wagle Estate',
    location: 'Wagle Estate, Thane',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('14443073274229702529'),
    images: [
      '/images/thane/b038a4401c76e1.webp',
      '/images/thane/8d9c5c2b09d1dc.webp',
      '/images/thane/22f70e73c9eb12.webp',
      '/images/thane/71390f37d84298.webp',
      '/images/thane/a264649b3aa5ad.webp'
    ]
  },
  {
    id: 34,
    name: 'Collab Cospace - Hiranandani',
    badge: 'Verified',
    rating: 4.9,
    area: 'Hiranandani Estate',
    location: 'Hiranandani Estate, Thane',
    address: '505, Hamilton A Wing, Hiranandani Estate, Ghodbunder Road, Patlipada, Thane 400607',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    // Place ID given for this space (ChIJv3W4xrnjQCoRu_ZGZRsZbdI) decodes to a different map region than the other Thane spaces, so a name + area search link is used instead
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Collab+Cospace+Hiranandani+Hiranandani+Estate+Thane',
    images: [
      '/images/thane/852473f9ff6c93.webp',
      '/images/thane/31d29d36e61762.webp',
      '/images/thane/054643d7a1dc78.webp',
      '/images/thane/fee634788fd765.webp',
      '/images/thane/75184b65c39225.webp'
    ]
  },
  {
    id: 35,
    name: 'Veda Coworks',
    badge: 'Popular',
    rating: 4.9,
    area: 'Hiranandani Estate',
    location: 'Hiranandani Estate, Thane',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('15087699840249530172'),
    images: [
      '/images/thane/b25b985176c03c.webp',
      '/images/thane/3869c52d82321b.webp',
      '/images/thane/bdff2cd9b188d2.webp',
      '/images/thane/a068738c88b732.webp',
      '/images/thane/34a0062a85a47f.webp'
    ]
  },
  {
    id: 36,
    name: 'Blue Lotus WorkAdda',
    badge: 'Top Rated',
    rating: 4.9,
    area: 'Hiranandani Estate',
    location: 'Hiranandani Estate, Thane',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('3823217352416134790'),
    images: [
      '/images/thane/dfde7402a9d1a1.webp',
      '/images/thane/6065eda196aee3.webp',
      '/images/thane/8ae546fa9c2504.webp',
      '/images/thane/868257f6140d58.webp',
      '/images/thane/b29678d3592a97.webp'
    ]
  },
  {
    id: 37,
    name: 'Ascend Cowork - Dev Corpora',
    badge: 'Verified',
    rating: 4.3,
    area: 'Cadbury Junction',
    location: 'Cadbury Junction, Thane',
    address: '1304, Dev Corpora, Eastern Express Highway, opposite Cadbury Junction, Thane West',
    price: '₹8,000',
    period: '/ Month',
    priceFormatted: '₹8,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('1127128392396055561'),
    images: [
      '/images/thane/886682a8abfe2d.webp',
      '/images/thane/606c6507e2b794.webp',
      '/images/thane/b79f06a0ad363c.webp',
      '/images/thane/d853796f3bfe1d.webp'
    ]
  },
  {
    id: 38,
    name: 'EcoWorks',
    badge: 'Popular',
    rating: 4.6,
    area: 'Kasarvadavali, Ghodbunder Road',
    location: 'Kasarvadavali, Ghodbunder Road, Thane',
    price: '₹6,000',
    period: '/ Month',
    priceFormatted: '₹6,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('1452565771685003186'),
    images: [
      '/images/thane/ab389e80227ea1.webp',
      '/images/thane/f823e86f2fefef.webp',
      '/images/thane/992102198877cc.webp',
      '/images/thane/922629b2fc538e.webp',
      '/images/thane/c192b575d6caa8.webp'
    ]
  },
  {
    id: 39,
    name: 'Kontor Space',
    badge: 'Popular',
    rating: 4.3,
    area: 'Wagle Estate',
    location: 'Wagle Estate, Thane',
    address: '9th Floor, Ashar IT Park, Jayashri Baug, Road No. 16, Wagle Industrial Estate, Thane',
    price: '₹10,500',
    period: '/ Month',
    priceFormatted: '₹10,500 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('9762798027016937351'),
    images: [
      '/images/thane/c2d68319f72687.webp',
      '/images/thane/0e69d92867fea3.webp',
      '/images/thane/be292f6f897d8e.webp',
      '/images/thane/ff7c78b0dc26b7.webp',
      '/images/thane/f1832680bcfbf4.webp'
    ]
  },
  {
    id: 40,
    name: 'Letswork - Meet Business Park',
    badge: 'Verified',
    rating: 3.0,
    area: 'Wagle Estate',
    location: 'Wagle Estate, Thane',
    address: '7th Floor, Meet Business Park, Road No. 16/Z, Ambica Nagar, Wagle Industrial Estate, Thane 400604',
    price: '₹7,500',
    period: '/ Month',
    priceFormatted: '₹7,500 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('13126918153430758319'),
    images: [
      '/images/thane/29e345d3f39e55.webp',
      '/images/thane/62c6ab51d51d0c.webp',
      '/images/thane/2951048b0089ef.webp',
      '/images/thane/812fc019865235.webp',
      '/images/thane/d7b787987fcb08.webp',
      '/images/thane/53ed7d2432830b.webp',
      '/images/thane/895202a2c6df32.webp',
      '/images/thane/add3a0093da305.webp'
    ]
  },
  {
    id: 42,
    name: 'Zon CollabHub - M Square',
    badge: 'Verified',
    rating: 4.5,
    area: 'Wagle Estate',
    location: 'Wagle Estate, Thane',
    address: '403, Plot No. A-198, Shivam IT Park, Road No. 16Z, Wagle Estate, Thane (W) 400604',
    price: '₹12,000',
    period: '/ Month',
    priceFormatted: '₹12,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('5930742236469946366'),
    images: [
      '/images/thane/b785c9d198b8f6.webp',
      '/images/thane/3b70684afc43d1.webp',
      '/images/thane/017d4a7c05b9e7.webp',
      '/images/thane/9921bcd4d377fe.webp',
      '/images/thane/458825975232cc.webp'
    ]
  },
  {
    id: 44,
    name: 'Awfis - Bhairav Milestone',
    badge: 'New Listing',
    rating: null,
    area: 'Wagle Estate',
    location: 'Wagle Estate, Thane',
    address: '1st Floor, Bhairav Milestone, Plot No. C-15, Road No. 16, Wagle Industrial Estate, Thane',
    price: '₹13,000',
    period: '/ Month',
    priceFormatted: '₹13,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Awfis+Bhairav+Milestone+Wagle+Estate+Thane',
    images: [
      '/images/thane/2d31fd1fd71d37.webp',
      '/images/thane/b524df189abcfc.webp',
      '/images/thane/c4c2bb12a9166d.webp',
      '/images/thane/cc818487a562c1.webp',
      '/images/thane/ad90a5ddadedc3.webp'
    ]
  },
  {
    id: 45,
    name: 'Awfis - Lodha iThink',
    badge: 'Verified',
    rating: 4.4,
    area: 'Thane West',
    location: 'Thane West, Thane',
    address: '1st Floor, A Wing, Lodha iThink Techno Campus, Pokhran Road No. 2, Off Eastern Express Highway, Thane',
    price: '₹12,000',
    period: '/ Month',
    priceFormatted: '₹12,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Awfis+Lodha+iThink+Thane',
    images: [
      '/images/thane/1350c68fb9f042.webp',
      '/images/thane/eab5fd62b8524e.webp',
      '/images/thane/44b47b380c0e02.webp',
      '/images/thane/409ec7afbcac16.webp',
      '/images/thane/f834b1fc64f58d.webp'
    ]
  },
  {
    id: 47,
    name: 'WeWork - Zenia',
    badge: 'New Listing',
    rating: null,
    area: 'Hiranandani Business Park',
    location: 'Hiranandani Business Park, Thane',
    price: '₹8,399',
    period: '/ Month',
    priceFormatted: '₹8,399 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=WeWork+Zenia+Hiranandani+Business+Park+Thane',
    images: [
      '/images/thane/0399a202ae135e.webp',
      '/images/thane/35a6e7d848a736.webp',
      '/images/thane/95d9983743c05f.webp'
    ]
  },
  {
    id: 48,
    name: 'Workamp',
    badge: 'New Listing',
    rating: null,
    area: 'Thane West',
    location: 'Thane West, Thane',
    address: 'Plot A-59, Road No. 10, near Bosch Car Service, Wagle Estate, Ambika Nagar No. 3, Thane West',
    price: '₹5,499',
    period: '/ Month',
    priceFormatted: '₹5,499 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Workamp+coworking+Thane+West',
    images: [
      '/images/thane/6b862e0f7074fc.webp',
      '/images/thane/770f5480a4a98c.webp',
      '/images/thane/171dfb68864e3a.webp',
      '/images/thane/dc9c8ae941018a.webp',
      '/images/thane/aef7af12058ec6.webp',
      '/images/thane/1cefa072e8738c.webp',
      '/images/thane/93ec0b2185f601.webp'
    ]
  },
  {
    id: 49,
    name: 'Redbrick - Lodha iThink',
    badge: 'New Listing',
    rating: null,
    area: 'Chirak Nagar',
    location: 'Chirak Nagar, Thane',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Redbrick+Lodha+iThink+Thane',
    images: [
      '/images/thane/ad48921a1a1e23.webp'
    ]
  }
];

// Spaces with no genuine photos found are left out of the site entirely.
// Operating, but no genuine photos of the space published yet.
export const thaneCoworkingPendingPhotos = [];

// Single listing page: the first 8 spaces show on top, the rest fill the sections below (Pune layout).
export const thaneSpaces = thaneCoworking;

// True when a space has a real price; 'On Request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const thaneNeighborhoods = Object.entries(
  thaneSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const thaneOfficeCards = thaneSpaces.slice(0, 8);
export const moreThaneOfficeCards = thaneSpaces.slice(8, 16);
export const finalThaneOfficeCards = thaneSpaces.slice(16, 24);
export const featuredThaneOfficeCards = thaneSpaces.slice(24);

export const thaneAreas = thaneNeighborhoods;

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
// Thane Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allThaneOfficeCards = thaneSpaces;

export const getThaneOfficeCardById = (id) => findOfficeBySlug(allThaneOfficeCards, id, "thane");
export const getThaneOfficeSlug = (space) => officePath(allThaneOfficeCards, space, "thane");

// ============================================================================
// Top Coworking Locations in Thane (Explore by Neighborhood)
// One tile for each of the busiest areas (up to 10), using a photo from a space in that area
// ============================================================================
export const topThaneCoworkingLocations = thaneNeighborhoods.slice(0, 10).map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: thaneSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
