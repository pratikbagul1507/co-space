import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Ghaziabad (Uttar Pradesh) coworking spaces, compiled 13 Nov 2026 from qdesq.com, coworkingers.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// Excluded:
//  - MyTime Cowork: Qdesq uses the same photos as Meenu Coworking Space
//  - DeskNow Cowork: Qdesq uses the same photos as Meenu Coworking Space
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const ghaziabadSpaces = [
  {
    // Sources: https://www.qdesq.com/brand/meenu-coworking-space/rdc-ghaziabad-ghz026
    // Qdesq shows the same photos under MyTime Cowork and DeskNow Cowork, so they are listed once here.
    id: 1,
    name: 'Meenu Coworking Space',
    area: 'RDC',
    location: 'RDC, Ghaziabad',
    address: 'Near C Block, RDC, Ghaziabad, Uttar Pradesh',
    phone: null,
    hours: '10:00 AM – 6:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 50,
    price: '₹3,500',
    period: '/ month',
    priceFormatted: '₹3,500 / month',
    deskPrice: '₹3,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/ghaziabad/3a33cc96062046.webp',
      '/images/ghaziabad/a0da109412fc82.webp',
      '/images/ghaziabad/a72cc4c6a55820.webp',
      '/images/ghaziabad/e09d8d31a2d977.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/techouse-hub/govindpuram-ghaziabad-ghz013
    id: 2,
    name: 'TecHouse Hub',
    area: 'Govindpuram',
    location: 'Govindpuram, Ghaziabad',
    address: 'Near VLCC Salon, Govindpuram, Ghaziabad, Uttar Pradesh',
    phone: null,
    hours: '8:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    capacity: 60,
    price: '₹3,500',
    period: '/ month',
    priceFormatted: '₹3,500 / month',
    deskPrice: '₹3,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/ghaziabad/ff1b754bed9432.webp',
      '/images/ghaziabad/d4189d36a925d1.webp',
      '/images/ghaziabad/04bb736abd68c6.webp',
      '/images/ghaziabad/ea512053c6ee64.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/wfh-coworking/indirapuram-ghaziabad-ghz019
    id: 3,
    name: 'WFH Coworking',
    area: 'Indirapuram',
    location: 'Indirapuram, Ghaziabad',
    address: 'Near Mall Road, Indirapuram, Ghaziabad, Uttar Pradesh',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sun',
    amenities: ['Meeting Rooms', 'Air Conditioning', 'High Speed WiFi'],
    capacity: 40,
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/ghaziabad/8d8a5acae8cfa0.webp',
      '/images/ghaziabad/95ec022c141be1.webp',
      '/images/ghaziabad/be6fa500db3b7d.webp',
      '/images/ghaziabad/f42fb06a082459.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/combispace/ , https://coworkingers.com/listing/combispace-2/
    id: 4,
    name: 'Combispace',
    area: 'Indirapuram',
    location: 'Indirapuram, Ghaziabad',
    address: 'Gyan Khand II, Indirapuram, Ghaziabad, Uttar Pradesh, India',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Housekeeping', 'High Speed WiFi', 'Lounge', 'Pantry', 'Car / Bike Parking', 'Printer', 'Tea/Coffee'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/ghaziabad/9076b35f483b9d.webp',
      '/images/ghaziabad/858c135767151b.webp',
      '/images/ghaziabad/71403012ab86f5.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/the-work-station/
    id: 5,
    name: 'The Work Station',
    area: 'Indirapuram',
    location: 'Indirapuram, Ghaziabad',
    address: 'Mayur Vihar, Niti Khand 2, Indirapuram, Ghaziabad, Uttar Pradesh 201014, India',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Car / Bike Parking', 'Printer'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/ghaziabad/4954b538029fba.webp',
      '/images/ghaziabad/e5363d21db4a58.webp',
      '/images/ghaziabad/2b65eec179e339.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/team-up-cowork/
    id: 6,
    name: 'Team Up Cowork',
    area: 'Civil Lines',
    location: 'Civil Lines, Ghaziabad',
    address: 'Allahabad Bank, Sector 8, Civil Lines, Ghaziabad, Uttar Pradesh, India',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Pantry', 'Car / Bike Parking', 'Printer'],
    price: '₹4,499',
    period: '/ month',
    priceFormatted: '₹4,499 / month',
    deskPrice: '₹4,499',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/ghaziabad/40bbf1d55d978f.webp',
      '/images/ghaziabad/34f785b186e648.webp',
      '/images/ghaziabad/afba48064edac7.webp',
      '/images/ghaziabad/0387b4d140fdb3.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/co-working-space-by-dhairya/
    id: 7,
    name: 'Co-working Space by Dhairya',
    area: 'Pratap Vihar',
    location: 'Pratap Vihar, Ghaziabad',
    address: 'G Block Park, G Block, Sector-11, Pratap Vihar, Ghaziabad, Uttar Pradesh 201009, India',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Car / Bike Parking', 'Printer'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/ghaziabad/c6a6b65ba4e71f.webp',
      '/images/ghaziabad/d1fc1365905e9f.webp',
      '/images/ghaziabad/9902899a69b246.webp',
      '/images/ghaziabad/0b1c535566ae3d.webp'
    ]
  }
];

export default ghaziabadSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const ghaziabadNeighborhoods = Object.entries(
  ghaziabadSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const ghaziabadOfficeCards = ghaziabadSpaces.slice(0, 8);
export const moreGhaziabadOfficeCards = ghaziabadSpaces.slice(8);

export const ghaziabadAreas = ghaziabadNeighborhoods;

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
// Ghaziabad Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allGhaziabadOfficeCards = ghaziabadSpaces;

export const getGhaziabadOfficeCardById = (id) => findOfficeBySlug(allGhaziabadOfficeCards, id, "ghaziabad");
export const getGhaziabadOfficeSlug = (space) => officePath(allGhaziabadOfficeCards, space, "ghaziabad");

// ============================================================================
// Top Coworking Locations in Ghaziabad — one tile per area, using a photo from a space in that area
// ============================================================================
export const topGhaziabadCoworkingLocations = ghaziabadNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: ghaziabadSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
