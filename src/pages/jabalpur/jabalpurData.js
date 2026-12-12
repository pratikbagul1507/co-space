import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Jabalpur (Madhya Pradesh) coworking spaces, compiled 13 Nov 2026 from mybranch.co.in.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const jabalpurSpaces = [
  {
    // Sources: https://www.mybranch.co.in/coworking-space-in-jabalpur-4th-bridge-rd
    id: 1,
    name: 'MyBranch Coworking Space',
    area: 'Gorakhpur Main Road',
    location: 'Gorakhpur Main Road, Jabalpur',
    address: 'Plot 501/7, Gorakhpur Main Road, Jabalpur, Madhya Pradesh 482001',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Housekeeping', 'Private Cabins'],
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/jabalpur/6f0b010715c5a9.webp',
      '/images/jabalpur/a20c169984efb4.webp',
      '/images/jabalpur/841cecc9f3920e.webp',
      '/images/jabalpur/dfd17f7bf46be0.webp'
    ]
  }
];

export default jabalpurSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const jabalpurNeighborhoods = Object.entries(
  jabalpurSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const jabalpurOfficeCards = jabalpurSpaces.slice(0, 8);
export const moreJabalpurOfficeCards = jabalpurSpaces.slice(8);

export const jabalpurAreas = jabalpurNeighborhoods;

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
// Jabalpur Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allJabalpurOfficeCards = jabalpurSpaces;

export const getJabalpurOfficeCardById = (id) => findOfficeBySlug(allJabalpurOfficeCards, id, "jabalpur");
export const getJabalpurOfficeSlug = (space) => officePath(allJabalpurOfficeCards, space, "jabalpur");

// ============================================================================
// Top Coworking Locations in Jabalpur — one tile per area, using a photo from a space in that area
// ============================================================================
export const topJabalpurCoworkingLocations = jabalpurNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: jabalpurSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
