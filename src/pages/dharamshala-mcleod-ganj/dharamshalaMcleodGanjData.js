import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Dharamshala & McLeod Ganj (Himachal Pradesh) coworking spaces, compiled 13 Nov 2026 from qdesq.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// Excluded:
//  - Alt Life: only photo is a group of people
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const dharamshalaMcleodGanjSpaces = [
  {
    // Sources: https://www.qdesq.com/brand/first-space/sham-nagar-dharamshala-dha005
    id: 1,
    name: 'First Space',
    area: 'Sham Nagar',
    location: 'Sham Nagar, Dharamshala & McLeod Ganj',
    address: 'Near Employment Exchange, Sham Nagar, Dharamshala, Himachal Pradesh',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    capacity: 20,
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    deskPrice: '₹5,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dharamshala-mcleod-ganj/ea245d729372eb.webp',
      '/images/dharamshala-mcleod-ganj/e9db9cdc03aa03.webp',
      '/images/dharamshala-mcleod-ganj/c15148e7cc9ae4.webp',
      '/images/dharamshala-mcleod-ganj/e77ff72da4a224.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/dharamshalaco/chilgari-dharamshala-dha006
    id: 2,
    name: 'Dharamshala.co',
    area: 'Chilgari',
    location: 'Chilgari, Dharamshala & McLeod Ganj',
    address: 'Near Maharana Pratap Bhawan, Chilgari, Dharamshala, Himachal Pradesh',
    phone: null,
    hours: null,
    amenities: ['Meeting Rooms', 'Mail Handling', 'Air Conditioning', 'High Speed WiFi', 'Lounge'],
    capacity: 50,
    price: '₹2,500',
    period: '/ month',
    priceFormatted: '₹2,500 / month',
    deskPrice: '₹2,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dharamshala-mcleod-ganj/9d5e0d44a229ed.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/the-void/upper-bhagsu-dharamshala-dha004
    id: 3,
    name: 'The VOID',
    area: 'Upper Bhagsu',
    location: 'Upper Bhagsu, Dharamshala & McLeod Ganj',
    address: 'Upper Bhagsu, McLeod Ganj, Dharamshala, Himachal Pradesh',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Lounge', 'Mail Handling'],
    capacity: 10,
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dharamshala-mcleod-ganj/60ed46c921cbf1.webp',
      '/images/dharamshala-mcleod-ganj/a5f6c973aa3a0c.webp',
      '/images/dharamshala-mcleod-ganj/bd309372c8ecea.webp',
      '/images/dharamshala-mcleod-ganj/109090a95b1387.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/ghoomakad/daramsala-rakkar-rak002
    id: 4,
    name: 'Ghoomakad',
    area: 'Rakkar',
    location: 'Rakkar, Dharamshala & McLeod Ganj',
    address: 'Near Ghoomakad Junction, Rakkar, Dharamshala, Himachal Pradesh',
    phone: null,
    hours: '9:00 AM – 8:00 PM, Mon–Sun',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    capacity: 20,
    price: '₹4,500',
    period: '/ month',
    priceFormatted: '₹4,500 / month',
    deskPrice: '₹4,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/dharamshala-mcleod-ganj/c1c8d1040567c7.webp',
      '/images/dharamshala-mcleod-ganj/1f8b9d09e8a870.webp',
      '/images/dharamshala-mcleod-ganj/0e44831757c132.webp',
      '/images/dharamshala-mcleod-ganj/8048a4a9bf4e27.webp'
    ]
  }
];

export default dharamshalaMcleodGanjSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const dharamshalaMcleodGanjNeighborhoods = Object.entries(
  dharamshalaMcleodGanjSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const dharamshalaMcleodGanjOfficeCards = dharamshalaMcleodGanjSpaces.slice(0, 8);
export const moreDharamshalaMcleodGanjOfficeCards = dharamshalaMcleodGanjSpaces.slice(8);

export const dharamshalaMcleodGanjAreas = dharamshalaMcleodGanjNeighborhoods;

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
// Dharamshala & McLeod Ganj Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allDharamshalaMcleodGanjOfficeCards = dharamshalaMcleodGanjSpaces;

export const getDharamshalaMcleodGanjOfficeCardById = (id) => findOfficeBySlug(allDharamshalaMcleodGanjOfficeCards, id, "dharamshala-mcleod-ganj");
export const getDharamshalaMcleodGanjOfficeSlug = (space) => officePath(allDharamshalaMcleodGanjOfficeCards, space, "dharamshala-mcleod-ganj");

// ============================================================================
// Top Coworking Locations in Dharamshala & McLeod Ganj — one tile per area, using a photo from a space in that area
// ============================================================================
export const topDharamshalaMcleodGanjCoworkingLocations = dharamshalaMcleodGanjNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: dharamshalaMcleodGanjSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
