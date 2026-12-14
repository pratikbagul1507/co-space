import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Mangaluru (Karnataka) coworking spaces, compiled 13 Nov 2026 from mybranch.co.in, gofloaters.com, qdesq.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// Excluded:
//  - COWOZO (company office or outside the city)
//  - Novigo Solutions Pvt. Ltd (company office or outside the city)
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const mangaluruMangaloreSpaces = [
  // [hidden: photos not available]
  // {
    // // Sources: https://www.mybranch.co.in/coworking-space-in-mangaluru-inland-ornate , https://gofloaters.com/office-space/gooffice-40376-4-seater-private-cabin-inland-ornate-mangaluru/ , https://gofloaters.com/office-space/gooffice-40377-dedicated-desks-inland-ornate-mangaluru/
    // id: 1,
    // name: 'MyBranch Coworking Space',
    // area: 'Inland Ornate',
    // location: 'Inland Ornate, Mangaluru',
    // address: 'Shop No 204, Door No 13-12-1395/33, Inland Ornate Building, 2nd Floor, Navabharath Circle, Mangalore-575003',
    // phone: null,
    // hours: null,
    // amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Housekeeping', 'Private Cabins'],
    // price: '₹9,000',
    // period: '/ month',
    // priceFormatted: '₹9,000 / month',
    // deskPrice: '₹9,000',
    // cabinPrice: null,
    // priceNote: 'Per desk, GoFloaters listing',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // Sources: https://www.qdesq.com/brand/wrkwrk-mindspace/yeyyadi-managalore-man010
    id: 2,
    name: 'Wrkwrk Mindspace',
    area: 'Yeyyadi',
    location: 'Yeyyadi, Mangaluru',
    address: 'Near Citadel Mindspace, Yeyyadi, Mangaluru, Karnataka',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 50,
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    deskPrice: '₹7,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mangaluru-mangalore/1ee9728deb3c39.webp',
      '/images/mangaluru-mangalore/6881bda3cb0412.webp',
      '/images/mangaluru-mangalore/67c60245a86bac.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/fine-acers/bejai-mangalore-mnr006
    id: 3,
    name: 'Fine Acers',
    area: 'Bejai',
    location: 'Bejai, Mangaluru',
    address: 'Near Blueberry Enclave, Bejai, Mangaluru, Karnataka',
    phone: null,
    hours: '9:00 AM – 7:00 PM, Mon–Sun',
    amenities: ['Meeting Rooms', 'Lounge', 'High Speed WiFi', 'Air Conditioning', 'Mail Handling'],
    capacity: 4,
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mangaluru-mangalore/cf3bb1de785b08.webp',
      '/images/mangaluru-mangalore/a061d71fd89571.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/mikro-grafeio/mallikatte-mangaluru-man012
    id: 4,
    name: 'Mikro Grafeio',
    area: 'Mallikatte',
    location: 'Mallikatte, Mangaluru',
    address: 'Near Inland Business Park, Mallikatte, Mangaluru, Karnataka',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 50,
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/mangaluru-mangalore/4d750da21b609e.webp',
      '/images/mangaluru-mangalore/dd25f2304da0fb.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/vertexone-managed-workspace/ballalbagh-mangaluru-man007
    id: 5,
    name: 'VertexOne Managed Workspace',
    area: 'Ballalbagh',
    location: 'Ballalbagh, Mangaluru',
    address: 'Near Gateway Building, Ballalbagh, Mangaluru, Karnataka',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Mail Handling', 'Air Conditioning'],
    capacity: 24,
    price: '₹6,600',
    period: '/ month',
    priceFormatted: '₹6,600 / month',
    deskPrice: '₹6,600',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mangaluru-mangalore/f25130f15c89bd.webp',
      '/images/mangaluru-mangalore/945ec99919cf96.webp',
      '/images/mangaluru-mangalore/bcc696f9018164.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/workbench-workspace/balmatta-mangalore-mnr007
    id: 6,
    name: 'Workbench Workspace',
    area: 'Balmatta',
    location: 'Balmatta, Mangaluru',
    address: 'Near Milestone 25, Balmatta, Mangaluru, Karnataka',
    phone: null,
    hours: null,
    amenities: ['Meeting Rooms', 'Lounge', 'High Speed WiFi', 'Air Conditioning', 'Mail Handling'],
    capacity: 78,
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mangaluru-mangalore/0ce68e619ca123.webp',
      '/images/mangaluru-mangalore/751d47496fdfe1.webp',
      '/images/mangaluru-mangalore/fc75818e31f8be.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/cowozo/m-g-road-mangalore-mnr002
    id: 7,
    name: 'cowozo',
    area: 'M. G. Road',
    location: 'M. G. Road, Mangaluru',
    address: 'Near Motoventure, M. G. Road, Mangaluru, Karnataka',
    phone: null,
    hours: '10:00 AM – 6:00 PM, Mon–Sat',
    amenities: ['Air Conditioning', 'High Speed WiFi'],
    price: '₹5,600',
    period: '/ month',
    priceFormatted: '₹5,600 / month',
    deskPrice: '₹5,600',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mangaluru-mangalore/4e84c1986ec7dc.webp',
      '/images/mangaluru-mangalore/2e98ed85baa59f.webp',
      '/images/mangaluru-mangalore/8290b8ce44d46a.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-9602-open-desks-mg-road-mangaluru/
    id: 8,
    name: 'VertexOne Managed Workspace',
    area: 'MG Road',
    location: 'MG Road, Mangaluru',
    address: 'MG Road, Mangaluru, Karnataka',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹6,700',
    period: '/ month',
    priceFormatted: '₹6,700 / month',
    deskPrice: '₹6,700',
    cabinPrice: null,
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/mangaluru-mangalore/f078207ccf2338.webp',
      '/images/mangaluru-mangalore/92b9a19b3970df.webp'
    ]
  }
];

export default mangaluruMangaloreSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const mangaluruMangaloreNeighborhoods = Object.entries(
  mangaluruMangaloreSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const mangaluruMangaloreOfficeCards = mangaluruMangaloreSpaces.slice(0, 8);
export const moreMangaluruMangaloreOfficeCards = mangaluruMangaloreSpaces.slice(8);

export const mangaluruMangaloreAreas = mangaluruMangaloreNeighborhoods;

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
// Mangaluru Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allMangaluruMangaloreOfficeCards = mangaluruMangaloreSpaces;

export const getMangaluruMangaloreOfficeCardById = (id) => findOfficeBySlug(allMangaluruMangaloreOfficeCards, id, "mangaluru-mangalore");
export const getMangaluruMangaloreOfficeSlug = (space) => officePath(allMangaluruMangaloreOfficeCards, space, "mangaluru-mangalore");

// ============================================================================
// Top Coworking Locations in Mangaluru — one tile per area, using a photo from a space in that area
// ============================================================================
export const topMangaluruMangaloreCoworkingLocations = mangaluruMangaloreNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: mangaluruMangaloreSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
