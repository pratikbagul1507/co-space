import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Agra coworking spaces — compiled 2026-11-02 from Google Maps
// googleMapsUrl = listing CID. images = photos from the listing's own Google Maps gallery.
// price / period / priceFormatted are null: Google Maps does not publish prices — fill these in from the operator.

export const agraSpaces = [
  // Maps listing: 'COLLAB WORKSPACES LLP' (category on Maps: Corporate office)
  // [hidden: photos not available]
  // {
    // id: 1,
    // name: 'Collab Workspaces',
    // badge: null,
    // rating: 4.9,
    // area: 'Sanjay Place',
    // location: '205, 2nd Floor, Corporate Park, opp. G.G. Nursing Home, Sanjay Palace, Sanjay Place, Civil Lines, Agra, Uttar Pradesh 282002',
     // price: '₹8,500',
    // period: '/ month',
    // priceFormatted: '₹8,500 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=74811290234250333',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 2,
    // name: 'Deskspot',
    // badge: null,
    // rating: 4.9,
    // area: 'Sikandra',
    // location: 'Unit No 307, 3rd Floor, Padam Corporate Park, Sector 13, Kar Kunj Chauraha, Avas Vikas Colony, Sikandra, Agra, Uttar Pradesh 282007',
    // price: null,
    // period: null,
    // priceFormatted: null,
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=8758242473220421576',
    // images: ['/images/placeholder.svg']
  // },
  // Maps listing: 'MyBranch - Coworking Space in Agra'
  // [hidden: photos not available]
  // {
    // id: 3,
    // name: 'MyBranch - Sanjay Plaza',
    // badge: null,
    // rating: 4.6,
    // area: 'Sanjay Place',
    // location: '2nd Floor, Sanjay Plaza, 4-S 115, Sanjay Palace, Sanjay Place, Civil Lines, Agra, Uttar Pradesh 282002',
    // price: null,
    // period: null,
    // priceFormatted: null,
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=1335635814492668121',
    // images: ['/images/placeholder.svg']
  // },
  // Maps listing: 'MyBranch Services Pvt Ltd' — separate listing from id 3 (same phone number)
  // [hidden: photos not available]
  // {
    // id: 4,
    // name: 'MyBranch - Block 86/4',
    // badge: null,
    // rating: 5.0,
    // area: 'Sanjay Place',
    // location: 'Unit No T-4, 3rd Floor, Block 86/4, Sanjay Place, Civil Lines, Agra, Uttar Pradesh 282002',
    // price: null,
    // period: null,
    // priceFormatted: null,
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=11837585620803996168',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: no rating/reviews on Maps yet, so rating is null
  // [hidden: photos not available]
  // {
    // id: 5,
    // name: 'Worklab - Cowork by Dtroffle',
    // badge: null,
    // rating: null,
    // area: 'Civil Lines',
    // location: '1st Floor, ANH Building, Sultan Ganj Ki Puliya, Sultan Ganj, Gandhi Nagar, Civil Lines, Agra, Uttar Pradesh 282003',
    // price: null,
    // period: null,
    // priceFormatted: null,
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=11461659306967386932',
    // images: ['/images/placeholder.svg']
  // },
  // Maps category: Cafe (also tagged coworking space)
  // [hidden: photos not available]
  // {
    // id: 6,
    // name: 'Jobaaj Work Cafe - Sanjay Place',
    // badge: null,
    // rating: 4.6,
    // area: 'Sanjay Place',
    // location: '8th Floor, Corporate Park (Zudio / Adhar Building), opp. GG Hospital, Sanjay Palace, Sanjay Place, Civil Lines, Agra, Uttar Pradesh 282002',
    // price: null,
    // period: null,
    // priceFormatted: null,
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=6674804250007714370',
    // images: ['/images/placeholder.svg']
  // },
  // Maps category: Cafe (also tagged coworking space). NOTE: your link for this branch pointed to the Sanjay Place listing (/g/11vwfb2shh); this is the Fatehabad Road listing
  // [hidden: photos not available]
  // {
    // id: 7,
    // name: 'Jobaaj Work Cafe - Fatehabad Road',
    // badge: null,
    // rating: 4.7,
    // area: 'Tajganj',
    // location: 'Shop No 8, 1st Floor, Jobaaj Complex, Fatehabad Rd, Bansal Nagar, Tajganj, Agra, Uttar Pradesh 282001',
    // price: null,
    // period: null,
    // priceFormatted: null,
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=14329829664797297120',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: only 2 reviews and 1 photo on Maps; no opening hours listed
  // [hidden: photos not available]
  // {
    // id: 8,
    // name: 'Litnest Co-Working',
    // badge: null,
    // rating: 4.0,
    // area: 'Baluganj',
    // location: '4/251, opp. Baluganj Police Chowki, Baluganj, Agra, Uttar Pradesh 282001',
    // price: null,
    // period: null,
    // priceFormatted: null,
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=5247557896568346161',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps category is 'Office space rental agency'; no rating/reviews yet
  // [hidden: photos not available]
  // {
    // id: 9,
    // name: 'MGM ShareDesk',
    // badge: null,
    // rating: null,
    // area: 'Sanjay Place',
    // location: '506, Padamdeep Tower, Wazirpura Rd, Sanjay Palace, Sanjay Place, Madhu Nagar, Agra, Uttar Pradesh 282002',
    // price: null,
    // period: null,
    // priceFormatted: null,
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=15472809011198422315',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps listing 'Software Technology Parks Of India (STPI), AGRA' is a Government office / tech park, not a regular coworking space
  // [hidden: photos not available]
  // {
    // id: 10,
    // name: 'STPI Agra',
    // badge: null,
    // rating: 4.2,
    // area: 'Shastripuram',
    // location: 'MP Road, Sector D, Shastripuram, Agra, Uttar Pradesh 282007',
    // price: null,
    // period: null,
    // priceFormatted: null,
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=12942985371915714313',
    // images: ['/images/placeholder.svg']
  // },
  {
    // Qdesq listing; it marks the desk option as not available, so confirm before publishing.
    id: 11,
    name: 'Urban Studios',
    area: 'Sanjay Place',
    location: 'Sanjay Place, Agra',
    address: 'Near Corporate Park, Sanjay Place, Agra, Uttar Pradesh',
    phone: null,
    hours: '9:00 AM – 7:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Lounge', 'Printer'],
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    deskPrice: '₹6,000',
    cabinPrice: '₹10,000',
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/agra/09332333106dac.webp'
    ]
  },
  {
    // Qdesq listing.
    id: 12,
    name: 'Space n Mugs',
    area: 'Basai Khurd',
    location: 'Basai Khurd, Agra',
    address: 'Near Radisson Hotel, Basai Khurd, Agra, Uttar Pradesh',
    phone: null,
    hours: '10:00 AM – 8:00 PM, Mon–Sat',
    amenities: ['High Speed WiFi', 'Air Conditioning', 'Tea/Coffee'],
    capacity: 35,
    price: '₹8,000',
    period: '/ month',
    priceFormatted: '₹8,000 / month',
    deskPrice: '₹8,000',
    cabinPrice: null,
    priceNote: 'Per desk, Qdesq listing',
    ctaText: 'Get Quote',
    images: [
      '/images/agra/5bd48abf9d0819.webp',
      '/images/agra/33207227ab92bb.webp',
      '/images/agra/288f63ffe83359.webp'
    ]
  }
];

export default agraSpaces;

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const agraNeighborhoods = Object.entries(
  agraSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const agraOfficeCards = agraSpaces.slice(0, 8);
export const moreAgraOfficeCards = agraSpaces.slice(8);

export const agraAreas = agraNeighborhoods;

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
// Agra Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allAgraOfficeCards = agraSpaces;

export const getAgraOfficeCardById = (id) => findOfficeBySlug(allAgraOfficeCards, id, "agra");
export const getAgraOfficeSlug = (space) => officePath(allAgraOfficeCards, space, "agra");

// ============================================================================
// Top Coworking Locations in Agra — one tile per area, using a photo from a space in that area
// ============================================================================
export const topAgraCoworkingLocations = agraNeighborhoods.map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: agraSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
