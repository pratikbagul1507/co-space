import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Amaravati (AP capital) region coworking — Google Maps + myHQ / Office Hub data, fetched Nov 2, 2026.
// The capital itself has no commercial coworking operators yet; RTIH is the only workspace inside
// the capital region. Vijayawada (15–25 km) and Guntur (~30 km) spaces are included, tagged by `city`.
// Google photo URLs can expire — refresh via the Places API before production.

export const amaravatiRegionSpaces = [
  // ---------- Amaravati capital region ----------
  // [hidden: photos not available]
  // {
    // // Government startup/innovation hub — incubator-style, not a pay-per-desk coworking.
    // id: 1,
    // name: 'Ratan Tata Innovation Hub (RTIH)',
    // badge: 'Startup Hub',
    // city: 'Amaravati',
    // rating: 4.7,
    // reviewCount: 73,
    // area: 'Chinnakakani',
    // location: 'Electronic City, Chinnakakani (near Mangalagiri), Amaravati',
    // address: 'CH77+JH, Electronic City, Chinnakakani, Andhra Pradesh 522503',
    // phone: '+91 73968 52244',
    // hours: '10:00 AM – 5:00 PM, Mon–Fri',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // priceNote: 'Incubation hub — space typically allotted to startups via application',
    // ctaText: 'Get Quote',
    // website: 'https://rtih.co.in/',
    // googleMapsUrl: 'https://maps.google.com/?cid=13375607600891187747',
    // images: ['/images/placeholder.svg']
  // },

  // ---------- Vijayawada ----------
  // [hidden: photos not available]
  // {
    // id: 2,
    // name: 'The Cowork Spaces - Benz Circle',
    // badge: 'Most Reviewed',
    // city: 'Vijayawada',
    // rating: 4.9,
    // reviewCount: 400,
    // area: 'Benz Circle',
    // location: 'Benz Circle, Vijayawada',
    // address: 'R S Towers, near Signal, beside National Highway 16, Patamatalanka, Vijayawada, Andhra Pradesh 520010',
    // phone: '+91 92466 29129',
    // hours: 'Mon–Fri (extended hours), Sat–Sun closed',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // priceNote: 'myHQ: "Prices available upon request"',
    // ctaText: 'Get Quote',
    // website: 'http://thecoworkspaces.com/',
    // googleMapsUrl: 'https://maps.google.com/?cid=13567595231032964517',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 3,
    // name: 'The Cowork Spaces - Sai Odyssey',
    // badge: 'Top Rated',
    // city: 'Vijayawada',
    // rating: 4.9,
    // reviewCount: 368,
    // area: 'Guru Nanak Colony',
    // location: 'Guru Nanak Colony, Vijayawada',
    // address: 'Sai Odyssey, 4th & 5th Floor, NH 16 Service Rd, beside KFC, Guru Nanak Colony, Vijayawada, Andhra Pradesh 520008',
    // phone: '+91 92461 16364',
    // hours: 'Open 24 hours',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // priceNote: 'myHQ: "Prices available upon request"',
    // ctaText: 'Get Quote',
    // website: 'https://thecoworkspaces.com/',
    // googleMapsUrl: 'https://maps.google.com/?cid=6924994841613367045',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 4,
    // name: 'MyBranch - Coworking Space in Vijayawada',
    // badge: 'Top Rated',
    // city: 'Vijayawada',
    // rating: 4.9,
    // reviewCount: 39,
    // area: 'Benz Circle',
    // location: 'Benz Circle, Vijayawada',
    // address: '3rd Floor, KK Towers, 40-1-52/C, MG Road, opposite HDFC Bank, Acharya Ranga Nagar, Benz Circle, Vijayawada, Andhra Pradesh 520010',
    // phone: null,
    // hours: '9:00 AM – 8:00 PM, Mon–Sat',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // website: 'https://www.mybranch.co.in/coworking-space-in-vijayawada-revenue-colony-park',
    // googleMapsUrl: 'https://maps.google.com/?cid=8684349962129932786',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 5,
    // name: 'iSprout Business Centre - Amaravati',
    // badge: 'Premium',
    // city: 'Vijayawada',
    // rating: 4.4,
    // reviewCount: 94,
    // area: 'Benz Circle',
    // location: 'Benz Circle, Vijayawada',
    // address: 'Door No 40-14-8/2, Mouli Towers, near Jyothi Convention Hall, Chandra Mouli Puram, Sriram Nagar, Benz Circle, Vijayawada, Andhra Pradesh 520010',
    // phone: '+91 84649 99920',
    // hours: '9:00 AM – 8:00 PM, Mon–Sat',
    // price: '₹10,000',
    // period: '/ month',
    // priceFormatted: '₹10,000 / month',
    // priceNote: 'Per desk, Office Hub listing. myHQ quotes ₹9,000 (negotiable). Private cabins min 3 seats.',
    // ctaText: 'Get Quote',
    // website: 'https://isprout.in/',
    // googleMapsUrl: 'https://maps.google.com/?cid=13389674081454363198',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 6,
    // name: 'iKushal Coworking Spaces',
    // badge: 'Best Value',
    // city: 'Vijayawada',
    // rating: 4.7,
    // reviewCount: 75,
    // area: 'Labbipet',
    // location: 'Labbipet, Vijayawada',
    // address: '5th Floor, Prasad Plaza, 40-3/1-46/4C, Koneru Lakshmaya Gari Veedhi, near United Telugu Kitchens, Mogalrajapuram, Labbipet, Vijayawada, Andhra Pradesh 520010',
    // phone: '+91 81215 55503',
    // hours: '9:00 AM – 7:00 PM, Mon–Sat',
    // price: '₹5,000',
    // period: '/ month',
    // priceFormatted: '₹5,000 / month',
    // priceNote: 'Per desk, Office Hub listing',
    // ctaText: 'Get Quote',
    // website: 'https://ikushal.com/',
    // googleMapsUrl: 'https://maps.google.com/?cid=14290158450630591415',
    // images: ['/images/placeholder.svg']
  // },

  // ---------- Guntur ----------
  // [hidden: photos not available]
  // {
    // id: 7,
    // name: 'Guntur Coworking Space',
    // badge: 'Top Rated',
    // city: 'Guntur',
    // rating: 4.9,
    // reviewCount: 33,
    // area: 'Krishna Nagar',
    // location: 'Krishna Nagar, Guntur',
    // address: '5th Line, Gardens, Krishna Nagar, Guntur, Andhra Pradesh 522006',
    // phone: '+91 93936 93938',
    // hours: 'Open 24 hours, Mon–Sat',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=3898482549184689080',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 8,
    // name: 'My Cube Work Spaces',
    // badge: 'New',
    // city: 'Guntur',
    // rating: 4.7,
    // reviewCount: 3,
    // area: 'Panduranga Nagar',
    // location: 'Amaravati Road, Guntur',
    // address: 'Door No 133-8-1923, 3rd Lane, Panduranga Nagar, opp. Naveena School, Amaravati Road, Bharath Peta, Guntur, Andhra Pradesh 522034',
    // phone: '+91 98492 35760',
    // hours: '9:00 AM – 9:00 PM, daily',
    // price: 'On request',
    // period: '',
    // priceFormatted: 'Price on request',
    // priceNote: 'myHQ: "Prices available upon request"',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=759768817016298170',
    // images: ['/images/placeholder.svg']
  // }
];

