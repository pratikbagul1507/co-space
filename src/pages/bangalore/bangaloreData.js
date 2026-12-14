import { findOfficeBySlug, officePath } from "../../common/slug.js";
/**
 * Bangalore Coworking Spaces Layout Data & Neighborhood Filters
 *
 * The listings live in `bangaloreSpaces` (bottom of this file). The page
 * paginates and filters that single list.
 */

export const bangaloreNeighborhoods = [
  'Koramangala',
  'Indiranagar',
  'HSR Layout',
  'Whitefield',
  'Electronic City',
  'MG Road',
  'Outer Ring Road',
  'Bellandur',
  'Marathahalli',
  'JP Nagar',
  'Jayanagar',
  'Hebbal',
  'Domlur',
  'Richmond Road',
  'Ashok Nagar',
  'Hosur Road',
  'Rajajinagar',
  'Mahadevapura',
  'BTM Layout',
  'Kalyan Nagar',
  'Bannerghatta Road',
  'Residency Road',
  'Kadubeesanahalli',
  'Sarjapur Road',
  'Sanjay Nagar',
  'Nagavara',
  'Malleshwaram',
  'Kasturi Nagar',
  'Brookefield',
  'Basavanagudi',
  'Banashankari',
  'Vasanth Nagar',
  'Shanthi Nagar',
  'Sadashiva Nagar',
  'Sadanandanagar',
  'Richmond Town',
  'Palace Road',
  'Old Airport Road',
  'Maruthi Sevanagar',
  'Marenahalli',
  'Mallathahalli',
  'Mahalakshmi Layout',
  'Kodihalli',
  'Hoodi',
  'HBR Layout',
  'Cottonpete',
  'CBD Bangalore',
  'BTM 2nd Stage',
  'Rajarajeshwari Nagar'
];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with Mycoworking',
  subtitle: 'Explore Flexible Coworking Solutions, Premium Amenities, and Prime Locations Across Bangalore',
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

const sampleLocationImages = {
  'Koramangala': '/images/bangalore/2ae1f5dc426921.webp',
  'Indiranagar': '/images/bangalore/0b593da45a0ec7.webp',
  'HSR Layout': '/images/bangalore/11ac585336c73d.webp',
  'Whitefield': '/images/bangalore/f94af735ba9cd1.webp',
  'Electronic City': '/images/bangalore/5c93620676e961.webp',
  'MG Road': '/images/bangalore/a9f636568db97a.webp',
  'Outer Ring Road': '/images/bangalore/6d01593a30e2da.webp',
  'Bellandur': '/images/bangalore/873f9ab731b8ab.webp'
};

export const topBangaloreCoworkingLocations = Object.entries(sampleLocationImages)
  // Areas with no photographed spaces are hidden.
  .filter(([name]) => !['Electronic City', 'Bellandur'].includes(name))
  .map(([name, image]) => ({
  id: `loc-${name.toLowerCase().replace(/\s+/g, '-')}`,
  name,
  title: `Coworking Space in ${name}`,
  image,
  ctaText: 'Explore Spaces'
}));

// Bangalore coworking listings — HSR Layout (ids 135–179), Koramangala (180–217), MG Road / Ashok Nagar (218–236), Indiranagar (237–268), Whitefield (269–296), Sanjay Nagar page (297–316), JP Nagar (317–342), Jayanagar (343–355)
// Text fields (name, badge, rating, price) transcribed from the provided screenshots.
// Images: Google Maps photos for each space (matched by name + area). Listings with no usable Google photos use whatever Google photos exist (even 1-2); only listings with no Google photo at all use a reference site (myHQ per-space photos) or CoFynd photos.
// badge/rating = null where the card showed none.
// Images refreshed 22 Oct 2026 from Google Maps (no image URL is used twice). Google photo URLs can expire - copy to your own storage before production.
// Duplicates removed: "BHIVE Honeykomb HSR Sector 6" (same card as "Honeykomb by BHIVE Sector 6": 4.7, ₹8,499).
// Also removed 22 Oct 2026 (same physical centre as another card, per the old notes): Innov8-Prestige Tech Platina Marathahalli (was 378, = 305), Office Republic Bannerghatta Road (was 400, = 332), Energen Works Ashok Nagar (was 451, = 447), 91Springboard Mahadevapura (was 476, = 471).

