import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Kanpur (Uttar Pradesh) coworking spaces, compiled 13 Nov 2026 from mybranch.co.in, qdesq.com, coworkingers.com, gofloaters.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const kanpurSpaces = [
  // [hidden: photos not available]
  // {
    // // Sources: https://www.mybranch.co.in/coworking-space-in-kanpur-kan-chambers , https://www.qdesq.com/brand/my-branch/arya-nagar-kanpur-knp008 , https://coworkingers.com/listing/mybranch-services-pvt-ltd-8/ , https://gofloaters.com/office-space/gooffice-40324-4-seater-private-cabin-kan-chambers-kanpur/ , https://gofloaters.com/office-space/gooffice-40325-dedicated-desks-kan-chambers-kanpur/
    // id: 1,
    // name: 'MyBranch Coworking Space',
    // area: 'Arya Nagar',
    // location: 'Arya Nagar, Kanpur',
    // address: '2nd Floor , TSP Tower, 9/46/A- (1), Arya Nagar, Benajhabar Road, Kanpur, Uttar Pradesh 208012',
    // phone: null,
    // hours: null,
    // amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Housekeeping', 'Private Cabins'],
    // price: '₹7,000',
    // period: '/ month',
    // priceFormatted: '₹7,000 / month',
    // deskPrice: '₹7,000',
    // cabinPrice: null,
    // priceNote: 'Per desk, Qdesq listing',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // Sources: https://www.qdesq.com/brand/cowo24x7/mall-road-kanpur-knp007
    id: 2,
    name: 'Cowo24x7',
    area: 'Mall Road',
    location: 'Mall Road, Kanpur',
    address: 'Near Heer Palace Cinema, Mall Road, Kanpur, Uttar Pradesh',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    capacity: 24,
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kanpur/0c9e4efaa6ec89.webp',
      '/images/kanpur/14cc2bc2bbd77f.webp',
      '/images/kanpur/be0f2433e1b84e.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/my-soho/civil-lines-kanpur-knp009
    id: 3,
    name: 'My Soho',
    area: 'Civil Lines',
    location: 'Civil Lines, Kanpur',
    address: 'Near Chandak Imperial Square, Civil Lines, Kanpur, Uttar Pradesh',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 120,
    price: '₹8,500',
    period: '/ month',
    priceFormatted: '₹8,500 / month',
    deskPrice: '₹8,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kanpur/4a511851f81b0a.webp',
      '/images/kanpur/64d96c7abeef2d.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/garg-naronha/civil-lines-kanpur-knp004
    id: 4,
    name: 'Garg Naronha',
    area: 'Civil Lines',
    location: 'Civil Lines, Kanpur',
    address: 'Near Kherepati mandir, Civil Lines, Kanpur, Uttar Pradesh',
    phone: null,
    hours: '9:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['Air Conditioning', 'High Speed WiFi'],
    price: '₹6,600',
    period: '/ month',
    priceFormatted: '₹6,600 / month',
    deskPrice: '₹6,600',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kanpur/a4a24a3507543a.webp',
      '/images/kanpur/40b6551b86983d.webp',
      '/images/kanpur/4aaddec5d746c3.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/workobar/civil-lines-kanpur-knp003
    id: 5,
    name: 'Workobar',
    area: 'Civil Lines',
    location: 'Civil Lines, Kanpur',
    address: 'Near Green Park Stadium, Civil Lines, Kanpur, Uttar Pradesh',
    phone: null,
    hours: '10:00 AM – 6:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms'],
    capacity: 60,
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    deskPrice: '₹5,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kanpur/448193322f14ab.webp',
      '/images/kanpur/69e32dd6db6376.webp',
      '/images/kanpur/6931bf02bef236.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/workobar/tilak-nagar-kanpur-knp001 , https://coworkingers.com/listing/workobar-coworking-space/ , https://gofloaters.com/office-space/gooffice-30002-open-desks-tilak-nagar-kanpur/
    id: 6,
    name: 'Workobar',
    area: 'Tilak nagar',
    location: 'Tilak nagar, Kanpur',
    address: 'Near Ace Chamber, Tilak nagar, Kanpur, Uttar Pradesh',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Meeting Rooms', 'Mail Handling', 'Lounge', 'Pantry', 'Car / Bike Parking', 'Printer'],
    capacity: 85,
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    deskPrice: '₹5,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kanpur/6a516655422ffc.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/workforce/sharda-nagar-kanpur-knp010
    id: 7,
    name: 'Workforce',
    area: 'Sharda Nagar',
    location: 'Sharda Nagar, Kanpur',
    address: 'Near Anurag Hospital, Sharda Nagar, Kanpur, Uttar Pradesh',
    phone: null,
    hours: null,
    amenities: ['Meeting Rooms', 'Mail Handling', 'Air Conditioning', 'High Speed WiFi', 'Lounge'],
    capacity: 100,
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kanpur/9b259dc4286995.webp',
      '/images/kanpur/6404aeb9a1e5db.webp',
      '/images/kanpur/c0589476711974.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/coworkers-india/
    id: 8,
    name: 'Coworkers India',
    area: 'Shyam Nagar',
    location: 'Shyam Nagar, Kanpur',
    address: '78-79, Ramadevi Bypass Road, Shyam Nagar, Kanpur, Uttar Pradesh 208015',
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
      '/images/kanpur/721033e8b3b41f.webp',
      '/images/kanpur/8a9ed282847e9c.webp',
      '/images/kanpur/79ff66758a877a.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/cowo24x7/
    id: 9,
    name: 'CoWo24x7',
    area: 'Darshan Purwa',
    location: 'Darshan Purwa, Kanpur',
    address: 'Gumti No.5, Darshan Purwa, Kanpur, Uttar Pradesh',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Pantry', 'Car / Bike Parking', 'Printer'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/kanpur/5d27196ee59e01.webp',
      '/images/kanpur/2fbb10dcb912fe.webp',
      '/images/kanpur/98424c764cf5c8.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/bahi-khata-startup-incubation-center/
    id: 10,
    name: 'Bahi Khata Startup Incubation Center',
    area: 'Shyam Nagar',
    location: 'Shyam Nagar, Kanpur',
    address: '762, C Block, Shyam Nagar, Kanpur, Uttar Pradesh',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Housekeeping', 'Tea/Coffee', 'High Speed WiFi', 'Car / Bike Parking', 'Printer'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/kanpur/2b7f5c6ae695a7.webp',
      '/images/kanpur/91fa11d255dd74.webp',
      '/images/kanpur/19eb20a9fb0166.webp'
    ]
  }
];

export default kanpurSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const kanpurNeighborhoods = Object.entries(
  kanpurSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const kanpurOfficeCards = kanpurSpaces.slice(0, 8);
export const moreKanpurOfficeCards = kanpurSpaces.slice(8);

export const kanpurAreas = kanpurNeighborhoods;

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
// Kanpur Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allKanpurOfficeCards = kanpurSpaces;

export const getKanpurOfficeCardById = (id) => findOfficeBySlug(allKanpurOfficeCards, id, "kanpur");
export const getKanpurOfficeSlug = (space) => officePath(allKanpurOfficeCards, space, "kanpur");

// ============================================================================
// Top Coworking Locations in Kanpur — one tile per area, using a photo from a space in that area
// ============================================================================
export const topKanpurCoworkingLocations = kanpurNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: kanpurSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
