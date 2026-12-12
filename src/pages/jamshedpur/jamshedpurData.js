import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Jamshedpur (Jharkhand) coworking spaces, compiled 13 Nov 2026 from mybranch.co.in, gofloaters.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const jamshedpurSpaces = [
  {
    // Sources: https://www.mybranch.co.in/coworking-space-in-jamshedpur-bistupur
    id: 1,
    name: 'MyBranch Coworking Space',
    area: 'Bistupur',
    location: 'Bistupur, Jamshedpur',
    address: '1st Floor, opp. Ram Mandir, Main Road, Bistupur, Jamshedpur, Jharkhand 831001',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Housekeeping', 'Private Cabins'],
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    deskPrice: '₹7,000',
    cabinPrice: null,
    priceNote: 'Per desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/jamshedpur/9e76ea6e604fad.webp',
      '/images/jamshedpur/8c83fe65722b5f.webp',
      '/images/jamshedpur/56efdd562e464c.webp',
      '/images/jamshedpur/2eaf6ef0713a24.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-29001-open-desks-bistupur-jamshedpur/
    id: 2,
    name: 'Magic Touch Coworking Space',
    area: 'Bistupur',
    location: 'Bistupur, Jamshedpur',
    address: 'Bistupur, Jamshedpur, Jharkhand',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    deskPrice: '₹5,999',
    cabinPrice: null,
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/jamshedpur/292232aca9d6ac.webp',
      '/images/jamshedpur/947383b6f687c5.webp',
      '/images/jamshedpur/fc8e509aa36901.webp'
    ]
  }
];

export default jamshedpurSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const jamshedpurNeighborhoods = Object.entries(
  jamshedpurSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const jamshedpurOfficeCards = jamshedpurSpaces.slice(0, 8);
export const moreJamshedpurOfficeCards = jamshedpurSpaces.slice(8);

export const jamshedpurAreas = jamshedpurNeighborhoods;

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
// Jamshedpur Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allJamshedpurOfficeCards = jamshedpurSpaces;

export const getJamshedpurOfficeCardById = (id) => findOfficeBySlug(allJamshedpurOfficeCards, id, "jamshedpur");
export const getJamshedpurOfficeSlug = (space) => officePath(allJamshedpurOfficeCards, space, "jamshedpur");

// ============================================================================
// Top Coworking Locations in Jamshedpur — one tile per area, using a photo from a space in that area
// ============================================================================
export const topJamshedpurCoworkingLocations = jamshedpurNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: jamshedpurSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
