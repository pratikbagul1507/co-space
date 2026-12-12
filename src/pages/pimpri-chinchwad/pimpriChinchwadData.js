import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Pimpri-Chinchwad (Maharashtra) coworking spaces, compiled 13 Nov 2026 from coworkingers.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// Excluded:
//  - LearnITnow – Invest In Knowledge For Higher Returns! (not an office)
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const pimpriChinchwadSpaces = [
  {
    // Sources: https://coworkingers.com/listing/be-working-co-working-space/
    id: 1,
    name: 'Be-Working Co-working Space',
    area: 'Pune',
    location: 'Pune, Pimpri-Chinchwad',
    address: 'Sant Tukaram Nagar, Pimpri Colony, Pimpri-Chinchwad, Pune, Maharashtra 411018',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Housekeeping', 'High Speed WiFi', 'Car / Bike Parking', 'Storage', 'Printer'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/pimpri-chinchwad/4ff19858ae5952.webp',
      '/images/pimpri-chinchwad/479a74328c05dd.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/hm3-co-working-spaces-2/
    id: 2,
    name: 'HM3 CO-Working Spaces',
    area: 'Pimpri-Chinchwad',
    location: 'Pimpri-Chinchwad, Pimpri-Chinchwad',
    address: 'Vision Galleria, Pimple Saudagar, Pimpri-Chinchwad, Maharashtra',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Tea/Coffee', 'High Speed WiFi', 'Storage', 'Printer'],
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    deskPrice: '₹5,000',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/pimpri-chinchwad/be26979ab658e9.webp',
      '/images/pimpri-chinchwad/27711e3d2676c6.webp',
      '/images/pimpri-chinchwad/26d780fc6aebc8.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/deskup365-2/
    id: 3,
    name: 'Deskup365',
    area: 'Pimpri-Chinchwad',
    location: 'Pimpri-Chinchwad, Pimpri-Chinchwad',
    address: 'Dange Chowk Road, Bhatewara Nagar, Hinjawadi Village, Wakad, Pimpri-Chinchwad, Maharashtra',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Housekeeping', 'High Speed WiFi', 'Car / Bike Parking', 'Printer'],
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/pimpri-chinchwad/2332a630b60f27.webp',
      '/images/pimpri-chinchwad/8f33b096304c84.webp',
      '/images/pimpri-chinchwad/79a8418a0691e9.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/co-win-coworking-spaces/
    id: 4,
    name: 'Co-win Coworking Spaces',
    area: 'Pune',
    location: 'Pune, Pimpri-Chinchwad',
    address: 'Shankar Kalat Nagar, Wakad, Pimpri-Chinchwad, Pune, Maharashtra 411057',
    phone: null,
    hours: null,
    amenities: ['Housekeeping', 'High Speed WiFi', 'Pantry'],
    price: '₹13,500',
    period: '/ month',
    priceFormatted: '₹13,500 / month',
    deskPrice: '₹13,500',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/pimpri-chinchwad/ab739e7f935fbd.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/geo-workspace/
    id: 5,
    name: 'Geo Workspace',
    area: 'Pimpri-Chinchwad',
    location: 'Pimpri-Chinchwad, Pimpri-Chinchwad',
    address: 'Anandi complex, Vishal Nagar, Pimple Nilakh, Pimpri-Chinchwad, Maharashtra',
    phone: null,
    hours: null,
    amenities: ['Tea/Coffee', 'High Speed WiFi', 'Pantry', 'Lounge', 'Printer'],
    price: '₹3,500',
    period: '/ month',
    priceFormatted: '₹3,500 / month',
    deskPrice: '₹3,500',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/pimpri-chinchwad/c1e0dd482ce34f.webp',
      '/images/pimpri-chinchwad/4e7b03e09ebfed.webp',
      '/images/pimpri-chinchwad/85d7fea874457a.webp'
    ]
  }
];

export default pimpriChinchwadSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const pimpriChinchwadNeighborhoods = Object.entries(
  pimpriChinchwadSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const pimpriChinchwadOfficeCards = pimpriChinchwadSpaces.slice(0, 8);
export const morePimpriChinchwadOfficeCards = pimpriChinchwadSpaces.slice(8);

export const pimpriChinchwadAreas = pimpriChinchwadNeighborhoods;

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
// Pimpri-Chinchwad Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allPimpriChinchwadOfficeCards = pimpriChinchwadSpaces;

export const getPimpriChinchwadOfficeCardById = (id) => findOfficeBySlug(allPimpriChinchwadOfficeCards, id, "pimpri-chinchwad");
export const getPimpriChinchwadOfficeSlug = (space) => officePath(allPimpriChinchwadOfficeCards, space, "pimpri-chinchwad");

// ============================================================================
// Top Coworking Locations in Pimpri-Chinchwad — one tile per area, using a photo from a space in that area
// ============================================================================
export const topPimpriChinchwadCoworkingLocations = pimpriChinchwadNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: pimpriChinchwadSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
