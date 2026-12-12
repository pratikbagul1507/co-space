import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Gwalior (Madhya Pradesh) coworking spaces, compiled 13 Nov 2026 from qdesq.com, mybranch.co.in.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const gwaliorSpaces = [
  {
    // Sources: https://www.qdesq.com/brand/grab-space/kampoo-gwalior-gwa005
    id: 1,
    name: 'MileStone CoWorking',
    area: 'Kampoo',
    location: 'Kampoo, Gwalior',
    address: 'Near Keshar Tower, Kampoo, Gwalior, Madhya Pradesh',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 120,
    price: '₹4,000',
    period: '/ month',
    priceFormatted: '₹4,000 / month',
    deskPrice: '₹4,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/gwalior/e2a137ef6b4297.webp',
      '/images/gwalior/c89ee8eaba1ed5.webp',
      '/images/gwalior/d5d300fd147dcb.webp',
      '/images/gwalior/1c77ba3b3cdf85.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/my-branch/patel-nagar-gwalior-gwa004 , https://www.mybranch.co.in/coworking-space-in-gwalior-city-center
    id: 2,
    name: 'MyBranch Coworking Space',
    area: 'City Center',
    location: 'City Center, Gwalior',
    address: '2nd Floor, Bansi Plaza, H. No. 15 & 16, opp. Kwality, City Center, Patel Nagar, Gwalior, Madhya Pradesh 474011',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    capacity: 50,
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/gwalior/2b5f650f76c535.webp',
      '/images/gwalior/416eb4603d942f.webp',
      '/images/gwalior/81ef3868e60274.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/grabspace/tulsi-vihar-colony-gwalior-gwa002
    id: 3,
    name: 'GrabSpace',
    area: 'Tulsi Vihar Colony',
    location: 'Tulsi Vihar Colony, Gwalior',
    address: 'Near Rolex Square Tower, Tulsi Vihar Colony, Gwalior, Madhya Pradesh',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Mail Handling', 'Lounge', 'Meeting Rooms', 'Tea/Coffee'],
    capacity: 140,
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/gwalior/d53da473fe0bf5.webp',
      '/images/gwalior/56bb4b80dc37da.webp',
      '/images/gwalior/e1bd792ee91a56.webp',
      '/images/gwalior/a7458ec422ebc9.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/sorted-square/panchwati-vastra-nagar-gwalior-gwa001
    id: 4,
    name: 'Sorted Square',
    area: 'Panchwati Vastra Nagar',
    location: 'Panchwati Vastra Nagar, Gwalior',
    address: 'Near Central Bank, Panchwati Vastra Nagar, Gwalior, Madhya Pradesh',
    phone: null,
    hours: '9:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Meeting Rooms'],
    capacity: 55,
    price: '₹4,500',
    period: '/ month',
    priceFormatted: '₹4,500 / month',
    deskPrice: '₹4,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/gwalior/7198c3c72ab5b6.webp',
      '/images/gwalior/2473d9274b5fac.webp',
      '/images/gwalior/9520f9ee9326ea.webp',
      '/images/gwalior/9c3c7d8e5c41ea.webp'
    ]
  }
];

export default gwaliorSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const gwaliorNeighborhoods = Object.entries(
  gwaliorSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const gwaliorOfficeCards = gwaliorSpaces.slice(0, 8);
export const moreGwaliorOfficeCards = gwaliorSpaces.slice(8);

export const gwaliorAreas = gwaliorNeighborhoods;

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
// Gwalior Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allGwaliorOfficeCards = gwaliorSpaces;

export const getGwaliorOfficeCardById = (id) => findOfficeBySlug(allGwaliorOfficeCards, id, "gwalior");
export const getGwaliorOfficeSlug = (space) => officePath(allGwaliorOfficeCards, space, "gwalior");

// ============================================================================
// Top Coworking Locations in Gwalior — one tile per area, using a photo from a space in that area
// ============================================================================
export const topGwaliorCoworkingLocations = gwaliorNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: gwaliorSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
