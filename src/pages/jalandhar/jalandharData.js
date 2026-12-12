import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Jalandhar (Punjab) coworking spaces, compiled 13 Nov 2026 from mybranch.co.in, qdesq.com, coworkingers.com, gofloaters.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const jalandharSpaces = [
  {
    // Sources: https://www.mybranch.co.in/coworking-space-in-jalandhar-puda-complex
    id: 1,
    name: 'MyBranch Coworking Space',
    area: 'PUDA Complex',
    location: 'PUDA Complex, Jalandhar',
    address: '3rd Floor, SCO 37, Ladowali Road, PUDA Complex, Mohyal Nagar, Jalandhar, Punjab 144001',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Housekeeping', 'Private Cabins'],
    price: '₹8,500',
    period: '/ month',
    priceFormatted: '₹8,500 / month',
    deskPrice: '₹8,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/jalandhar/1ca4471a38552c.webp',
      '/images/jalandhar/50d84c9786b43f.webp',
      '/images/jalandhar/8d9742075e4634.webp',
      '/images/jalandhar/a531009b8d42f6.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/square-coworking/moti-nagar-jalandhar-jal001
    id: 2,
    name: 'Square Coworking',
    area: 'Moti Nagar',
    location: 'Moti Nagar, Jalandhar',
    address: 'Opposite Sarita Medico, Moti Nagar, Jalandhar, Punjab',
    phone: null,
    hours: '9:00 AM – 6:00 PM, Mon–Fri',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    capacity: 40,
    price: '₹7,500',
    period: '/ month',
    priceFormatted: '₹7,500 / month',
    deskPrice: '₹7,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/jalandhar/de3edc07dabdfd.webp',
      '/images/jalandhar/fc07f9680a08cd.webp',
      '/images/jalandhar/8a630eaa3e84d9.webp',
      '/images/jalandhar/4b2029a60e28de.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/mysoho/ , https://gofloaters.com/office-space/gooffice-9402-6-seater-private-cabin-urban-estate-jalandhar/
    id: 3,
    name: 'MySoho Coworking',
    area: 'Urban Estate',
    location: 'Urban Estate, Jalandhar',
    address: 'Urban Estate Phase 2 Road, Phase 2, Urban Estate, Jalandhar, Punjab 144022, India',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Lounge', 'Pantry', 'Car / Bike Parking', 'Printer'],
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    deskPrice: '₹5,500',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/jalandhar/3de0f0cf50e553.webp',
      '/images/jalandhar/3f0b40be385207.webp',
      '/images/jalandhar/226f69ba1eb3a5.webp',
      '/images/jalandhar/12b7ba2dfc706b.webp'
    ]
  }
];

export default jalandharSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const jalandharNeighborhoods = Object.entries(
  jalandharSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const jalandharOfficeCards = jalandharSpaces.slice(0, 8);
export const moreJalandharOfficeCards = jalandharSpaces.slice(8);

export const jalandharAreas = jalandharNeighborhoods;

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
// Jalandhar Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allJalandharOfficeCards = jalandharSpaces;

export const getJalandharOfficeCardById = (id) => findOfficeBySlug(allJalandharOfficeCards, id, "jalandhar");
export const getJalandharOfficeSlug = (space) => officePath(allJalandharOfficeCards, space, "jalandhar");

// ============================================================================
// Top Coworking Locations in Jalandhar — one tile per area, using a photo from a space in that area
// ============================================================================
export const topJalandharCoworkingLocations = jalandharNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: jalandharSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
