import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Dehradun (Uttarakhand) coworking spaces, compiled 13 Nov 2026 from qdesq.com, coworkingers.com, gofloaters.com, mybranch.co.in.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const dehradunSpaces = [
  {
    // Sources: https://www.qdesq.com/brand/artbuzz-studio/jakhan-dehradun-dun025
    id: 1,
    name: 'Artbuzz Studio',
    area: 'Jakhan',
    location: 'Jakhan, Dehradun',
    address: 'Near Canal Road, Jakhan, Dehradun, Uttarakhand',
    phone: null,
    hours: '10:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms'],
    capacity: 50,
    price: '₹6,600',
    period: '/ month',
    priceFormatted: '₹6,600 / month',
    deskPrice: '₹6,600',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dehradun/21e3122a60de5e.webp',
      '/images/dehradun/3d967edc896fcc.webp',
      '/images/dehradun/abace9adda28f1.webp',
      '/images/dehradun/bc224149ce78f1.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/incuspaze/chukkuwala-dehradun-dun026
    id: 2,
    name: 'Incuspaze',
    area: 'Chukkuwala',
    location: 'Chukkuwala, Dehradun',
    address: 'Near WEFC, Clock Tower, Chukkuwala, Dehradun, Uttarakhand',
    phone: null,
    hours: '8:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'Mail Handling', 'Air Conditioning', 'High Speed WiFi', 'Lounge'],
    capacity: 113,
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dehradun/1cd3adf0f00bab.webp',
      '/images/dehradun/1c780a92e82f45.webp',
      '/images/dehradun/8857c103bf8c08.webp',
      '/images/dehradun/65fb180c6d43e0.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/jump-start-coworking/dwarka-store-chowk-dehradun-dun002 , https://coworkingers.com/listing/jumpstart/
    id: 3,
    name: 'Jump Start Coworking - Dwarka Store Chowk',
    area: 'Dwarka Store Chowk',
    location: 'Dwarka Store Chowk, Dehradun',
    address: 'Near Dwarka Store Chowk, Dwarka Store Chowk, Dehradun, Uttarakhand',
    phone: null,
    hours: '9:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['Air Conditioning', 'Lounge', 'High Speed WiFi', 'Tea/Coffee', 'Pantry', 'Car / Bike Parking', 'Printer'],
    capacity: 63,
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    deskPrice: '₹7,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dehradun/04d18d6181af1f.webp',
      '/images/dehradun/cfa11ebd7b4feb.webp',
      '/images/dehradun/53930e30d22be3.webp',
      '/images/dehradun/ed31c97a77c71c.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/roots-coworking/chukkuwala-dehradun-dun003 , https://coworkingers.com/listing/roots-co-working/
    id: 4,
    name: 'Roots Coworking',
    area: 'Chukkuwala',
    location: 'Chukkuwala, Dehradun',
    address: 'Near Hotel Bajaj Inn, Chukkuwala, Dehradun, Uttarakhand',
    phone: null,
    hours: '9:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Meeting Rooms', 'Pantry', 'Tea/Coffee', 'Car / Bike Parking', 'Printer'],
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dehradun/97725e1933d15c.webp',
      '/images/dehradun/d44d1d3751526a.webp',
      '/images/dehradun/d281f5fdc9b53f.webp',
      '/images/dehradun/15ba365a59f844.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/cospaceswork/dalanwala-garhwal-gar080
    id: 5,
    name: 'Cospaces.work',
    area: 'Dalanwala',
    location: 'Dalanwala, Dehradun',
    address: 'Near Prem Tower, Dalanwala, Dehradun, Uttarakhand',
    phone: null,
    hours: '9:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    capacity: 25,
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dehradun/d237ad7b105f0c.webp',
      '/images/dehradun/b1244a42016ffc.webp',
      '/images/dehradun/5f936d0db9e291.webp',
      '/images/dehradun/534cdd9b701d06.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/spaceyfi-coworking-space/ajabpur-kalan-dehradun-dun008 , https://coworkingers.com/listing/spaceyfi/
    id: 6,
    name: 'Spaceyfi Coworking Space',
    area: 'Ajabpur Kalan',
    location: 'Ajabpur Kalan, Dehradun',
    address: 'Mata Mandir Rd, near bank of baroda atm, Anand Vihar, Ajabpur Kalan, Dehradun, Uttarakhand 248001',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'Air Conditioning', 'High Speed WiFi', 'Tea/Coffee', 'Car / Bike Parking', 'Printer'],
    capacity: 30,
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    deskPrice: '₹5,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dehradun/7a3017f266fbcf.webp',
      '/images/dehradun/b8af72a3de7e04.webp',
      '/images/dehradun/0b7bc3765f5ba0.webp',
      '/images/dehradun/24bee150c16a81.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/horizon-co-working-hub/gms-road-dehradun-dun022 , https://coworkingers.com/listing/horizon-co-working-hub/
    id: 7,
    name: 'Horizon Co-Working Hub',
    area: 'GMS Road',
    location: 'GMS Road, Dehradun',
    address: 'Horizon Tower, GMS Road, near Reliance Super Market, Dehradun, Uttarakhand',
    phone: null,
    hours: '10:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Lounge', 'Meeting Rooms', 'Mail Handling', 'Tea/Coffee', 'Pantry', 'Car / Bike Parking', 'Storage', 'Printer'],
    capacity: 48,
    price: '₹5,250',
    period: '/ month',
    priceFormatted: '₹5,250 / month',
    deskPrice: '₹5,250',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dehradun/dc2e384cd6cc49.webp',
      '/images/dehradun/d91dcb31f5bc0d.webp',
      '/images/dehradun/4718fb5bb6f490.webp',
      '/images/dehradun/b9ce8069f6efd4.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/jumpstart-the-coworking-hub/haridwar-bypass-road-dehradun-dun010 , https://gofloaters.com/office-space/gooffice-25018-open-desks-ajabpur-kalan-dehradun/
    id: 8,
    name: 'Jumpstart The Coworking Hub - Haridwar Bypass Road',
    area: 'Haridwar Bypass Road',
    location: 'Haridwar Bypass Road, Dehradun',
    address: 'Near Gaytri Homestay, Haridwar Bypass Road, Dehradun, Uttarakhand',
    phone: null,
    hours: null,
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    capacity: 250,
    price: '₹7,500',
    period: '/ month',
    priceFormatted: '₹7,500 / month',
    deskPrice: '₹7,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dehradun/b97bb1b6c335f5.webp',
      '/images/dehradun/73b2f378e6032c.webp',
      '/images/dehradun/31203a481e5944.webp',
      '/images/dehradun/06ac0024de09e5.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-25001-open-desks-sahastradhara-road-dehradun/
    id: 9,
    name: 'iKSANA Workspaces - Chrysler Tech Centre',
    area: 'Sahastradhara Road',
    location: 'Sahastradhara Road, Dehradun',
    address: 'Sahastradhara Road, Dehradun, Uttarakhand',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dehradun/9fa94796ef8434.webp',
      '/images/dehradun/1cf12bcef71ea6.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-25013-open-desks-canal-road-dehradun/
    id: 10,
    name: 'iKSANA Workspaces - Anand Arcade',
    area: 'Canal Road',
    location: 'Canal Road, Dehradun',
    address: 'Canal Road, Dehradun, Uttarakhand',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    deskPrice: '₹5,500',
    cabinPrice: null,
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dehradun/4cc4b80f9cd021.webp',
      '/images/dehradun/5b113dc2e04044.webp',
      '/images/dehradun/bf39c23132621a.webp',
      '/images/dehradun/a2c83f48684eb6.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-25011-open-desks-sahastradhara-road-dehradun/
    id: 11,
    name: 'iKSANA Workspaces - CPL-1 Tower',
    area: 'Sahastradhara Road',
    location: 'Sahastradhara Road, Dehradun',
    address: 'Sahastradhara Road, Dehradun, Uttarakhand',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dehradun/fbff7aaebf9ce7.webp',
      '/images/dehradun/5f3a3159e948c7.webp',
      '/images/dehradun/53afe5347167da.webp',
      '/images/dehradun/cf06cce1ad694c.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-25020-open-desks-rajpur-road-dehradun/
    id: 12,
    name: 'The Circle.Work',
    area: 'Rajpur Road',
    location: 'Rajpur Road, Dehradun',
    address: 'Rajpur Road, Dehradun, Uttarakhand',
    phone: null,
    hours: null,
    amenities: [],
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    deskPrice: '₹7,999',
    cabinPrice: null,
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dehradun/5498242047796c.webp',
      '/images/dehradun/1d21fe117b8bb5.webp',
      '/images/dehradun/2b2839dcf451fe.webp'
    ]
  },
  {
    // Sources: https://www.mybranch.co.in/coworking-space-in-dehradun-rajpur-road
    id: 13,
    name: 'MyBranch Coworking Space',
    area: 'Rajpur Road',
    location: 'Rajpur Road, Dehradun',
    address: '3rd Floor, Work Food Entertainment City, MDDA Complex, Rajpur Road, Darshan Lal Chowk, Race Course, Dehradun, Uttarakhand 248001',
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
      '/images/dehradun/d6a03e68915eac.webp',
      '/images/dehradun/c8b95851417407.webp',
      '/images/dehradun/2a6d0d9eb13737.webp',
      '/images/dehradun/5223a8d4ddb150.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/cowo/
    id: 14,
    name: 'CoWo',
    area: 'Chakrata Road',
    location: 'Chakrata Road, Dehradun',
    address: '9, First Floor, North Avenue, 8, Chakrata Rd, behind Indian Oil Filling Station, Dehradun, Uttarakhand 248001',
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
      '/images/dehradun/525dfb64996ff3.webp',
      '/images/dehradun/0bd567785fdd1d.webp',
      '/images/dehradun/4d1d6bc416310b.webp',
      '/images/dehradun/a289a7bbc27919.webp'
    ]
  }
];

export default dehradunSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const dehradunNeighborhoods = Object.entries(
  dehradunSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const dehradunOfficeCards = dehradunSpaces.slice(0, 8);
export const moreDehradunOfficeCards = dehradunSpaces.slice(8);

export const dehradunAreas = dehradunNeighborhoods;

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
// Dehradun Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allDehradunOfficeCards = dehradunSpaces;

export const getDehradunOfficeCardById = (id) => findOfficeBySlug(allDehradunOfficeCards, id, "dehradun");
export const getDehradunOfficeSlug = (space) => officePath(allDehradunOfficeCards, space, "dehradun");

// ============================================================================
// Top Coworking Locations in Dehradun — one tile per area, using a photo from a space in that area
// ============================================================================
export const topDehradunCoworkingLocations = dehradunNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: dehradunSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
