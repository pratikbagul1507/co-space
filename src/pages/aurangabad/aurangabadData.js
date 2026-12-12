import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Aurangabad (Chhatrapati Sambhajinagar, Maharashtra) coworking spaces — Qdesq, CoworkingCafe, Coworker and myHQ listing data, fetched Nov 6, 2026.
// Prices are the Qdesq per-desk rate; other listings differ, so priceNote says so. Confirm with each operator before publishing.
// Excluded: Connect Enterprises (photos carry another brand's watermark); Kaarobaar Inception (temporarily closed); Apple Study Center (photos show study cubicles, not offices).
// Ratings, review counts and phone numbers are left out because no source gave a verifiable figure. Qdesq's number is its own sales line.
// deskPrice / cabinPrice are per-seat monthly rates from the listings above; null shows "On request" on the detail page.

export const aurangabadSpaces = [
  {
    id: 1,
    name: 'Wabi Sabi',
    area: 'Beed Bypass Road',
    location: 'Beed Bypass Road, Aurangabad',
    address: 'Opposite Bank of Baroda, near Maske Petrol Pump, Samrudhi Co-operative Housing Society, Beed Bypass Road, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra 431005',
    phone: null,
    hours: '9:00 AM – 10:00 PM, daily',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Printer', 'Tea/Coffee', 'Lounge', 'Mail Handling'],
    capacity: 30,
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    deskPrice: '₹5,000',
    cabinPrice: '₹3,000',
    priceNote: 'Per desk, Qdesq listing (myHQ ₹6,000, CoworkingCafe ₹7,500)',
    ctaText: 'Get Quote',
    images: [
      '/images/aurangabad/a96095a204cbd1.webp',
      '/images/aurangabad/1700344cfb4f91.webp',
      '/images/aurangabad/02ef09a6cde544.webp',
      '/images/aurangabad/4f2ad0d8e4747d.webp'
    ]
  },
  {
    // Listed as 24 hours on Qdesq; CoworkingCafe shows 8:00 AM – 9:00 PM.
    id: 2,
    name: 'Shed2 Coworking',
    area: 'Silk Mill Colony',
    location: 'Silk Mill Colony, Aurangabad',
    address: 'Vatan Textiles Ltd, Paithan Road, Silk Mill Colony, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra',
    phone: null,
    hours: '24 hours, daily',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Printer', 'Tea/Coffee', 'Car / Bike Parking', 'Lounge'],
    capacity: 140,
    price: '₹3,000',
    period: '/ month',
    priceFormatted: '₹3,000 / month',
    deskPrice: '₹3,000',
    cabinPrice: '₹5,000',
    priceNote: 'Per desk, Qdesq listing (myHQ ₹6,000, CoworkingCafe ₹7,500)',
    ctaText: 'Get Quote',
    images: [
      '/images/aurangabad/b25ffdfc8f52de.webp',
      '/images/aurangabad/d4d015aeceff7f.webp',
      '/images/aurangabad/45a3ae1a4cf3a4.webp'
    ]
  },
  {
    // LetMeSeat shows ₹8,999; Qdesq and myHQ both show ₹2,999.
    id: 3,
    name: 'V Connect Co-Working Space',
    area: 'CIDCO',
    location: 'CIDCO, Aurangabad',
    address: 'Arun Uday Colony, N-6, CIDCO, near Milan Footwear, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra 431001',
    phone: null,
    hours: '9:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Lounge', 'Pantry', 'Mail Handling'],
    capacity: 30,
    price: '₹2,999',
    period: '/ month',
    priceFormatted: '₹2,999 / month',
    deskPrice: '₹2,999',
    cabinPrice: '₹7,500',
    priceNote: 'Per desk, Qdesq and myHQ listings',
    ctaText: 'Get Quote',
    images: [
      '/images/aurangabad/d62437bede830a.webp',
      '/images/aurangabad/b37fe42ebd4909.webp',
      '/images/aurangabad/375d88664a4e85.webp'
    ]
  },
  {
    // Low confidence: Qdesq gives a landmark only, with no street address or PIN — verify before publishing.
    id: 4,
    name: 'Akanksha Associates',
    area: 'Prozone',
    location: 'Prozone, Aurangabad',
    address: 'Near Prozone Trade Centre, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Tea/Coffee'],
    capacity: 20,
    price: '₹4,500',
    period: '/ month',
    priceFormatted: '₹4,500 / month',
    deskPrice: '₹4,500',
    cabinPrice: '₹4,000',
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/aurangabad/95910f67e76d22.webp',
      '/images/aurangabad/ef03eb64adeace.webp',
      '/images/aurangabad/45ed4a14aa1131.webp',
      '/images/aurangabad/a3d45d564ba7c0.webp',
      '/images/aurangabad/cb35b7c9f7d67c.webp'
    ]
  },
  {
    // The listing page shows no confirmed price, so it stays on request.
    id: 5,
    name: 'Kaarobaar Bloom',
    area: 'Vedant Nagar',
    location: 'Vedant Nagar, Aurangabad',
    address: 'Siddharth Arcade, Vedant Nagar, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Printer'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/aurangabad/1e7987fb885ed4.webp',
      '/images/aurangabad/7d4af0eee46b39.webp',
      '/images/aurangabad/f47d598a60e63c.webp',
      '/images/aurangabad/c0a983d106c17e.webp'
    ]
  },
  {
    id: 6,
    name: 'Kaarobaar Orchard',
    area: 'Konkanwadi',
    location: 'Konkanwadi, Aurangabad',
    address: 'Mauli Building, Panchavati Road, Samadhan Colony, Konkanwadi, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Printer', 'Car / Bike Parking'],
    price: '₹4,500',
    period: '/ month',
    priceFormatted: '₹4,500 / month',
    deskPrice: '₹4,500',
    cabinPrice: null,
    priceNote: 'Per desk, myHQ quoted price (negotiable)',
    ctaText: 'Get Quote',
    images: [
      '/images/aurangabad/534b525b79dc9f.webp',
      '/images/aurangabad/8ed0ed3cc6d3ea.webp',
      '/images/aurangabad/ff1b476d0ebf25.webp',
      '/images/aurangabad/dbfb61db8ec06e.webp'
    ]
  },
  {
    id: 7,
    name: 'SCALE Coworking',
    area: 'Prozone Mall Area',
    location: 'Near Prozone Mall, Aurangabad',
    address: '213, Golden City Center, near Prozone Mall, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Car / Bike Parking'],
    price: '₹4,500',
    period: '/ month',
    priceFormatted: '₹4,500 / month',
    deskPrice: '₹4,500',
    cabinPrice: null,
    priceNote: 'Per desk, myHQ quoted price (negotiable)',
    ctaText: 'Get Quote',
    images: [
      '/images/aurangabad/5128204b486791.webp',
      '/images/aurangabad/1580961f4722ce.webp',
      '/images/aurangabad/15aeeb000f3de3.webp'
    ]
  },
  {
    // Sold by the day on the operator's website, so no monthly desk rate is shown.
    id: 8,
    name: 'Network Coworking',
    area: 'Rokadiya Hanuman Colony',
    location: 'Rokadiya Hanuman Colony, Aurangabad',
    address: '311, Yash Tower, Rokadiya Hanuman Colony, Shivaji High School Road, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra 431001',
    phone: '+91 81499 10977',
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Tea/Coffee', 'Housekeeping', 'Storage', 'Car / Bike Parking'],
    price: '₹470',
    period: '/ day',
    priceFormatted: '₹470 / day',
    deskPrice: null,
    cabinPrice: null,
    priceNote: 'Workstation per day, operator website',
    ctaText: 'Get Quote',
    website: 'https://networkcoworking.net/',
    images: [
      '/images/aurangabad/bb7bf2d2937ad9.webp',
      '/images/aurangabad/846380366e9cc4.webp'
    ]
  }
];

export default aurangabadSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const aurangabadNeighborhoods = Object.entries(
  aurangabadSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const aurangabadOfficeCards = aurangabadSpaces.slice(0, 8);
export const moreAurangabadOfficeCards = aurangabadSpaces.slice(8);

export const aurangabadAreas = aurangabadNeighborhoods;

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
// Aurangabad Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allAurangabadOfficeCards = aurangabadSpaces;

export const getAurangabadOfficeCardById = (id) => findOfficeBySlug(allAurangabadOfficeCards, id, "aurangabad");
export const getAurangabadOfficeSlug = (space) => officePath(allAurangabadOfficeCards, space, "aurangabad");

// ============================================================================
// Top Coworking Locations in Aurangabad — one tile per area, using a photo from a space in that area
// ============================================================================
export const topAurangabadCoworkingLocations = aurangabadNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: aurangabadSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
