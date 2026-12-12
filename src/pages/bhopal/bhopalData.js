import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Bhopal (Madhya Pradesh) coworking spaces — MyBranch and Qdesq listing data, fetched Nov 6, 2026.
// Most Qdesq pages give a landmark, not a street address — verify before publishing.
// Ratings and review counts are left out because no source gave a verifiable figure. Qdesq's phone number is its own sales line, so it isn't used.
// deskPrice / cabinPrice are per-seat monthly rates from the listings above; null shows "On request" on the detail page.

export const bhopalSpaces = [
  {
    id: 1,
    name: 'MyBranch Coworking Space',
    area: 'MP Nagar',
    location: 'MP Nagar, Bhopal',
    address: '2nd Floor, Guru Arcade, Plot No-153, Ramgopal Maheshwari Marg, Zone 1, MP Nagar, Bhopal, Madhya Pradesh 462011',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Housekeeping', 'Private Cabins'],
    price: '₹7,503',
    period: '/ month',
    priceFormatted: '₹7,503 / month',
    deskPrice: '₹7,503',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    website: 'https://www.mybranch.co.in/coworking-space-in-bhopal-mp-nagar',
    images: [
      '/images/bhopal/af3f1cf41ca6e2.webp',
      '/images/bhopal/287b978f29ce8e.webp',
      '/images/bhopal/e0b6540b9b12c9.webp',
      '/images/bhopal/aa06277b8efb27.webp'
    ]
  },
  {
    // Qdesq shows incomplete hours and also says 24/7 access, so hours are left blank.
    id: 2,
    name: 'Distinct Co-working',
    area: 'Malviya Nagar',
    location: 'Malviya Nagar, Bhopal',
    address: 'Near Rajbhavan Road, Malviya Nagar, Bhopal, Madhya Pradesh',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Printer', 'Car / Bike Parking'],
    capacity: 60,
    price: '₹8,000',
    period: '/ month',
    priceFormatted: '₹8,000 / month',
    deskPrice: '₹8,000',
    cabinPrice: '₹8,000',
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/bhopal/7da7182ced5860.webp',
      '/images/bhopal/80cba63feab293.webp',
      '/images/bhopal/a0228ec8ff8277.webp',
      '/images/bhopal/1f747dfba89e63.webp'
    ]
  },
  {
    id: 3,
    name: 'DB Coworks',
    area: 'Maharana Pratap Nagar',
    location: 'Maharana Pratap Nagar, Bhopal',
    address: 'Near DB City Mall, Maharana Pratap Nagar, Bhopal, Madhya Pradesh',
    phone: null,
    hours: '10:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Lounge', 'Car / Bike Parking'],
    capacity: 400,
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    deskPrice: '₹7,000',
    cabinPrice: '₹9,000',
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/bhopal/879ac15d45f8f8.webp',
      '/images/bhopal/5bd7e2cc78e57c.webp',
      '/images/bhopal/6fa76992fc27d2.webp'
    ]
  },
  {
    // Qdesq marks the listed private cabins as not available, so no cabin price is shown.
    id: 4,
    name: 'Qubikals Coworking Space',
    area: 'MP Nagar',
    location: 'MP Nagar, Bhopal',
    address: 'Near Manohar Dairy and Jyoti Talkies, MP Nagar, Bhopal, Madhya Pradesh',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Printer'],
    capacity: 28,
    price: '₹3,749',
    period: '/ month',
    priceFormatted: '₹3,749 / month',
    deskPrice: '₹3,749',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/bhopal/d0f03fbfb1f77b.webp',
      '/images/bhopal/66d717ab11acb9.webp'
    ]
  },
  {
    // Qdesq marks the desk option as not available, so confirm availability before publishing.
    id: 5,
    name: 'The WorkPad',
    area: 'Maharana Pratap Nagar',
    location: 'Maharana Pratap Nagar, Bhopal',
    address: 'Near Kwality\'s Motel Shiraz, Maharana Pratap Nagar, Bhopal, Madhya Pradesh',
    phone: null,
    hours: '9:00 AM – 6:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Mail Handling', 'Lounge', 'Car / Bike Parking'],
    price: '₹4,700',
    period: '/ month',
    priceFormatted: '₹4,700 / month',
    deskPrice: '₹4,700',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/bhopal/40b03925b3d2d3.webp',
      '/images/bhopal/0fb46d24fd621e.webp'
    ]
  },
  {
    // Qdesq only mentions meeting rooms and gives unclear hours, so hours stay blank.
    id: 6,
    name: 'R WorkSquare',
    area: 'MP Nagar',
    location: 'MP Nagar, Bhopal',
    address: 'Near Hanswahini Transport Service, MP Nagar, Bhopal, Madhya Pradesh',
    phone: null,
    hours: null,
    amenities: ['Meeting Rooms'],
    price: '₹3,999',
    period: '/ month',
    priceFormatted: '₹3,999 / month',
    deskPrice: '₹3,999',
    cabinPrice: '₹4,000',
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/bhopal/964807dce5ebb3.webp',
      '/images/bhopal/de2a43d0e091b9.webp',
      '/images/bhopal/d9520321e05342.webp'
    ]
  },
  {
    id: 7,
    name: 'Workspace.city',
    area: 'MP Nagar',
    location: 'MP Nagar, Bhopal',
    address: 'Near PNB MP Nagar, Bhopal, Madhya Pradesh',
    phone: null,
    hours: '10:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Printer', 'Pantry'],
    price: '₹4,000',
    period: '/ month',
    priceFormatted: '₹4,000 / month',
    deskPrice: '₹4,000',
    cabinPrice: '₹5,000',
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/bhopal/420d9f072ee09f.webp',
      '/images/bhopal/54ec381f9b9155.webp'
    ]
  },
  {
    id: 8,
    name: 'Dylogg Co-working',
    area: 'Kasturba Nagar',
    location: 'Kasturba Nagar, Bhopal',
    address: 'Near Hotel L N Marriott, Kasturba Nagar, Bhopal, Madhya Pradesh',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Lounge', 'Printer'],
    price: '₹3,500',
    period: '/ month',
    priceFormatted: '₹3,500 / month',
    deskPrice: '₹3,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/bhopal/7a196ad994a595.webp',
      '/images/bhopal/2600a675373671.webp'
    ]
  },
  {
    // The listing page shows no confirmed price, so it stays on request.
    id: 9,
    name: 'AIC-AARTECH',
    area: 'Arera Colony',
    location: 'Arera Colony, Bhopal',
    address: 'E-2/57, Arera Colony, Bhopal, Madhya Pradesh 462016',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Printer', 'Car / Bike Parking'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/bhopal/054f1d6e3217de.webp'
    ]
  },
  {
    id: 10,
    name: 'S.PACE',
    area: 'Arera Colony',
    location: 'Arera Colony, Bhopal',
    address: 'E-3/114, 10 Number, Arera Colony, Bhopal, Madhya Pradesh 462016',
    phone: null,
    hours: null,
    amenities: ['Meeting Rooms'],
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    deskPrice: '₹5,000',
    cabinPrice: null,
    priceNote: 'Coworkingers listing, plans ₹4,000–₹6,000',
    ctaText: 'Get Quote',
    images: [
      '/images/bhopal/93c3caf5985056.webp',
      '/images/bhopal/23745321510bc6.webp',
      '/images/bhopal/c55af40cf484d1.webp'
    ]
  },
  {
    // Second WorkPad address. Amenities are taken from the same operator's other Bhopal listing.
    id: 11,
    name: 'The WorkPad - Arera Colony',
    area: 'Arera Colony',
    location: 'Arera Colony, Bhopal',
    address: '3rd Floor, E-3/45, 10 Cross Road, Arera Colony, Bhopal, Madhya Pradesh 462039',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Lounge', 'Car / Bike Parking'],
    price: '₹3,999',
    period: '/ month',
    priceFormatted: '₹3,999 / month',
    deskPrice: '₹3,999',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/bhopal/178a7d2ad26ae9.webp',
      '/images/bhopal/268e51cc7e002b.webp',
      '/images/bhopal/96a16bef5a69bb.webp'
    ]
  },
  {
    // The listing page shows no confirmed price, so it stays on request.
    id: 12,
    name: 'WorkdotSpace',
    area: 'Arera Colony',
    location: 'Arera Colony, Bhopal',
    address: 'Exclusive Residency, E-4, Arera Colony, Bhopal, Madhya Pradesh',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Printer', 'Pantry', 'Car / Bike Parking'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/bhopal/4c04b33e46b6c7.webp',
      '/images/bhopal/b7a881c50442d7.webp',
      '/images/bhopal/98d2f1b7e5a6ab.webp'
    ]
  },
  {
    // The listing page shows no confirmed price, so it stays on request.
    id: 13,
    name: 'Thrive Workspace',
    area: 'MP Nagar',
    location: 'MP Nagar, Bhopal',
    address: '232, Zone-II, near Sargam Cinema, MP Nagar, Bhopal, Madhya Pradesh 462023',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Printer', 'Tea/Coffee', 'Lounge', 'Car / Bike Parking'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/bhopal/7d36a3b672bd85.webp',
      '/images/bhopal/5042358479b828.webp',
      '/images/bhopal/520d3da783147b.webp'
    ]
  },
  {
    // GoFloaters gives the locality only and doesn't itemise amenities.
    id: 14,
    name: 'CynergX Coworking Space',
    area: 'Arera Colony',
    location: 'Arera Colony, Bhopal',
    address: 'Arera Colony, Bhopal, Madhya Pradesh',
    phone: null,
    hours: null,
    amenities: ['Dedicated Desks'],
    price: '₹3,350',
    period: '/ month',
    priceFormatted: '₹3,350 / month',
    deskPrice: '₹3,350',
    cabinPrice: null,
    priceNote: 'Open desk, GoFloaters listing (dedicated desk ₹3,750)',
    ctaText: 'Get Quote',
    images: [
      '/images/bhopal/7e87e1e8bd0e12.webp',
      '/images/bhopal/ef16efd9b1ea27.webp'
    ]
  },
  {
    // GoFloaters gives the locality only. Cabin price is its ₹34,000 four-seater divided by 4.
    id: 15,
    name: 'Oneworx Coworking Space',
    area: 'Bagmugaliya',
    location: 'Bagmugaliya, Bhopal',
    address: 'Bagmugaliya, Bhopal, Madhya Pradesh',
    phone: null,
    hours: null,
    amenities: ['Dedicated Desks', 'Private Cabins'],
    price: '₹7,780',
    period: '/ month',
    priceFormatted: '₹7,780 / month',
    deskPrice: '₹7,780',
    cabinPrice: '₹8,500',
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/bhopal/6c2cb445219046.webp',
      '/images/bhopal/7698e10754c3f9.webp'
    ]
  }
];

export default bhopalSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const bhopalNeighborhoods = Object.entries(
  bhopalSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const bhopalOfficeCards = bhopalSpaces.slice(0, 8);
export const moreBhopalOfficeCards = bhopalSpaces.slice(8);

export const bhopalAreas = bhopalNeighborhoods;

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
// Bhopal Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allBhopalOfficeCards = bhopalSpaces;

export const getBhopalOfficeCardById = (id) => findOfficeBySlug(allBhopalOfficeCards, id, "bhopal");
export const getBhopalOfficeSlug = (space) => officePath(allBhopalOfficeCards, space, "bhopal");

// ============================================================================
// Top Coworking Locations in Bhopal — one tile per area, using a photo from a space in that area
// ============================================================================
export const topBhopalCoworkingLocations = bhopalNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: bhopalSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
