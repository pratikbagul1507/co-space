import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Patna (Bihar) coworking spaces, compiled 13 Nov 2026 from mybranch.co.in, gofloaters.com, qdesq.com, coworkingers.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// Excluded:
//  - Yaman Enclave (address not in Patna: none)
//  - Cowork Land (address not in Patna: none)
//  - Coworking Studio Kankarbagh (address not in Patna: none)
//  - Boxally (address not in Patna: none)
//  - Oplus Cowork (address not in Patna: none)
//  - DPL Business Coworking Centre (address not in Patna: none)
//  - Symmetry Coworking (address not in Patna: none)
//  - Oplus Cowork – Khajpura (address not in Patna: Near Me)
//  - PRANS ENTERPRISES (not an office)
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const patnaSpaces = [
  {
    // Sources: https://www.mybranch.co.in/coworking-space-in-patna-rupa-tower , https://gofloaters.com/office-space/gooffice-40400-4-seater-private-cabin-rupa-tower-patna/ , https://gofloaters.com/office-space/gooffice-40401-dedicated-desks-rupa-tower-patna/
    id: 1,
    name: 'MyBranch Coworking Space',
    area: 'Rupa Tower',
    location: 'Rupa Tower, Patna',
    address: '2nd Floor (Part), Rupa Tower, plot No.: 382, Khata No.: 69, Mauza- Saguna, Thana- Dhanapur, Thana No.: 23, Tauji No.: 5292, Registry Office- Patna, District- Patna.801503',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Housekeeping', 'Private Cabins'],
    price: '₹9,000',
    period: '/ month',
    priceFormatted: '₹9,000 / month',
    deskPrice: '₹9,000',
    cabinPrice: null,
    priceNote: 'Per desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/patna/a3a4a40d17997a.webp',
      '/images/patna/2a5ccd95e24581.webp',
      '/images/patna/1a219842f08427.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/ascent-workspaces/kankarbagh-patna-ptn021
    id: 2,
    name: 'Ascent workspaces',
    area: 'Kankarbagh',
    location: 'Kankarbagh, Patna',
    address: 'Near Ram Pal Tower, Kankarbagh, Patna, Bihar',
    phone: null,
    hours: '8:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms'],
    capacity: 35,
    price: '₹4,000',
    period: '/ month',
    priceFormatted: '₹4,000 / month',
    deskPrice: '₹4,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/patna/1c2ee0a72cf132.webp',
      '/images/patna/c911f02a80d791.webp',
      '/images/patna/ea4db70b97bee9.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/coworking-studio/fraser-road-patna-ptn013 , https://coworkingers.com/listing/coworking-studio-at-dak-bunglow/ , https://gofloaters.com/office-space/gooffice-9207-open-desks-fraser-road-area-patna/
    id: 3,
    name: 'Coworking Studio',
    area: 'Fraser Road',
    location: 'Fraser Road, Patna',
    address: 'Near Hardi Complex, Fraser Road, Patna, Bihar',
    phone: null,
    hours: '10:00 AM – 6:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'Mail Handling', 'Lounge', 'High Speed WiFi', 'Air Conditioning', 'Tea/Coffee', 'Pantry', 'Car / Bike Parking', 'Printer'],
    capacity: 50,
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/patna/21eb49030cdcd6.webp',
      '/images/patna/e5fa88d9d67c7a.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/work-studio-coworking/pc-colony-patna-ptn001
    id: 4,
    name: 'Work Studio Coworking',
    area: 'PC Colony',
    location: 'PC Colony, Patna',
    address: 'Near Made Easy, Patna, PC Colony, Patna, Bihar',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sun',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 150,
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/patna/33705081ea6643.webp',
      '/images/patna/d0f063ce86d14e.webp',
      '/images/patna/e1486c5ecb9741.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/work-studio-coworking/gandhi-maidan-rd-patna-ptn011
    id: 5,
    name: 'Work Studio Coworking',
    area: 'Gandhi Maidan Rd',
    location: 'Gandhi Maidan Rd, Patna',
    address: 'Near Regent Theatre, Patna, Gandhi Maidan Rd, Patna, Bihar',
    phone: null,
    hours: '10:00 AM – 6:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'Mail Handling', 'Lounge', 'High Speed WiFi', 'Air Conditioning'],
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/patna/76e7e411507c17.webp',
      '/images/patna/52f2f7066d85c1.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/dpl-business-coworking-centre/boring-road-patna-ptn016
    id: 6,
    name: 'DPL Business Coworking Centre',
    area: 'Boring Road',
    location: 'Boring Road, Patna',
    address: 'Near DPL Centre, Boring Road, Patna, Bihar',
    phone: null,
    hours: '10:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    capacity: 50,
    price: '₹4,500',
    period: '/ month',
    priceFormatted: '₹4,500 / month',
    deskPrice: '₹4,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/patna/80ea836d7144b3.webp',
      '/images/patna/4d6432472e5390.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/workspace-co-working/kankarbagh-patna-ptn020
    id: 7,
    name: 'WorkSpace Co-Working',
    area: 'Kankarbagh',
    location: 'Kankarbagh, Patna',
    address: 'Near Kanti Factory Road, Kankarbagh, Patna, Bihar',
    phone: null,
    hours: '9:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'Lounge', 'High Speed WiFi', 'Mail Handling', 'Air Conditioning'],
    capacity: 60,
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    deskPrice: '₹5,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/patna/b48c4733865e16.webp',
      '/images/patna/a9609accc0bab6.webp',
      '/images/patna/87935ffd2c2c47.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/coworkland/patliputra-colony-patna-ptn004
    id: 8,
    name: 'CoworkLand',
    area: 'Patliputra colony',
    location: 'Patliputra colony, Patna',
    address: 'Near Ruban Hospital, Patliputra colony, Patna, Bihar',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sun',
    amenities: ['Air Conditioning', 'High Speed WiFi'],
    capacity: 60,
    price: '₹4,950',
    period: '/ month',
    priceFormatted: '₹4,950 / month',
    deskPrice: '₹4,950',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/patna/5d56c0220b7757.webp',
      '/images/patna/c99be26e0750f5.webp',
      '/images/patna/bfaf497ce86c42.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/boxally/kurji-more-patna-ptn006
    id: 9,
    name: 'Boxally',
    area: 'Kurji More',
    location: 'Kurji More, Patna',
    address: 'Near Universal Tower, Kurji More, Patna, Bihar',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['Air Conditioning', 'Lounge', 'High Speed WiFi', 'Meeting Rooms'],
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    deskPrice: '₹5,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/patna/a07ac7bff3b5a0.webp',
      '/images/patna/c99be40b8d4193.webp',
      '/images/patna/b3db0309b0916e.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/cubical-daftar-cubicles-on-demand/
    id: 10,
    name: 'Cubical Daftar – Cubicles on Demand',
    area: 'Rukanpura',
    location: 'Rukanpura, Patna',
    address: 'Patliputra Station Road, Rukanpura, Patna, Bihar',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Car / Bike Parking', 'Printer'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/patna/50562a5dd9cc07.webp',
      '/images/patna/5b01729b0f6c20.webp',
      '/images/patna/00d3473e4bd062.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-9213-dedicated-desks-sri-krishna-puri-patna/
    id: 11,
    name: 'The Modern Cowork',
    area: 'Sri Krishna Puri',
    location: 'Sri Krishna Puri, Patna',
    address: 'Sri Krishna Puri, Patna, Bihar',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    deskPrice: '₹5,500',
    cabinPrice: null,
    priceNote: 'Per desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/patna/3232aba231f488.webp',
      '/images/patna/75d0089738d7d2.webp',
      '/images/patna/74f99054662c93.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-9203-open-desks-bailey-road-patna/ , https://gofloaters.com/office-space/gooffice-9204-14-seater-private-cabin-bailey-road-patna/
    id: 12,
    name: 'Drowsy Monks Co-Working',
    area: 'Bailey Road',
    location: 'Bailey Road, Patna',
    address: 'Bailey Road, Patna, Bihar',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    deskPrice: '₹5,000',
    cabinPrice: '₹286',
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/patna/4f2dafd1c5c259.webp',
      '/images/patna/585376da9c11d6.webp',
      '/images/patna/cf2af52aac734a.webp'
    ]
  }
];

export default patnaSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const patnaNeighborhoods = Object.entries(
  patnaSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const patnaOfficeCards = patnaSpaces.slice(0, 8);
export const morePatnaOfficeCards = patnaSpaces.slice(8);

export const patnaAreas = patnaNeighborhoods;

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
// Patna Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allPatnaOfficeCards = patnaSpaces;

export const getPatnaOfficeCardById = (id) => findOfficeBySlug(allPatnaOfficeCards, id, "patna");
export const getPatnaOfficeSlug = (space) => officePath(allPatnaOfficeCards, space, "patna");

// ============================================================================
// Top Coworking Locations in Patna — one tile per area, using a photo from a space in that area
// ============================================================================
export const topPatnaCoworkingLocations = patnaNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: patnaSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
