import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Amritsar coworking spaces — Google Maps + myHQ data, fetched Nov 2, 2026.
// Coworking operators only (Timeless Amritsar removed — community/events space).
// Prices only where myHQ publishes them; otherwise "Price on request".
// Google photo URLs can expire — refresh via the Places API before production.

export const amritsarSpaces = [
  // [hidden: photos not available]
  // {
    // id: 1,
    // name: 'The Work Cell - Coworking & Managed Office Spaces',
    // badge: 'Top Rated',
    // rating: 5.0,
    // reviewCount: 51,
    // area: 'Ranjit Avenue',
    // location: 'Ranjit Avenue, Amritsar',
    // address: 'SCO 112, 7th Floor, ICICI Building, Gumtala Sub Urban, B-Block, Ranjit Avenue, Amritsar, Punjab 143001',
    // phone: '+91 99882 09239',
    // hours: '9:00 AM – 9:00 PM, Mon–Sat',
    // price: '₹5,000',
    // period: '/ month',
    // priceFormatted: '₹5,000 / month',
    // priceNote: 'Per desk, myHQ quoted price (negotiable)',
    // ctaText: 'Get Quote',
    // sourceUrl: 'https://myhq.in/dedicated/coworking-space/the-work-cellcoworking--managed-office-spaces-ranjitavenue',
    // googleMapsUrl: 'https://maps.google.com/?cid=15976232381914998888',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 2,
    // name: 'MyBranch - Coworking Space in Amritsar',
    // badge: 'Popular',
    // rating: 4.9,
    // reviewCount: 41,
    // area: 'Ranjit Avenue',
    // location: 'Ranjit Avenue, Amritsar',
    // address: '3rd Floor, SCO-75, B-Block, Ranjit Avenue, Amritsar, Punjab 143001',
    // phone: '+91 84519 99506',
    // hours: '9:00 AM – 8:00 PM, Mon–Sat',
    // price: '₹8,500',
    // period: '/ month',
    // priceFormatted: '₹8,500 / month',
    // priceNote: 'Per desk, myHQ quoted price (negotiable)',
    // ctaText: 'Get Quote',
    // sourceUrl: 'https://myhq.in/dedicated/coworking-space/my-branch-ranjitavenue',
    // googleMapsUrl: 'https://maps.google.com/?cid=4176858540990232179',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 3,
    // name: 'The Loop Co-Work Space',
    // badge: 'Top Rated',
    // rating: 5.0,
    // reviewCount: 13,
    // area: 'Ranjit Avenue',
    // location: 'Ranjit Avenue, Amritsar',
    // address: 'Lower Ground Floor, SCO-106, Gumtala Sub Urban, B-Block, Ranjit Avenue, Amritsar, Punjab 143001',
    // phone: '+91 62398 16016',
    // hours: '9:00 AM – 9:00 PM, daily',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // website: 'https://theloopcoworkspace.com/',
    // googleMapsUrl: 'https://maps.google.com/?cid=922232350769986053',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 4,
    // name: 'MITS CoWorks',
    // badge: 'Podcast Studio',
    // rating: 4.4,
    // reviewCount: 24,
    // area: 'Mall Road',
    // location: 'Kennedy Avenue, Amritsar',
    // address: '2nd Floor, SRK Mall, Mall Rd, above Passport Office, Kennedy Avenue, Amritsar, Punjab 143001',
    // phone: '+91 86990 28300',
    // hours: '8:30 AM – 6:00 PM, Mon–Sat',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=11930724164876792820',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 5,
    // name: 'Smart Work Cell Co-working',
    // badge: 'Best Value',
    // rating: 5.0,
    // reviewCount: 5,
    // area: 'Ranjit Avenue',
    // location: 'Ranjit Avenue, Amritsar',
    // address: 'SCO 122, Gumtala Sub Urban, B-Block, Ranjit Avenue, Amritsar, Punjab 143001',
    // phone: '+91 97800 36555',
    // hours: '10:00 AM – 6:00 PM, Mon–Sat',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2819563272761977154',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // Listed on Google as "My Office"; reviews and website identify it as MySoho (now IA Spaces) Amritsar.
    // id: 6,
    // name: 'MySoho Coworking (IA Spaces) - Amritsar',
    // badge: 'New',
    // rating: 5.0,
    // reviewCount: 5,
    // area: 'Ranjit Avenue',
    // location: 'Ranjit Avenue, Amritsar',
    // address: 'Upper Ground Floor, SCO 60/61, District Shopping Centre, Gumtala Sub Urban, B-Block, Ranjit Avenue, Amritsar, Punjab 143001',
    // phone: '+91 98885 77555',
    // hours: '8:00 AM – 8:00 PM, Mon–Sat',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // website: 'https://mysoho.co/',
    // googleMapsUrl: 'https://maps.google.com/?cid=8887313762779373779',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 7,
    // name: 'Regus - 97 Acre Scheme',
    // badge: 'Premium',
    // rating: 5.0,
    // reviewCount: 1,
    // area: 'Ranjit Avenue',
    // location: 'Ranjit Avenue, Amritsar',
    // address: '5th Floor, SCO 54-55, 97 Acre Scheme, Gumtala Sub Urban, D-Block, Ranjit Avenue, Amritsar, Punjab 143001',
    // phone: '+91 183 663 0202',
    // hours: 'Open 24 hours',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // website: 'https://www.regus.com/en/in/8474',
    // googleMapsUrl: 'https://maps.google.com/?cid=7548301307842920246',
    // images: ['/images/placeholder.svg']
  // },
  {
    id: 8,
    name: 'Timeless Amritsar',
    area: 'INA Colony',
    location: 'INA Colony, Amritsar',
    address: 'Near Country Inn & Suites, INA Colony, Amritsar, Punjab',
    phone: null,
    hours: '10:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Meeting Rooms', 'Mail Handling'],
    capacity: 40,
    price: '₹3,500',
    period: '/ month',
    priceFormatted: '₹3,500 / month',
    deskPrice: '₹3,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/amritsar/4767fd4a2b5ff6.webp',
      '/images/amritsar/1abfc1c8f00307.webp'
    ]
  },
  {
    // Qdesq lists this as a coworking space despite the hotel name. Confirm with the operator.
    id: 9,
    name: 'Hotel BackPackers Nest',
    area: 'Cooper Road',
    location: 'Cooper Road, Amritsar',
    address: 'Near RS Tower, Cooper Road, Amritsar, Punjab',
    phone: null,
    hours: '9:00 AM – 7:00 PM, daily',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Tea/Coffee'],
    capacity: 35,
    price: '₹3,500',
    period: '/ month',
    priceFormatted: '₹3,500 / month',
    deskPrice: '₹3,500',
    cabinPrice: '₹8,000',
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/amritsar/40108aef8bfe78.webp',
      '/images/amritsar/491187f24b5956.webp',
      '/images/amritsar/25d8de0ffcf5f8.webp'
    ]
  },
  {
    // The listing page shows no confirmed price, so it stays on request.
    id: 10,
    name: 'The Work Cell - Hall Bazar',
    area: 'Hall Bazar',
    location: 'Hall Bazar, Amritsar',
    address: 'Hall Bazar, Katra Ahluwalia, Amritsar, Punjab',
    phone: null,
    hours: '24 hours, daily',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Printer', 'Tea/Coffee', 'Car / Bike Parking'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/amritsar/6de7c3660a03a1.webp',
      '/images/amritsar/89adf66c2b90ea.webp'
    ]
  }
];

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Shown for spaces with no photos yet (same placeholder the Noida / Chennai pages use).
const FALLBACK_IMAGE = '/images/components/99a9b342837750.webp';

export const allAmritsarOfficeCards = amritsarSpaces.map((space) => ({
  ...space,
  city: 'Amritsar',
  images: space.images.length > 0 ? space.images : [FALLBACK_IMAGE]
}));
export default amritsarSpaces;

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const amritsarNeighborhoods = Object.entries(
  allAmritsarOfficeCards.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const amritsarOfficeCards = allAmritsarOfficeCards.slice(0, 8);
export const moreAmritsarOfficeCards = allAmritsarOfficeCards.slice(8);

export const amritsarAreas = amritsarNeighborhoods;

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
// Amritsar Office Cards Lookup Helper
// ============================================================================
export const getAmritsarOfficeCardById = (id) => findOfficeBySlug(allAmritsarOfficeCards, id, "amritsar");
export const getAmritsarOfficeSlug = (space) => officePath(allAmritsarOfficeCards, space, "amritsar");

// ============================================================================
// Top Coworking Locations in Amritsar — one tile per area, using a photo from a space in that area
// ============================================================================
export const topAmritsarCoworkingLocations = amritsarNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: allAmritsarOfficeCards.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
