import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Ludhiana (Punjab) coworking spaces, compiled 13 Nov 2026 from mybranch.co.in, qdesq.com, coworkingers.com, gofloaters.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// Excluded:
//  - JSR Technology (company office or outside the city)
//  - GOSHAWK RENTAL SPACE SOLUTIONS (company office or outside the city)
//  - My Branch (Qdesq lists it in Gurdev Nagar, Patiala)
//  - Goshawk Rental Space Solutions Pvt. Limited (not an office)
//  - CosMark Media Pvt Ltd (not an office)
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const ludhianaSpaces = [
  // [hidden: photos not available]
  // {
    // // Sources: https://www.mybranch.co.in/coworking-space-in-ludhiana-feroz-gandhi-market , https://www.qdesq.com/brand/my-branch/gurdev-nagar-ludhiana-ldn006 , https://www.qdesq.com/brand/my-branch/ferozpur-road-ludhiana-ldn001 , https://coworkingers.com/listing/mybranch-services-pvt-ltd-2/ , https://gofloaters.com/office-space/gooffice-40328-4-seater-private-cabin-sandhu-tower-ludhiana/ , https://gofloaters.com/office-space/gooffice-40329-dedicated-desks-sandhu-tower-ludhiana/ , https://gofloaters.com/office-space/gooffice-40326-4-seater-private-cabin-feroz-gandhi-market-ludhiana/ , https://gofloaters.com/office-space/gooffice-40327-dedicated-desks-feroz-gandhi-market-ludhiana/
    // id: 1,
    // name: 'MyBranch Coworking Space',
    // area: 'Gurdev Nagar',
    // location: 'Gurdev Nagar, Ludhiana',
    // address: '3rd Floor, Property Number 751/120, Zone-D, Block-26, Firoz Gandhi Market, Ludhiana, Punjab- 141001',
    // phone: null,
    // hours: null,
    // amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Housekeeping', 'Private Cabins'],
    // price: '₹8,000',
    // period: '/ month',
    // priceFormatted: '₹8,000 / month',
    // deskPrice: '₹8,000',
    // cabinPrice: null,
    // priceNote: 'Per desk, Qdesq listing',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // Sources: https://www.qdesq.com/brand/coworks-by-stm/mall-enclave-ludhiana-ldn009
    id: 2,
    name: 'Coworks BY STM',
    area: 'Mall Enclave',
    location: 'Mall Enclave, Ludhiana',
    address: 'Near Carnival Complex, Mall Enclave, Ludhiana, Punjab',
    phone: null,
    hours: '10:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 50,
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/ludhiana/5be7cf08a55b01.webp',
      '/images/ludhiana/8d182e2146ba3b.webp',
      '/images/ludhiana/eb7c05a9dae1bb.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/my-soho/f-block-sbs-nagar-ludhiana-ldn007
    id: 3,
    name: 'My Soho',
    area: 'F-Block SBS Nagar',
    location: 'F-Block SBS Nagar, Ludhiana',
    address: 'Near F Block, F-Block SBS Nagar, Ludhiana, Punjab',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 70,
    price: '₹8,500',
    period: '/ month',
    priceFormatted: '₹8,500 / month',
    deskPrice: '₹8,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/ludhiana/8a67a245a2871b.webp',
      '/images/ludhiana/bb611de7bc0935.webp',
      '/images/ludhiana/1f2a6af6bdd252.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/my-soho/bhai-randhir-singh-nagar-ludhiana-ldn008
    id: 4,
    name: 'My Soho',
    area: 'Bhai Randhir Singh Nagar',
    location: 'Bhai Randhir Singh Nagar, Ludhiana',
    address: 'Near Downtown, Bhai Randhir Singh Nagar, Ludhiana, Punjab',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 54,
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/ludhiana/699f39018508b0.webp',
      '/images/ludhiana/4bd319dd0e6911.webp',
      '/images/ludhiana/c08146047c5fd5.webp'
    ]
  }
];

export default ludhianaSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const ludhianaNeighborhoods = Object.entries(
  ludhianaSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const ludhianaOfficeCards = ludhianaSpaces.slice(0, 8);
export const moreLudhianaOfficeCards = ludhianaSpaces.slice(8);

export const ludhianaAreas = ludhianaNeighborhoods;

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
// Ludhiana Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allLudhianaOfficeCards = ludhianaSpaces;

export const getLudhianaOfficeCardById = (id) => findOfficeBySlug(allLudhianaOfficeCards, id, "ludhiana");
export const getLudhianaOfficeSlug = (space) => officePath(allLudhianaOfficeCards, space, "ludhiana");

// ============================================================================
// Top Coworking Locations in Ludhiana — one tile per area, using a photo from a space in that area
// ============================================================================
export const topLudhianaCoworkingLocations = ludhianaNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: ludhianaSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
