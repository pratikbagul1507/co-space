import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Greater Noida (Uttar Pradesh) coworking spaces, compiled 13 Nov 2026 from qdesq.com, coworkingers.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const greaterNoidaSpaces = [
  {
    // Sources: https://www.qdesq.com/brand/atal-incubation-centre-bimtech/knowledge-park-ii-greater-noida-nod001 , https://www.qdesq.com/brand/atal-incubation-centre/knowledge-park-ii-greater-noida-nod350 , https://coworkingers.com/india/up/greater-noida/aic-bimtech/
    id: 1,
    name: 'AIC BIMTECH (Atal Incubation Centre)',
    area: 'Knowledge Park II',
    location: 'Knowledge Park II, Greater Noida',
    address: 'Plot No. 5, Atal Incubation Centre - BIMTECH Second Floor, BIMTECH Rd, Knowledge Park II, Greater Noida, Uttar Pradesh 201306',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Lounge', 'Meeting Rooms', 'Housekeeping', 'Car / Bike Parking', 'Pantry'],
    capacity: 120,
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    deskPrice: '₹5,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/greater-noida/a2c21336620473.webp',
      '/images/greater-noida/0ec3d811827b3d.webp',
      '/images/greater-noida/77789afbde3ac2.webp',
      '/images/greater-noida/7c81164c105bb1.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/vision-spaces-coworking/knowledge-park-iii-greater-noida-nod374
    id: 2,
    name: 'Vision Spaces Coworking',
    area: 'Knowledge Park III',
    location: 'Knowledge Park III, Greater Noida',
    address: 'Vision Business Park, Knowledge Park III, Greater Noida, Uttar Pradesh',
    phone: null,
    hours: null,
    amenities: ['Meeting Rooms', 'Lounge', 'Mail Handling', 'Air Conditioning', 'High Speed WiFi', 'Pantry'],
    capacity: 500,
    price: '₹7,500',
    period: '/ month',
    priceFormatted: '₹7,500 / month',
    deskPrice: '₹7,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/greater-noida/81ef4b85e88815.webp',
      '/images/greater-noida/66e6bf96f382ec.webp',
      '/images/greater-noida/91d42e6a70bc78.webp',
      '/images/greater-noida/c3e293044bdfde.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/pragya-elite-co-working-spaces/
    id: 3,
    name: 'Pragya Elite Co-working Spaces',
    area: 'Alpha I',
    location: 'Alpha I, Greater Noida',
    address: 'Block E, Alpha I, Greater Noida, Uttar Pradesh',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Tea/Coffee', 'High Speed WiFi', 'Car / Bike Parking', 'Printer'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/greater-noida/db1501e27546be.webp',
      '/images/greater-noida/c1fae0d5193070.webp',
      '/images/greater-noida/d763062f6399b3.webp',
      '/images/greater-noida/738be31cbd274f.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/iimt-ladder-business-foundation/
    id: 4,
    name: 'IIMT Ladder Business Foundation',
    area: 'Knowledge Park III',
    location: 'Knowledge Park III, Greater Noida',
    address: 'Knowledge Park III, Greater Noida, Uttar Pradesh, India',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Pantry', 'Housekeeping', 'Car / Bike Parking', 'High Speed WiFi', 'Storage', 'Printer'],
    price: '₹3,499',
    period: '/ month',
    priceFormatted: '₹3,499 / month',
    deskPrice: '₹3,499',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/greater-noida/8ccb6c8d030636.webp',
      '/images/greater-noida/0e854aafaefae8.webp',
      '/images/greater-noida/09257d128fe6c7.webp',
      '/images/greater-noida/8045076cbf16ca.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/office-20/greater-noida-west-noida-nod360
    id: 5,
    name: 'Office 2.0',
    area: 'Greater Noida West',
    location: 'Greater Noida West, Greater Noida',
    address: 'Near Hope Tower, Greater Noida West, Uttar Pradesh',
    phone: null,
    hours: '10:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'Lounge', 'High Speed WiFi', 'Air Conditioning', 'Mail Handling'],
    capacity: 162,
    price: '₹11,000',
    period: '/ month',
    priceFormatted: '₹11,000 / month',
    deskPrice: '₹11,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/greater-noida/cb3d1308383d43.webp',
      '/images/greater-noida/b90c3cd7ef499f.webp',
      '/images/greater-noida/286e6f7fcfd9a1.webp',
      '/images/greater-noida/42b9533062fe76.webp'
    ]
  }
];

export default greaterNoidaSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const greaterNoidaNeighborhoods = Object.entries(
  greaterNoidaSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const greaterNoidaOfficeCards = greaterNoidaSpaces.slice(0, 8);
export const moreGreaterNoidaOfficeCards = greaterNoidaSpaces.slice(8);

export const greaterNoidaAreas = greaterNoidaNeighborhoods;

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
// Greater Noida Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allGreaterNoidaOfficeCards = greaterNoidaSpaces;

export const getGreaterNoidaOfficeCardById = (id) => findOfficeBySlug(allGreaterNoidaOfficeCards, id, "greater-noida");
export const getGreaterNoidaOfficeSlug = (space) => officePath(allGreaterNoidaOfficeCards, space, "greater-noida");

// ============================================================================
// Top Coworking Locations in Greater Noida — one tile per area, using a photo from a space in that area
// ============================================================================
export const topGreaterNoidaCoworkingLocations = greaterNoidaNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: greaterNoidaSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
