import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Gangtok (Sikkim) coworking spaces, compiled 13 Nov 2026 from sanctorum.work, qdesq.com, mybranch.co.in.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const gangtokSpaces = [
  {
    // Sources: https://sanctorum.work/ , https://www.qdesq.com/brand/sanctorum-coworking/arithang-gangtok-gan002
    id: 1,
    name: 'Sanctorum Coworking',
    area: 'Development Area',
    location: 'Development Area, Gangtok',
    address: '3rd Floor, Sawan Gurung Building, Jeewan Theeng Marg, Development Area, Gangtok, Sikkim 737101',
    phone: null,
    hours: '10:00 AM – 6:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Tea/Coffee', 'Lounge', 'Printer', 'Storage'],
    capacity: 10,
    price: '₹5,310',
    period: '/ month',
    priceFormatted: '₹5,310 / month',
    deskPrice: '₹5,310',
    cabinPrice: null,
    priceNote: 'Common desk incl. GST, operator website (dedicated desk ₹7,080)',
    ctaText: 'Get Quote',
    website: 'https://sanctorum.work/',
    images: [
      '/images/gangtok/500f4cac4cc2e2.webp',
      '/images/gangtok/9e8a52c80cda56.webp',
      '/images/gangtok/59188c10506b95.webp',
      '/images/gangtok/d5d95c43da939e.webp'
    ]
  },
  {
    // Sources: https://www.mybranch.co.in/coworking-space-in-gangtok-deorali-bazar
    id: 2,
    name: 'MyBranch Coworking Space',
    area: 'Deorali Bazar',
    location: 'Deorali Bazar, Gangtok',
    address: '1st Floor, Mohora Commercial, opp. Deorali Bazar, near Butterfly Bridge, Gangtok, Sikkim 737101',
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
      '/images/gangtok/65d072b2314da3.webp',
      '/images/gangtok/634cf953b604c8.webp',
      '/images/gangtok/d123e7b2411153.webp',
      '/images/gangtok/c964f817d4e8c4.webp'
    ]
  }
];

export default gangtokSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const gangtokNeighborhoods = Object.entries(
  gangtokSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const gangtokOfficeCards = gangtokSpaces.slice(0, 8);
export const moreGangtokOfficeCards = gangtokSpaces.slice(8);

export const gangtokAreas = gangtokNeighborhoods;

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
// Gangtok Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allGangtokOfficeCards = gangtokSpaces;

export const getGangtokOfficeCardById = (id) => findOfficeBySlug(allGangtokOfficeCards, id, "gangtok");
export const getGangtokOfficeSlug = (space) => officePath(allGangtokOfficeCards, space, "gangtok");

// ============================================================================
// Top Coworking Locations in Gangtok — one tile per area, using a photo from a space in that area
// ============================================================================
export const topGangtokCoworkingLocations = gangtokNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: gangtokSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
