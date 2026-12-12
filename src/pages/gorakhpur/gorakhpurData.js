import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Gorakhpur (Uttar Pradesh) coworking spaces, compiled 13 Nov 2026 from qdesq.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const gorakhpurSpaces = [
  {
    // Sources: https://www.qdesq.com/brand/startup-cafe/miyan-baza-gorakhpur-gor001
    id: 1,
    name: 'StartUp Cafe',
    area: 'Miyan Bazar',
    location: 'Miyan Bazar, Gorakhpur',
    address: 'Opposite Central Bank of India, Miyan Bazar, Gorakhpur, Uttar Pradesh',
    phone: null,
    hours: '9:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Meeting Rooms'],
    capacity: 5,
    price: '₹7,700',
    period: '/ month',
    priceFormatted: '₹7,700 / month',
    deskPrice: '₹7,700',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/gorakhpur/8612141f250d3d.webp',
      '/images/gorakhpur/5ef04342c27139.webp',
      '/images/gorakhpur/c99a94493058b2.webp',
      '/images/gorakhpur/588e97b7d6ba2a.webp'
    ]
  }
];

export default gorakhpurSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const gorakhpurNeighborhoods = Object.entries(
  gorakhpurSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const gorakhpurOfficeCards = gorakhpurSpaces.slice(0, 8);
export const moreGorakhpurOfficeCards = gorakhpurSpaces.slice(8);

export const gorakhpurAreas = gorakhpurNeighborhoods;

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
// Gorakhpur Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allGorakhpurOfficeCards = gorakhpurSpaces;

export const getGorakhpurOfficeCardById = (id) => findOfficeBySlug(allGorakhpurOfficeCards, id, "gorakhpur");
export const getGorakhpurOfficeSlug = (space) => officePath(allGorakhpurOfficeCards, space, "gorakhpur");

// ============================================================================
// Top Coworking Locations in Gorakhpur — one tile per area, using a photo from a space in that area
// ============================================================================
export const topGorakhpurCoworkingLocations = gorakhpurNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: gorakhpurSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
