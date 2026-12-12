import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Mysuru (Karnataka) coworking spaces, compiled 13 Nov 2026 from qdesq.com, gofloaters.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// Excluded:
//  - Myofficespace (company office or outside the city)
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const mysuruMysoreSpaces = [
  {
    // Sources: https://www.qdesq.com/brand/myofficespace/saraswathipuram-mysuru-mys005
    id: 1,
    name: 'Myofficespace',
    area: 'Saraswathipuram',
    location: 'Saraswathipuram, Mysuru',
    address: 'Near Diya Arcade, Saraswathipuram, Mysuru, Karnataka',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    capacity: 36,
    price: '₹3,000',
    period: '/ month',
    priceFormatted: '₹3,000 / month',
    deskPrice: '₹3,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mysuru-mysore/3d7ac0a9db76a4.webp',
      '/images/mysuru-mysore/7aa166ae7fd887.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/ss-spaces/saraswathipuram-mysore-msr006 , https://gofloaters.com/office-space/gooffice-4130-3-seater-private-cabin-saraswathipuram-mysore/ , https://gofloaters.com/office-space/gooffice-4131-6-seater-private-cabin-saraswathipuram-mysore/ , https://gofloaters.com/office-space/gooffice-4280-8-seater-private-cabin-saraswathipuram-mysore/
    id: 2,
    name: 'SS Spaces',
    area: 'Saraswathipuram',
    location: 'Saraswathipuram, Mysuru',
    address: 'Near Maruti Complex, Saraswathipuram, Mysuru, Karnataka',
    phone: null,
    hours: '8:00 AM – 10:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 75,
    price: '₹4,000',
    period: '/ month',
    priceFormatted: '₹4,000 / month',
    deskPrice: '₹4,000',
    cabinPrice: '₹5,000',
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mysuru-mysore/110e7f3fe6e793.webp',
      '/images/mysuru-mysore/f3a3bfbd379e7e.webp',
      '/images/mysuru-mysore/c4b25e268e781b.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/wekreate-space/saraswathipuram-mysuru-mys002
    id: 3,
    name: 'WeKreate Space',
    area: 'Saraswathipuram',
    location: 'Saraswathipuram, Mysuru',
    address: 'Near Reliance Trends, Saraswathipuram, Mysuru, Karnataka',
    phone: null,
    hours: null,
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    capacity: 82,
    price: '₹4,500',
    period: '/ month',
    priceFormatted: '₹4,500 / month',
    deskPrice: '₹4,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mysuru-mysore/ba2742485c3267.webp',
      '/images/mysuru-mysore/1437170a8cbdcf.webp',
      '/images/mysuru-mysore/38825b283b1964.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/sproutbox/indira-nagar-mysore-msr001
    id: 4,
    name: 'SproutBox',
    area: 'Indira nagar',
    location: 'Indira nagar, Mysuru',
    address: 'Mall Of Mysore, Indira nagar, Mysuru, Karnataka',
    phone: null,
    hours: '8:00 AM – 9:00 PM, Mon–Sun',
    amenities: ['Meeting Rooms'],
    capacity: 90,
    price: '₹7,699',
    period: '/ month',
    priceFormatted: '₹7,699 / month',
    deskPrice: '₹7,699',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mysuru-mysore/1b1d0bd0374e02.webp',
      '/images/mysuru-mysore/ee658ed81092c3.webp',
      '/images/mysuru-mysore/e164cecec49651.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/sproutbox/indiranagar-extension-mysuru-mys006
    id: 5,
    name: 'SproutBox',
    area: 'Indiranagar Extension',
    location: 'Indiranagar Extension, Mysuru',
    address: 'Near Mall Of Mysore, Indiranagar Extension, Mysuru, Karnataka',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['Air Conditioning', 'High Speed WiFi'],
    capacity: 90,
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mysuru-mysore/f8d7519259d2cf.webp',
      '/images/mysuru-mysore/5f5fdf637f2a17.webp',
      '/images/mysuru-mysore/f447288e64b3c2.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/myofficespace/jayalakshmipuram-mysore-msr002
    id: 6,
    name: 'Myofficespace',
    area: 'Jayalakshmipuram',
    location: 'Jayalakshmipuram, Mysuru',
    address: 'Near BM Habitat Mall, Jayalakshmipuram, Mysuru, Karnataka',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Meeting Rooms', 'Air Conditioning', 'Lounge'],
    capacity: 250,
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    deskPrice: '₹5,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mysuru-mysore/5b2db6a093ef12.webp',
      '/images/mysuru-mysore/c228232164fd44.webp',
      '/images/mysuru-mysore/e5d4f306eca444.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/mikro-grafeio/vani-vilas-mohalla-mysore-msr007
    id: 7,
    name: 'Mikro Grafeio',
    area: 'Vani Vilas Mohalla',
    location: 'Vani Vilas Mohalla, Mysuru',
    address: 'Near Star Point, Vani Vilas Mohalla, Mysuru, Karnataka',
    phone: null,
    hours: '9:00 AM – 6:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 37,
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    deskPrice: '₹5,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mysuru-mysore/cf3489d2507d3a.webp',
      '/images/mysuru-mysore/48a50b595a14fc.webp',
      '/images/mysuru-mysore/fcbf92076460d3.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-4100-hot-desks-nazarbad-mohalla-mysore/ , https://gofloaters.com/office-space/gooffice-4101-4-seater-private-cabin-nazarbad-mohalla-mysore/ , https://gofloaters.com/office-space/gooffice-4099-dedicated-desks-nazarbad-mohalla-mysore/
    id: 8,
    name: 'SproutBox Coworking',
    area: 'Nazarbad Mohalla',
    location: 'Nazarbad Mohalla, Mysuru',
    address: 'Nazarbad Mohalla, Mysuru, Karnataka',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    deskPrice: '₹6,999',
    cabinPrice: '₹1,375',
    priceNote: 'Per desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mysuru-mysore/1614545be4a857.webp',
      '/images/mysuru-mysore/44539e66c227b9.webp',
      '/images/mysuru-mysore/82ce4a73373459.webp'
    ]
  }
];

export default mysuruMysoreSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const mysuruMysoreNeighborhoods = Object.entries(
  mysuruMysoreSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const mysuruMysoreOfficeCards = mysuruMysoreSpaces.slice(0, 8);
export const moreMysuruMysoreOfficeCards = mysuruMysoreSpaces.slice(8);

export const mysuruMysoreAreas = mysuruMysoreNeighborhoods;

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
// Mysuru Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allMysuruMysoreOfficeCards = mysuruMysoreSpaces;

export const getMysuruMysoreOfficeCardById = (id) => findOfficeBySlug(allMysuruMysoreOfficeCards, id, "mysuru-mysore");
export const getMysuruMysoreOfficeSlug = (space) => officePath(allMysuruMysoreOfficeCards, space, "mysuru-mysore");

// ============================================================================
// Top Coworking Locations in Mysuru — one tile per area, using a photo from a space in that area
// ============================================================================
export const topMysuruMysoreCoworkingLocations = mysuruMysoreNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: mysuruMysoreSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
