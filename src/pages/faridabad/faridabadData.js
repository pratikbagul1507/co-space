import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Faridabad (Haryana) coworking spaces, compiled 13 Nov 2026 from qdesq.com, coworkingers.com, gofloaters.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// Excluded:
//  - Impresario (Sector 12): photos show a restaurant, not an office
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const faridabadSpaces = [
  {
    // Sources: https://www.qdesq.com/brand/work-coworking/mathura-road-faridabad-fbd020 , https://coworkingers.com/india/haryana/faridabad/buzz/
    id: 1,
    name: '&work Coworking',
    area: 'Mathura Road',
    location: 'Mathura Road, Faridabad',
    address: 'CROWN INTERIORZ MALL, R-1, THIRD FLOOR, Mathura Rd, Faridabad, Haryana 121003',
    phone: null,
    hours: '10:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'Air Conditioning', 'High Speed WiFi', 'Lounge', 'Housekeeping', 'Tea/Coffee', 'Pantry', 'Car / Bike Parking', 'Storage', 'Printer'],
    capacity: 40,
    price: '₹8,000',
    period: '/ month',
    priceFormatted: '₹8,000 / month',
    deskPrice: '₹8,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/faridabad/c5328dcfca6a5f.webp',
      '/images/faridabad/b9e85ea60fa361.webp',
      '/images/faridabad/51955645eac7e3.webp',
      '/images/faridabad/ad4795460a2322.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/lnt-co-working/sector-16-faridabad-fbd023
    id: 2,
    name: 'LNT Co-Working',
    area: 'Sector 16',
    location: 'Sector 16, Faridabad',
    address: 'Near Phase II, Sector 16, Faridabad, Haryana',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 40,
    price: '₹3,500',
    period: '/ month',
    priceFormatted: '₹3,500 / month',
    deskPrice: '₹3,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/faridabad/ce45ebb1207ffd.webp',
      '/images/faridabad/f814c199916433.webp',
      '/images/faridabad/49c9e2d3ad9b1f.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/business-pluss/sector-20b-faridabad-fbd012
    id: 3,
    name: 'Business Pluss',
    area: 'Sector 20B',
    location: 'Sector 20B, Faridabad',
    address: 'Near Parsvnath Mall, Sector 20B, Faridabad, Haryana',
    phone: null,
    hours: '8:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['Air Conditioning', 'High Speed WiFi'],
    capacity: 214,
    price: '₹7,500',
    period: '/ month',
    priceFormatted: '₹7,500 / month',
    deskPrice: '₹7,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/faridabad/4b27917cd5757c.webp',
      '/images/faridabad/57da19b1cd5ee5.webp',
      '/images/faridabad/02f517be5f933d.webp',
      '/images/faridabad/7b672c38305310.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/work-space/mathura-road-faridabad-fbd002
    id: 4,
    name: '&work Space',
    area: 'Mathura Road',
    location: 'Mathura Road, Faridabad',
    address: 'Near PVR Cinemas, Mathura Road, Faridabad, Haryana',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sun',
    amenities: ['Air Conditioning', 'Lounge', 'High Speed WiFi', 'Meeting Rooms'],
    capacity: 550,
    price: '₹8,000',
    period: '/ month',
    priceFormatted: '₹8,000 / month',
    deskPrice: '₹8,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/faridabad/64514556788051.webp',
      '/images/faridabad/abf823d800877d.webp',
      '/images/faridabad/4984436f65076a.webp',
      '/images/faridabad/9c49290a71528f.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/dgtlworkspace-co-working/sector-87-faridabad-fbd013
    id: 5,
    name: 'DGTLworkspace Co-working',
    area: 'Sector 87',
    location: 'Sector 87, Faridabad',
    address: 'Near SRS Value Bazaar, Sector 87, Faridabad, Haryana',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['Air Conditioning', 'High Speed WiFi'],
    price: '₹2,750',
    period: '/ month',
    priceFormatted: '₹2,750 / month',
    deskPrice: '₹2,750',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/faridabad/c3205844a326fe.webp',
      '/images/faridabad/61b17d342e8c62.webp',
      '/images/faridabad/e3561f7b8a52ce.webp',
      '/images/faridabad/17363cde7dd54a.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/nansat-coworking-2/sector-10-hbc-faridabad-division-far029
    id: 6,
    name: 'NanSat Coworking - Sector 10',
    area: 'Sector 10',
    location: 'Sector 10, Faridabad',
    address: 'Cobb Showroom, Sector 10 HBC, Faridabad, Haryana',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sun',
    amenities: ['Air Conditioning'],
    capacity: 150,
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    deskPrice: '₹5,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/faridabad/0aa7d4fd551d24.webp',
      '/images/faridabad/5fa3e6fcc562dd.webp',
      '/images/faridabad/99f0572b5adc55.webp',
      '/images/faridabad/5bc45556836624.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/india/haryana/faridabad/nansat-coworking/
    id: 7,
    name: 'NanSat Coworking - Sector 9',
    area: 'Sector 9',
    location: 'Sector 9, Faridabad',
    address: '9-10 Dividing Road, Sector 9, Faridabad, Haryana',
    phone: null,
    hours: null,
    amenities: ['Housekeeping', 'High Speed WiFi', 'Pantry', 'Car / Bike Parking', 'Storage', 'Printer'],
    price: '₹3,750',
    period: '/ month',
    priceFormatted: '₹3,750 / month',
    deskPrice: '₹3,750',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/faridabad/b44aa446f9c6be.webp',
      '/images/faridabad/5864560df120d7.webp',
      '/images/faridabad/0339a38cc381df.webp',
      '/images/faridabad/b65ad47db01983.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/india/haryana/faridabad/ideashacks-co-working/ , https://gofloaters.com/office-space/gooffice-28003-open-desks-sector-31-faridabad/ , https://coworkingers.com/india/haryana/faridabad/ideashacks-coworking-balola/
    id: 8,
    name: 'Ideashacks Coworking',
    area: 'Sector 31',
    location: 'Sector 31, Faridabad',
    address: 'IDEASHACKS CO.WORKING, Mathura Road, Sector 31, Faridabad, Haryana, India',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Housekeeping', 'Tea/Coffee', 'High Speed WiFi', 'Mail Handling', 'Car / Bike Parking', 'Printer', 'Pantry', 'Storage'],
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    deskPrice: '₹7,000',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/faridabad/ce717ac503d38d.webp',
      '/images/faridabad/39556e05ad225a.webp',
      '/images/faridabad/7305a2f82c8b7c.webp',
      '/images/faridabad/4ad4c9e41dfdda.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/india/haryana/faridabad/work-co-working/
    id: 9,
    name: '&work Co-working - Sector 15A',
    area: 'Sector 15A',
    location: 'Sector 15A, Faridabad',
    address: 'Azad Colony, Sector 15A, Faridabad, Haryana',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Housekeeping', 'Tea/Coffee', 'High Speed WiFi', 'Car / Bike Parking', 'Storage', 'Printer'],
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    deskPrice: '₹5,500',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/faridabad/0f75dcd6bf6fc6.webp',
      '/images/faridabad/efc8216354b7eb.webp',
      '/images/faridabad/bafc53cae535a8.webp',
      '/images/faridabad/9af80912f96b8a.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-28008-dedicated-desks-sector-15a-faridabad/
    id: 10,
    name: 'Thryve Coworking',
    area: 'Sector 15A',
    location: 'Sector 15A, Faridabad',
    address: 'Sector 15A, Faridabad, Haryana',
    phone: null,
    hours: null,
    amenities: [],
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: '₹7,000',
    priceNote: 'Per desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/faridabad/b7a995152c2092.webp',
      '/images/faridabad/cf4ff829463968.webp',
      '/images/faridabad/b6f5df39bf7e78.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/india/haryana/faridabad/simpliphi-works/
    id: 11,
    name: 'SimpliPhi Works',
    area: 'Sector 37',
    location: 'Sector 37, Faridabad',
    address: 'Simpliphi Works, near Mother Dairy Booth, Ashoka Enclave Part II, Sector 37, Faridabad, Haryana, India',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Housekeeping', 'Car / Bike Parking', 'Tea/Coffee', 'High Speed WiFi', 'Pantry', 'Printer'],
    price: '₹4,500',
    period: '/ month',
    priceFormatted: '₹4,500 / month',
    deskPrice: '₹4,500',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/faridabad/bbf4e4389ecb9b.webp'
    ]
  }
];

export default faridabadSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const faridabadNeighborhoods = Object.entries(
  faridabadSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const faridabadOfficeCards = faridabadSpaces.slice(0, 8);
export const moreFaridabadOfficeCards = faridabadSpaces.slice(8);

export const faridabadAreas = faridabadNeighborhoods;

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
// Faridabad Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allFaridabadOfficeCards = faridabadSpaces;

export const getFaridabadOfficeCardById = (id) => findOfficeBySlug(allFaridabadOfficeCards, id, "faridabad");
export const getFaridabadOfficeSlug = (space) => officePath(allFaridabadOfficeCards, space, "faridabad");

// ============================================================================
// Top Coworking Locations in Faridabad — one tile per area, using a photo from a space in that area
// ============================================================================
export const topFaridabadCoworkingLocations = faridabadNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: faridabadSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
