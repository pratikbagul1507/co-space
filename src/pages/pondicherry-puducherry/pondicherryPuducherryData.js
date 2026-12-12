import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Puducherry (Puducherry) coworking spaces, compiled 13 Nov 2026 from qdesq.com, coworkingers.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// Excluded:
//  - Askan Technologies (company office or outside the city)
//  - Auromode HIVE (Qdesq lists it in Auroshilpam, Auroville)
//  - Pulsebay Coworking – HQ (address not in Puducherry: none)
//  - Pulsebay Coworking – Heritage (address not in Puducherry: none)
//  - BM Group (not a coworking space)
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const pondicherryPuducherrySpaces = [
  {
    // Sources: https://www.qdesq.com/brand/cwc-connect-work-chill/mudaliarpet-puducherry-pud003
    id: 1,
    name: 'CWC- Connect Work & CHill',
    area: 'Mudaliarpet',
    location: 'Mudaliarpet, Puducherry',
    address: 'Near Indira Gandhi Square, Mudaliarpet, Puducherry, Puducherry',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'Mail Handling', 'Air Conditioning', 'High Speed WiFi'],
    capacity: 25,
    price: '₹4,000',
    period: '/ month',
    priceFormatted: '₹4,000 / month',
    deskPrice: '₹4,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/pondicherry-puducherry/e3c20b78a8b00d.webp',
      '/images/pondicherry-puducherry/1b0050b120ea88.webp',
      '/images/pondicherry-puducherry/59c0c01e3749f7.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/bookings-maker/ellaipillaichavady-puducherry-pud002
    id: 2,
    name: 'Bookings Maker',
    area: 'Ellaipillaichavady',
    location: 'Ellaipillaichavady, Puducherry',
    address: 'Near VFS Global, Ellaipillaichavady, Puducherry, Puducherry',
    phone: null,
    hours: '9:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Mail Handling', 'Meeting Rooms'],
    capacity: 50,
    price: '₹3,500',
    period: '/ month',
    priceFormatted: '₹3,500 / month',
    deskPrice: '₹3,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/pondicherry-puducherry/532e71a4601239.webp',
      '/images/pondicherry-puducherry/68400d10059ccd.webp',
      '/images/pondicherry-puducherry/b0dca2d3f21698.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/pulsebay-coworking/sokkanathan-pet-puducherry-pud001
    id: 3,
    name: 'Pulsebay Coworking',
    area: 'Sokkanathan Pet',
    location: 'Sokkanathan Pet, Puducherry',
    address: 'Near Thamiz Hotel, Sokkanathan Pet, Puducherry, Puducherry',
    phone: null,
    hours: '9:00 AM – 10:00 PM, Mon–Sun',
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Meeting Rooms', 'Mail Handling'],
    price: '₹8,000',
    period: '/ month',
    priceFormatted: '₹8,000 / month',
    deskPrice: '₹8,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/pondicherry-puducherry/75d6b7b1001b36.webp',
      '/images/pondicherry-puducherry/28a9fa8054fbbb.webp',
      '/images/pondicherry-puducherry/46734d9bd33304.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/pulsebay-coworking/aurobindo-street-puducherry-pud002
    id: 4,
    name: 'Pulsebay Coworking',
    area: 'Aurobindo Street',
    location: 'Aurobindo Street, Puducherry',
    address: 'Near Jothi Eye Care Centre, Aurobindo Street, Puducherry, Puducherry',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/pondicherry-puducherry/5be11ade29676e.webp',
      '/images/pondicherry-puducherry/8490f8a6644b61.webp',
      '/images/pondicherry-puducherry/dcec88f04044eb.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/pulsebay/mg-road-area-pondicherry-pon002
    id: 5,
    name: 'Pulsebay',
    area: 'MG Road Area',
    location: 'MG Road Area, Puducherry',
    address: 'Near Treebo Hotel, MG Road Area, Puducherry, Puducherry',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'Lounge', 'High Speed WiFi', 'Air Conditioning'],
    price: '₹4,000',
    period: '/ month',
    priceFormatted: '₹4,000 / month',
    deskPrice: '₹4,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/pondicherry-puducherry/384887ab45e3f7.webp',
      '/images/pondicherry-puducherry/f685c20225dbfa.webp',
      '/images/pondicherry-puducherry/b2d2f24e2f027d.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/pulsebay-coworking-whitetown/
    id: 6,
    name: 'Pulsebay Coworking – Whitetown',
    area: 'Colas Nagar',
    location: 'Colas Nagar, Puducherry',
    address: 'Fun center, South Boulevard, Colas Nagar, Puducherry',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Pantry', 'High Speed WiFi', 'Car / Bike Parking'],
    price: '₹3,999',
    period: '/ month',
    priceFormatted: '₹3,999 / month',
    deskPrice: '₹3,999',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/pondicherry-puducherry/a0ecb3502b9851.webp',
      '/images/pondicherry-puducherry/8a3a2d1edc559f.webp',
      '/images/pondicherry-puducherry/72a9b4d15144b9.webp'
    ]
  }
];

export default pondicherryPuducherrySpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const pondicherryPuducherryNeighborhoods = Object.entries(
  pondicherryPuducherrySpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const pondicherryPuducherryOfficeCards = pondicherryPuducherrySpaces.slice(0, 8);
export const morePondicherryPuducherryOfficeCards = pondicherryPuducherrySpaces.slice(8);

export const pondicherryPuducherryAreas = pondicherryPuducherryNeighborhoods;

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
// Puducherry Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allPondicherryPuducherryOfficeCards = pondicherryPuducherrySpaces;

export const getPondicherryPuducherryOfficeCardById = (id) => findOfficeBySlug(allPondicherryPuducherryOfficeCards, id, "pondicherry-puducherry");
export const getPondicherryPuducherryOfficeSlug = (space) => officePath(allPondicherryPuducherryOfficeCards, space, "pondicherry-puducherry");

// ============================================================================
// Top Coworking Locations in Puducherry — one tile per area, using a photo from a space in that area
// ============================================================================
export const topPondicherryPuducherryCoworkingLocations = pondicherryPuducherryNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: pondicherryPuducherrySpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
