import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Kozhikode (Kerala) coworking spaces, compiled 13 Nov 2026 from qdesq.com, gofloaters.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const kozhikodeCalicutSpaces = [
  {
    // Sources: https://www.qdesq.com/brand/mikro-grafeio/polpaya-mana-kozhikode-khk013
    id: 1,
    name: 'Mikro Grafeio',
    area: 'Polpaya Mana',
    location: 'Polpaya Mana, Kozhikode',
    address: 'Near Puthoor Arcade, Polpaya Mana, Kozhikode, Kerala',
    phone: null,
    hours: '9:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 240,
    price: '₹4,500',
    period: '/ month',
    priceFormatted: '₹4,500 / month',
    deskPrice: '₹4,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kozhikode-calicut/d735a7af4f2608.webp',
      '/images/kozhikode-calicut/e553fe97b9e27e.webp',
      '/images/kozhikode-calicut/1e4830b8bc5778.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/my-work/vandipetta-kozhikode-khk011
    id: 2,
    name: 'MY Work',
    area: 'Vandipetta',
    location: 'Vandipetta, Kozhikode',
    address: 'Near KANNANKANDY MANSION, Vandipetta, Kozhikode, Kerala',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning', 'Lounge'],
    capacity: 150,
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    deskPrice: '₹5,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kozhikode-calicut/42124f49f3cdaf.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/kaizen-coworks/kuttichira-kozhikode-khk007 , https://gofloaters.com/office-space/gooffice-9608-open-desks-kuttichira-calicut/
    id: 3,
    name: 'Kaizen Coworks',
    area: 'Kuttichira',
    location: 'Kuttichira, Kozhikode',
    address: 'Near Edele Hotel, Kuttichira, Kozhikode, Kerala',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['Mail Handling', 'High Speed WiFi', 'Air Conditioning', 'Lounge'],
    capacity: 94,
    price: '₹4,500',
    period: '/ month',
    priceFormatted: '₹4,500 / month',
    deskPrice: '₹4,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kozhikode-calicut/794f49ada1a952.webp',
      '/images/kozhikode-calicut/85eb2be4e3d51c.webp',
      '/images/kozhikode-calicut/0a4a86737a7d2c.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/hymod-workspace/pushpa-junction-kozhikode-khk009
    id: 4,
    name: 'Hymod Workspace',
    area: 'Pushpa Junction',
    location: 'Pushpa Junction, Kozhikode',
    address: 'Near Hydaker, Pushpa Junction, Kozhikode, Kerala',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    capacity: 50,
    price: '₹6,600',
    period: '/ month',
    priceFormatted: '₹6,600 / month',
    deskPrice: '₹6,600',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kozhikode-calicut/0e6230309854b5.webp',
      '/images/kozhikode-calicut/0f4af2027183c6.webp',
      '/images/kozhikode-calicut/dcca2ec86c27c0.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/wee-spaces/vikas-nagar-housing-colony-kozhikode-khk001
    id: 5,
    name: 'Wee Spaces',
    area: 'Vikas Nagar Housing Colony',
    location: 'Vikas Nagar Housing Colony, Kozhikode',
    address: 'Near St. Paul\'s Church, Vikas Nagar Housing Colony, Kozhikode, Kerala',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi'],
    price: '₹3,500',
    period: '/ month',
    priceFormatted: '₹3,500 / month',
    deskPrice: '₹3,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kozhikode-calicut/b4bc231d12d03b.webp',
      '/images/kozhikode-calicut/31418aee80b476.webp',
      '/images/kozhikode-calicut/03e099c126c2d7.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/kohspace/nadakkave-kozhikode-khk010
    id: 6,
    name: 'KohSpace',
    area: 'Nadakkave',
    location: 'Nadakkave, Kozhikode',
    address: 'Near K.S.H.B Complex, Nadakkave, Kozhikode, Kerala',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    capacity: 40,
    price: '₹4,000',
    period: '/ month',
    priceFormatted: '₹4,000 / month',
    deskPrice: '₹4,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kozhikode-calicut/630dba372eb929.webp',
      '/images/kozhikode-calicut/c16e5de5a1c846.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/spaze-one/west-hill-calicut-cal002
    id: 7,
    name: 'Spaze One',
    area: 'West Hill',
    location: 'West Hill, Kozhikode',
    address: 'Near Bridgeway Motors Building, West Hill, Kozhikode, Kerala',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 180,
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kozhikode-calicut/f88524ad71ddeb.webp',
      '/images/kozhikode-calicut/ae7f5f00dee237.webp',
      '/images/kozhikode-calicut/2f9e33087d06c5.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/kaizen-coworks/west-hill-kozhikode-khk014
    id: 8,
    name: 'Kaizen Coworks',
    area: 'West Hill',
    location: 'West Hill, Kozhikode',
    address: 'Near KRS building, West Hill, Kozhikode, Kerala',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 80,
    price: '₹4,150',
    period: '/ month',
    priceFormatted: '₹4,150 / month',
    deskPrice: '₹4,150',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kozhikode-calicut/477f6bec798257.webp',
      '/images/kozhikode-calicut/94e0020e110898.webp',
      '/images/kozhikode-calicut/65924814eb2d41.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-9601-open-desks-pantheeramkavu-calicut/
    id: 9,
    name: 'Sandbox Workspaces',
    area: 'Pantheeramkavu',
    location: 'Pantheeramkavu, Kozhikode',
    address: 'Pantheeramkavu, Kozhikode, Kerala',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: null,
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kozhikode-calicut/da2b3a3ac7541c.webp',
      '/images/kozhikode-calicut/2cd7f9386cf9be.webp',
      '/images/kozhikode-calicut/cc289da8c093c4.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-9605-open-desks-tazhekkod-calicut/
    id: 10,
    name: 'D Space',
    area: 'Tazhekkod',
    location: 'Tazhekkod, Kozhikode',
    address: 'Tazhekkod, Kozhikode, Kerala',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    deskPrice: '₹5,000',
    cabinPrice: null,
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/kozhikode-calicut/a374e38d3814ed.webp',
      '/images/kozhikode-calicut/71e0a03a07e872.webp',
      '/images/kozhikode-calicut/8321973f89fc3e.webp'
    ]
  }
];

export default kozhikodeCalicutSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const kozhikodeCalicutNeighborhoods = Object.entries(
  kozhikodeCalicutSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const kozhikodeCalicutOfficeCards = kozhikodeCalicutSpaces.slice(0, 8);
export const moreKozhikodeCalicutOfficeCards = kozhikodeCalicutSpaces.slice(8);

export const kozhikodeCalicutAreas = kozhikodeCalicutNeighborhoods;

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
// Kozhikode Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allKozhikodeCalicutOfficeCards = kozhikodeCalicutSpaces;

export const getKozhikodeCalicutOfficeCardById = (id) => findOfficeBySlug(allKozhikodeCalicutOfficeCards, id, "kozhikode-calicut");
export const getKozhikodeCalicutOfficeSlug = (space) => officePath(allKozhikodeCalicutOfficeCards, space, "kozhikode-calicut");

// ============================================================================
// Top Coworking Locations in Kozhikode — one tile per area, using a photo from a space in that area
// ============================================================================
export const topKozhikodeCalicutCoworkingLocations = kozhikodeCalicutNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: kozhikodeCalicutSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