export const bangaloreSpaces  = [
  {
    id: 135,
    name: 'KustomWork 33',
    badge: 'Premium',
    rating: 4.7,
    area: 'HSR Layout',
    location: 'HSR Layout, Bangalore',
    price: '₹6,999',
    period: '/ Month',
    priceFormatted: '₹6,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/882de64bd1ef26.webp',
      '/images/bangalore/beba2584da3afd.webp',
      '/images/bangalore/774e06c819eb3f.webp',
      '/images/bangalore/85499bab18b2ef.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 136,
    // name: 'BHIVE Premium',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 137,
    // name: 'KustomWork 531',
    // badge: 'Premium',
    // rating: 4.7,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 138,
    // name: 'Hustlehub H206',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 139,
    // name: 'IndiQube Delta',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    id: 140,
    name: 'Enzyme Office Opal',
    badge: 'Popular',
    rating: 4.3,
    area: 'HSR Layout',
    location: 'HSR Layout, Bangalore',
    price: '₹9,499',
    period: '/ Month',
    priceFormatted: '₹9,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/1101cfb10933bc.webp',
      '/images/bangalore/ba8f3312cc8b8d.webp',
      '/images/bangalore/3b79a4cc2c1d39.webp'
    ] 
  },
  // [hidden: photos not available]
  // {
    // id: 141,
    // name: 'HONEYKOMB BY BHIVE HSR 27th Main',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 142,
    // name: 'Hustlehub Tech Park',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹8,499',
    // period: '/ Month',
    // priceFormatted: '₹8,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 143,
    // name: 'IndiQube Serenity',
    // badge: 'Premium',
    // rating: 5.0,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 144,
    // name: 'Enzyme Office Octane',
    // badge: 'Popular',
    // rating: 3.9,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 145,
    // name: 'BHIVE Platinum',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    id: 146,
    name: 'BHIVE HSR Sector 6 Service Road',
    badge: 'Popular',
    rating: 4.0,
    area: 'HSR Layout',
    location: 'HSR Layout, Bangalore',
    price: '₹6,999',
    period: '/ Month',
    priceFormatted: '₹6,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/78685473933596.webp',
      '/images/bangalore/660757fc512f1f.webp',
      '/images/bangalore/fa2dbed8dfcb30.webp',
      '/images/bangalore/100ab4a17e87e2.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 147,
    // name: 'IndiQube Orion',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    id: 148,
    name: 'Honeykomb by BHIVE Sector 6',
    badge: 'Popular',
    rating: 4.7,
    area: 'HSR Layout',
    location: 'HSR Layout, Bangalore',
    price: '₹8,499',
    period: '/ Month',
    priceFormatted: '₹8,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/4f4d67ad6b23fe.webp',
      '/images/bangalore/b04f8a26fb50e6.webp',
      '/images/bangalore/eb6753a0bf5426.webp',
      '/images/bangalore/c2525526f0399c.webp'
    ] 
  },
  // [hidden: photos not available]
  // {
    // id: 149,
    // name: 'Obeya Verve',
    // badge: 'Special Offer',
    // rating: 4.0,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 150,
    // name: 'Obeya Gusto',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 151,
    // name: 'Sierra Cartel',
    // badge: 'Special Offer',
    // rating: 3.6,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 152,
    // name: 'Obeya Milan',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 153,
    // name: 'StartupHuts',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 154,
    // name: 'WorkAdda',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 155,
    // name: 'The Venture Studios L 176',
    // badge: null,
    // rating: 4.2,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg'] 
  // },
  // [hidden: photos not available]
  // {
    // id: 156,
    // name: 'Workshaala Plush',
    // badge: null,
    // rating: 4.8,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg'] 
  // },
  {
    id: 157,
    name: 'GoSpaze HSR Layout',
    badge: 'Premium',
    rating: 5.0,
    area: 'HSR Layout',
    location: 'HSR Layout, Bangalore',
    price: '₹8,899',
    period: '/ Month',
    priceFormatted: '₹8,899 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/9c9b80735f70cb.webp',
      '/images/bangalore/c6b90a30553d67.webp',
      '/images/bangalore/36ef67a519c4d5.webp',
      '/images/bangalore/55f94b6f56daae.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 158,
    // name: 'WorkX',
    // badge: null,
    // rating: 4.0,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 159,
    // name: '365 Spaces Nova',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 160,
    // name: 'Olsen Coworking',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 161,
    // name: 'Cocktail',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg'] 
  // },
  {
    id: 162,
    name: 'The Catalyst Coworking',
    badge: 'Popular',
    rating: 4.2,
    area: 'HSR Layout',
    location: 'HSR Layout, Bangalore',
    price: '₹8,999',
    period: '/ Month',
    priceFormatted: '₹8,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/ecca6b3a9cf9b5.webp',
      '/images/bangalore/c1a856a6ccc672.webp',
      '/images/bangalore/597d8948a87229.webp',
      '/images/bangalore/22c3bb594331a1.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 163,
    // name: 'Enzyme Office Alpha',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 164,
    // name: 'CRE Spacez',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 165,
    // name: 'Tribe Coworking',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    id: 166,
    name: 'All Time Space',
    badge: 'Popular',
    rating: 4.5,
    area: 'HSR Layout',
    location: 'HSR Layout, Bangalore',
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/fd8196fbb07b29.webp',
      '/images/bangalore/869306cf9d1bfa.webp',
      '/images/bangalore/bdfc02b50f48b1.webp',
      '/images/bangalore/26846fdf9f36e4.webp'
    ] 
  },
  // [hidden: photos not available]
  // {
    // // NOTE: separate centre - CoFynd lists 'BHIVE Workspaces HSR 27th Main' and 'HONEYKOMB BY BHIVE HSR 27th Main' as two spaces with different plans and photos
    // id: 167,
    // name: 'BHIVE Workspaces HSR 27th Main',
    // badge: 'Premium',
    // rating: 4.3,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg'] 
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: CoFynd lists this as 'Honeykomb By BHIVE' on HSR 19th Main (plan ₹8,000) - a separate record from the 27th Main and Sector 6 centres
    // id: 168,
    // name: 'Honeykomb By BHIVE',
    // badge: null,
    // rating: null,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹8,000',
    // period: '/ Month',
    // priceFormatted: '₹8,000 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg'] 
  // },
  // [hidden: photos not available]
  // {
    // id: 169,
    // name: 'Innovatecture Workspaces',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg'] 
  // },
  // [hidden: photos not available]
  // {
    // id: 170,
    // name: 'Techspace',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹5,499',
    // period: '/ Month',
    // priceFormatted: '₹5,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg'] 
  // },
  // [hidden: photos not available]
  // {
    // id: 171,
    // name: 'IndiQube Hexa',
    // badge: 'Premium',
    // rating: 4.3,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg'] 
  // },
  {
    // NOTE: No GoodWorks centre found inside HSR Layout on Google Maps (CoFynd does list 'GoodWorks Cowork HSR Layout'); photos are CoFynd's
    id: 172,
    name: 'GoodWorks Cowork HSR Layout',
    badge: 'Popular',
    rating: 5.0,
    area: 'HSR Layout',
    location: 'HSR Layout, Bangalore',
    price: '₹10,999',
    period: '/ Month',
    priceFormatted: '₹10,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/65f5b8ffdf1dd3.webp',
      '/images/bangalore/169bd2a5c872b5.webp',
      '/images/bangalore/cab1df3b2b47c9.webp',
      '/images/bangalore/e0d89155ccc6aa.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // // NOTE: Photos are Hoda Workspace 101 (Sector 6); they were on id 174 by mistake
    // id: 173,
    // name: 'Hoda Workspace',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Photos from the 365 Shared Space listing on 22nd Cross Rd, HSR Sector 2
    // id: 174,
    // name: '365 Shared Space',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg'] 
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Grasshoppers Mekong not found in HSR Layout (Grasshoppers has NILE, INDUS, Volga there)
    // id: 175,
    // name: 'Grasshoppers Mekong',
    // badge: null,
    // rating: null, // rating not shown on card (no usable Google rating)
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: CoFynd lists 'EBC Space ITI Layout' (HSR Layout); Google has no ITI Layout branch, so photos are EBC Space 2 (19th Main Rd, Sector 1), the nearest centre
    // id: 176,
    // name: 'EBC Space ITI Layout',
    // badge: null,
    // rating: 4.0,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹8,499',
    // period: '/ Month',
    // priceFormatted: '₹8,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: KVC Coworking not found in HSR Layout on Google Maps
    id: 177,
    name: 'KVC Coworking',
    badge: null,
    rating: null, // rating not shown on card (no usable Google rating)
    area: 'HSR Layout',
    location: 'HSR Layout, Bangalore',
    price: '₹10,999',
    period: '/ Month',
    priceFormatted: '₹10,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/ceee5f00e9880f.webp',
      '/images/bangalore/64189398135b57.webp',
      '/images/bangalore/2e82992dd5e3db.webp',
      '/images/bangalore/36070464638733.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 178,
    // name: 'The Desk World',
    // badge: null,
    // rating: 4.2, // Google rating (card showed none)
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹4,499',
    // period: '/ Month',
    // priceFormatted: '₹4,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 179,
    // name: 'The D Square Company',
    // badge: 'Premium',
    // rating: 4.8,
    // area: 'HSR Layout',
    // location: 'HSR Layout, Bangalore',
    // price: '₹6,666',
    // period: '/ Month',
    // priceFormatted: '₹6,666 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },

  // ---------- Koramangala, Bangalore ----------
  // [hidden: photos not available]
  // {
    // id: 180,
    // name: 'away.center Koramangala',
    // badge: 'Premium',
    // rating: 5.0,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹13,999',
    // period: '/ Month',
    // priceFormatted: '₹13,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 181,
    // name: '91springboard Padmavati Complex',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹10,499',
    // period: '/ Month',
    // priceFormatted: '₹10,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 182,
    // name: 'IndiQube Techpoint',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 183,
    // name: 'Awfis Prestige Blue Chip',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 184,
    // name: 'Instaoffice SPD Plaza',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹8,499',
    // period: '/ Month',
    // priceFormatted: '₹8,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 185,
    // name: 'BHIVE GNS Towers',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    id: 186,
    name: 'UrbanVault Esares Building',
    badge: 'Popular',
    rating: 4.0,
    area: 'Koramangala',
    location: 'Koramangala, Bangalore',
    price: '₹5,999',
    period: '/ Month',
    priceFormatted: '₹5,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/abb70abe4f70c7.webp',
      '/images/bangalore/5b16745888d9f4.webp',
      '/images/bangalore/f5277ae233c53e.webp',
      '/images/bangalore/37447bb4660458.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 187,
    // name: 'IndiQube Octagon',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 188,
    // name: 'IndiQube Sunshine',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 189,
    // name: 'Novel Office',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 190,
    // name: 'BHIVE Koramangala 5th Block',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Found on Google Maps (80 Feet Rd, Koramangala) but the listing has no photos
    id: 191,
    name: 'Indiqube Royal',
    badge: 'Popular',
    rating: 4.5,
    area: 'Koramangala',
    location: 'Koramangala, Bangalore',
    price: '₹8,999',
    period: '/ Month',
    priceFormatted: '₹8,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/0902c86b14f8dc.webp',
      '/images/bangalore/4c1d236c1b1a42.webp',
      '/images/bangalore/9e904fae6a42b7.webp',
      '/images/bangalore/dc8b431e4405ef.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 192,
    // name: 'IndiQube Celestia',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 193,
    // name: 'Sparkplug Coworks',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹5,499',
    // period: '/ Month',
    // priceFormatted: '₹5,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 194,
    // name: 'IndiQube Ascent',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 195,
    // name: 'Attic Space Lotus',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 196,
    // name: 'IndiQube Aerial',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 197,
    // name: 'Workshaala Xenon',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 198,
    // name: 'IndiQube Sigma',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹9,499',
    // period: '/ Month',
    // priceFormatted: '₹9,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 199,
    // name: 'One Co.Work',
    // badge: 'Special Offer',
    // rating: 3.8,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹10,499',
    // period: '/ Month',
    // priceFormatted: '₹10,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 200,
    // name: 'IndiQube Ashford',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 201,
    // name: 'IndiQube HM Vibha Towers',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Hosur Road',
    // location: 'Hosur Road, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 202,
    // name: 'WorkHome',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 203,
    // name: 'Hustlehub H204',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 204,
    // name: 'Preppy Cowork',
    // badge: null,
    // rating: 3.8,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹4,499',
    // period: '/ Month',
    // priceFormatted: '₹4,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 205,
    // name: 'Mangalam Business Centre',
    // badge: null,
    // rating: 4.0,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 206,
    // name: 'Attic Space - Trishul',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 207,
    // name: 'Golden Square',
    // badge: 'Popular',
    // rating: 4.7,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: DoerDen not found in Koramangala on Google Maps
    id: 208,
    name: 'DoerDen',
    badge: null,
    rating: null, // rating not shown on card (no usable Google rating)
    area: 'Koramangala',
    location: 'Koramangala, Bangalore',
    price: '₹4,999',
    period: '/ Month',
    priceFormatted: '₹4,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/29bbd70e926120.webp',
      '/images/bangalore/36cf965daa056d.webp',
      '/images/bangalore/9afc1208ac8cb3.webp',
      '/images/bangalore/5e7cb5ae46efd9.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 209,
    // name: 'Think Tank Offices',
    // badge: 'Special Offer',
    // rating: 5.0, // Google rating (card showed none)
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 210,
    // name: 'Ripple HQ - ANR CornerStone',
    // badge: null,
    // rating: null, // rating not shown on card (no usable Google rating)
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹12,499',
    // period: '/ Month',
    // priceFormatted: '₹12,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing is 'Bizzhub (Aspire)' at SJR Koramangala, Sony World Signal
    // id: 211,
    // name: 'BizzHub Workspaces SJR',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 212,
    // name: 'Techspace Offices',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 213,
    // name: 'Rainmakers Raheja Arcade',
    // badge: null,
    // rating: 4.3,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 214,
    // name: 'Workafella',
    // badge: null,
    // rating: 4.2,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Photos from Techspace Offices Koramangala 29 (id 212 uses Techspace Offices 08)
    id: 215,
    name: 'Techspaces',
    badge: 'Premium',
    rating: 4.7,
    area: 'Koramangala',
    location: 'Koramangala, Bangalore',
    price: '₹7,500',
    period: '/ Month',
    priceFormatted: '₹7,500 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/ec12dd34796aaa.webp',
      '/images/bangalore/75bde4c9cbd1ad.webp',
      '/images/bangalore/2487f74f44bb10.webp',
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 216,
    // name: 'The Circle Work',
    // badge: 'Premium',
    // rating: 4.7,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹13,999',
    // period: '/ Month',
    // priceFormatted: '₹13,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 217,
    // name: 'The Bangalore Local',
    // badge: null,
    // rating: 4.9, // Google rating (card showed none)
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹12,499',
    // period: '/ Month',
    // priceFormatted: '₹12,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },

  // ---------- MG Road / Ashok Nagar, Bangalore ----------
  // [hidden: photos not available]
  // {
    // id: 218,
    // name: 'kustomWork 45',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'MG Road',
    // location: 'MG Road, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 219,
    // name: '91Springboard Gopala Krishna Complex',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'MG Road',
    // location: 'MG Road, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists the centre as 'BHIVE Platinum Church Street Campus'; matched to CoFynd's 'BHIVE Premium Church Street' by brand and location
    // id: 220,
    // name: 'BHIVE Premium Church Street',
    // badge: 'Popular',
    // rating: 3.9,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹14,999',
    // period: '/ Month',
    // priceFormatted: '₹14,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 221,
    // name: 'Awfis Mission Road',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'MG Road',
    // location: 'MG Road, Bangalore',
    // price: '₹9,499',
    // period: '/ Month',
    // priceFormatted: '₹9,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 222,
    // name: 'Novel Office Central',
    // badge: 'Popular',
    // rating: 4.7,
    // area: 'MG Road',
    // location: 'MG Road, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Awfis at The Estate not found on Google Maps (only Awfis Raheja Towers and Regus The Estate)
    id: 223,
    name: 'Awfis The Estate Building',
    badge: 'Popular',
    rating: 4.2,
    area: 'MG Road',
    location: 'MG Road, Bangalore',
    price: '₹10,999',
    period: '/ Month',
    priceFormatted: '₹10,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/b16170275867cd.webp',
      '/images/bangalore/535984ad929fd0.webp',
      '/images/bangalore/67a028aeea845c.webp',
      '/images/bangalore/e08ec66327186d.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // // NOTE: the two 'BHIVE Workspace' cards on MG Road are separate CoFynd spaces (bhive-mg-road from ₹11,999 and bhive-workspace-mgroad from ₹15,499)
    // id: 224,
    // name: 'BHIVE Workspace',
    // badge: 'Premium',
    // rating: 4.3,
    // area: 'MG Road',
    // location: 'MG Road, Bangalore',
    // price: '₹11,999',
    // period: '/ Month',
    // priceFormatted: '₹11,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Photos from 'Honeykomb by BHIVE MG Road' at 25 Primrose Rd, matched to CoFynd's 'BHIVE Prim Rose' by location
    // id: 225,
    // name: 'BHIVE Prim Rose',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'MG Road',
    // location: 'MG Road, Bangalore',
    // price: '₹9,499',
    // period: '/ Month',
    // priceFormatted: '₹9,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 226,
    // name: 'Rainmakers Workspace',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'MG Road',
    // location: 'MG Road, Bangalore',
    // price: '₹11,499',
    // period: '/ Month',
    // priceFormatted: '₹11,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 227,
    // name: 'Quest Offices Raheja Towers',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'MG Road',
    // location: 'MG Road, Bangalore',
    // price: '₹11,999',
    // period: '/ Month',
    // priceFormatted: '₹11,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: same name as the Koramangala "Golden Square" card (4.7) — kept as a separate MG Road listing
    // id: 228,
    // name: 'Golden Square',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'MG Road',
    // location: 'MG Road, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    id: 229,
    name: 'DeskSpace',
    badge: null,
    rating: 4.2,
    area: 'MG Road',
    location: 'MG Road, Bangalore',
    price: '₹6,499',
    period: '/ Month',
    priceFormatted: '₹6,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/15ff0db7537f08.webp',
      '/images/bangalore/ffa54897e7bbd7.webp',
      '/images/bangalore/5f6dd334d6de18.webp',
      '/images/bangalore/fbf7949dd5287c.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // // NOTE: second "BHIVE Workspace" card on MG Road — see note above
    // // NOTE: Photos from BHIVE Workspace MG Road (Mahalakshmi Chambers, next to Trinity Metro)
    // id: 230,
    // name: 'BHIVE Workspace',
    // badge: null,
    // rating: 4.3,
    // area: 'MG Road',
    // location: 'MG Road, Bangalore',
    // price: '₹15,499',
    // period: '/ Month',
    // priceFormatted: '₹15,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Only one photo, from the 'Trend workspace' listing in The Estate building, Dickenson Rd
    // id: 231,
    // name: 'Trend Works Estate',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'MG Road',
    // location: 'MG Road, Bangalore',
    // price: '₹14,999',
    // period: '/ Month',
    // priceFormatted: '₹14,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists Aurbis Concord at 10 Richmond Rd, Richmond Town
    // id: 232,
    // name: 'Aurbis Concord',
    // badge: null,
    // rating: 4.5,
    // area: 'MG Road',
    // location: 'MG Road, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: same name as the HSR Layout "CRE Spacez" card — kept as a separate MG Road listing
    // id: 233,
    // name: 'CRE Spacez',
    // badge: null,
    // rating: 4.4,
    // area: 'MG Road',
    // location: 'MG Road, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 234,
    // name: 'BuzzWorks Brigade Towers',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹16,499',
    // period: '/ Month',
    // priceFormatted: '₹16,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 235,
    // name: 'Flex Coworks',
    // badge: null,
    // rating: 5.0, // Google rating (card showed none)
    // area: 'MG Road',
    // location: 'MG Road, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 236,
    // name: 'IndiQube Crystal',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },

  // ---------- Indiranagar, Bangalore ----------
  // [hidden: photos not available]
  // {
    // // NOTE: Photo is Google's 'Unitus Webservices Private Limited' (Indiranagar) - confirmed, CoFynd's description names this company; only 1 photo. Rating is Google's
    // id: 237,
    // name: 'UNITUS',
    // badge: 'Premium',
    // rating: 4.3, // Google rating (card showed none)
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹10,499',
    // period: '/ Month',
    // priceFormatted: '₹10,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    id: 238,
    name: '91springboard George Thangaiah Complex',
    badge: 'Popular',
    rating: 4.3,
    area: 'Indiranagar',
    location: 'Indiranagar, Bangalore',
    price: '₹9,999',
    period: '/ Month',
    priceFormatted: '₹9,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/8228dc9894c629.webp',
      '/images/bangalore/45c0e75613ed2b.webp',
      '/images/bangalore/6ba6838b28f314.webp',
      '/images/bangalore/2fb8bc39cb818f.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 239,
    // name: 'IndiQube Opal',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 240,
    // name: 'BHIVE Platinum Indiranagar',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹14,999',
    // period: '/ Month',
    // priceFormatted: '₹14,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 241,
    // name: 'BHIVE Premium Indiranagar',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹11,999',
    // period: '/ Month',
    // priceFormatted: '₹11,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: IndiQube Embassy Prime not found in Indiranagar (Google lists it in C V Raman Nagar)
    // id: 242,
    // name: 'IndiQube Embassy Prime',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 243,
    // name: 'IndiQube TownHub',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: similar name to HSR Layout "Honeykomb By BHIVE" — separate Indiranagar listing
    // id: 244,
    // name: 'Honeykomb by BHIVE',
    // badge: 'Premium',
    // rating: 4.7,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 245,
    // name: 'Cluster5',
    // badge: null,
    // rating: 4.9,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹5,499',
    // period: '/ Month',
    // priceFormatted: '₹5,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 246,
    // name: 'Share Office Solutions',
    // badge: null,
    // rating: 4.3,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: the two 'Proworks' cards in Indiranagar are separate CoFynd spaces (proworks-indiranagar and proworks-2-indiranagar, different plans)
    // id: 247,
    // name: 'Proworks',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 248,
    // name: 'Work365 Spaces',
    // badge: 'Popular',
    // rating: 4.7,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹8,499',
    // period: '/ Month',
    // priceFormatted: '₹8,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: generic 'Beginest' card is its own CoFynd space (beginest-indiranagar, ₹7,999), separate from Beginest Harbor 1-4 (ids 256-259)
    // id: 249,
    // name: 'Beginest',
    // badge: null,
    // rating: 4.5,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 250,
    // name: 'Kaypee Space',
    // badge: 'Special Offer',
    // rating: 4.0,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹13,499',
    // period: '/ Month',
    // priceFormatted: '₹13,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 251,
    // name: 'WeHive',
    // badge: 'Near Metro',
    // rating: 4.3,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 252,
    // name: 'Cosmos PMS Prime',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹9,499',
    // period: '/ Month',
    // priceFormatted: '₹9,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Found on Google Maps (13th Cross Rd, Indiranagar) but the listing has no photos
    id: 253,
    name: 'Focus Factory',
    badge: null,
    rating: null, // rating not shown on card (no usable Google rating)
    area: 'Indiranagar',
    location: 'Indiranagar, Bangalore',
    price: '₹7,499',
    period: '/ Month',
    priceFormatted: '₹7,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/7e00c5ff0470d1.webp',
      '/images/bangalore/57b1f1a1c0ca1d.webp',
      '/images/bangalore/f7d27b4c2827c4.webp',
      '/images/bangalore/49b70cb0ad5b08.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 254,
    // name: 'Workshaala UNO',
    // badge: 'Premium',
    // rating: 4.6,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹7,500',
    // period: '/ Month',
    // priceFormatted: '₹7,500 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 255,
    // name: 'Workshaala Argus',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹7,500',
    // period: '/ Month',
    // priceFormatted: '₹7,500 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 256,
    // name: 'Beginest Harbor 1',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 257,
    // name: 'Beginest Harbor 2',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Only one photo - uploaded by a 'Beginest Harbor 3' account; Harbor 3 has no Google listing of its own
    // id: 258,
    // name: 'Beginest Harbor 3',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 259,
    // name: 'Beginest Harbor 4',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists The Yard at Carlton Towers, HAL Old Airport Rd, HAL 2nd Stage
    // id: 260,
    // name: 'The Yard Carlton Towers',
    // badge: null,
    // rating: 4.7,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Google lists Workden centres on 100 Feet Rd, HAL 2nd Stage, Indiranagar, so the area is right; the Domlur centres are id 435
    id: 261,
    name: 'Workden',
    badge: null,
    rating: 4.3,
    area: 'Indiranagar',
    location: 'Indiranagar, Bangalore',
    price: '₹8,499',
    period: '/ Month',
    priceFormatted: '₹8,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/95e57cf1689cc9.webp',
      '/images/bangalore/b620d29233b9fb.webp',
      '/images/bangalore/b9b93623694f41.webp',
      '/images/bangalore/0d0c708d6c85bd.webp'
    ]
  },
  {
    // NOTE: Moss Space Diamond District not found on Google Maps
    id: 262,
    name: 'Moss Space Diamond District',
    badge: null,
    rating: 4.7,
    area: 'Indiranagar',
    location: 'Indiranagar, Bangalore',
    price: '₹16,999',
    period: '/ Month',
    priceFormatted: '₹16,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/078876d0e3edc5.webp',
      '/images/bangalore/a8bc06a7ca4e1f.webp',
      '/images/bangalore/503de65203301e.webp',
      '/images/bangalore/9aa55da7c33297.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // // NOTE: Indiranagar centre — separate from "GoSpaze HSR Layout"
    // id: 263,
    // name: 'GoSpaze',
    // badge: null,
    // rating: 4.8,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹9,499',
    // period: '/ Month',
    // priceFormatted: '₹9,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: area kept as Indiranagar (per CoFynd); Google places the centre in Langford Town. Card price ₹59,999 is CoFynd's lowest plan (₹59,999 / ₹61,999) - likely a private-office price
    // id: 264,
    // name: 'Regus Global Tech Park',
    // badge: null,
    // rating: 5.0,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹59,999',
    // period: '/ Month',
    // priceFormatted: '₹59,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: same name as the HSR Layout "365 Shared Space" card — separate Indiranagar listing
    // id: 265,
    // name: '365 Shared Space',
    // badge: 'Popular',
    // rating: 3.4,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹8,249',
    // period: '/ Month',
    // priceFormatted: '₹8,249 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: second "Proworks" card in Indiranagar — see note above
    // // NOTE: Only one Proworks centre found in Indiranagar (used for id 247)
    // id: 266,
    // name: 'Proworks',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Google's 'Profitjets Private Limited' (MKB Towers) is an accounting firm and could not be tied to this centre, so photos are CoFynd's
    id: 267,
    name: 'Profitjets',
    badge: 'Popular',
    rating: 4.7,
    area: 'Indiranagar',
    location: 'Indiranagar, Bangalore',
    price: '₹4,999',
    period: '/ Month',
    priceFormatted: '₹4,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/396b953f713313.webp',
      '/images/bangalore/26fd4bc136c665.webp',
      '/images/bangalore/7ba03d8bfe87ce.webp',
      '/images/bangalore/762b50ceef722c.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 268,
    // name: 'Taravi Workspace',
    // badge: null,
    // rating: null, // rating not shown on card (no usable Google rating)
    // area: 'Indiranagar',
    // location: 'Indiranagar, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },

  // ---------- Whitefield, Bangalore ----------
  // [hidden: photos not available]
  // {
    // id: 269,
    // name: 'BHIVE JBR Tech Park',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹8,499',
    // period: '/ Month',
    // priceFormatted: '₹8,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 270,
    // name: 'Awfis Prestige Shantiniketan 3',
    // badge: 'Premium',
    // rating: 5.0,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    id: 271,
    name: 'Regus Crescent Tower 4',
    badge: 'Popular',
    rating: 4.4,
    area: 'Whitefield',
    location: 'Whitefield, Bangalore',
    price: '₹14,499',
    period: '/ Month',
    priceFormatted: '₹14,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/e27d630481e8da.webp',
      '/images/bangalore/73d67639ca6359.webp',
      '/images/bangalore/81cbd183407ef4.webp',
      '/images/bangalore/747e903fbd5fad.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // // NOTE: iFinStrats on Google Maps is a trading-course institute, not a coworking listing
    // id: 272,
    // name: 'iFinStrats Coworking',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    id: 273,
    name: 'Goodworks Cowork Shantiniketan',
    badge: 'Popular',
    rating: 3.7,
    area: 'Whitefield',
    location: 'Whitefield, Bangalore',
    price: '₹10,999',
    period: '/ Month',
    priceFormatted: '₹10,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/1254ae59ca4719.webp',
      '/images/bangalore/5f02e1748ad50f.webp',
      '/images/bangalore/7c1e43c2c3a22c.webp',
      '/images/bangalore/8aefa20c47b010.webp'
    ]
  },
  {
    id: 274,
    name: 'WorkX Brigade IRV Centre',
    badge: 'Popular',
    rating: 4.5,
    area: 'Whitefield',
    location: 'Whitefield, Bangalore',
    price: '₹6,499',
    period: '/ Month',
    priceFormatted: '₹6,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/49fa006a014eef.webp',
      '/images/bangalore/6778b84f35c978.webp',
      '/images/bangalore/f443ef38c7ee80.webp',
      '/images/bangalore/e6abec14b2f479.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 275,
    // name: 'Awfis Prestige Shantiniketan',
    // badge: 'Premium',
    // rating: 4.7,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 276,
    // name: 'Goodworks Cowork',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 277,
    // name: 'Evoma',
    // badge: 'Special Offer',
    // rating: 3.6,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 278,
    // name: 'Enzyme Park',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 279,
    // name: 'Unispace Business Center',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹8,499',
    // period: '/ Month',
    // priceFormatted: '₹8,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 280,
    // name: 'Upstart',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 281,
    // name: 'Akasa',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 282,
    // name: 'Evolve Work Studio',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 283,
    // name: 'Woodstock',
    // badge: 'Special Offer',
    // rating: 4.2,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 284,
    // name: 'Collab Cubicles',
    // badge: null,
    // rating: 4.9,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹5,499',
    // period: '/ Month',
    // priceFormatted: '₹5,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Coworking at Gopalan Millennium Tower not found on Google Maps
    // id: 285,
    // name: 'Gopalan Millennium Tower',
    // badge: null,
    // rating: 4.1,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 286,
    // name: 'Share Space',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing name is 'Incuspaze Tech Park' (its website link is the Prasad Tech Park page)
    // id: 287,
    // name: 'Incuspaze Prasad Tech Park',
    // badge: null,
    // rating: 4.9,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹8,499',
    // period: '/ Month',
    // priceFormatted: '₹8,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    id: 288,
    name: 'Featherlite Evoma',
    badge: null,
    rating: 3.6,
    area: 'Whitefield',
    location: 'Whitefield, Bangalore',
    price: '₹15,499',
    period: '/ Month',
    priceFormatted: '₹15,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/f0dcafc898f428.webp',
      '/images/bangalore/9de3d865a7fb5c.webp',
      '/images/bangalore/00aec33dc83044.webp',
      '/images/bangalore/868f1a6501de4b.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 289,
    // name: 'Regus Brigade IRV Centre',
    // badge: null,
    // rating: 4.1,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 290,
    // name: 'Workhub by Novel Office',
    // badge: 'Premium',
    // rating: 4.7,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹8,900',
    // period: '/ Month',
    // priceFormatted: '₹8,900 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: TEC Raheja Cignus not found (Google shows TEC The Earth Centre in Whitefield)
    id: 291,
    name: 'The Executive Centre Raheja Cignus',
    badge: 'Popular',
    rating: 4.5,
    area: 'Whitefield',
    location: 'Whitefield, Bangalore',
    price: '₹10,999',
    period: '/ Month',
    priceFormatted: '₹10,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/ab51a1956ef2c2.webp',
      '/images/bangalore/26f5f06d59178b.webp',
      '/images/bangalore/249f9be4edb503.webp',
      '/images/bangalore/76f8e1c6dfabbb.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 292,
    // name: 'Cowrks NXT Tower 1B',
    // badge: 'Premium',
    // rating: 4.3,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹11,499',
    // period: '/ Month',
    // priceFormatted: '₹11,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 293,
    // name: 'iSprout NR Enclave',
    // badge: null,
    // rating: 4.8,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 294,
    // name: 'Bridge+ Coworks',
    // badge: 'Popular',
    // rating: 4.7,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹13,999',
    // period: '/ Month',
    // priceFormatted: '₹13,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 295,
    // name: 'Novel Office Brigade Tech Park',
    // badge: null,
    // rating: 4.8,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Whitefield centre — same name as the Indiranagar "GoSpaze" card; separate listing
    // id: 296,
    // name: 'GoSpaze',
    // badge: null,
    // rating: 4.9,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },

  // ---------- Sanjay Nagar page (Sanjay Nagar, Marathahalli, Kadubeesanahalli, Brookefield…) ----------
  // [hidden: photos not available]
  // {
    // id: 297,
    // name: 'Bootstart Coworking – Rishab Arcade',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Sanjay Nagar',
    // location: 'Sanjay Nagar, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists Spacemakers at SL Complex, New BEL Rd, RMV 2nd Stage
    // id: 298,
    // name: 'Spacemakers',
    // badge: null,
    // rating: 4.7,
    // area: 'Sanjay Nagar',
    // location: 'Sanjay Nagar, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 299,
    // name: 'Novel Office MSR Building',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Marathahalli',
    // location: 'Marathahalli, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: 'Marenahalli' is the correct spelling of the locality (Google uses it too)
    id: 300,
    name: 'Mioffice',
    badge: null,
    rating: 4.5,
    area: 'Marenahalli',
    location: 'Marenahalli, Bangalore',
    price: '₹4,999',
    period: '/ Month',
    priceFormatted: '₹4,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/e2f5ef96973b9f.webp',
      '/images/bangalore/ac2f9cd362bd92.webp',
      '/images/bangalore/352db4cc905bd2.webp',
      '/images/bangalore/a7a6602dc3fada.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 301,
    // name: 'Awfis Soul Space Paradigm',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Marathahalli',
    // location: 'Marathahalli, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 302,
    // name: 'The Hive PTP',
    // badge: 'Premium',
    // rating: 4.2,
    // area: 'Kadubeesanahalli',
    // location: 'Kadubeesanahalli, Bangalore',
    // price: '₹12,499',
    // period: '/ Month',
    // priceFormatted: '₹12,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: the two 'Inspire Workplace' cards are separate CoFynd spaces (plans from ₹6,499 and ₹5,999, different photos)
    // id: 303,
    // name: 'Inspire Workplace',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Marathahalli',
    // location: 'Marathahalli, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: second 'Inspire Workplace' CoFynd space (inspire-workplace-marathahalli-bangalore); Google shows only one centre (id 303), so photos are CoFynd's
    id: 304,
    name: 'Inspire Workplace',
    badge: null,
    rating: null, // rating not shown on card (no usable Google rating)
    area: 'Marathahalli',
    location: 'Marathahalli, Bangalore',
    price: '₹5,999',
    period: '/ Month',
    priceFormatted: '₹5,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/14b6c7755a84a1.webp',
      '/images/bangalore/d3016caa700e9c.webp',
      '/images/bangalore/b3309b1357f258.webp',
      '/images/bangalore/c3ce7d9266dd50.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 305,
    // name: 'Innov8 Prestige Tech Platina',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Kadubeesanahalli',
    // location: 'Kadubeesanahalli, Bangalore',
    // price: '₹10,499',
    // period: '/ Month',
    // priceFormatted: '₹10,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Marathahalli centre — separate from the other GoSpaze listings
    // // NOTE: Photos from GoSpaze Mahadevapura ORR (B Narayanapura, Marathahalli); GoSpaze also has an ORR Kadubeesanahalli centre
    // id: 306,
    // name: 'GoSpaze',
    // badge: 'Premium',
    // rating: 4.6,
    // area: 'Marathahalli',
    // location: 'Marathahalli, Bangalore',
    // price: '₹8,900',
    // period: '/ Month',
    // priceFormatted: '₹8,900 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 307,
    // name: 'IndiQube Treya',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Kadubeesanahalli',
    // location: 'Kadubeesanahalli, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: 'Mallathahalli' is the standard spelling of the locality
    // id: 308,
    // name: 'IndiQube Gamma',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Mallathahalli',
    // location: 'Mallathahalli, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 309,
    // name: 'IndiQube Alpha',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Outer Ring Road',
    // location: 'Outer Ring Road, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 310,
    // name: 'Awfis Prestige Technology Park',
    // badge: 'Premium',
    // rating: 4.6,
    // area: 'Marathahalli',
    // location: 'Marathahalli, Bangalore',
    // price: '₹12,999',
    // period: '/ Month',
    // priceFormatted: '₹12,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: card said 'Kadabeesanahalli'; normalised to 'Kadubeesanahalli' like the other listings
    // id: 311,
    // name: 'IndiQube Helios',
    // badge: 'Popular',
    // rating: 3.7,
    // area: 'Kadubeesanahalli',
    // location: 'Kadubeesanahalli, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 312,
    // name: 'Smartworks DSR Techno Cube',
    // badge: 'Popular',
    // rating: 3.6,
    // area: 'Marathahalli',
    // location: 'Marathahalli, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 313,
    // name: 'IndiQube Omega',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Brookefield',
    // location: 'Brookefield, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Jorbish Space not found on Google Maps
    id: 314,
    name: 'Jorbish Space',
    badge: null,
    rating: 4.0,
    area: 'Kadubeesanahalli',
    location: 'Kadubeesanahalli, Bangalore',
    price: '₹6,499',
    period: '/ Month',
    priceFormatted: '₹6,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/0bba100ce33b9d.webp',
      '/images/bangalore/bff8a1d027def5.webp',
      '/images/bangalore/19346719c01143.webp',
      '/images/bangalore/035fa769a13496.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists Workshaala Cosmic at Salarpuria Hallmark, ORR Kadubeesanahalli
    // id: 315,
    // name: 'Workshaala Cosmic',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Marathahalli',
    // location: 'Marathahalli, Bangalore',
    // price: '₹8,499',
    // period: '/ Month',
    // priceFormatted: '₹8,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: card price ₹59,999 is CoFynd's lowest plan (₹59,999 / ₹61,999) - likely a private-office price
    // id: 316,
    // name: 'The Executive Centre Prestige Technostar',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Brookefield',
    // location: 'Brookefield, Bangalore',
    // price: '₹59,999',
    // period: '/ Month',
    // priceFormatted: '₹59,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },

  // ---------- JP Nagar, Bangalore ----------
  // [hidden: photos not available]
  // {
    // id: 317,
    // name: 'Kaarya',
    // badge: null,
    // rating: 5.0, // Google rating (card showed none)
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 318,
    // name: '91springboard',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 319,
    // name: 'Kustomwork',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    id: 320,
    name: 'Vatika Business Centre DivyaSree Chambers',
    badge: 'Popular',
    rating: 4.6,
    area: 'JP Nagar',
    location: 'JP Nagar, Bangalore',
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/7b900b839ac475.webp',
      '/images/bangalore/3d129d76547417.webp',
      '/images/bangalore/02d54ea1ad9a16.webp',
      '/images/bangalore/113856eec932ef.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 321,
    // name: 'IndiQube Miniforest',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 322,
    // name: 'IndiQube South Island',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 323,
    // name: 'Clayworks',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 324,
    // name: 'Rainmakers',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 325,
    // name: 'Hubstairs Coworks',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 326,
    // name: 'Nextcoworks',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 327,
    // name: 'Pri Coworking Hub',
    // badge: 'Popular',
    // rating: 4.7,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: JP Nagar centre — same name as the Koramangala and MG Road "Golden Square" cards; separate listing
    // id: 328,
    // name: 'Golden Square',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 329,
    // name: 'Somara Coworks',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 330,
    // name: 'Sun Square Business Hub',
    // badge: 'Special Offer',
    // rating: 3.6,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 331,
    // name: 'Cube 27 Coworks',
    // badge: 'Special Offer',
    // rating: 4.2,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 332,
    // name: 'Office Republic',
    // badge: null,
    // rating: 4.5,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹5,499',
    // period: '/ Month',
    // priceFormatted: '₹5,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 333,
    // name: 'Incubinet Aditya Complex',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: JP Nagar centre — same name as the MG Road "Flex Coworks" card; separate listing
    // id: 334,
    // name: 'Flex Coworks',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 335,
    // name: 'kustomWork 451',
    // badge: 'Premium',
    // rating: 4.8,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Found on Google Maps (9th Cross Rd, JP Nagar 3rd Phase) but the listing has no photos
    id: 336,
    name: 'Bridge Bizzhub',
    badge: null,
    rating: 4.0,
    area: 'JP Nagar',
    location: 'JP Nagar, Bangalore',
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/4fd136b0c952e0.webp',
      '/images/bangalore/a902ba0e8daf8d.webp',
      '/images/bangalore/111341f8511f0c.webp',
      '/images/bangalore/0981e4b624c882.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 337,
    // name: 'Spatium Southpark',
    // badge: null,
    // rating: 4.5,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 338,
    // name: 'Spatium Iconic',
    // badge: null,
    // rating: 4.7,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹8,499',
    // period: '/ Month',
    // priceFormatted: '₹8,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 339,
    // name: 'Hubnxtdoor',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹3,999',
    // period: '/ Month',
    // priceFormatted: '₹3,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: a second "91080 WORKSPACE" card (no rating, ₹7,499) shows the same photo — treated as a duplicate and not added
    // id: 340,
    // name: '91080 Workspace',
    // badge: null,
    // rating: 4.1,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Found on Google Maps (548, 9th Cross Rd, JP Nagar) but the listing has no photos
    id: 341,
    name: 'BizzHub Pristine',
    badge: null,
    rating: 5.0,
    area: 'JP Nagar',
    location: 'JP Nagar, Bangalore',
    price: '₹6,999',
    period: '/ Month',
    priceFormatted: '₹6,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/e7cc3ee169d10a.webp',
      '/images/bangalore/6a2af30656bf4f.webp',
      '/images/bangalore/e9973cc39a038d.webp',
      '/images/bangalore/40926a60a365d3.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 342,
    // name: 'Metro Startup Studios',
    // badge: null,
    // rating: null, // rating not shown on card (no usable Google rating)
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },

  // ---------- Jayanagar, Bangalore ----------
  // [hidden: photos not available]
  // {
    // id: 343,
    // name: 'InstaSquares',
    // badge: 'Special Offer',
    // rating: 3.8,
    // area: 'Jayanagar',
    // location: 'Jayanagar, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 344,
    // name: 'IndiQube South Mile',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Jayanagar',
    // location: 'Jayanagar, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 345,
    // name: 'IndiQube South Summit',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Jayanagar',
    // location: 'Jayanagar, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Jayanagar centre — same name as the HSR Layout "BHIVE Premium" card; separate listing
    // id: 346,
    // name: 'BHIVE Premium',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Jayanagar',
    // location: 'Jayanagar, Bangalore',
    // price: '₹8,499',
    // period: '/ Month',
    // priceFormatted: '₹8,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing is 'Synerge Co-Working Space Jayanagar'
    // id: 347,
    // name: 'Synergy Workspace',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Jayanagar',
    // location: 'Jayanagar, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 348,
    // name: 'Kolab',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Jayanagar',
    // location: 'Jayanagar, Bangalore',
    // price: '₹5,499',
    // period: '/ Month',
    // priceFormatted: '₹5,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: card price ₹23,999 is CoFynd's lowest plan (₹23,999 / ₹25,999) - likely a private-office price
    // id: 349,
    // name: 'Specico Office',
    // badge: 'Special Offer',
    // rating: 3.4,
    // area: 'Jayanagar',
    // location: 'Jayanagar, Bangalore',
    // price: '₹23,999',
    // period: '/ Month',
    // priceFormatted: '₹23,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 350,
    // name: 'Hubstairs',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Jayanagar',
    // location: 'Jayanagar, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: The SharePlus not found in Jayanagar on Google Maps
    id: 351,
    name: 'The SharePlus',
    badge: null,
    rating: null, // rating not shown on card (no usable Google rating)
    area: 'Jayanagar',
    location: 'Jayanagar, Bangalore',
    price: '₹4,999',
    period: '/ Month',
    priceFormatted: '₹4,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/b02fa72feb9dd4.webp',
      '/images/bangalore/3297690988c93d.webp',
      '/images/bangalore/d1ea093c680529.webp',
      '/images/bangalore/b1dc44bdde9b05.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 352,
    // name: 'Co Space Connect',
    // badge: null,
    // rating: 3.8,
    // area: 'Jayanagar',
    // location: 'Jayanagar, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Jayanagar centre — same name as the JP Nagar "Office Republic" card; separate listing
    // // NOTE: Google still shows this centre as open (3.9, 22 reviews, 27th Cross, Geetha Colony) with no closed flag; one recent review says it may have shut - unverified
    // id: 353,
    // name: 'Office Republic',
    // badge: null,
    // rating: 4.0,
    // area: 'Jayanagar',
    // location: 'Jayanagar, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Creasma at Vakil Square not found (Vakil Square is on Bannerghatta Rd, BTM 1st Stage)
    id: 354,
    name: 'Creasma Vakil Square',
    badge: 'Special Offer',
    rating: 4.0,
    area: 'Jayanagar',
    location: 'Jayanagar, Bangalore',
    price: '₹7,499',
    period: '/ Month',
    priceFormatted: '₹7,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/b73d6047334e31.webp',
      '/images/bangalore/3b84da0d83e75a.webp',
      '/images/bangalore/8a3a16aaf91a0a.webp',
      '/images/bangalore/45c3c70b4e68e0.webp'
    ]
  },
  // Photos added 13 Nov 2026 from https://houssed.com/property/evolve-work-studio-raj-complex-co-working-space-in-jayanagar-bangalore-5279
  {
    // NOTE: Jayanagar centre — same name as the Whitefield "Evolve Work Studio" card; separate listing
    id: 355,
    name: 'Evolve Work Studio',
    badge: 'Premium',
    rating: 4.5,
    area: 'Jayanagar',
    location: 'Jayanagar, Bangalore',
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/52099923ebe60f.webp',
      '/images/bangalore/5be9be47e48f3a.webp',
      '/images/bangalore/829cd59af9bd07.webp',
      '/images/bangalore/5c70d9699d7b70.webp',
      '/images/bangalore/47470b474a7201.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 356,
    // name: 'Indiqube Opus',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Hebbal',
    // location: 'Hebbal, Bangalore',
    // price: '₹10,499',
    // period: '/ Month',
    // priceFormatted: '₹10,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 357,
    // name: 'Enzyme Citrine',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Hebbal',
    // location: 'Hebbal, Bangalore',
    // price: '₹10,499',
    // period: '/ Month',
    // priceFormatted: '₹10,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google has only a building listing ('IndiQube Marriott The Courtyard 2', Nagavara) with no photos
    // id: 358,
    // name: 'IndiQube Marriott The Courtyard',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Hebbal',
    // location: 'Hebbal, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 359,
    // name: 'Enzyme Triumph',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Hebbal',
    // location: 'Hebbal, Bangalore',
    // price: '₹9,499',
    // period: '/ Month',
    // priceFormatted: '₹9,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it in Manyata Tech Park, Nagavara (Hebbal Outer Ring Rd) - same centre as the card
    // id: 360,
    // name: 'Regus Manyata Embassy Business Park',
    // badge: 'Premium',
    // rating: 4.1,
    // area: 'Hebbal',
    // location: 'Hebbal, Bangalore',
    // price: '₹12,099',
    // period: '/ Month',
    // priceFormatted: '₹12,099 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it as Smartworks The Cube - Karle Town Centre, near Manyata Tech Park, Nagavara
    // id: 361,
    // name: 'Smartworks The Cube',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Hebbal',
    // location: 'Hebbal, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Crescent Workspace on Google Maps is in HRBR Layout, Banaswadi - not Hebbal
    // id: 362,
    // name: 'Crescent Workspace',
    // badge: null,
    // rating: 4.9,
    // area: 'Hebbal',
    // location: 'Hebbal, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Photos are Google's 'Concolor Interiors & Concepts' (MCECHS Layout, near Jakkur/Hebbal) - matches CoFynd's description of the centre. Rating is Google's
    // id: 363,
    // name: 'Concolor',
    // badge: null,
    // rating: 4.9, // Google rating (card showed none)
    // area: 'Hebbal',
    // location: 'Hebbal, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 364,
    // name: 'Anthill IQ',
    // badge: null,
    // rating: 4.8,
    // area: 'Hebbal',
    // location: 'Hebbal, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing is 'BizzHub Workspaces (Elanz)', MSR North Tower, Manyata Tech Park
    // id: 365,
    // name: 'BizzHub Workspaces MSR North Tower',
    // badge: null,
    // rating: 4.7,
    // area: 'Hebbal',
    // location: 'Hebbal, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 366,
    // name: 'Awfis Kirloskar Tech Park',
    // badge: null,
    // rating: 4.4,
    // area: 'Hebbal',
    // location: 'Hebbal, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing is TEC Mfar Greenheart, Manyata Tech Park, Hebbal. Card price ₹59,999 is likely a private-office price
    // id: 367,
    // name: 'The Executive Centre Manyata Tech Park',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Hebbal',
    // location: 'Hebbal, Bangalore',
    // price: '₹59,999',
    // period: '/ Month',
    // priceFormatted: '₹59,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing is 'Hustle Space Origin', Kempapura, Hebbal
    // id: 368,
    // name: 'Hustle Space',
    // badge: null,
    // rating: 4.9,
    // area: 'Hebbal',
    // location: 'Hebbal, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Co-start hub on Google Maps is in AECS Layout, RMV 2nd Stage - not Rajajinagar
    id: 369,
    name: 'Co-start hub',
    badge: null,
    rating: 4.3,
    area: 'Rajajinagar',
    location: 'Rajajinagar, Bangalore',
    price: '₹6,999',
    period: '/ Month',
    priceFormatted: '₹6,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/73ed4e1df12c68.webp',
      '/images/bangalore/59e01960914427.webp',
      '/images/bangalore/bb7006db3e3261.webp',
      '/images/bangalore/961473cc9e391c.webp'
    ]
  },
   // [hidden: photos not available]
   // {
    // // NOTE: Google listing is 'Workpodz@3788', 13th Cross, Banashankari 2nd Stage
    // id: 370,
    // name: 'WorkPodz',
    // badge: 'Special Offer',
    // rating: 5.0,
    // area: 'Banashankari',
    // location: 'Banashankari, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Sree Devi Complex, NAT Rd, Gandhi Bazaar, Basavanagudi
    // id: 371,
    // name: 'Spacio Workspace Sree Devi Complex',
    // badge: null,
    // rating: 4.9,
    // area: 'Basavanagudi',
    // location: 'Basavanagudi, Bangalore',
    // price: '₹3,999',
    // period: '/ Month',
    // priceFormatted: '₹3,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Regus - Bangalore, Supreme', KR Rd, Jayanagar 7th Block. Recent Google reviews complain about refunds, sudden rent hikes and staff - check before listing
    // id: 372,
    // name: 'Regus Supreme Overseas Exports Building',
    // badge: 'Popular',
    // rating: 3.6,
    // area: 'Jayanagar',
    // location: 'Jayanagar, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing is 'Lamora Coworking', RV Rd, Basavanagudi (near Lalbagh metro)
    // id: 373,
    // name: 'Lamora',
    // badge: null,
    // rating: 5.0,
    // area: 'Basavanagudi',
    // location: 'Basavanagudi, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at ETA Mall, Binny Pete, Cottonpete
    // id: 374,
    // name: 'CIIC Coworking Space',
    // badge: null,
    // rating: 5.0,
    // area: 'Cottonpete',
    // location: 'Cottonpete, Bangalore',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: card area was just '3rd Phase'; Google lists it at ITI HBCS Layout Phase 3, Rajarajeshwari Nagar (Mysore Rd), so the area is now 'Rajarajeshwari Nagar'
    // id: 375,
    // name: 'RR Coworking',
    // badge: null,
    // rating: 5.0,
    // area: 'Rajarajeshwari Nagar',
    // location: 'Rajarajeshwari Nagar, Bangalore',
    // price: '₹3,999',
    // period: '/ Month',
    // priceFormatted: '₹3,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing is 'iKeva (an Incuspaze Company) @ Umiya Business Bay', Cessna Business Park, ORR Kadubeesanahalli, Marathahalli. Several Google reviews complain about deposit refunds - check before listing
    // id: 376,
    // name: 'iKeva Cessna Business Park',
    // badge: 'Popular',
    // rating: 3.7,
    // area: 'Marathahalli',
    // location: 'Marathahalli, Bangalore',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google only has 'WorkFlo in Ranka Junction, KR Puram' (Dooravani Nagar) - not Marathahalli
    // id: 377,
    // name: 'Oyo Workflo KR Puram',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Marathahalli',
    // location: 'Marathahalli, Bangalore',
    // price: '₹4,499',
    // period: '/ Month',
    // priceFormatted: '₹4,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
    // [hidden: photos not available]
    // {
    // id: 379,
    // name: 'Regus Tejas Arcade 527',
    // badge: 'Premium',
    // rating: 4.2,
    // area: 'Rajajinagar',
    // location: 'Rajajinagar, Bangalore',
    // price: '₹11,999',
    // period: '/ Month',
    // priceFormatted: '₹11,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 380,
    // name: 'Space-55',
    // badge: null,
    // rating: 4.9,
    // area: 'Rajajinagar',
    // location: 'Rajajinagar, Bangalore',
    // price: '₹6,399',
    // period: '/ Month',
    // priceFormatted: '₹6,399 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists 'Deskhub Bangalore' in Mahalakshmi Layout (1st Main Rd), not Rajajinagar
    // id: 381,
    // name: 'DeskHub',
    // badge: null,
    // rating: 4.7,
    // area: 'Rajajinagar',
    // location: 'Rajajinagar, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Opus Desk - Metro Mingle', next to Rajajinagar Metro (West of Chord Rd 2nd Stage). Several Google reviews describe a job scam asking candidates to pay ₹6,000 - check before listing
    // id: 382,
    // name: 'Opus Desk',
    // badge: null,
    // rating: 3.6,
    // area: 'Rajajinagar',
    // location: 'Rajajinagar, Bangalore',
    // price: '₹5,499',
    // period: '/ Month',
    // priceFormatted: '₹5,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at WTC Annexe, Dr Rajkumar Rd, Malleswaram/Rajajinagar
    // id: 383,
    // name: 'BuzzWorks WTC Annexe',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Rajajinagar',
    // location: 'Rajajinagar, Bangalore',
    // price: '₹18,999',
    // period: '/ Month',
    // priceFormatted: '₹18,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing is 'Regus - Bangalore World Trade Centre', 22nd floor, Dr Rajkumar Rd, Malleshwaram
    // id: 384,
    // name: 'Regus World Trade Tower',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Malleshwaram',
    // location: 'Malleshwaram, Bangalore',
    // price: '₹25,999',
    // period: '/ Month',
    // priceFormatted: '₹25,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Google's 'Medilenz Innovations Pvt Ltd' (Saraswathipuram) is a medical-summarisation company and could not be tied to this centre, so photos are CoFynd's
    id: 385,
    name: 'Medilenz Training Center',
    badge: 'Premium',
    rating: 4.8,
    area: 'Mahalakshmi Layout',
    location: 'Mahalakshmi Layout, Bangalore',
    price: '₹4,999',
    period: '/ Month',
    priceFormatted: '₹4,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/ee6bd13958e485.webp',
      '/images/bangalore/1971fc4be32119.webp',
      '/images/bangalore/6dc08090db28dc.webp',
      '/images/bangalore/051edcc2673b25.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists 'Share Studio' at 11th Cross, RMV Extension, Sadashiva Nagar, Malleshwaram
    // id: 386,
    // name: 'Share Studio RMV Extension',
    // badge: null,
    // rating: 4.7,
    // area: 'Malleshwaram',
    // location: 'Malleshwaram, Bangalore',
    // price: '₹4,499',
    // period: '/ Month',
    // priceFormatted: '₹4,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Level 11, Prestige Trade Tower, Palace Rd. Card price ₹59,999 is likely a private-office price
    // id: 387,
    // name: 'The Executive Centre Prestige Trade Tower',
    // badge: 'Popular',
    // rating: 3.9,
    // area: 'Palace Road',
    // location: 'Palace Road, Bangalore',
    // price: '₹59,999',
    // period: '/ Month',
    // priceFormatted: '₹59,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 388,
    // name: 'LiftX Co-Works Renault Palace Orchards',
    // badge: null,
    // rating: 4.1,
    // area: 'Sadashiva Nagar',
    // location: 'Sadashiva Nagar, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Level 3, Prestige Trade Tower, Palace Rd, High Grounds. Card price ₹44,999 is likely a private-office price
    // id: 389,
    // name: 'Corporatedge Prestige Trade Tower',
    // badge: 'Popular',
    // rating: 4.7,
    // area: 'CBD Bangalore',
    // location: 'CBD Bangalore, Bangalore',
    // price: '₹44,999',
    // period: '/ Month',
    // priceFormatted: '₹44,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Google has only a building listing for WolfPack Workspaces (39, 8th Main Rd, Vasanth Nagar) with no photos
    id: 390,
    name: 'Wolfpack Workspaces',
    badge: null,
    rating: 4.2,
    area: 'Vasanth Nagar',
    location: 'Vasanth Nagar, Bangalore',
    price: '₹8,999',
    period: '/ Month',
    priceFormatted: '₹8,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/167f07c96a963a.webp',
      '/images/bangalore/5823b7365294af.webp',
      '/images/bangalore/7c28fb7d7571b8.webp',
      '/images/bangalore/0d3b755df2566c.webp'
    ]
  },
   // [hidden: photos not available]
   // {
    // // NOTE: Google listing 'Garuda BHIVE Workspace BTM Layout Campus', BMTC Complex, Old Madiwala, BTM 2nd Stage. One review mentions job-scam activity on the day-pass floor
    // id: 391,
    // name: 'BHIVE Garuda Campus',
    // badge: 'Premium',
    // rating: 4.3,
    // area: 'BTM Layout',
    // location: 'BTM Layout, Bangalore',
    // price: '₹9,499',
    // period: '/ Month',
    // priceFormatted: '₹9,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Subramanya Arcade Tower-A, Bannerghatta Rd, BTM 1st Stage
    // id: 392,
    // name: 'IndiQube Arcade',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'BTM Layout',
    // location: 'BTM Layout, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 1A Cross Rd, Dollar Scheme Colony, BTM 1st Stage (Google rating 4.8)
    // id: 393,
    // name: 'Elite Co-Works',
    // badge: 'Premium',
    // rating: 5.0,
    // area: 'BTM Layout',
    // location: 'BTM Layout, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 394,
    // name: 'WorkRubiX',
    // badge: null,
    // rating: 5.0,
    // area: 'BTM Layout',
    // location: 'BTM Layout, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing is just 'Starttopia', 6 Outer Ring Rd, Old Madiwala, BTM 1st Stage - building name Vinir Tower not shown on Google
    // id: 395,
    // name: 'Starttopia Vinir Tower',
    // badge: 'Special Offer',
    // rating: 4.1,
    // area: 'BTM Layout',
    // location: 'BTM Layout, Bangalore',
    // price: '₹5,799',
    // period: '/ Month',
    // priceFormatted: '₹5,799 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Separate centre from the JP Nagar (325) and Jayanagar (350) Hubstairs listings. Google lists it at 27th Main, 100 Feet Ring Rd, above TATA Motors, BTM 1st Stage (Google rating 4.3)
    // id: 396,
    // name: 'Hubstairs Coworks BTM Layout',
    // badge: null,
    // rating: 4.8,
    // area: 'BTM Layout',
    // location: 'BTM Layout, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Monami hospitality / myroomie / mykhana', 7th Main Rd, BTM 2nd Stage - a PG/co-living company office; its photos show an office lounge and desks. Google rating is 3.0 with deposit-refund complaints
    // id: 397,
    // name: 'Monami Hospitality (Myroomie)',
    // badge: 'Premium',
    // rating: 4.2,
    // area: 'BTM 2nd Stage',
    // location: 'BTM 2nd Stage, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Gopalan Coworks (Innovation)', 5th Floor, Gopalan Innovation Mall, Bannerghatta Rd, JP Nagar 3rd Phase. Different centre from Gopalan Millennium Tower (285, Whitefield)
    // id: 398,
    // name: 'Gopalan Coworks',
    // badge: 'Special Offer',
    // rating: 4.5,
    // area: 'JP Nagar',
    // location: 'JP Nagar, Bangalore',
    // price: '₹8,499',
    // period: '/ Month',
    // priceFormatted: '₹8,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Market Square Mall (BBMP Commercial Plaza), Hosur Rd, Madiwala. Google rating is 4.0 and one review complains about a rude manager
    // id: 399,
    // name: 'Awfis Davanam Plaza',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Hosur Road',
    // location: 'Hosur Road, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Photo is Google's 'BL COMMERCE' building (Bilekahalli) - only 1 photo; Google has no Regus listing here
    // id: 401,
    // name: 'Regus BL Commerce',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Bannerghatta Road',
    // location: 'Bannerghatta Road, Bangalore',
    // price: '₹8,099',
    // period: '/ Month',
    // priceFormatted: '₹8,099 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
   // [hidden: photos not available]
   // {
    // // NOTE: Google lists it at 3rd Floor, Saket Callipolis, Sarjapur - Marathahalli Rd, Doddakannelli. Separate centre from Instaoffice SPD Plaza (184, Koramangala)
    // id: 402,
    // name: 'InstaOffice',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Sarjapur Road',
    // location: 'Sarjapur Road, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'The Circuit - Flexi Workspace In Sarjapur', Carmelaram, off Sarjapur Road
    // id: 403,
    // name: 'The Circuit Workspace',
    // badge: 'Premium',
    // rating: 4.7,
    // area: 'Sarjapur Road',
    // location: 'Sarjapur Road, Bangalore',
    // price: '₹12,500',
    // period: '/ Month',
    // priceFormatted: '₹12,500 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Enzyme The Hub', The Hub Unit 1, Sarjapur - Marathahalli Rd, Bellandur
    // id: 404,
    // name: 'Enzyme Office The Hub',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Bellandur',
    // location: 'Bellandur, Bangalore',
    // price: '₹9,499',
    // period: '/ Month',
    // priceFormatted: '₹9,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Outer Ring Rd, beside Microsoft Office, Ambalipura, Bellandur
    // id: 405,
    // name: 'IndiQube Edge',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Bellandur',
    // location: 'Bellandur, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
   // [hidden: photos not available]
   // {
    // // NOTE: Google lists it at Create Campus, 11 KM Arakere Bannerghatta Rd, Arekere. Separate centre from 'Clayworks' (323, JP Nagar)
    // id: 406,
    // name: 'ClayWorks Create',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Bannerghatta Road',
    // location: 'Bannerghatta Road, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Anthill IQ Workspace | Arekere', 224 Bannerghatta Rd, near Arekere Gate (Google rating 4.5). Separate centre from Anthill IQ Hebbal (364)
    // id: 407,
    // name: 'Anthill IQ',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Bannerghatta Road',
    // location: 'Bannerghatta Road, Bangalore',
    // price: '₹5,499',
    // period: '/ Month',
    // priceFormatted: '₹5,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google only has Evolve Work Studio on Begur - Koppa Rd, Yelenahalli, Begur - not Bannerghatta Road. Your file already has Evolve Work Studio in Whitefield (282) and Jayanagar (355)
    // id: 408,
    // name: 'Evolve Work Studio',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Bannerghatta Road',
    // location: 'Bannerghatta Road, Bangalore',
    // price: '₹5,499',
    // period: '/ Month',
    // priceFormatted: '₹5,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Photo is Google's 'The Fairway Business Park' building on Embassy Golf Links Rd, Challaghatta (not Bellandur). Card price ₹25,999 is likely a private-office price
    // id: 409,
    // name: 'Regus Fairway Business Park',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Bellandur',
    // location: 'Bellandur, Bangalore',
    // price: '₹25,999',
    // period: '/ Month',
    // priceFormatted: '₹25,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing is just 'BizzHub', A/7 KHB Colony, 5th Block, Koramangala - Google reviews call it BizzHub Inspire
    // id: 410,
    // name: 'BizzHub Inspire',
    // badge: null,
    // rating: 4.0,
    // area: 'Koramangala',
    // location: 'Koramangala, Bangalore',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
   // [hidden: photos not available]
   // {
    // // NOTE: Google lists it at Vajram Esteva, Marathahalli-Sarjapur ORR, Devarabisanahalli, Bellandur (Google rating 4.2)
    // id: 411,
    // name: 'Awfis Vajram Esteva',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Bellandur',
    // location: 'Bellandur, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: CoFynd put this in Nagavara; Google lists Smartworks Vaishnavi Tech Park at Bellandur Gate, Sarjapur Main Rd, so the area is now Bellandur. Rating is Google's (3.8, 216 reviews)
    // id: 412,
    // name: 'Smartworks Vaishnavi Tech Park',
    // badge: 'Popular',
    // rating: 3.8, // Google rating (card showed none)
    // area: 'Bellandur',
    // location: 'Bellandur, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Innov8 Coworking Space Mantri Bellandur Outer Ring Road', 5th floor, Devarabisanahalli (Google rating 4.7)
    // id: 413,
    // name: 'Innov8 Mantri',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Bellandur',
    // location: 'Bellandur, Bangalore',
    // price: '₹10,499',
    // period: '/ Month',
    // priceFormatted: '₹10,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Towers C & D, Global Technology Park, Outer Ring Rd, Bellandur. Some Google reviews complain about management and parking
    // id: 414,
    // name: 'Smartworks Global Technology Park',
    // badge: 'Premium',
    // rating: 4.3,
    // area: 'Outer Ring Road',
    // location: 'Outer Ring Road, Bangalore',
    // price: '₹14,999',
    // period: '/ Month',
    // priceFormatted: '₹14,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing '2gethr @ORR', Tower-B Mantri Commercio, Outer Ring Rd, near Sakra World Hospital
    // id: 415,
    // name: '2gethr',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Outer Ring Road',
    // location: 'Outer Ring Road, Bangalore',
    // price: '₹10,499',
    // period: '/ Month',
    // priceFormatted: '₹10,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists 'lad workspaces' at Site No 12, Outer Ring Rd, Bellandur; most Google reviews are about office furniture they sell, but the photos were checked and show a real workspace (desks, glass cabins)
    // id: 416,
    // name: 'Lad Workspaces',
    // badge: null,
    // rating: 4.2,
    // area: 'Bellandur',
    // location: 'Bellandur, Bangalore',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Survey No 133/2, Outer Ring Rd, behind Embassy Tech Village, Bhoganhalli (Bellandur PIN 560103). Google rating is 4.4; one review complains about lifts and small washrooms
    // id: 417,
    // name: 'Incuspaze Qube',
    // badge: null,
    // rating: 5.0,
    // area: 'Bellandur',
    // location: 'Bellandur, Bangalore',
    // price: '₹9,899',
    // period: '/ Month',
    // priceFormatted: '₹9,899 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'COWRKS Bellandur, Ecoworld 6A' (brand is spelt COWRKS), Ground Floor, Ecoworld Bay Area, Outer Ring Rd
    // id: 418,
    // name: 'Coworks Ecoworld 6A',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Bellandur',
    // location: 'Bellandur, Bangalore',
    // price: '₹20,799',
    // period: '/ Month',
    // priceFormatted: '₹20,799 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Spatium Commercio', Mantri Commercio Tower-A, Outer Ring Rd, Bellandur
    // id: 419,
    // name: 'Spatium Commercio Mantri Commercio',
    // badge: null,
    // rating: 5.0,
    // area: 'Bellandur',
    // location: 'Bellandur, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Aurbis business parks', 58/7 Outer Ring Rd, Devarabisanahalli. Separate centre from Aurbis Concord (232, MG Road)
    // id: 420,
    // name: 'Aurbis ORR',
    // badge: null,
    // rating: 4.0,
    // area: 'Outer Ring Road',
    // location: 'Outer Ring Road, Bangalore',
    // price: '₹11,999',
    // period: '/ Month',
    // priceFormatted: '₹11,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Helios Business Park, 150 Outer Ring Rd, Kadubeesanahalli. Card price ₹59,999 is likely a private-office price
    // id: 421,
    // name: 'The Executive Centre Helios Business Park',
    // badge: null,
    // rating: 4.5,
    // area: 'Outer Ring Road',
    // location: 'Outer Ring Road, Bangalore',
    // price: '₹59,999',
    // period: '/ Month',
    // priceFormatted: '₹59,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
   // [hidden: photos not available]
   // {
    // // NOTE: Google lists 'Bubblespace Coworking' at 824 HRBR Layout 1st Block, Kalyan Nagar
    // id: 422,
    // name: 'Bubblespace',
    // badge: 'Popular',
    // rating: 4.7,
    // area: 'Kalyan Nagar',
    // location: 'Kalyan Nagar, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google has no WorkMatterz listing in Kalyan Nagar (or anywhere in Bengaluru)
    // id: 423,
    // name: 'WorkMatterz',
    // badge: null,
    // rating: 3.9,
    // area: 'Kalyan Nagar',
    // location: 'Kalyan Nagar, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Google only has 'Cubix BPO Services private limited' (Babusapalya, Kalyan Nagar) - a BPO company, not a coworking listing, rating 3.7 and its only photo is unrelated
    id: 424,
    name: 'Cubix Coworking',
    badge: null,
    rating: 5.0,
    area: 'Kalyan Nagar',
    location: 'Kalyan Nagar, Bangalore',
    price: '₹5,999',
    period: '/ Month',
    priceFormatted: '₹5,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/aef2ccd977f163.webp',
      '/images/bangalore/378a6ff69dfb29.webp',
      '/images/bangalore/c57e0908212007.webp',
      '/images/bangalore/cf0da36a3cff2c.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 5AC-614, 2nd Cross Rd, HRBR Layout 2nd Block (Google rating 4.9)
    // id: 425,
    // name: 'Kaizen Workspace',
    // badge: null,
    // rating: 4.9, // Google rating (card showed none)
    // area: 'Kalyan Nagar',
    // location: 'Kalyan Nagar, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Venus Communitii', Venus Hebron, 4th G Main Rd, HRBR Layout 2nd Block; photos show a branded lounge/common area. Google rating is 3.5 and most reviews are co-living/accommodation complaints (broken facilities, rude staff)
    // id: 426,
    // name: 'Venus communiti',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Kalyan Nagar',
    // location: 'Kalyan Nagar, Bangalore',
    // price: '₹15,999',
    // period: '/ Month',
    // priceFormatted: '₹15,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Google has no 'IndiQube Iniche' listing on Outer Ring Road
    id: 427,
    name: 'IndiQube Iniche',
    badge: 'Popular',
    rating: 4.3,
    area: 'Outer Ring Road',
    location: 'Outer Ring Road, Bangalore',
    price: '₹8,499',
    period: '/ Month',
    priceFormatted: '₹8,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/fe00427850cb06.webp',
      '/images/bangalore/b8d625c908bf58.webp',
      '/images/bangalore/27c36e130b59ac.webp',
      '/images/bangalore/7b0ff97d48b068.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 1383, 3rd Floor, HBR Layout 5th Block, above Axis Bank, ORR service road
    // id: 428,
    // name: 'Dex Co Work',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'HBR Layout',
    // location: 'HBR Layout, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google has only the 'ITC Green Centre' tech park (Dodda Banaswadi Main Rd, Maruthi Sevanagar) - no Corporatedge listing. Card price ₹35,999 is likely a private-office price
    // id: 429,
    // name: 'Corporatedge ITC Green Centre',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Maruthi Sevanagar',
    // location: 'Maruthi Sevanagar, Bangalore',
    // price: '₹35,999',
    // period: '/ Month',
    // priceFormatted: '₹35,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 2nd Main Rd, East of NGEF Layout, Kasturi Nagar (Google rating 4.8). Colive is mainly a co-living brand, but the photos were checked and show desks and meeting areas, not rooms
    // id: 430,
    // name: 'Colive Premerio Towers',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Kasturi Nagar',
    // location: 'Kasturi Nagar, Bangalore',
    // price: '₹3,999',
    // period: '/ Month',
    // priceFormatted: '₹3,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google has two Work2Gather centres in Kasturi Nagar; photos are from the Ambika Corner, 3rd Cross Rd one (rating 4.9, matches the card). The other is at MS Plaza, 5th Main Rd
    // id: 431,
    // name: 'Work2Gather',
    // badge: null,
    // rating: 4.9,
    // area: 'Kasturi Nagar',
    // location: 'Kasturi Nagar, Bangalore',
    // price: '₹5,499',
    // period: '/ Month',
    // priceFormatted: '₹5,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Elite by Awfis - Manyata Tech Park', 4th floor, MFAR Manyata Tech Park, Nagavara (Google rating 4.9)
    // id: 432,
    // name: 'Awfis Manyata Tech Park',
    // badge: 'Premium',
    // rating: 5.0,
    // area: 'Nagavara',
    // location: 'Nagavara, Bangalore',
    // price: '₹15,999',
    // period: '/ Month',
    // priceFormatted: '₹15,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing '315Work Avenue - GKC Complex, Domlur', 257 8th Main Rd, Amarjyoti Layout, Domlur
    // id: 433,
    // name: '315Work Avenue',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Domlur',
    // location: 'Domlur, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 100 Feet Rd, Amar Jyothi HBCS Layout, Domlur I Stage (Google rating 4.2)
    // id: 434,
    // name: 'IndiQube Epsilon',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Domlur',
    // location: 'Domlur, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists Workden at 313 Patel Ram Reddy Rd, K.R. Colony, Domlur (rating 4.1, 137 reviews, matches the card). Confirmed a different centre from the Indiranagar 'Workden' (id 261, 100 Feet Rd)
    // id: 435,
    // name: 'Workden',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Domlur',
    // location: 'Domlur, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'TRINITY coworking space', 26/A Patel Ram Reddy Rd, K.R. Colony, Domlur
    // id: 436,
    // name: 'TRINITY',
    // badge: null,
    // rating: 4.5,
    // area: 'Domlur',
    // location: 'Domlur, Bangalore',
    // price: '₹4,199',
    // period: '/ Month',
    // priceFormatted: '₹4,199 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Enzyme Offices - CF', 4 Kempegowda Service Rd, HAL Old Airport Rd, Domlur I Stage. Google rating is 4.1 and one review accuses it of pushing EMI course sign-ups on students - check before listing
    // id: 437,
    // name: 'Enzyme Offices',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Domlur',
    // location: 'Domlur, Bangalore',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'BizzHub (Esquire)', 1st Floor, Tower B, Diamond District, HAL Old Airport Rd - Google tags the address as Kodihalli (Domlur border, PIN 560008)
    // id: 438,
    // name: 'BizzHub Esquire',
    // badge: null,
    // rating: 5.0,
    // area: 'Domlur',
    // location: 'Domlur, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 23 HAL Old Airport Rd, HAL 2nd Stage, Kodihalli
    // id: 439,
    // name: 'IndiQube The Leela',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Kodihalli',
    // location: 'Kodihalli, Bangalore',
    // price: '₹10,499',
    // period: '/ Month',
    // priceFormatted: '₹10,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists IndiQube Amber at Maruthi Infotech Center, 100 Feet Rd, Domlur - not Old Airport Road
    // id: 440,
    // name: 'IndiQube Amber',
    // badge: null,
    // rating: null, // rating not shown on card (no usable Google rating)
    // area: 'Old Airport Road',
    // location: 'Old Airport Road, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Photos are Google's 'Bowvan pvt limited' (Krishnananda Nagar, Nagarbhavi), matched to CoFynd's 'myntworks Krishnananda Nagar' by locality and the same 3.9 rating
    // id: 441,
    // name: 'myntworks',
    // badge: 'Special Offer',
    // rating: 3.9,
    // area: 'Outer Ring Road',
    // location: 'Outer Ring Road, Bangalore',
    // price: '₹3,299',
    // period: '/ Month',
    // priceFormatted: '₹3,299 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Work365 Spaces | Coworking Spaces in Kengeri', Prema Enclave, Outer Ring Rd, Kengeri Satellite Town (Google rating 5.0). Separate centre from Work365 Spaces Indiranagar (248)
    // id: 442,
    // name: 'Work365 Spaces',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Outer Ring Road',
    // location: 'Outer Ring Road, Bangalore',
    // price: '₹5,499',
    // period: '/ Month',
    // priceFormatted: '₹5,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Magaji Inspire, Outer Ring Rd, BDA Layout 2nd Stage, Nagarbhavi (west Bengaluru ORR)
    // id: 443,
    // name: 'Work Theater',
    // badge: null,
    // rating: 4.9,
    // area: 'Outer Ring Road',
    // location: 'Outer Ring Road, Bangalore',
    // price: '₹6,299',
    // period: '/ Month',
    // priceFormatted: '₹6,299 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'COWRKS Residency Road, Purva Premier', 135/1 Residency Rd (brand is spelt COWRKS; Google rating 4.6). Card price ₹25,999 is likely a private-office price
    // id: 444,
    // name: 'Cowrks Purva Premier',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Residency Road',
    // location: 'Residency Road, Bangalore',
    // price: '₹25,999',
    // period: '/ Month',
    // priceFormatted: '₹25,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Sabari Complex, National Plaza, 24 Field Marshal Cariappa Rd (Residency Rd), Ashok Nagar
    // id: 445,
    // name: 'Awfis Residency Road',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Residency Road',
    // location: 'Residency Road, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 6 Richmond Rd, Shanthala Nagar (Richmond Circle end of Residency Rd); Google rating 4.6
    // id: 446,
    // name: 'Awfis Residency Square',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Residency Road',
    // location: 'Residency Road, Bangalore',
    // price: '₹11,999',
    // period: '/ Month',
    // priceFormatted: '₹11,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Energen Works LLP', 11th Floor, HMG Ambassador, 137 Residency Rd. Google lists it as a corporate office with only 1 review (1.0) - photos are from the owner's account
    // id: 447,
    // name: 'Energen Works',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Residency Road',
    // location: 'Residency Road, Bangalore',
    // price: '₹11,999',
    // period: '/ Month',
    // priceFormatted: '₹11,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Google only has the 'Janardhana Towers' building (Field Marshal Cariappa Rd, Ashok Nagar) - no Business Hut listing or photos
    id: 448,
    name: 'Business Hut Janardhan Towers',
    badge: null,
    rating: 4.0,
    area: 'Ashok Nagar',
    location: 'Ashok Nagar, Bangalore',
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/18803a3fa119a3.webp',
      '/images/bangalore/8f9c1dce782614.webp',
      '/images/bangalore/ce15ca74664f71.webp',
      '/images/bangalore/afb1524a14c089.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 16/2 Residency Rd, Shanthala Nagar, Ashok Nagar (Google rating 4.5)
    // id: 449,
    // name: 'Awfis Prestige DotCom',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it on St Mark's Rd, Shanthala Nagar, Ashok Nagar (Google rating 4.1). Reviews mention limited parking
    // id: 450,
    // name: 'IndiQube Sapphire',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it on Raja Ram Mohan Roy Rd, Ashok Nagar. Rated 3.4 on Google with several complaints about AC not working and poor maintenance - check before listing
    // id: 452,
    // name: 'Smartworks Prestige Zeenath',
    // badge: 'Popular',
    // rating: 3.4,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Capsule Workspace', 3rd Floor, Shubharam Complex, next to Trinity Metro, Craig Park Layout, Ashok Nagar (Google rating 4.8)
    // id: 453,
    // name: 'Capsule Works Shubharam Complex',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 32 Richmond Rd, Shanthala Nagar, Richmond Town
    // id: 454,
    // name: 'IndiQube Penta',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Richmond Town',
    // location: 'Richmond Town, Bangalore',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 14 Walton Rd, Shanthala Nagar, Ashok Nagar
    // id: 455,
    // name: 'IndiQube Grandeur',
    // badge: 'Premium',
    // rating: 4.6,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹10,499',
    // period: '/ Month',
    // priceFormatted: '₹10,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Photos are Google's 'The Executive Centre' (Level 11, Canberra, UB City, Ashok Nagar). Card price ₹59,999 is likely a private-office price
    // id: 456,
    // name: 'The Executive Centre UB City',
    // badge: null,
    // rating: 4.3,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹59,999',
    // period: '/ Month',
    // priceFormatted: '₹59,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },

  // [hidden: photos not available]
  // {
    // // NOTE: Photos are Google's 'Regus - Bangalore CBD' (Level 9, Raheja Towers). Your file also has 'Quest Offices Raheja Towers' (227, MG Road) in the same building
    // id: 457,
    // name: 'Regus Raheja Towers',
    // badge: 'Popular',
    // rating: 3.5,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Regus - Bangalore UB City', Level 15, UB City Concorde Towers, Vittal Mallya Rd, Ashok Nagar. Card price ₹25,199 is likely a private-office price
    // id: 458,
    // name: 'Regus Concorde Towers',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹25,199',
    // period: '/ Month',
    // priceFormatted: '₹25,199 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 15 Commissariat Rd, Ashok Nagar (Google rating 4.4)
    // id: 459,
    // name: 'IndiQube Platina',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Awfis MG Road Raheja Towers', 7th floor, Raheja Towers, 26/27 MG Rd, Ashok Nagar (Google rating 4.5)
    // id: 460,
    // name: 'Awfis Raheja Towers',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Level 10, Concorde, UB City, Vittal Mallya Rd, Ashok Nagar. Card price ₹44,999 is likely a private-office price
    // id: 461,
    // name: 'Corporatedge UB City',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹44,999',
    // period: '/ Month',
    // priceFormatted: '₹44,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 93 Field Marshal Cariappa Rd, Shanthala Nagar, Ashok Nagar
    // id: 462,
    // name: 'Smartworks Sargod Imperial',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹11,999',
    // period: '/ Month',
    // priceFormatted: '₹11,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Card has no branch number. Photos are from 'Beginest Harbor 5', 72 3rd Cross, Residency Rd, Ashok Nagar (rating 4.4, matches the card). Beginest also has Harbor 8 on Castle St, Ashok Nagar
    // id: 463,
    // name: 'Beginest Harbor',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 206 MG Rd, Craig Park Layout, Ashok Nagar (Google rating 4.3)
    // id: 464,
    // name: 'IndiQube Logos',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹12,999',
    // period: '/ Month',
    // priceFormatted: '₹12,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 8th floor, Raheja Towers, 26 MG Rd, Ashok Nagar. Separate centre from 'Trend Works Estate' (231, MG Road)
    // id: 465,
    // name: 'Trend Works Raheja Tower',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹17,999',
    // period: '/ Month',
    // priceFormatted: '₹17,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Awfis Saint Marks Road Samrah Plaza', 1st Floor, Samrah Plaza, St Mark's Rd, Ashok Nagar (Google rating 4.5)
    // id: 466,
    // name: 'Awfis Samrah Plaza',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'ClayWorks', 2nd Floor, Sobha Alexander Plaza, Commissariat Rd, Ashok Nagar
    // id: 467,
    // name: 'Clayworks Sobha Alexander Plaza',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Skav 909 Building, Lavelle Road, Ashok Nagar
    // id: 468,
    // name: 'Awfis Lavelle Road',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹12,499',
    // period: '/ Month',
    // priceFormatted: '₹12,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 4th & 5th floor, Prestige Towers, UB City, Vittal Mallya Rd, Ashok Nagar (Google rating 4.7)
    // id: 469,
    // name: 'Awfis Prestige UB City',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹15,999',
    // period: '/ Month',
    // priceFormatted: '₹15,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Cove Offices Richmond Road', 3rd Floor, Raheja Plaza, Richmond Rd, Ashok Nagar (Google rating 4.6)
    // id: 470,
    // name: 'Cove Offices Raheja Plaza',
    // badge: null,
    // rating: 4.8,
    // area: 'Ashok Nagar',
    // location: 'Ashok Nagar, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing '91Springboard ITPL Main Road, Mahadevapura', 5th floor, Trifecta Adatto, Garudachar Palya
    // id: 471,
    // name: '91Springboard ITPL',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Mahadevapura',
    // location: 'Mahadevapura, Bangalore',
    // price: '₹10,999',
    // period: '/ Month',
    // priceFormatted: '₹10,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Summit-B, 11th-12th Floor, Brigade Metropolis, ITPL Main Rd, Garudachar Palya, Mahadevapura (Google rating 4.8)
    // id: 472,
    // name: 'Awfis Brigade Metropolis',
    // badge: 'Premium',
    // rating: 5.0,
    // area: 'Mahadevapura',
    // location: 'Mahadevapura, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Summit A & B, Brigade Metropolis, Garudachar Palya, Mahadevapura (Google rating 4.2). Some recent reviews mention poor washroom maintenance
    // id: 473,
    // name: 'BHIVE Premium Brigade Metropolis',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Mahadevapura',
    // location: 'Mahadevapura, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 3rd Floor, Geetha Towers, Outer Ring Rd, B Narayanapura, Mahadevapura. Google has only 2 photos (user-uploaded) and no rating for this listing
    // id: 474,
    // name: 'Collab Desks',
    // badge: null,
    // rating: null, // rating not shown on card (no usable Google rating)
    // area: 'Mahadevapura',
    // location: 'Mahadevapura, Bangalore',
    // price: '₹8,259',
    // period: '/ Month',
    // priceFormatted: '₹8,259 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'GoSpaze - Coworking Centre in Mahadevapura ORR', B Narayanapura (Google rating 4.8). Separate centre from your other GoSpaze listings (157, 263, 296, 306)
    // id: 475,
    // name: 'GoSpaze',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Mahadevapura',
    // location: 'Mahadevapura, Bangalore',
    // price: '₹8,900',
    // period: '/ Month',
    // priceFormatted: '₹8,900 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  {
    // NOTE: Google lists it at 12th Floor, Crescent 3, ITPL Main Rd, Whitefield, but the listing has no photos
    id: 477,
    name: 'Awfis Prestige Shantiniketan 2',
    badge: 'Popular',
    rating: 4.5,
    area: 'Whitefield',
    location: 'Whitefield, Bangalore',
    price: '₹9,999',
    period: '/ Month',
    priceFormatted: '₹9,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/e5e1be81903c68.webp',
      '/images/bangalore/31365cf781a482.webp',
      '/images/bangalore/9839bb4d4a78b4.webp',
      '/images/bangalore/10416ebdf31c64.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it on Seetharampalya - Hoodi Rd, Hoodi
    // id: 478,
    // name: 'Enzyme Legacy',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Hoodi',
    // location: 'Hoodi, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 2nd floor, Crescent Tower 4, Prestige Shantiniketan, Thigalarapalya (Whitefield); the card's area 'Uttarahalli Hobli' was a CoFynd error, now Whitefield. Some reviews complain about maintenance and slow responses
    // id: 479,
    // name: 'Spaces Shantiniketan',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Whitefield',
    // location: 'Whitefield, Bangalore',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: card has no centre name. Photos are Google's 'Awfis' at Dayananda Sagar University, Kudlu Gate (Hosur Road), matching CoFynd's 'Awfis' (awfis-hosur-road); separate from Davanam Plaza (id 399)
    // id: 480,
    // name: 'Awfis',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Hosur Road',
    // location: 'Hosur Road, Bangalore',
    // price: '₹9,499',
    // period: '/ Month',
    // priceFormatted: '₹9,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 1st & 2nd Floor, Ibis Hotel, 26/1 Hosur Rd, near Silk Board Junction, Bommanahalli (Google rating 4.7)
    // id: 481,
    // name: 'IndiQube Aura',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Hosur Road',
    // location: 'Hosur Road, Bangalore',
    // price: '₹8,999',
    // period: '/ Month',
    // priceFormatted: '₹8,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Enzyme NPR', NPR Complex, 614 Vajpayee Nagar, Hosur Rd, Hongasandra (Google rating 4.5)
    // id: 482,
    // name: 'Enzyme NPR Coworking',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Hosur Road',
    // location: 'Hosur Road, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at Hosur Rd, Kudlu Gate. Large tech park (1,396 reviews) - recent reviews complain about power cuts, lift waits and waterlogging; check before listing
    // id: 483,
    // name: 'Novel Tech Park',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Hosur Road',
    // location: 'Hosur Road, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Unispace - Coworking and Business Center', Uma Sree Dream World, Hosur Rd, Kudlu Gate. Separate centre from 'Unispace Business Center' (279, Whitefield)
    // id: 484,
    // name: 'Unispace Coworking',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Hosur Road',
    // location: 'Hosur Road, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google lists it at 17/9B Hosur Rd, Roopena Agrahara (BTM 2nd Stage side); Google rating 3.8
    // id: 485,
    // name: 'Enzyme Vista',
    // badge: 'Special Offer',
    // rating: 3.0,
    // area: 'Hosur Road',
    // location: 'Hosur Road, Bangalore',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'SmartHive Workspace', 1st Floor, Shrinidhi Ascend, 30/31 Hosur Rd, Bandepalya (Google rating 4.3, only 4 reviews)
    // id: 486,
    // name: 'SmartHive',
    // badge: null,
    // rating: 5.0,
    // area: 'Hosur Road',
    // location: 'Hosur Road, Bangalore',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'Simpliwork Offices Private Limited', 2nd Floor, Vaswani Centropolis, Langford Rd, Shanti Nagar (Google rating 3.4)
    // id: 487,
    // name: 'Simpliwork',
    // badge: null,
    // rating: 3.2,
    // area: 'Shanthi Nagar',
    // location: 'Shanthi Nagar, Bangalore',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'COWRKS New Indiranagar, Infinity Tower B', RMZ Infinity, Old Madras Rd, Benniganahalli, Sadanandanagar (brand is spelt COWRKS; Google rating 4.6). Card price ₹20,799 is likely a private-office/premium price
    // id: 488,
    // name: 'Cowrks RMZ Infinity',
    // badge: 'Premium',
    // rating: 4.6,
    // area: 'Sadanandanagar',
    // location: 'Sadanandanagar, Bangalore',
    // price: '₹20,799',
    // period: '/ Month',
    // priceFormatted: '₹20,799 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // // NOTE: Google listing 'BuzzWorks at Brigade Tech Gardens', 1st Floor, Butterfly Block, Brigade Tech Gardens, ITPL Main Rd, Brookefield (Google rating 3.2, only 5 ratings)
    // id: 489,
    // name: 'BuzzWorks Brigade Tech Gardens',
    // badge: 'Popular',
    // rating: 3.2,
    // area: 'Brookefield',
    // location: 'Brookefield, Bangalore',
    // price: '₹15,999',
    // period: '/ Month',
    // priceFormatted: '₹15,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  

];

export const SPACES_PER_PAGE = 16;

export const paginationData = {
  totalPages: Math.ceil(bangaloreSpaces.length / SPACES_PER_PAGE),
  initialPage: 1
};

export const allBangaloreOfficeCards = bangaloreSpaces;

export const getBangaloreOfficeCardById = (id) => findOfficeBySlug(allBangaloreOfficeCards, id, "bangalore");
export const getBangaloreOfficeSlug = (space) => officePath(allBangaloreOfficeCards, space, "bangalore");

// Aliases for compatibility
export const bangaloreAreas = bangaloreNeighborhoods;
export const areas = bangaloreNeighborhoods;
export const spaces = bangaloreSpaces;
export default { areas: bangaloreNeighborhoods, spaces: bangaloreSpaces };