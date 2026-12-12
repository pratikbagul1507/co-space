import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Panchkula (Haryana) coworking spaces, compiled 13 Nov 2026 from qdesq.com, coworkingers.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// Excluded:
//  - Workyard Coworking (Qdesq lists it in Zirakpur, Sector 20, Zirakpur)
//  - IDEA COWORKING (Qdesq lists it in Peer Muchalla, Zirakpur)
//  - Saludos (Qdesq lists it in Tribune Colony, Sahibzada Ajit Singh Nagar)
//  - MySoho (Qdesq lists it in Industrial Area Phase I, Chandigarh)
//  - The Study Cafe Library (not an office)
//  - The Power Study Cafe (not an office)
//  - Next57 Coworking Space Industrial Area Chandigarh (address not in Panchkula: none)
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const panchkulaSpaces = [
  {
    // Sources: https://www.qdesq.com/brand/work-nest/sector-5-panchkula-pan016
    id: 1,
    name: 'Work Nest',
    area: 'Sector 5',
    location: 'Sector 5, Panchkula',
    address: 'Near Ansal Sampark, Sector 5, Panchkula, Haryana',
    phone: null,
    hours: '8:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'Lounge', 'High Speed WiFi', 'Mail Handling', 'Air Conditioning'],
    capacity: 50,
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    deskPrice: '₹7,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/panchkula/8a935457f22ab0.webp',
      '/images/panchkula/b5b2a0bf4ac45a.webp',
      '/images/panchkula/2d16a3131fe114.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/starthubnation/sector-22-panchkula-pan003
    id: 2,
    name: 'Starthubnation',
    area: 'Sector 22',
    location: 'Sector 22, Panchkula',
    address: 'Near Panchkula IT Park, Sector 22, Panchkula, Haryana',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Meeting Rooms', 'Mail Handling'],
    capacity: 32,
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/panchkula/042923ad5c4574.webp',
      '/images/panchkula/29fc8375442204.webp',
      '/images/panchkula/e2d76ae727fda3.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/podha/sector-8-panchkula-pan014
    id: 3,
    name: 'Podha',
    area: 'Sector 8',
    location: 'Sector 8, Panchkula',
    address: 'Near Peninsula Hotel, Sector 8, Panchkula, Haryana',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Mail Handling'],
    capacity: 30,
    price: '₹13,500',
    period: '/ month',
    priceFormatted: '₹13,500 / month',
    deskPrice: '₹13,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/panchkula/be932203bfbd08.webp',
      '/images/panchkula/9d3f2eae6bfe17.webp',
      '/images/panchkula/8bb14114cf062f.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/workcave-coworking/sector-20-panchkula-pan012
    id: 4,
    name: 'Workcave Coworking',
    area: 'Sector 20',
    location: 'Sector 20, Panchkula',
    address: 'Near Sector 20 Market, Sector 20, Panchkula, Haryana',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['Lounge', 'High Speed WiFi', 'Air Conditioning'],
    capacity: 100,
    price: '₹6,600',
    period: '/ month',
    priceFormatted: '₹6,600 / month',
    deskPrice: '₹6,600',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/panchkula/3a5120195911c4.webp',
      '/images/panchkula/c67a6305221ab2.webp',
      '/images/panchkula/1f29add4d696e9.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/idea-coworking/
    id: 5,
    name: 'Idea Coworking',
    area: 'Sector 20',
    location: 'Sector 20, Panchkula',
    address: 'DMART PEERMUCHALLA, Peer Muchalla Road, behind Sector 20, Sector 20, Panchkula, Punjab',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Car / Bike Parking', 'Printer'],
    price: '₹3,000',
    period: '/ month',
    priceFormatted: '₹3,000 / month',
    deskPrice: '₹3,000',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/panchkula/5ee259c20dd42a.webp',
      '/images/panchkula/eb8c3c342aab58.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/coworking-labs/
    id: 6,
    name: 'Coworking Labs',
    area: 'Dhakoli',
    location: 'Dhakoli, Panchkula',
    address: 'Mamta Enclave, Dhakoli, Panchkula, Punjab',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Housekeeping', 'Mail Handling', 'High Speed WiFi', 'Pantry', 'Lounge', 'Car / Bike Parking', 'Printer'],
    price: '₹2,999',
    period: '/ month',
    priceFormatted: '₹2,999 / month',
    deskPrice: '₹2,999',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/panchkula/36f9b325d98d43.webp',
      '/images/panchkula/8cbdbcb3e38d45.webp',
      '/images/panchkula/80952e7165cd54.webp'
    ]
  }
];

export default panchkulaSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const panchkulaNeighborhoods = Object.entries(
  panchkulaSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const panchkulaOfficeCards = panchkulaSpaces.slice(0, 8);
export const morePanchkulaOfficeCards = panchkulaSpaces.slice(8);

export const panchkulaAreas = panchkulaNeighborhoods;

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
// Panchkula Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allPanchkulaOfficeCards = panchkulaSpaces;

export const getPanchkulaOfficeCardById = (id) => findOfficeBySlug(allPanchkulaOfficeCards, id, "panchkula");
export const getPanchkulaOfficeSlug = (space) => officePath(allPanchkulaOfficeCards, space, "panchkula");

// ============================================================================
// Top Coworking Locations in Panchkula — one tile per area, using a photo from a space in that area
// ============================================================================
export const topPanchkulaCoworkingLocations = panchkulaNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: panchkulaSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
