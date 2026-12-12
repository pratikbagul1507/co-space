import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Hubballi-Dharwad (Karnataka) coworking spaces, compiled 13 Nov 2026 from qdesq.com, mybranch.co.in.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const hubballiDharwadSpaces = [
  {
    // Sources: https://www.qdesq.com/brand/the-cowork-spaces/vidya-nagar-hubli-hub002
    id: 1,
    name: 'The Cowork Spaces',
    area: 'Deshpande Nagar',
    location: 'Deshpande Nagar, Hubballi-Dharwad',
    address: 'Kalkurghi Building, Deshpande Nagar, Hubballi, Karnataka',
    phone: null,
    hours: '9:00 AM – 6:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/hubballi-dharwad/12829756b1f5f1.webp',
      '/images/hubballi-dharwad/0b1bbe8447340e.webp',
      '/images/hubballi-dharwad/9e7cad16f8485a.webp',
      '/images/hubballi-dharwad/57cb72c4e04df3.webp'
    ]
  },
  {
    // Sources: https://www.mybranch.co.in/coworking-space-in-hubballi-gokul-road
    id: 2,
    name: 'MyBranch Coworking Space',
    area: 'Gokul Road',
    location: 'Gokul Road, Hubballi-Dharwad',
    address: '2nd Floor, Survey No 613A, Gowrish Arjun Vihar, Plot No 13, Gokul Road, beside SBI Bank, Hubballi, Karnataka 580030',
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
      '/images/hubballi-dharwad/1e4f11b6fa9d9d.webp',
      '/images/hubballi-dharwad/b855f7bafe274d.webp',
      '/images/hubballi-dharwad/be2b6877f9798a.webp',
      '/images/hubballi-dharwad/c7d336d4678cda.webp'
    ]
  }
];

export default hubballiDharwadSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const hubballiDharwadNeighborhoods = Object.entries(
  hubballiDharwadSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const hubballiDharwadOfficeCards = hubballiDharwadSpaces.slice(0, 8);
export const moreHubballiDharwadOfficeCards = hubballiDharwadSpaces.slice(8);

export const hubballiDharwadAreas = hubballiDharwadNeighborhoods;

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
// Hubballi-Dharwad Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allHubballiDharwadOfficeCards = hubballiDharwadSpaces;

export const getHubballiDharwadOfficeCardById = (id) => findOfficeBySlug(allHubballiDharwadOfficeCards, id, "hubballi-dharwad");
export const getHubballiDharwadOfficeSlug = (space) => officePath(allHubballiDharwadOfficeCards, space, "hubballi-dharwad");

// ============================================================================
// Top Coworking Locations in Hubballi-Dharwad — one tile per area, using a photo from a space in that area
// ============================================================================
export const topHubballiDharwadCoworkingLocations = hubballiDharwadNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: hubballiDharwadSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