// True when a space has a real price; 'On request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Shown for spaces with no photos yet (same placeholder the Noida / Chennai pages use).
const FALLBACK_IMAGE = '/images/components/99a9b342837750.webp';

export const allAmaravatiOfficeCards = amaravatiRegionSpaces.map((space) => ({
  ...space,
  images: space.images.length > 0 ? space.images : [FALLBACK_IMAGE]
}));
export default amaravatiRegionSpaces;

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const amaravatiNeighborhoods = Object.entries(
  allAmaravatiOfficeCards.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const amaravatiOfficeCards = allAmaravatiOfficeCards.slice(0, 8);
export const moreAmaravatiOfficeCards = allAmaravatiOfficeCards.slice(8);

export const amaravatiAreas = amaravatiNeighborhoods;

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
// Amaravati Region Office Lookup Helpers — slugs end in each space's own city
// ("-amaravati" / "-vijayawada" / "-guntur")
// ============================================================================
const cardsByCity = allAmaravatiOfficeCards.reduce((groups, space) => {
  (groups[space.city] = groups[space.city] || []).push(space);
  return groups;
}, {});

export const getAmaravatiOfficeCardById = (id) =>
  Object.entries(cardsByCity).reduce(
    (found, [city, cards]) => found || findOfficeBySlug(cards, id, city.toLowerCase()),
    null
  );
export const getAmaravatiOfficeSlug = (space) =>
  officePath(cardsByCity[space.city], space, space.city.toLowerCase());

// ============================================================================
// Top Coworking Locations in Amaravati Region — one tile per area, using a photo from a space in that area
// ============================================================================
export const topAmaravatiCoworkingLocations = amaravatiNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: allAmaravatiOfficeCards.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
