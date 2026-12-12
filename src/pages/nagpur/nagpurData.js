import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Nagpur (Maharashtra) coworking spaces, compiled 13 Nov 2026 from mybranch.co.in, qdesq.com, gofloaters.com, coworkingers.com.
// Each card lists the pages it was built from. When the same space appeared on several sites it is merged into one card;
// the first source wins for name, address and price. Photos were checked by eye: people, posters, logos-only shots and
// duplicates were removed. Ratings and review counts are left out, and so are listing sites' own sales phone numbers.
// Coworkingers shows ₹6,500 on listings with no published price, so that figure is never used as a price.
// Excluded:
//  - Chaos Theory (Nagpur) (closed)
// deskPrice / cabinPrice are per-seat monthly rates; null shows "On request" on the detail page.

export const nagpurSpaces = [
  {
    // Sources: https://www.mybranch.co.in/coworking-space-in-nagpur-salasar-park , https://www.qdesq.com/brand/my-branch/ganeshpeth-colony-nagpur-ngp026 , https://gofloaters.com/office-space/gooffice-40423-4-seater-private-cabin-salasar-park-nagpur/ , https://gofloaters.com/office-space/gooffice-40424-dedicated-desks-salasar-park-nagpur/
    id: 1,
    name: 'MyBranch Coworking Space',
    area: 'Ganeshpeth Colony',
    location: 'Ganeshpeth Colony, Nagpur',
    address: 'Salasar Park-1, Block No. 101, 1st Floor, Plot No-G-121/1, on the canara bank law collage square, Gorepeth Road, Dharampeth, Nagpur - 440010',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Meeting Rooms', 'Housekeeping', 'Private Cabins'],
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    deskPrice: '₹7,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/64a5b504f305f3.webp',
      '/images/nagpur/780abcb0b6444a.webp',
      '/images/nagpur/767ad76ffea32b.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/stint-studio/tilak-nagar-nagpur-ngp016 , https://gofloaters.com/office-space/gooffice-6504-open-desks-tilak-nagar-nagpur/ , https://gofloaters.com/office-space/gooffice-6507-4-seater-private-cabin-tilak-nagar-nagpur/
    id: 2,
    name: 'Stint Studio',
    area: 'Tilak Nagar',
    location: 'Tilak Nagar, Nagpur',
    address: 'Near Meghranjani Apartment, Tilak Nagar, Nagpur, Maharashtra',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning'],
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: '₹1,375',
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/39d549814cdd74.webp',
      '/images/nagpur/77edc57fc2deee.webp',
      '/images/nagpur/74e2dfd9e08e63.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/cube-space-business-center/sitabuldi-nagpur-ngp013 , https://coworkingers.com/india/maharashtra/nagpur/cube-space-coworking/
    id: 3,
    name: 'Cube Space Business Center',
    area: 'Sitabuldi',
    location: 'Sitabuldi, Nagpur',
    address: 'Near Shri Madan Mohan Lal Ji Ki Haveli, Sitabuldi, Nagpur, Maharashtra',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning', 'Housekeeping', 'Car / Bike Parking'],
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/2cff76d9b45ca5.webp',
      '/images/nagpur/018e1f3aecca44.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/mbw-coworking/sitabuldi-nagpur-ngp024
    id: 4,
    name: 'MBW CoWorking',
    area: 'Manish Nagar',
    location: 'Manish Nagar, Nagpur',
    address: 'Near Beltarodi, Manish Nagar, Nagpur, Maharashtra',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['Mail Handling', 'High Speed WiFi', 'Air Conditioning', 'Lounge'],
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    deskPrice: '₹5,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/7add64bc504f4f.webp',
      '/images/nagpur/c989a6c3b4be0d.webp',
      '/images/nagpur/4c39e54ea9086b.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/stint-studio/sitabuldi-nagpur-ngp030 , https://gofloaters.com/office-space/gooffice-6506-open-desks-sitabuldi-nagpur/
    id: 5,
    name: 'Stint Studio',
    area: 'Sitabuldi',
    location: 'Sitabuldi, Nagpur',
    address: 'Near Buty Chambers, Sitabuldi, Nagpur, Maharashtra',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    capacity: 40,
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/9a360c8b615136.webp',
      '/images/nagpur/af3cc52324cc31.webp',
      '/images/nagpur/43545eae2e270e.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/wfh-creative-coworking-space/hanuman-nagar-nagpur-ngp028
    id: 6,
    name: 'WFH Creative Coworking Space',
    area: 'Hanuman Nagar',
    location: 'Hanuman Nagar, Nagpur',
    address: 'Near Ya Taj Hotel, Hanuman Nagar, Nagpur, Maharashtra',
    phone: null,
    hours: '9:00 AM – 9:00 PM, Mon–Sat',
    amenities: ['Lounge', 'High Speed WiFi', 'Air Conditioning'],
    capacity: 10,
    price: '₹4,000',
    period: '/ month',
    priceFormatted: '₹4,000 / month',
    deskPrice: '₹4,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/5848c474ade3d7.webp',
      '/images/nagpur/931b51d2e3ad10.webp',
      '/images/nagpur/965ddb11bbf99c.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/daftar-space/mecosabagh-christian-colony-nagpur-ngp031
    id: 7,
    name: 'Daftar Space',
    area: 'Mecosabagh Christian Colony',
    location: 'Mecosabagh Christian Colony, Nagpur',
    address: 'Near Sethi Apartment, Mecosabagh Christian Colony, Nagpur, Maharashtra',
    phone: null,
    hours: null,
    amenities: ['Meeting Rooms', 'Lounge', 'High Speed WiFi', 'Mail Handling', 'Air Conditioning'],
    capacity: 40,
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/d05532a1f6e5d0.webp',
      '/images/nagpur/62647e8ad28d34.webp',
      '/images/nagpur/bb57bbabbac3ef.webp'
    ]
  },
  {
    // Sources: https://www.qdesq.com/brand/the-peace-your-co-working-space/shradhanand-peth-square-nagpur-ngp022
    id: 8,
    name: 'The Peace Your Co-working Space',
    area: 'Shradhanand peth Square',
    location: 'Shradhanand peth Square, Nagpur',
    address: 'Near Lush House, Shradhanand peth Square, Nagpur, Maharashtra',
    phone: null,
    hours: '10:00 AM – 7:00 PM, Mon–Sun',
    amenities: ['Meeting Rooms', 'High Speed WiFi', 'Air Conditioning'],
    price: '₹4,500',
    period: '/ month',
    priceFormatted: '₹4,500 / month',
    deskPrice: '₹4,500',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/c1f2d8e2f7eb41.webp',
      '/images/nagpur/44b95278cef455.webp',
      '/images/nagpur/78982c90789d7e.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/india/maharashtra/nagpur/eureka-coworking/
    id: 9,
    name: 'Eureka Coworking',
    area: 'Garden',
    location: 'Garden, Nagpur',
    address: '244, W Shankar Nagar Rd, near Shankar Nagar, Shankar Nagar, Garden, Nagpur, Maharashtra 440010',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    deskPrice: '₹6,999',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/3f5b7059c2636e.webp',
      '/images/nagpur/8f521eb8c8806e.webp',
      '/images/nagpur/2bad7afbb26cae.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/india/maharashtra/nagpur/cobrew-cafe/
    id: 10,
    name: 'Cobrew Cafe',
    area: 'Parsodi',
    location: 'Parsodi, Nagpur',
    address: '11-10, Ambazari - Hingna Rd, Parsodi, Nagpur, Maharashtra 440022',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹3,999',
    period: '/ month',
    priceFormatted: '₹3,999 / month',
    deskPrice: '₹3,999',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/e9f50c8d99481b.webp',
      '/images/nagpur/99945c55199af2.webp',
      '/images/nagpur/d5b5f4d1cefa06.webp'
    ]
  },
  {
    // Sources: https://coworkingers.com/india/maharashtra/nagpur/stint-studio-coworking/
    id: 11,
    name: 'Stint Studio Coworking',
    area: 'Meghranjani Apartment',
    location: 'Meghranjani Apartment, Nagpur',
    address: '2A, Tilak Nagar,, Meghranjani Apartment,, Nagpur, Maharashtra 440010',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    deskPrice: '₹5,000',
    cabinPrice: null,
    priceNote: 'Coworkingers listing',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/8fa73935973f45.webp',
      '/images/nagpur/32a939c23e009b.webp',
      '/images/nagpur/22c61cfddf1720.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-6516-open-desks-jb-thakkar-marg-nagpur/
    id: 12,
    name: 'Zen HQ',
    area: 'JB Thakkar Marg',
    location: 'JB Thakkar Marg, Nagpur',
    address: 'JB Thakkar Marg, Nagpur, Maharashtra',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹7,150',
    period: '/ month',
    priceFormatted: '₹7,150 / month',
    deskPrice: '₹7,150',
    cabinPrice: null,
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/4fe71e292c5ebd.webp',
      '/images/nagpur/3f2a9254cbfb1d.webp',
      '/images/nagpur/01e0ea05a6ef0c.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-6512-open-desks-pratap-nagar-main-rd-nagpur/
    id: 13,
    name: 'Eureka Co-Working',
    area: 'Pratap Nagar Main Rd',
    location: 'Pratap Nagar Main Rd, Nagpur',
    address: 'Pratap Nagar Main Rd, Nagpur, Maharashtra',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    deskPrice: '₹5,500',
    cabinPrice: null,
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/8df24895e83ce1.webp',
      '/images/nagpur/8dcb6e1ebaa5cf.webp',
      '/images/nagpur/97a5c4504ce20f.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-6518-open-desks-vivekanand-nagar-nagpur/
    id: 14,
    name: 'Working Avenue',
    area: 'Vivekanand Nagar',
    location: 'Vivekanand Nagar, Nagpur',
    address: 'Vivekanand Nagar, Nagpur, Maharashtra',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹4,560',
    period: '/ month',
    priceFormatted: '₹4,560 / month',
    deskPrice: '₹4,560',
    cabinPrice: null,
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/7d8209b460f5db.webp',
      '/images/nagpur/6b2a6d99918ec4.webp',
      '/images/nagpur/63d8b4df482172.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-6502-5-seater-private-cabin-chatrapati-nagar-nagpur/
    id: 15,
    name: 'Eureka Co-Working',
    area: 'Chatrapati Nagar',
    location: 'Chatrapati Nagar, Nagpur',
    address: 'Chatrapati Nagar, Nagpur, Maharashtra',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: 'On request',
    period: '',
    priceFormatted: 'Price on request',
    deskPrice: null,
    cabinPrice: '₹1,000',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/cbce9d66477b0c.webp',
      '/images/nagpur/95c6a21ff1b853.webp',
      '/images/nagpur/cf414ec9f2a645.webp'
    ]
  },
  {
    // Sources: https://gofloaters.com/office-space/gooffice-6505-open-desks-kt-nagar-nagpur/
    id: 16,
    name: 'Stint Studio',
    area: 'KT nagar',
    location: 'KT nagar, Nagpur',
    address: 'KT nagar, Nagpur, Maharashtra',
    phone: null,
    hours: null,
    amenities: ['High Speed WiFi'],
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    deskPrice: '₹6,500',
    cabinPrice: null,
    priceNote: 'Open desk, GoFloaters listing',
    ctaText: 'Get Quote',
    images: [
      '/images/nagpur/3401e8021aa6c7.webp',
      '/images/nagpur/e18407c32b10f7.webp'
    ]
  }
];

export default nagpurSpaces;

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const nagpurNeighborhoods = Object.entries(
  nagpurSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const nagpurOfficeCards = nagpurSpaces.slice(0, 8);
export const moreNagpurOfficeCards = nagpurSpaces.slice(8);

export const nagpurAreas = nagpurNeighborhoods;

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
// Nagpur Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allNagpurOfficeCards = nagpurSpaces;

export const getNagpurOfficeCardById = (id) => findOfficeBySlug(allNagpurOfficeCards, id, "nagpur");
export const getNagpurOfficeSlug = (space) => officePath(allNagpurOfficeCards, space, "nagpur");

// ============================================================================
// Top Coworking Locations in Nagpur — one tile per area, using a photo from a space in that area
// ============================================================================
export const topNagpurCoworkingLocations = nagpurNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: nagpurSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
