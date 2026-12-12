import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Guwahati (Assam) coworking spaces, compiled 13 Nov 2026 from qdesq.com, mybranch.co.in, coworkingers.com, gofloaters.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const guwahatiSpaces = [
  {
    // Sources: https://www.qdesq.com/brand/beyond-offices/ulubari-guwahati-ght023
    id: 1,
    name: 'Beyond Offices',
    area: 'Ulubari',
    location: 'Ulubari, Guwahati',
    address: 'Near Apollo Clinic, Ulubari, Guwahati, Assam',
    phone: null,
    hours: '8:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'Lounge', 'High Speed WiFi', 'Air Conditioning', 'Mail Handling'],
    capacity: 120,
    price: '₹7,304',
    period: '/ month',
    priceFormatted: '₹7,304 / month',
    deskPrice: '₹7,304',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/guwahati/91e235b8cf6a53.webp',
      '/images/guwahati/c3d66362a3eb33.webp',
      '/images/guwahati/af72efab3a87fd.webp',
      '/images/guwahati/016c9cb9d4dd37.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/my-branch/ulubari-guwahati-ght014 , https://www.mybranch.co.in/coworking-space-in-guwahati-royal-centre
    id: 2,
    name: 'MyBranch Coworking Space',
    area: 'Ulubari',
    location: 'Ulubari, Guwahati',
    address: '1st Floor, Royal Centre, GS Road, Ulubari, Guwahati, Assam 781007',
    phone: null,
    hours: '10:00 AM – 7:00 PM, Mon–Fri',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 50,
    price: '₹8,000',
    period: '/ month',
    priceFormatted: '₹8,000 / month',
    deskPrice: '₹8,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/guwahati/d838086be5c657.webp',
      '/images/guwahati/6afc433e8590aa.webp',
      '/images/guwahati/42a911f4e93aad.webp',
      '/images/guwahati/3c3b53a1ae7111.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/work-studio/bhangagarh-guwahati-ght017
    id: 3,
    name: 'Work Studio',
    area: 'Bhangagarh',
    location: 'Bhangagarh, Guwahati',
    address: 'Near Roodraksh Mall, Bhangagarh, Guwahati, Assam',
    phone: null,
    hours: '10:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['Air Conditioning', 'High Speed WiFi'],
    capacity: 50,
    price: '₹7,500',
    period: '/ month',
    priceFormatted: '₹7,500 / month',
    deskPrice: '₹7,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/guwahati/beabd6cbb4215a.webp',
      '/images/guwahati/91268817ab8650.webp',
      '/images/guwahati/13d9ea802c989c.webp',
      '/images/guwahati/84cf54fbfad42a.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/awfis/g-s-road-guwahati-ght019
    id: 4,
    name: 'Awfis',
    area: 'GS Road',
    location: 'GS Road, Guwahati',
    address: 'Near Exotica Arcade, GS Road, Guwahati, Assam',
    phone: null,
    hours: '9:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 477,
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/guwahati/5c6928f148b6ca.webp',
      '/images/guwahati/e3217017857cf4.webp',
      '/images/guwahati/e22e9a3c55b26e.webp',
      '/images/guwahati/f801eb135b11b0.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/ia-spaces-by-india-accelerator/sree-nagar-guwahati-ght021
    id: 5,
    name: 'IA Spaces by India Accelerator',
    area: 'Sree Nagar',
    location: 'Sree Nagar, Guwahati',
    address: 'Near Golden Heights, Sree Nagar, Guwahati, Assam',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 120,
    price: '₹8,500',
    period: '/ month',
    priceFormatted: '₹8,500 / month',
    deskPrice: '₹8,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/guwahati/22e2776334fe15.webp',
      '/images/guwahati/c87f23e841a4f1.webp',
      '/images/guwahati/06b350317dabd7.webp',
      '/images/guwahati/c103649b31b4b4.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/shreeji-tower/christian-basti-guwahati-ght004 , https://coworkingers.com/listing/shreeji-business-center/
    id: 6,
    name: 'Shreeji Business Center',
    area: 'Christian Basti',
    location: 'Christian Basti, Guwahati',
    address: 'Shreeji Tower, GS Road, Kaligaon, Christian Basti, Guwahati, Assam 781005, India',
    phone: null,
    hours: '10:00 AM – 6:00 PM, Mon–Sat',
    amenities: ['Mail Handling', 'Air Conditioning', 'High Speed WiFi', 'Tea/Coffee', 'Car / Bike Parking', 'Printer'],
    capacity: 200,
    price: '₹10,000',
    period: '/ month',
    priceFormatted: '₹10,000 / month',
    deskPrice: '₹10,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/guwahati/802c5ef8b31633.webp',
      '/images/guwahati/647c3cae03be71.webp',
      '/images/guwahati/f69274cb0f5c65.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/officetribe-coworking/gs-road-guwahati-ght012 , https://coworkingers.com/listing/officetribe-coworking-space-2/ , https://gofloaters.com/office-space/gooffice-27003-open-desks-christian-basti-guwahati/
    id: 7,
    name: 'Officetribe Coworking',
    area: 'Christian Basti',
    location: 'Christian Basti, Guwahati',
    address: 'Shreeji Tower, GS Rd, Kaligaon, Christian Basti, Guwahati, Assam 781005, India',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sun',
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Meeting Rooms', 'Pantry', 'Car / Bike Parking', 'Printer'],
    price: '₹8,000',
    period: '/ month',
    priceFormatted: '₹8,000 / month',
    deskPrice: '₹8,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/guwahati/397e458ee61b41.webp',
      '/images/guwahati/8146e05e3663a1.webp',
      '/images/guwahati/d893e65033c25b.webp',
      '/images/guwahati/b8ed3eb7dc14ba.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/surya-business-centre/
    id: 8,
    name: 'Surya Business Centre',
    area: 'Christian Basti',
    location: 'Christian Basti, Guwahati',
    address: '503, GS Rd, Christian Basti, Guwahati, Assam 781034, India',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Tea/Coffee', 'High Speed WiFi', 'Mail Handling', 'Car / Bike Parking', 'Storage', 'Printer'],
    price: '₹4,500',
    period: '/ month',
    priceFormatted: '₹4,500 / month',
    deskPrice: '₹4,500',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/guwahati/39b5259cadb457.webp',
      '/images/guwahati/c088094b12cf78.webp',
      '/images/guwahati/0887874b5baa20.webp',
      '/images/guwahati/368a1c89b8953a.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/omaya-office-co-working-space-2/
    id: 9,
    name: 'Omaya Office Co-working Space',
    area: 'Chenikuthi',
    location: 'Chenikuthi, Guwahati',
    address: 'Kalpana Market, Maniram Dewan Road, Chenikuthi, Guwahati, Assam, India',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Tea/Coffee', 'High Speed WiFi', 'Car / Bike Parking', 'Printer'],
    price: '₹3,500',
    period: '/ month',
    priceFormatted: '₹3,500 / month',
    deskPrice: '₹3,500',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/guwahati/a9872a5698fb18.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/boxally-the-coworking-space-in-guwahati/
    id: 10,
    name: 'Boxally - The Coworking Space',
    area: 'Rukmini Gaon',
    location: 'Rukmini Gaon, Guwahati',
    address: 'Aditya Tower, Rukmini Gaon, Guwahati, Assam, India',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'High Speed WiFi', 'Lounge', 'Pantry', 'Car / Bike Parking', 'Printer'],
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    deskPrice: '₹5,000',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/guwahati/8d37a235440d0a.webp',
      '/images/guwahati/0ff8ca680ae609.webp',
      '/images/guwahati/7b0cf1ececb345.webp',
      '/images/guwahati/30f5ea0676161e.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/exotica-workspace/
    id: 11,
    name: 'Exotica Workspace',
    area: 'Manik Nagar',
    location: 'Manik Nagar, Guwahati',
    address: 'Exotica Workspace, 191, RG Baruah Road, Manik Nagar, Guwahati, Assam 781005, India',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Housekeeping', 'Tea/Coffee', 'High Speed WiFi', 'Car / Bike Parking', 'Printer'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: null,
    ctaText: 'Get Quote',
    images: [
      '/images/guwahati/555c0628199ea5.webp',
      '/images/guwahati/2e308589da18dd.webp',
      '/images/guwahati/c1cb224f102343.webp',
      '/images/guwahati/192c690dee762e.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/listing/the-arkchive/
    id: 12,
    name: 'The Arkchive',
    area: 'Beltola',
    location: 'Beltola, Guwahati',
    address: 'Survey, Beltola,, Samannay Path, Beltola Tiniali, Guwahati, Assam 781028, India',
    phone: null,
    hours: null,
    amenities: ['Air Conditioning', 'Tea/Coffee', 'High Speed WiFi', 'Lounge', 'Pantry', 'Car / Bike Parking', 'Printer'],
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    deskPrice: '₹5,999',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/guwahati/eb45a0ba0fa9b7.webp',
      '/images/guwahati/bcee0a57f08d9e.webp',
      '/images/guwahati/c96708e74dd43c.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-27011-open-desks-bhangagarh-guwahati/ , https://coworkingers.com/listing/coworking-studio-guwahati/
    id: 13,
    name: 'Coworking Studio',
    area: 'Bhangagarh',
    location: 'Bhangagarh, Guwahati',
    address: 'Bhangagarh, Guwahati, Assam',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Pantry', 'Car / Bike Parking', 'Printer'],
    price: '₹8,125',
    period: '/ month',
    priceFormatted: '₹8,125 / month',
    deskPrice: '₹8,125',
    cabinPrice: null,
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/guwahati/14735070d44c7a.webp',
      '/images/guwahati/bb7d9e3df5b512.webp',
      '/images/guwahati/cafae6d0d8a8a6.webp',
      '/images/guwahati/47b99bb53f6415.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-27006-open-desks-ambikagirinagar-guwahati/
    id: 14,
    name: 'Coworkers Hub',
    area: 'Ambikagirinagar',
    location: 'Ambikagirinagar, Guwahati',
    address: 'Ambikagirinagar, Guwahati, Assam',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹8,500',
    period: '/ month',
    priceFormatted: '₹8,500 / month',
    deskPrice: '₹8,500',
    cabinPrice: null,
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/guwahati/dab350a9179bef.webp',
      '/images/guwahati/ee51aac4ba3bc4.webp',
      '/images/guwahati/ec5a46bf947af4.webp'
    ]
  }
];

export default guwahatiSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const guwahatiNeighborhoods = Object.entries(
  guwahatiSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const guwahatiOfficeCards = guwahatiSpaces.slice(0, 8);
export const moreGuwahatiOfficeCards = guwahatiSpaces.slice(8);

export const guwahatiAreas = guwahatiNeighborhoods;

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
// Guwahati Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allGuwahatiOfficeCards = guwahatiSpaces;

export const getGuwahatiOfficeCardById = (id) => findOfficeBySlug(allGuwahatiOfficeCards, id, "guwahati");
export const getGuwahatiOfficeSlug = (space) => officePath(allGuwahatiOfficeCards, space, "guwahati");

// ============================================================================
// Top Coworking Locations in Guwahati — one tile per area, using a photo from a space in that area
// ============================================================================
export const topGuwahatiCoworkingLocations = guwahatiNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: guwahatiSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
