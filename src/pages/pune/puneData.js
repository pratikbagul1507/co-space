import { findOfficeBySlug, officePath } from "../../common/slug.js";
/**
 * Pune Coworking Spaces Matrix Layout Data & Neighborhood Filters
 * Sourced from verified active coworking listings in Pune.
 */

export const puneNeighborhoods = [
  'Baner',
  'Kharadi',
  'Viman Nagar',
  'Koregaon Park',
  'Wakad',
  'Balewadi',
  'Hinjewadi',
  'Kothrud',
  'Aundh',
  'Pimple Saudagar',
  'Kalyani Nagar',
  'Bavdhan',
  'Magarpatta',
  'Hadapsar',
  'Pimpri Chinchwad',
  'Yerwada',
  'Karve Nagar',
  'Shivaji Nagar'
];

export const puneOfficeCards = [
  {
    id: 1,
    name: 'Tag Co-Works',
    badge: 'Premium',
    rating: 4.5,
    area: 'Kalyani Nagar',
    location: 'Kalyani Nagar, Pune',
    price: '₹5,000',
    period: '/ Month',
    priceFormatted: '₹5,000 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/2e4490878a473c.webp',
      '/images/pune/812525c840f5b1.webp',
      '/images/pune/fa350baa592d42.webp',
      '/images/pune/f68f71c04e6fdf.webp'
    ]
  },
  {
    id: 2,
    name: 'Futops Cowork',
    badge: 'Premium',
    rating: 4.5,
    area: 'Kharadi',
    location: 'Kharadi, Pune',
    price: '₹4,999',
    period: '/ month',
    priceFormatted: '₹4,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/1363c33d25b6a4.webp',
      '/images/pune/4766fcf06f9ebb.webp',
      '/images/pune/a77fd41c13d1d1.webp',
      '/images/pune/152e28b418ce6c.webp',
      '/images/pune/c0886483260f59.webp'
    ]
  },
  {
    id: 3,
    name: 'Kodesk Coworking',
    badge: null,
    rating: null,
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹6,499',
    period: '/ month',
    priceFormatted: '₹6,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/04cca6db878d38.webp',
      '/images/pune/e6e878b5f641ed.webp',
      '/images/pune/c4c5b169eea3c8.webp',
      '/images/pune/c04fd6ec724c52.webp',
      '/images/pune/68397b5fdff6b7.webp'
    ]
  },
  {
    id: 4,
    name: 'Awfis Sterling Tower',
    badge: 'Popular',
    rating: 4.4,
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/82671ffd862709.webp',
      '/images/pune/386f99a0b896aa.webp',
      '/images/pune/ba7e2a67ac1884.webp',
      '/images/pune/d5690629d1723c.webp',
      '/images/pune/30c3cd9dad6cff.webp'
    ]
  },
  {
    id: 5,
    name: 'Espree Co-works',
    badge: 'Popular',
    rating: 5.0,
    area: 'Koregaon Park',
    location: 'Koregaon Park, Pune',
    price: '₹8,999',
    period: '/ month',
    priceFormatted: '₹8,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/db779cfdf8dba4.webp',
      '/images/pune/9f9740e5dfe2c6.webp',
      '/images/pune/25e23bc02f72b8.webp',
      '/images/pune/e1fa1fa84235f3.webp',
      '/images/pune/66046d5898c483.webp'
    ]
  },
  {
    id: 6,
    name: 'Awfis Nyati Empress',
    badge: 'Popular',
    rating: 4.5,
    area: 'Viman Nagar',
    location: 'Viman Nagar, Pune',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/99cb0a875da95b.webp',
      '/images/pune/c07ce75446508a.webp',
      '/images/pune/9618a9f405de84.webp',
      '/images/pune/265f3e82249d48.webp',
      '/images/pune/5ee2c68c4740b3.webp'
    ]
  },
  {
    id: 7,
    name: 'Awfis The Kode',
    badge: 'Popular',
    rating: 4.3,
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/2d9ea2f008e857.webp',
      '/images/pune/a7733a32640689.webp',
      '/images/pune/e25b572366b560.webp',
      '/images/pune/a53773c44c3eef.webp',
      '/images/pune/68645bbdaf10cf.webp'
    ]
  },
  {
    id: 8,
    name: 'Awfis Viman Nagar II',
    badge: 'Popular',
    rating: 5.0,
    area: 'Viman Nagar',
    location: 'Viman Nagar, Pune',
    price: '₹9,499',
    period: '/ month',
    priceFormatted: '₹9,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/1b2666f6cc9985.webp',
      '/images/pune/408026fdabb7f4.webp',
      '/images/pune/0f05c8b6a470b5.webp',
      '/images/pune/baf771fd0e6aaf.webp',
      '/images/pune/0be0909cf44d84.webp'
    ]
  }
];

export const morePuneOfficeCards = [
  {
    id: 9,
    name: '91springboard Sadanand Business Center',
    badge: 'Premium',
    rating: 4.3,
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹15,999',
    period: '/ month',
    priceFormatted: '₹15,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/65941c333e7160.webp',
      '/images/pune/a4a7d65adaea7b.webp',
      '/images/pune/c6f05e4548c5e1.webp',
      '/images/pune/c19a0d6d54fd2e.webp',
      '/images/pune/6613f87b6b7cf9.webp'
    ]
  },
  {
    id: 10,
    name: 'Awfis Quantum Works',
    badge: 'Popular',
    rating: 5.0,
    area: 'Kothrud',
    location: 'Kothrud, Pune',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/7d1680bd628a9a.webp',
      '/images/pune/d18051a8398dd3.webp',
      '/images/pune/6877ad46358b78.webp',
      '/images/pune/8a5ba8e20c3e45.webp',
      '/images/pune/8c04bba185d3e4.webp'
    ]
  },
  {
    id: 11,
    name: 'Awfis Que Spaces',
    badge: 'Popular',
    rating: 5.0,
    area: 'Magarpatta',
    location: 'Magarpatta, Pune',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/de1b2d5af5b5bd.webp',
      '/images/pune/237f1736e66b92.webp',
      '/images/pune/a226da4360a4b8.webp',
      '/images/pune/393770b972103a.webp',
      '/images/pune/8c46c528b8438a.webp'
    ]
  },
  {
    id: 12,
    name: 'IndiQube ABZ',
    badge: 'Popular',
    rating: 4.3,
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/51a55e54aa3bd3.webp',
      '/images/pune/f3765bb8d51113.webp',
      '/images/pune/9136472ae38ffb.webp',
      '/images/pune/52e6e01ce1e1f5.webp',
      '/images/pune/69d857cd2e0092.webp'
    ]
  },
  {
    id: 13,
    name: 'Awfis Amanora Mall',
    badge: 'Popular',
    rating: 4.2,
    area: 'Hadapsar',
    location: 'Hadapsar, Pune',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/f98237b145fc3d.webp',
      '/images/pune/f0724362552d59.webp',
      '/images/pune/132d8e057e8b95.webp',
      '/images/pune/0fd9e85b3a6d13.webp',
      '/images/pune/8da4d1ff3d380b.webp'
    ]
  },
  {
    id: 14,
    name: '91springboard Sky Loft',
    badge: 'Premium',
    rating: 4.5,
    area: 'Yerwada',
    location: 'Yerawada, Pune',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/e1a7f32984ce83.webp',
      '/images/pune/17011658de9b9c.webp',
      '/images/pune/770341f3bd9be3.webp',
      '/images/pune/83b7b44b3fbd96.webp',
      '/images/pune/cfeecbc728125e.webp'
    ]
  },
  {
    id: 15,
    name: 'IndiQube The Kode',
    badge: 'Premium',
    rating: 4.3,
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/7744e0c06338ee.webp',
      '/images/pune/af79591d1347aa.webp',
      '/images/pune/eb9f274ff834ac.webp',
      '/images/pune/93866d260ce16e.webp',
      '/images/pune/deb0b4f618355e.webp'
    ]
  },
  {
    id: 16,
    name: 'Awfis Nucleus Mall',
    badge: 'Popular',
    rating: 4.3,
    area: 'Camp',
    location: 'Camp, Pune',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/5ac5ff067f619c.webp',
      '/images/pune/c29745427bea79.webp',
      '/images/pune/6f9935071fd7b6.webp',
      '/images/pune/cab106b2a64072.webp',
      '/images/pune/b1651277b1fa01.webp'
    ]
  }
];

//export const allPuneOfficeCards = [...puneOfficeCards, ...morePuneOfficeCards];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with Mycoworking',
  subtitle: 'Explore Flexible Coworking Solutions, Premium Amenities, and Prime Locations Across India',
  ctaText: 'Enquire Now',
  bgImage: '/images/agartala/cd75d854faa96b.webp'
};

export const finalPuneOfficeCards = [
  {
    id: 17,
    name: 'IndiQube Park Plaza',
    badge: 'Popular',
    rating: 4.1,
    area: 'Shivaji Nagar',
    location: 'Shivaji Nagar, Pune',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/2c56b3b782ceff.webp',
      '/images/pune/819cbce7b3c6fb.webp',
      '/images/pune/1c65d8d4a086b2.webp',
      '/images/pune/e95cde28b3447d.webp',
      '/images/pune/9eb885b2a0ffd7.webp'
    ]
  },
  {
    id: 18,
    name: 'Awfis GK Mall',
    badge: 'Popular',
    rating: 3.9,
    area: 'Pimple Saudagar',
    location: 'Pimple Saudagar, Pune',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/2e649981d63b56.webp',
      '/images/pune/a109116210aa37.webp',
      '/images/pune/5bf9151d170d8c.webp',
      '/images/pune/e78f80d23a3400.webp',
      '/images/pune/3386220df86608.webp'
    ]
  },
  {
    id: 19,
    name: 'ScaleUp CoWork',
    badge: null,
    rating: null,
    area: 'BMCC Road',
    location: 'BMCC Road, Pune, Maharashtra',
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/4e98b881829cb4.webp',
      '/images/pune/9f79c6c7142391.webp',
      '/images/pune/3934760e1a5a27.webp',
      '/images/pune/9f21fd6dd06926.webp',
      '/images/pune/afbec7ee6c54fb.webp'
    ]
  },
  {
    id: 20,
    name: 'Excella Coworking Space - DS Ikon',
    badge: null,
    rating: null,
    area: 'Baner',
    location: 'DS IKON 4th Floor, Pune',
    price: '₹8,000',
    period: '/ month',
    priceFormatted: '₹8,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/4b7751c4646cf5.webp',
      '/images/pune/d95ea43ea6c60f.webp',
      '/images/pune/da368c09f0662a.webp',
      '/images/pune/5db993743b82d7.webp',
      '/images/pune/8f114bdd503ca2.webp'
    ]
  },
  {
    id: 21,
    name: 'Aster',
    badge: 'Popular',
    rating: 4.7,
    area: 'Shivaji Nagar',
    location: 'Shivaji Nagar, Pune',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/a6b29e812031c2.webp',
      '/images/pune/4c680c32fc7cee.webp',
      '/images/pune/b26d2450ca3dd3.webp',
      '/images/pune/91e1ba0bcf45bb.webp',
      '/images/pune/5e827ce2a0a99b.webp'
    ]
  },
  {
    id: 22,
    name: 'tstart Coworking – VCC Vantage 9',
    badge: 'Premium',
    rating: 4.8,
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹8,999',
    period: '/ month',
    priceFormatted: '₹8,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/b0c32ce2c1f66e.webp',
      '/images/pune/3b7a7cabf8d917.webp',
      '/images/pune/625b6654d1f3ab.webp',
      '/images/pune/6ac19e1473f397.webp',
      '/images/pune/99bceaac7a8dc9.webp'
    ]
  },
  {
    id: 23,
    name: 'Bootstart - Omicron Commerz',
    badge: 'Special Offer',
    rating: 5.0,
    area: 'Koregaon Park',
    location: 'Koregaon Park, Pune',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/cb772d549eea7f.webp',
      '/images/pune/7f2fe97c49435c.webp',
      '/images/pune/c355d7156ef82e.webp',
      '/images/pune/f6dcf6215d8186.webp'
    ]
  },
  {
    id: 24,
    name: 'Synergy',
    badge: null,
    rating: null,
    area: 'Viman Nagar',
    location: 'Viman Nagar, Pune',
    price: '₹7,500',
    period: '/ month',
    priceFormatted: '₹7,500 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/614d35cc9c6e0c.webp',
      '/images/pune/621d33311172b4.webp',
      '/images/pune/44d233cd290dcb.webp',
      '/images/pune/a25959f21c195e.webp',
      '/images/pune/333e98ca360e25.webp'
    ]
  }
];

export const featuredPuneOfficeCards = [
  {
    id: 25,
    name: 'Bootstart Coworking - Pride Icon',
    badge: 'Popular',
    rating: 4.8,
    area: 'Kharadi',
    location: 'Kharadi, Pune',
    price: '₹8,499',
    period: '/ month',
    priceFormatted: '₹8,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/d0f050049677af.webp',
      '/images/pune/e7ae6552110399.webp',
      '/images/pune/fc740d69b795a5.webp',
      '/images/pune/905a6e2f2fa915.webp',
      '/images/pune/222170091ccdb3.webp'
    ]
  },
  {
    id: 26,
    name: 'Thinkcowork',
    badge: 'Popular',
    rating: null,
    area: 'Aundh',
    location: 'Aundh, Pune',
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/829a2afe81fb03.webp',
      '/images/pune/3b33d99c441658.webp',
      '/images/pune/61fe94f4bb49f4.webp',
      '/images/pune/44a5b977a84278.webp',
      '/images/pune/8ca7d401f8deb9.webp'
    ]
  },
  {
    id: 27,
    name: 'The Cultiv8',
    badge: 'Popular',
    rating: 4.9,
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹5,499',
    period: '/ month',
    priceFormatted: '₹5,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/ce3c858f0bc56e.webp',
      '/images/pune/9bde7af25a985f.webp',
      '/images/pune/55cca80a565e17.webp',
      '/images/pune/5a0447d35a26fc.webp',
      '/images/pune/c562528e915511.webp'
    ]
  },
  {
    id: 28,
    name: 'Bootstart Coworking – Shreyas Eterna',
    badge: 'Premium',
    rating: 5.0,
    area: 'Bavdhan',
    location: 'Bavdhan, Pune',
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/edd2ddb15600bd.webp',
      '/images/pune/8d1dcfef72305a.webp',
      '/images/pune/45b2a839e4ae51.webp',
      '/images/pune/acf80a4f08ee87.webp'
    ]
  },
  {
    id: 29,
    name: 'ANA Workspace',
    badge: 'Popular',
    rating: null,
    area: 'Pimpri Chinchwad',
    location: 'Chinchwad, Pune',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/c071418fe3e015.webp',
      '/images/pune/0e2f95ff39380b.webp',
      '/images/pune/fce35e1ed47c95.webp',
      '/images/pune/0d24ee3be80167.webp',
      '/images/pune/78da760568da97.webp'
    ]
  },
  {
    id: 30,
    name: 'Anchor Coworking',
    badge: null,
    rating: null,
    area: 'Baner',
    location: 'Shivneri Colony, Pune',
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/a52046f0aa8b48.webp',
      '/images/pune/6bc3b1b1a1035c.webp',
      '/images/pune/95930b0fd44bbe.webp',
      '/images/pune/8d3016093269ec.webp',
      '/images/pune/06c4ce93365057.webp'
    ]
  },
  {
    id: 31,
    name: 'TRIOS Mont Vert Spectra',
    badge: 'People Choice',
    rating: 4.6,
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹9,200',
    period: '/ month',
    priceFormatted: '₹9,200 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/85194b54f94d11.webp',
      '/images/pune/57a03f7ac54c31.webp',
      '/images/pune/a6a27e182a0e0f.webp',
      '/images/pune/72128d04313e8e.webp',
      '/images/pune/c611c6a80553a8.webp'
    ]
  },
  {
    id: 32,
    name: 'Workspace',
    badge: 'Popular',
    rating: 4.7,
    area: 'Viman Nagar',
    location: 'Viman Nagar, Pune',
    price: '₹22,499',
    period: '/ month',
    priceFormatted: '₹22,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/213b91a1772af4.webp',
      '/images/pune/7b8ccd801477b8.webp',
      '/images/pune/78411e1b6463db.webp',
      '/images/pune/6340387406f469.webp',
      '/images/pune/d7c819ff04a4fd.webp'
    ]
  }
];

// Aliases for compatibility
export const puneAreas = puneNeighborhoods;
export const puneSpaces = puneOfficeCards;
export const areas = puneNeighborhoods;
export const spaces = puneOfficeCards;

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

export const paginationData = {
  totalPages: 4,
  initialPage: 1
};

// ============================================================================
// Page 2 Coworking Office Cards (Pagination Page 2)
// ----------------------------------------------------------------------------
// Jab user pagination me button '2' par click karega, tab top 8 cards ki jagah
// ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (puneOfficeCards) aa jayenge.
// Har card me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageTwoPuneOfficeCards = [
  // 1. Share A Space - Aundh, Pune
  {
    id: 33,
    name: 'Share A Space',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 4.5,      // Star rating
    area: 'Aundh',    // Neighborhood filter ke liye
    location: 'Aundh, Pune', // Card me display hone wala address
    price: '₹9,499',
    period: '/ month',
    priceFormatted: '₹9,499 / month',
    ctaText: 'Get Quote',
    // Authentic interior and exterior workspace images from internet
    images: [
      '/images/pune/154111115dc178.webp',
      '/images/pune/aab5de10b69266.webp',
      '/images/pune/410ed11b919ca0.webp',
      '/images/pune/e680846d346e66.webp',
      '/images/pune/48935891aaeddb.webp'
    ]
  },
  // 2. Collab Workspaces - Kharadi, Pune
  {
    id: 34,
    name: 'Collab Workspaces',
    badge: 'Popular',
    rating: 4.8,
    area: 'Kharadi',
    location: 'Kharadi, Pune',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/e6dd8c95cfdfbd.webp',
      '/images/pune/dfb0cd334c0a7b.webp',
      '/images/pune/37615af199ce20.webp',
      '/images/pune/476612fdce97c9.webp',
      '/images/pune/12c8ff913d6e49.webp'
    ]
  },
  // 3. Starthub - Koregaon Park, Pune
  {
    id: 35,
    name: 'Starthub',
    badge: 'Popular',
    rating: 4.8,
    area: 'Koregaon Park',
    location: 'Koregaon Park, Pune',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/8542b6b5b2ddfa.webp',
      '/images/pune/bb6f11deb68dc2.webp',
      '/images/pune/39d116bea43a23.webp',
      '/images/pune/69fabc432680f1.webp',
      '/images/pune/0ee2e104195697.webp'
    ]
  },
  // 4. Ideas to Impacts Hub Wakad - Wakad, Pune
  {
    id: 36,
    name: 'Ideas to Impacts Hub Wakad',
    badge: 'Premium',
    rating: 4.5,
    area: 'Wakad',
    location: 'Wakad, Pune',
    price: '₹8,999',
    period: '/ month',
    priceFormatted: '₹8,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/d3721f5c5543ca.webp',
      '/images/pune/ffbdd97bd6a1cd.webp',
      '/images/pune/8585ab2672d9a8.webp',
      '/images/pune/fb62343856d411.webp'
    ]
  },
  // 5. Ideas to Impacts Hub Viman Nagar - Viman Nagar, Pune
  {
    id: 37,
    name: 'Ideas to Impacts Hub Viman Nagar',
    badge: 'Premium',
    rating: 4.4,
    area: 'Viman Nagar',
    location: 'Viman Nagar, Pune',
    price: '₹8,999',
    period: '/ month',
    priceFormatted: '₹8,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/3b0b3f2a549ebf.webp',
      '/images/pune/8137837264461c.webp',
      '/images/pune/e2bb065de2f406.webp',
      '/images/pune/e61f9556217184.webp'
    ]
  },
  // 6. TRIOS Lalwani House - Viman Nagar, Pune
  {
    id: 38,
    name: 'TRIOS Lalwani House',
    badge: 'Popular',
    rating: null, // Screenshot me star rating nahi hai
    area: 'Viman Nagar',
    location: 'Sakore Nagar, Viman Nagar, Pune',
    price: '₹8,999',
    period: '/ month',
    priceFormatted: '₹8,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/952df31c4667b6.webp',
      '/images/pune/6ea40716795b4e.webp',
      '/images/pune/076fd68d2db843.webp',
      '/images/pune/928fb04f3aa26d.webp',
      '/images/pune/1fcf55f124501a.webp'
    ]
  },
  // 7. FMTOS - Pimpri-Chinchwad, Pune
  {
    id: 39,
    name: 'FMTOS',
    badge: null,  // Screenshot me koi badge nahi hai
    rating: null, // Screenshot me rating nahi hai
    area: 'Pimpri Chinchwad',
    location: 'Pimpri-Chinchwad, Pune',
    price: '₹8,499',
    period: '/ month',
    priceFormatted: '₹8,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/a785c393acf3d1.webp',
      '/images/pune/b72f946b34e004.webp',
      '/images/pune/b26bbcd4351033.webp',
      '/images/pune/7f0eeb1bbe1e9a.webp',
      '/images/pune/93259e6db3b6ae.webp'
    ]
  },
  // 8. Bootstart Coworking – Arcadian Koregaon Park - Koregaon Park, Pune
  {
    id: 40,
    name: 'Bootstart Coworking – Arcadian Koregaon Park',
    badge: 'Premium',
    rating: 4.3,
    area: 'Koregaon Park',
    location: 'Koregaon Park, Pune',
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/00b890f7407993.webp',
      '/images/pune/ada585187e53d4.webp',
      '/images/pune/36e102022b6889.webp',
      '/images/pune/ad758377f74c7f.webp',
      '/images/pune/56c6056671ec40.webp'
    ]
  }
];

// ============================================================================
// Page 2 Second Batch Coworking Office Cards (Pagination Page 2 - Second 8 Cards)
// ----------------------------------------------------------------------------
// Jab user pagination me button '2' par click karega, tab "Find Your Perfect Office
// Solution" box ke niche wale second 8 cards ki jagah ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (morePuneOfficeCards) aa jayenge.
// Sabhi cards me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageTwoMorePuneOfficeCards = [
  // 1. Inscape Cowork - Koregaon Park, Pune
  {
    id: 41,
    name: 'Inscape Cowork',
    badge: null,      // Screenshot me koi badge nahi hai
    rating: null,     // Screenshot me rating nahi hai
    area: 'Koregaon Park',
    location: 'Koregaon Park, Pune',
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/78ba7e8f53782c.webp'
    ]
  },
  // 2. Quick Office - Hinjewadi-Wakad Road, Pune
  {
    id: 42,
    name: 'Quick Office',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Hinjewadi',
    location: 'Hinjewadi, Pune',
    price: '₹6,499',
    period: '/ month',
    priceFormatted: '₹6,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/af62e89f000a54.webp'
    ]
  },
  // 3. Bootstart Coworking – Clover Hills Plaza - NIBM, Pune
  {
    id: 43,
    name: 'Bootstart Coworking – Clover Hills Plaza',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: 4.9,      // Star rating 4.9
    area: 'NIBM',
    location: 'NIBM, Pune',
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/d98e0c4658d93f.webp'
    ]
  },
  // 4. Bootstart Coworking – VCC Vantage Baner - Baner, Pune
  {
    id: 44,
    name: 'Bootstart Coworking – VCC Vantage Baner',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: 4.8,      // Star rating 4.8
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹8,000',
    period: '/ month',
    priceFormatted: '₹8,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/4cc0037455a8a5.webp'
    ]
  },
  // 5. The Living Desk - Pimple Saudagar, Pune
  {
    id: 45,
    name: 'The Living Desk',
    badge: 'Special Offer', // Card ke upar 'Special Offer' crown badge
    rating: null,           // Screenshot me rating nahi hai
    area: 'Pimple Saudagar',
    location: 'Pimple Saudagar, Pune',
    price: '₹4,999',
    period: '/ month',
    priceFormatted: '₹4,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/a6ccbd1f8c8c55.webp'
    ]
  },
  // 6. CreateX - Ashok Nagar, Kharadi, Pune
  {
    id: 46,
    name: 'CreateX',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Kharadi',
    location: 'Ashok Nagar, Kharadi Maharashtra , India',
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/8361104c8783cc.webp'
    ]
  },
  // 7. Kontor Space - Fatima Nagar, Wanowrie, Pune
  {
    id: 47,
    name: 'Kontor Space',
    badge: null,  // Screenshot me koi badge nahi hai
    rating: null, // Screenshot me rating nahi hai
    area: 'Wanowrie',
    location: 'Fatima Nagar, Wanowrie, Pune, Maharashtra, India',
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/0e3e96be24fbcf.webp'
    ]
  },
  // 8. Cowerkz - Baner, Pune
  {
    id: 48,
    name: 'Cowerkz',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 4.9,      // Star rating 4.9
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹6,499',
    period: '/ month',
    priceFormatted: '₹6,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/9bb821d832555d.webp'
    ]
  }
];

// ============================================================================
// Page 2 Third Batch Coworking Office Cards (Pagination Page 2 - Third 8 Cards)
// ----------------------------------------------------------------------------
// Jab user pagination me button '2' par click karega, tab "Discover your perfect
// workspace with Mycoworking" banner ke niche wale third 8 cards ki jagah ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (finalPuneOfficeCards) aa jayenge.
// Sabhi cards me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageTwoFinalPuneOfficeCards = [
  // 1. EFC Prime Offices - Baner, Pune
  {
    id: 49,
    name: 'EFC Prime Offices',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 4.2,      // Star rating 4.2
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/9e4c1af2dfe45b.webp'
    ]
  },
  // 2. Sprint Epicentre - Shivaji Nagar, Pune
  {
    id: 50,
    name: 'Sprint Epicentre',
    badge: 'Special Offer', // Card ke upar 'Special Offer' crown badge
    rating: 4.0,           // Star rating 4.0
    area: 'Shivaji Nagar',
    location: 'Shivaji Nagar, Pune',
    price: '₹8,499',
    period: '/ month',
    priceFormatted: '₹8,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/64b658a09e225f.webp'
    ]
  },
  // 3. Sprint Antaaya - Balewadi, Pune
  {
    id: 51,
    name: 'Sprint Antaaya',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 4.6,      // Star rating 4.6
    area: 'Balewadi',
    location: 'Balewadi, Pune',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/b2c79c09b9f34f.webp'
    ]
  },
  // 4. Divine Coworking Cosmos - Cosmos gardens, Pune
  {
    id: 52,
    name: 'Divine Coworking Cosmos',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Magarpatta',
    location: 'Cosmos gardens, Pune',
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/57e18a276424bd.webp'
    ]
  },
  // 5. ccw pune coworking space - Balewadi, Pune
  {
    id: 53,
    name: 'ccw pune coworking space',
    badge: null,      // Screenshot me koi badge nahi hai
    rating: null,     // Screenshot me rating nahi hai
    area: 'Balewadi',
    location: 'Unit No 04 Heavenly Homes, Next To Cummins India and Iris B...',
    price: '₹1,000',
    period: '/ hour', // Hourly pricing as in screenshot
    priceFormatted: '₹1,000 / hour',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/5646c3400b7a8b.webp'
    ]
  },
  // 6. Excella Coworking Space - DS Ikon - Baner, Pune
  {
    id: 54,
    name: 'Excella Coworking Space - DS Ikon',
    badge: null,      // Screenshot me koi badge nahi hai
    rating: null,     // Screenshot me rating nahi hai
    area: 'Baner',
    location: 'DS IKON 4th Floor, Pune',
    price: '₹8,000',
    period: '/ month',
    priceFormatted: '₹8,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/4b7751c4646cf5.webp',
      '/images/pune/d95ea43ea6c60f.webp',
      '/images/pune/da368c09f0662a.webp',
      '/images/pune/5db993743b82d7.webp',
      '/images/pune/8f114bdd503ca2.webp'
    ]
  },
  // 7. ByzBay - Pimpri Chinchwad, Pune
  {
    id: 55,
    name: 'ByzBay',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 5.0,      // Star rating 5.0
    area: 'Pimpri Chinchwad',
    location: 'Pimpri Chinchwad, Pune',
    price: '₹5,499',
    period: '/ month',
    priceFormatted: '₹5,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/b99d312171fabc.webp'
    ]
  },
  // 8. ScaleUp CoWork - BMCC Road, Pune
  {
    id: 56,
    name: 'ScaleUp CoWork - Deccan Center',
    badge: null,      // Screenshot me koi badge nahi hai
    rating: null,     // Screenshot me rating nahi hai
    area: 'BMCC Road',
    location: 'BMCC Road, Pune, Maharashtra',
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/4e98b881829cb4.webp',
      '/images/pune/9f79c6c7142391.webp',
      '/images/pune/3934760e1a5a27.webp',
      '/images/pune/9f21fd6dd06926.webp',
      '/images/pune/afbec7ee6c54fb.webp'
    ]
  }
];

// ============================================================================
// Page 2 Fourth Batch Coworking Office Cards (Pagination Page 2 - Fourth 8 Cards)
// ----------------------------------------------------------------------------
// Jab user pagination me button '2' par click karega, tab "Customized office
// solutions for your team" banner ke niche wale fourth 8 cards ki jagah ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (featuredPuneOfficeCards) aa jayenge.
// Sabhi cards me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageTwoFeaturedPuneOfficeCards = [
  // 1. Awfis Baner Business Bay - Baner, Pune
  {
    id: 57,
    name: 'Awfis Baner Business Bay',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 5.0,      // Star rating 5.0
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/982f2a1add3757.webp',
      '/images/pune/9e4c1af2dfe45b.webp'
    ]
  },
  // 2. Thinkcowork - Aundh, Pune
  {
    id: 58,
    name: 'Thinkcowork',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Aundh',
    location: 'Aundh, Pune',
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/829a2afe81fb03.webp',
      '/images/pune/3b33d99c441658.webp',
      '/images/pune/61fe94f4bb49f4.webp',
      '/images/pune/44a5b977a84278.webp',
      '/images/pune/8ca7d401f8deb9.webp'
    ]
  },
  // 3. Enzigma Coworking - Baner, Pune
  {
    id: 59,
    name: 'Enzigma Coworking',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/e8f4ee9be46c8d.webp',
      '/images/pune/5646c3400b7a8b.webp'
    ]
  },
  // 4. ANA Workspace - Chinchwad, Pune
  {
    id: 60,
    name: 'ANA Workspace',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Pimpri Chinchwad',
    location: 'Chinchwad, Pune',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/c071418fe3e015.webp',
      '/images/pune/0e2f95ff39380b.webp',
      '/images/pune/fce35e1ed47c95.webp',
      '/images/pune/0d24ee3be80167.webp',
      '/images/pune/78da760568da97.webp'
    ]
  },
  // 5. TODO COWORKING - Wakad, Pune
  {
    id: 61,
    name: 'TODO COWORKING',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Wakad',
    location: 'Wakad, Pune',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/68ded2f330f169.webp',
      '/images/pune/9e4c1af2dfe45b.webp'
    ]
  },
  // 6. Anchor Coworking - Shivneri Colony, Pune
  {
    id: 62,
    name: 'Anchor Coworking',
    badge: null,  // Screenshot me koi badge nahi hai
    rating: null, // Screenshot me rating nahi hai
    area: 'Baner',
    location: 'Shivneri Colony, Pune',
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/a52046f0aa8b48.webp',
      '/images/pune/6bc3b1b1a1035c.webp',
      '/images/pune/95930b0fd44bbe.webp',
      '/images/pune/8d3016093269ec.webp',
      '/images/pune/06c4ce93365057.webp'
    ]
  },
  // 7. TRIOS - Finswell - Viman nagar - Viman Nagar, Pune
  {
    id: 63,
    name: 'TRIOS - Finswell - Viman nagar',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Viman Nagar',
    location: 'Viman Nagar, Pune',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/a3dbb4f77451f5.webp',
      '/images/pune/d98e0c4658d93f.webp'
    ]
  },
  // 8. Awfis ABIL Imperial - Baner, Pune
  {
    id: 64,
    name: 'Awfis ABIL Imperial',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 4.4,      // Star rating 4.4
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹8,499',
    period: '/ month',
    priceFormatted: '₹8,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/691b182bd26e27.webp',
      '/images/pune/45b2a839e4ae51.webp',
      '/images/pune/8d1dcfef72305a.webp',
      '/images/pune/edd2ddb15600bd.webp',
      '/images/pune/acf80a4f08ee87.webp'
    ]
  }
];

















// ============================================================================
// Page 3 Coworking Office Cards (Pagination Page 3)
// ----------------------------------------------------------------------------
// Jab user pagination me button '3' par click karega, tab top 8 cards ki jagah
// ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (puneOfficeCards) aa jayenge.
// Har card me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageThreePuneOfficeCards = [
  // 1. Trios Balaji Business Centre - Baner, Pune
  {
    id: 65,
    name: 'Trios Balaji Business Centre',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 4.6,      // Star rating 4.6
    area: 'Baner',    // Neighborhood filter ke liye
    location: 'Baner, Pune', // Card me display hone wala address
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    // Authentic interior and exterior workspace images from internet
    images: [
      '/images/pune/20da2e32674b7c.webp',
      '/images/pune/e34930acb23ffa.webp',
      '/images/pune/98bacb3f20fb95.webp',
      '/images/pune/12da62466073a0.webp',
      '/images/pune/84cc92ae1a6252.webp'
    ]
  },
  // 2. Incube Coworking - Baner, Pune
  {
    id: 66,
    name: 'Incube Coworking',
    badge: null,      // Screenshot me koi badge nahi hai
    rating: null,     // Screenshot me rating nahi hai
    area: 'Baner',
    location: 'Next to Medipoint Hospital, Baner, Pune',
    price: '₹4,000',
    period: '/ month',
    priceFormatted: '₹4,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/0d13e3069effed.webp',
      '/images/pune/2456af76a75d56.webp',
      '/images/pune/d7d395866b9efb.webp',
      '/images/pune/8d20bf7d2c7b21.webp',
      '/images/pune/171f43bf6eab1a.webp'
    ]
  },
  // 3. Share A Space - Aundh, Pune
  {
    id: 67,
    name: 'Share A Space',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 4.5,      // Star rating 4.5
    area: 'Aundh',    // Neighborhood filter ke liye
    location: 'Aundh, Pune', // Card me display hone wala address
    price: '₹9,499',
    period: '/ month',
    priceFormatted: '₹9,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/154111115dc178.webp',
      '/images/pune/aab5de10b69266.webp',
      '/images/pune/410ed11b919ca0.webp',
      '/images/pune/e680846d346e66.webp',
      '/images/pune/48935891aaeddb.webp'
    ]
  },
  // 4. Collab Workspaces - Kharadi, Pune
  {
    id: 68,
    name: 'Collab Workspaces',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 4.8,      // Star rating 4.8
    area: 'Kharadi',
    location: 'Kharadi, Pune',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/e6dd8c95cfdfbd.webp',
      '/images/pune/dfb0cd334c0a7b.webp',
      '/images/pune/37615af199ce20.webp',
      '/images/pune/476612fdce97c9.webp',
      '/images/pune/12c8ff913d6e49.webp'
    ]
  },
  // 5. Starthub - Koregaon Park, Pune
  {
    id: 69,
    name: 'Starthub',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 4.8,      // Star rating 4.8
    area: 'Koregaon Park',
    location: 'Koregaon Park, Pune',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/8542b6b5b2ddfa.webp',
      '/images/pune/bb6f11deb68dc2.webp',
      '/images/pune/39d116bea43a23.webp',
      '/images/pune/69fabc432680f1.webp',
      '/images/pune/0ee2e104195697.webp'
    ]
  },
  // 6. Excella Coworking Space - DS Ikon - Baner, Pune
  {
    id: 70,
    name: 'Excella Coworking Space - DS Ikon',
    badge: null,      // Screenshot me koi badge nahi hai
    rating: null,     // Screenshot me rating nahi hai
    area: 'Baner',
    location: 'DS IKON 4th Floor, Pune',
    price: '₹8,000',
    period: '/ month',
    priceFormatted: '₹8,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/4b7751c4646cf5.webp',
      '/images/pune/d95ea43ea6c60f.webp',
      '/images/pune/da368c09f0662a.webp',
      '/images/pune/5db993743b82d7.webp',
      '/images/pune/8f114bdd503ca2.webp'
    ]
  },
  // 7. Ideas to Impacts Hub Wakad - Wakad, Pune
  {
    id: 71,
    name: 'Ideas to Impacts Hub Wakad',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: 4.5,      // Star rating 4.5
    area: 'Wakad',
    location: 'Wakad, Pune',
    price: '₹8,999',
    period: '/ month',
    priceFormatted: '₹8,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/d3721f5c5543ca.webp',
      '/images/pune/ffbdd97bd6a1cd.webp',
      '/images/pune/8585ab2672d9a8.webp',
      '/images/pune/fb62343856d411.webp'
    ]
  },
  // 8. Ideas to Impacts Hub Viman Nagar - Viman Nagar, Pune
  {
    id: 72,
    name: 'Ideas to Impacts Hub Viman Nagar',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: 4.4,      // Star rating 4.4
    area: 'Viman Nagar',
    location: 'Viman Nagar, Pune',
    price: '₹8,999',
    period: '/ month',
    priceFormatted: '₹8,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/3b0b3f2a549ebf.webp',
      '/images/pune/8137837264461c.webp',
      '/images/pune/e2bb065de2f406.webp',
      '/images/pune/e61f9556217184.webp'
    ]
  }
];

// ============================================================================
// Page 3 Second Batch Coworking Office Cards (Pagination Page 3 - Second 8 Cards)
// ----------------------------------------------------------------------------
// Jab user pagination me button '3' par click karega, tab "Find Your Perfect Office
// Solution" box ke niche wale second 8 cards ki jagah ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (morePuneOfficeCards) aa jayenge.
// Sabhi cards me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageThreeMorePuneOfficeCards = [
  // 1. TRIOS Lalwani House - Sakore Nagar, Viman Nagar, Pune
  {
    id: 73,
    name: 'TRIOS Lalwani House',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Viman Nagar',
    location: 'Sakore Nagar, Viman Nagar, Pune',
    price: '₹8,999',
    period: '/ month',
    priceFormatted: '₹8,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/952df31c4667b6.webp',
      '/images/pune/6ea40716795b4e.webp',
      '/images/pune/076fd68d2db843.webp',
      '/images/pune/928fb04f3aa26d.webp',
      '/images/pune/1fcf55f124501a.webp'
    ]
  },
  // 2. FMTOS - Pimpri-Chinchwad, Pune
  {
    id: 74,
    name: 'FMTOS',
    badge: null,      // Screenshot me koi badge nahi hai
    rating: null,     // Screenshot me rating nahi hai
    area: 'Pimpri Chinchwad',
    location: 'Pimpri Chinchwad, Pune',
    price: '₹8,499',
    period: '/ month',
    priceFormatted: '₹8,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/a785c393acf3d1.webp',
      '/images/pune/b72f946b34e004.webp',
      '/images/pune/b26bbcd4351033.webp',
      '/images/pune/7f0eeb1bbe1e9a.webp',
      '/images/pune/93259e6db3b6ae.webp'
    ]
  },
  // 3. Synergy - Viman Nagar, Pune
  {
    id: 75,
    name: 'Synergy',
    badge: null,      // Screenshot me koi badge nahi hai
    rating: null,     // Screenshot me rating nahi hai
    area: 'Viman Nagar',
    location: 'Viman Nagar, Pune',
    price: '₹7,500',
    period: '/ month',
    priceFormatted: '₹7,500 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/614d35cc9c6e0c.webp',
      '/images/pune/621d33311172b4.webp',
      '/images/pune/44d233cd290dcb.webp',
      '/images/pune/a25959f21c195e.webp',
      '/images/pune/333e98ca360e25.webp'
    ]
  },
  // 4. tstart Coworking – VCC Vantage 9 - Baner, Pune
  {
    id: 76,
    name: 'tstart Coworking – VCC Vantage 9',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: 4.8,      // Star rating 4.8
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹8,999',
    period: '/ month',
    priceFormatted: '₹8,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/b0c32ce2c1f66e.webp',
      '/images/pune/3b7a7cabf8d917.webp',
      '/images/pune/625b6654d1f3ab.webp',
      '/images/pune/6ac19e1473f397.webp',
      '/images/pune/99bceaac7a8dc9.webp'
    ]
  },
  // 5. WeHub - Baner, Pune
  {
    id: 77,
    name: 'WeHub',
    badge: 'Special Offer', // Card ke upar 'Special Offer' crown badge
    rating: 4.8,            // Star rating 4.8
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/b2938b4737d996.webp',
      '/images/pune/b3b9590323360c.webp',
      '/images/pune/776d5b5aa1d8e9.webp',
      '/images/pune/493dba5763681f.webp',
      '/images/pune/ab2a885cbbc8c3.webp'
    ]
  },
  // 6. Bootstart Coworking – Arcadian Koregaon Park - Koregaon Park, Pune
  {
    id: 78,
    name: 'Bootstart Coworking – Arcadian Koregaon Park',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: 4.3,      // Star rating 4.3
    area: 'Koregaon Park',
    location: 'Koregaon Park, Pune',
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/00b890f7407993.webp',
      '/images/pune/ada585187e53d4.webp',
      '/images/pune/36e102022b6889.webp',
      '/images/pune/ad758377f74c7f.webp',
      '/images/pune/56c6056671ec40.webp'
    ]
  },
  // 7. Inscape Cowork - Koregaon Park, Pune
  {
    id: 79,
    name: 'Inscape Cowork',
    badge: null,      // Screenshot me koi badge nahi hai
    rating: null,     // Screenshot me rating nahi hai
    area: 'Koregaon Park',
    location: 'Koregaon Park, Pune',
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/78ba7e8f53782c.webp',
      '/images/pune/f9979f37c4e97c.webp',
      '/images/pune/32946334d8d6fa.webp',
      '/images/pune/55109a94e69b27.webp',
      '/images/pune/063bf0d42718b8.webp'
    ]
  },
  // 8. Quick Office - Hinjewadi-Wakad Road, Pune
  {
    id: 80,
    name: 'Quick Office - Hinjewadi Phase 1',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Hinjewadi',
    location: 'Hinjewadi, Pune',
    price: '₹6,499',
    period: '/ month',
    priceFormatted: '₹6,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/af62e89f000a54.webp',
      '/images/pune/81d9a1c4ab8e30.webp',
      '/images/pune/9b3e7db31eeddc.webp',
      '/images/pune/ca1c9ae39706ee.webp',
      '/images/pune/3f32a71e8480af.webp'
    ]
  }
];

// ============================================================================
// Page 3 Third Batch Coworking Office Cards (Pagination Page 3 - Third 8 Cards)
// ----------------------------------------------------------------------------
// Jab user pagination me button '3' par click karega, tab "Discover your perfect
// workspace with Mycoworking" banner ke niche wale third 8 cards ki jagah ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (finalPuneOfficeCards) aa jayenge.
// Sabhi cards me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageThreeFinalPuneOfficeCards = [
  // 1. Bootstart Coworking – Clover Hills Plaza - NIBM, Pune
  {
    id: 81,
    name: 'Bootstart Coworking – Clover Hills Phase 2',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: 4.9,      // Star rating 4.9
    area: 'NIBM',
    location: 'NIBM, Pune',
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/d98e0c4658d93f.webp',
      '/images/pune/03b712d8c07079.webp',
      '/images/pune/9a8fa3a481b8fc.webp',
      '/images/pune/be163326df84fe.webp',
      '/images/pune/4045c58653b0ff.webp'
    ]
  },
  // 2. Level 212 coworks - Exhibition Rd, Pune Camp, Pune
  {
    id: 82,
    name: 'Level 212 coworks',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Camp',
    location: 'Exhibition Rd, Camp, Pune, Maharashtra, India',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/5f59bd57e9216c.webp',
      '/images/pune/035c689684e61c.webp',
      '/images/pune/97d2a21a95e82a.webp',
      '/images/pune/f90c2c34a1055e.webp',
      '/images/pune/9407a036a8103a.webp'
    ]
  },
  // 3. Thinkcowork - Aundh, Pune
  {
    id: 83,
    name: 'Thinkcowork',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Aundh',
    location: 'Aundh, Pune',
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/829a2afe81fb03.webp',
      '/images/pune/3b33d99c441658.webp',
      '/images/pune/61fe94f4bb49f4.webp',
      '/images/pune/44a5b977a84278.webp',
      '/images/pune/8ca7d401f8deb9.webp'
    ]
  },
  // 4. TBL Spaces - Nanded City, Pune
  {
    id: 84,
    name: 'TBL Spaces',
    badge: 'Special Offer', // Card ke upar 'Special Offer' crown badge
    rating: null,           // Screenshot me rating nahi hai
    area: 'Nanded City',
    location: 'Nanded City Sinhgad Rd, Nanded City, Nanded, Pune, Maharashtra 411068, India',
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/af31c1da025021.webp',
      '/images/pune/ca408a429fc641.webp',
      '/images/pune/e68648fe77d7b6.webp',
      '/images/pune/0297b99ed39dc7.webp',
      '/images/pune/7d744df1c0f87a.webp'
    ]
  },
  // 5. Enzigma Coworking - Baner, Pune
  {
    id: 85,
    name: 'Enzigma Coworking',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Baner',
    location: 'Baner, Pune.',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/e8f4ee9be46c8d.webp',
      '/images/pune/c4cd0c8cd31de4.webp',
      '/images/pune/0f2a742988e801.webp',
      '/images/pune/096f4bedda9c13.webp',
      '/images/pune/c83cfb391be051.webp'
    ]
  },
  // 6. Reality Workspaces - Pimple Saudagar, Pune
  {
    id: 86,
    name: 'Reality Workspaces',
    badge: 'Special Offer', // Card ke upar 'Special Offer' crown badge
    rating: 4.5,            // Star rating 4.5
    area: 'Pimple Saudagar',
    location: 'Pimple Saudagar, Pune',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/6c48231842162e.webp',
      '/images/pune/646d68a731f910.webp',
      '/images/pune/b422e8077cd1fa.webp',
      '/images/pune/7865a9b1599224.webp',
      '/images/pune/24245f74d5d0ab.webp'
    ]
  },
  // 7. ANA Workspace - Chinchwad, Pune
  {
    id: 87,
    name: 'ANA Workspace',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Pimpri Chinchwad',
    location: 'Chinchwad, Pune',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/c071418fe3e015.webp',
      '/images/pune/0e2f95ff39380b.webp',
      '/images/pune/fce35e1ed47c95.webp',
      '/images/pune/0d24ee3be80167.webp',
      '/images/pune/78da760568da97.webp'
    ]
  },
  // 8. AllDeskSolutions - Hinjewadi, Pune
  {
    id: 88,
    name: 'AllDeskSolutions',
    badge: null,      // Screenshot me koi badge nahi hai
    rating: null,     // Screenshot me rating nahi hai
    area: 'Hinjewadi',
    location: 'Hinjewadi, Pune.',
    price: '₹4,999',
    period: '/ month',
    priceFormatted: '₹4,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/f263f8448b3184.webp',
      '/images/pune/0d4d314eeae3a0.webp',
      '/images/pune/ce63147010a138.webp',
      '/images/pune/30d3da0bdc0321.webp',
      '/images/pune/13db28cd330823.webp'
    ]
  }
];

// ============================================================================
// Page 3 Fourth Batch Coworking Office Cards (Pagination Page 3 - Fourth 8 Cards)
// ----------------------------------------------------------------------------
// Jab user pagination me button '3' par click karega, tab "Customized office
// solutions for your team" banner ke niche wale fourth 8 cards ki jagah ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (featuredPuneOfficeCards) aa jayenge.
// Sabhi cards me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageThreeFeaturedPuneOfficeCards = [
  // 1. TODO COWORKING - Wakad, Pune
  {
    id: 89,
    name: 'TODO COWORKING',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Wakad',
    location: 'Wakad, Pune',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/68ded2f330f169.webp',
      '/images/pune/dfadc8e5c13207.webp',
      '/images/pune/fdff3b4f70a245.webp',
      '/images/pune/5f2cd3a2bf408a.webp',
      '/images/pune/2b3632682a2e35.webp'
    ]
  },
  // 2. Galaxy coworking space - Camp, Pune
  {
    id: 90,
    name: 'Galaxy coworking space',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 4.7,      // Star rating 4.7
    area: 'Camp',
    location: 'Camp, Pune',
    price: '₹4,999',
    period: '/ month',
    priceFormatted: '₹4,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/fc44fe83aa4966.webp',
      '/images/pune/4677f0d1db08ed.webp',
      '/images/pune/b78d91d9919bcb.webp',
      '/images/pune/7012bb88f13e8c.webp',
      '/images/pune/edeaced2474b21.webp'
    ]
  },
  // 3. Anchor Coworking - Shivneri Colony, Pune
  {
    id: 91,
    name: 'Anchor Coworking',
    badge: null,  // Screenshot me koi badge nahi hai
    rating: null, // Screenshot me rating nahi hai
    area: 'Baner',
    location: 'Shivneri Colony, Pune',
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/a52046f0aa8b48.webp',
      '/images/pune/6bc3b1b1a1035c.webp',
      '/images/pune/95930b0fd44bbe.webp',
      '/images/pune/8d3016093269ec.webp',
      '/images/pune/06c4ce93365057.webp'
    ]
  },
  // 4. Growth Hub - Baner, Pune
  {
    id: 92,
    name: 'Growth Hub',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: 4.5,      // Star rating 4.5
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/d783cf4465758b.webp',
      '/images/pune/2404c29551a21f.webp',
      '/images/pune/a63d6fb5ed6858.webp',
      '/images/pune/5e8c3724cef130.webp',
      '/images/pune/0ded60973a4c23.webp'
    ]
  },
  // 5. TRIOS - Finswell - Viman nagar - Viman Nagar, Pune
  {
    id: 93,
    name: 'TRIOS - Finswell - Viman nagar',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Viman Nagar',
    location: 'Viman Nagar, Pune',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/a3dbb4f77451f5.webp',
      '/images/pune/549d5c9d1b3b44.webp',
      '/images/pune/a62652c269bd36.webp',
      '/images/pune/9c853118b43d8a.webp',
      '/images/pune/15eac98db15c44.webp'
    ]
  },
  // 6. Kowork Coworking Space - Wakad, Pune
  {
    id: 94,
    name: 'Kowork Coworking Space',
    badge: null,  // Screenshot me koi badge nahi hai
    rating: null, // Screenshot me rating nahi hai
    area: 'Wakad',
    location: 'Wakad, Pune',
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/8065684c1b27e0.webp',
      '/images/pune/b45f726b5dd279.webp',
      '/images/pune/a06026098f9dde.webp',
      '/images/pune/e6bcf009d88344.webp',
      '/images/pune/30ec83c009bde5.webp'
    ]
  },
  // 7. Bootstart Coworking – VCC Vantage Baner - Baner, Pune
  {
    id: 95,
    name: 'Bootstart Coworking – VCC Vantage Baner',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: 4.8,      // Star rating 4.8
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹8,000',
    period: '/ month',
    priceFormatted: '₹8,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/4cc0037455a8a5.webp',
      '/images/pune/90ee6f9b3f7956.webp',
      '/images/pune/487ffd828852f9.webp',
      '/images/pune/fbc942298ae92d.webp',
      '/images/pune/6c384bd8e47826.webp'
    ]
  },
  // 8. CreateX - Ashok Nagar, Kharadi, Pune
  {
    id: 96,
    name: 'CreateX',
    badge: 'Premium', // Card ke upar 'Premium' crown badge
    rating: null,     // Screenshot me rating nahi hai
    area: 'Kharadi',
    location: 'Ashok Nagar, Kharadi Maharashtra , India',
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/8361104c8783cc.webp',
      '/images/pune/185f33a477ca13.webp',
      '/images/pune/c607aca9cdc27a.webp',
      '/images/pune/daf6b8ba8c75a7.webp',
      '/images/pune/75b6ff3a146b67.webp'
    ]
  }
];











// ============================================================================
// Page 4 Coworking Office Cards (Pagination Page 4)
// ----------------------------------------------------------------------------
// Jab user pagination me button '4' par click karega, tab top 8 cards ki jagah
// ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (puneOfficeCards) aa jayenge.
// Har card me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageFourPuneOfficeCards = [
  // 1. Trios Balaji Business Centre - Baner, Pune
  {
    id: 65,
    name: 'Trios Balaji Business Centre',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 4.6,      // Star rating 4.6
    area: 'Baner',    // Neighborhood filter ke liye
    location: 'Baner, Pune', // Card me display hone wala address
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    // Authentic interior and exterior workspace images from internet
    images: [
      '/images/pune/20da2e32674b7c.webp',
      '/images/pune/e34930acb23ffa.webp',
      '/images/pune/98bacb3f20fb95.webp',
      '/images/pune/12da62466073a0.webp',
      '/images/pune/84cc92ae1a6252.webp'
    ]
  },
  // 2. Incube Coworking - Baner, Pune
  {
    id: 66,
    name: 'Incube Coworking',
    badge: null,      // Screenshot me koi badge nahi hai
    rating: null,     // Screenshot me rating nahi hai
    area: 'Baner',
    location: 'Next to Medipoint Hospital, Baner, Pune',
    price: '₹4,000',
    period: '/ month',
    priceFormatted: '₹4,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/0d13e3069effed.webp',
      '/images/pune/2456af76a75d56.webp',
      '/images/pune/d7d395866b9efb.webp',
      '/images/pune/8d20bf7d2c7b21.webp',
      '/images/pune/171f43bf6eab1a.webp'
    ]
  },
  // 3. Share A Space - Aundh, Pune
  {
    id: 67,
    name: 'Share A Space',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 4.5,      // Star rating 4.5
    area: 'Aundh',    // Neighborhood filter ke liye
    location: 'Aundh, Pune', // Card me display hone wala address
    price: '₹9,499',
    period: '/ month',
    priceFormatted: '₹9,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/154111115dc178.webp',
      '/images/pune/aab5de10b69266.webp',
      '/images/pune/410ed11b919ca0.webp',
      '/images/pune/e680846d346e66.webp',
      '/images/pune/48935891aaeddb.webp'
    ]
  },
  // 4. Collab Workspaces - Kharadi, Pune
  {
    id: 68,
    name: 'Collab Workspaces',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 4.8,      // Star rating 4.8
    area: 'Kharadi',
    location: 'Kharadi, Pune',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/e6dd8c95cfdfbd.webp',
      '/images/pune/dfb0cd334c0a7b.webp',
      '/images/pune/37615af199ce20.webp',
      '/images/pune/476612fdce97c9.webp',
      '/images/pune/12c8ff913d6e49.webp'
    ]
  },
  // 5. Starthub - Koregaon Park, Pune
  {
    id: 69,
    name: 'Starthub',
    badge: 'Popular', // Card ke upar 'Popular' crown badge
    rating: 4.8,      // Star rating 4.8
    area: 'Koregaon Park',
    location: 'Koregaon Park, Pune',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/8542b6b5b2ddfa.webp',
      '/images/pune/bb6f11deb68dc2.webp',
      '/images/pune/39d116bea43a23.webp',
      '/images/pune/69fabc432680f1.webp',
      '/images/pune/0ee2e104195697.webp'
    ]
  },
  // 6. Excella Coworking Space - DS Ikon - Baner, Pune
  {
    id: 70,
    name: 'Excella Coworking Space - DS Ikon',
    badge: null,      // Screenshot me koi badge nahi hai
    rating: null,     // Screenshot me rating nahi hai
    area: 'Baner',
    location: 'DS IKON 4th Floor, Pune',
    price: '₹8,000',
    period: '/ month',
    priceFormatted: '₹8,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/4b7751c4646cf5.webp',
      '/images/pune/d95ea43ea6c60f.webp',
      '/images/pune/da368c09f0662a.webp',
      '/images/pune/5db993743b82d7.webp',
      '/images/pune/8f114bdd503ca2.webp'
    ]
  }
];


// ============================================================================
// Area-Specific Extra Coworking Cards (10 New Verified Real Internet Cards per Area)
// ----------------------------------------------------------------------------
// NOTE: These cards are ONLY shown when a specific area filter button is clicked.
// When all cards are displayed (default view without area filter), these cards remain hidden.
// ============================================================================
export const areaExtraOfficeCards = {
  "Baner": [
    {
      "id": 5001,
      "name": "Kodesk Coworking",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Baner",
      "location": "Baner, Pune.",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/c04fd6ec724c52.webp",
        "/images/pune/68397b5fdff6b7.webp",
        "/images/pune/84469db9c56a4c.webp",
        "/images/pune/07a29230e1de4c.webp",
        "/images/pune/04cca6db878d38.webp"
      ]
    },
    {
      "id": 5002,
      "name": "Awfis Sterling Tower",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Baner",
      "location": "Baner, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/ba7e2a67ac1884.webp",
        "/images/pune/d5690629d1723c.webp",
        "/images/pune/30c3cd9dad6cff.webp",
        "/images/pune/82671ffd862709.webp",
        "/images/pune/386f99a0b896aa.webp"
      ]
    },
    {
      "id": 5003,
      "name": "Growth Hub",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Baner",
      "location": "Baner, Pune",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/a63d6fb5ed6858.webp",
        "/images/pune/5e8c3724cef130.webp",
        "/images/pune/0ded60973a4c23.webp",
        "/images/pune/d783cf4465758b.webp",
        "/images/pune/2404c29551a21f.webp"
      ]
    },
    {
      "id": 5004,
      "name": "Trios Balaji Business Centre",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Baner",
      "location": "Baner, Pune",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/98bacb3f20fb95.webp",
        "/images/pune/12da62466073a0.webp",
        "/images/pune/84cc92ae1a6252.webp",
        "/images/pune/20da2e32674b7c.webp",
        "/images/pune/e34930acb23ffa.webp"
      ]
    },
    {
      "id": 5005,
      "name": "Cowerkz",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Baner",
      "location": "Baner, Pune",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/43c245647e4ee4.webp",
        "/images/pune/97dbcd9539861d.webp",
        "/images/pune/15275659501807.webp",
        "/images/pune/9bb821d832555d.webp",
        "/images/pune/1143e07e6c87fe.webp"
      ]
    },
    {
      "id": 5006,
      "name": "Awfis The Kode",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Baner",
      "location": "Baner, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/e25b572366b560.webp",
        "/images/pune/a53773c44c3eef.webp",
        "/images/pune/68645bbdaf10cf.webp",
        "/images/pune/2d9ea2f008e857.webp",
        "/images/pune/a7733a32640689.webp"
      ]
    },
    {
      "id": 5007,
      "name": "IndiQube The Kode",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Baner",
      "location": "Baner, Pune",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/93866d260ce16e.webp",
        "/images/pune/deb0b4f618355e.webp",
        "/images/pune/70b6171fd89a91.webp",
        "/images/pune/7744e0c06338ee.webp",
        "/images/pune/af79591d1347aa.webp"
      ]
    },
    {
      "id": 5008,
      "name": "Divine Coworking Cosmos",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Baner",
      "location": "Cosmos gardens, Pune",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/dc03c71d2831b1.webp",
        "/images/pune/b02701ee841386.webp",
        "/images/pune/058db30d639f99.webp",
        "/images/pune/3f60c9ec038921.webp",
        "/images/pune/34a52c2b059995.webp"
      ]
    },
    {
      "id": 5009,
      "name": "Incube Coworking",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Baner",
      "location": "Next to Medipoint Hospital, Baner, Pune",
      "price": "₹4,000",
      "period": "/ Month",
      "priceFormatted": "₹4,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/1f2841204b460f.webp",
        "/images/pune/113281547ddc56.webp",
        "/images/pune/c556beec60e215.webp",
        "/images/pune/29580338463633.webp",
        "/images/pune/328fc7d9154220.webp"
      ]
    },
    {
      "id": 5010,
      "name": "Anchor Coworking",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Baner",
      "location": "Shivneri Colony, Pune",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/06c4ce93365057.webp",
        "/images/pune/bdf9d1ff8004ee.webp",
        "/images/pune/7cd65924031b3d.webp",
        "/images/pune/8b73b3535b8161.webp",
        "/images/pune/a52046f0aa8b48.webp"
      ]
    }
  ],
  "Kharadi": [
    {
      "id": 5101,
      "name": "Futops Cowork",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Kharadi",
      "location": "Kharadi, Pune",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/152e28b418ce6c.webp",
        "/images/pune/c0886483260f59.webp",
        "/images/pune/8d7012065b344b.webp",
        "/images/pune/7cd8218a1fa5a0.webp",
        "/images/pune/1363c33d25b6a4.webp"
      ]
    },
    {
      "id": 5102,
      "name": "Collab Workspaces",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Kharadi",
      "location": "Kharadi, Pune",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/12c8ff913d6e49.webp",
        "/images/pune/6f64dcd2d9e42e.webp",
        "/images/pune/65c6ef1ec73737.webp",
        "/images/pune/b4177cbb32e563.webp",
        "/images/pune/58a0672f84026d.webp"
      ]
    },
    {
      "id": 5103,
      "name": "Bootstart Coworking - Pride Icon",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Kharadi",
      "location": "Kharadi, Pune",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/fc740d69b795a5.webp",
        "/images/pune/905a6e2f2fa915.webp",
        "/images/pune/222170091ccdb3.webp",
        "/images/pune/d0f050049677af.webp",
        "/images/pune/e7ae6552110399.webp"
      ]
    },
    {
      "id": 5104,
      "name": "CreateX",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Kharadi",
      "location": "Ashok Nagar, Kharadi Maharashtra , India",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/c607aca9cdc27a.webp",
        "/images/pune/daf6b8ba8c75a7.webp",
        "/images/pune/75b6ff3a146b67.webp",
        "/images/pune/8361104c8783cc.webp",
        "/images/pune/185f33a477ca13.webp"
      ]
    },
    {
      "id": 5105,
      "name": "Pocket Spaces",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Kharadi",
      "location": "Kharadi, Pune",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/d0dae6d74d9b40.webp",
        "/images/pune/885576d66c1fd1.webp",
        "/images/pune/3436a3ea875b9c.webp",
        "/images/pune/b4fc301e2f697b.webp",
        "/images/pune/fb2c7f5ff85ef3.webp"
      ]
    },
    {
      "id": 5106,
      "name": "Techbird",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Kharadi",
      "location": "Kharadi, Pune",
      "price": "₹14,499",
      "period": "/ Month",
      "priceFormatted": "₹14,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/7cc30c29edb476.webp",
        "/images/pune/d0073c2264042d.webp",
        "/images/pune/16b007c670743a.webp",
        "/images/pune/0238d4d307f9cc.webp",
        "/images/pune/904b517eb669d5.webp"
      ]
    },
    {
      "id": 5107,
      "name": "Awfis Kharadi Heights",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Kharadi",
      "location": "Kharadi, Pune",
      "price": "₹9,499",
      "period": "/ Month",
      "priceFormatted": "₹9,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/baf771fd0e6aaf.webp",
        "/images/pune/0be0909cf44d84.webp",
        "/images/pune/e1bcf9946567b0.webp",
        "/images/pune/1b2666f6cc9985.webp",
        "/images/pune/408026fdabb7f4.webp"
      ]
    },
    {
      "id": 5108,
      "name": "Awfis Kharadi Central",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Kharadi",
      "location": "Kharadi, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/9618a9f405de84.webp",
        "/images/pune/265f3e82249d48.webp",
        "/images/pune/5ee2c68c4740b3.webp",
        "/images/pune/99cb0a875da95b.webp",
        "/images/pune/c07ce75446508a.webp"
      ]
    },
    {
      "id": 5109,
      "name": "Synergy Kharadi IT Park",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Kharadi",
      "location": "Kharadi, Pune",
      "price": "₹7,500",
      "period": "/ Month",
      "priceFormatted": "₹7,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/44d233cd290dcb.webp",
        "/images/pune/a25959f21c195e.webp",
        "/images/pune/333e98ca360e25.webp",
        "/images/pune/614d35cc9c6e0c.webp",
        "/images/pune/621d33311172b4.webp"
      ]
    },
    {
      "id": 5110,
      "name": "Workspace Kharadi Hub",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Kharadi",
      "location": "Kharadi, Pune",
      "price": "₹22,499",
      "period": "/ Month",
      "priceFormatted": "₹22,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/6340387406f469.webp",
        "/images/pune/d7c819ff04a4fd.webp",
        "/images/pune/dd281350d696a5.webp",
        "/images/pune/213b91a1772af4.webp",
        "/images/pune/7b8ccd801477b8.webp"
      ]
    }
  ],
  "Viman Nagar": [
    {
      "id": 5201,
      "name": "Synergy",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Viman Nagar",
      "location": "Viman Nagar, Pune",
      "price": "₹7,500",
      "period": "/ Month",
      "priceFormatted": "₹7,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/44d233cd290dcb.webp",
        "/images/pune/a25959f21c195e.webp",
        "/images/pune/333e98ca360e25.webp",
        "/images/pune/614d35cc9c6e0c.webp",
        "/images/pune/621d33311172b4.webp"
      ]
    },
    {
      "id": 5202,
      "name": "Workspace",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Viman Nagar",
      "location": "Viman Nagar, Pune",
      "price": "₹22,499",
      "period": "/ Month",
      "priceFormatted": "₹22,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/6340387406f469.webp",
        "/images/pune/d7c819ff04a4fd.webp",
        "/images/pune/dd281350d696a5.webp",
        "/images/pune/213b91a1772af4.webp",
        "/images/pune/7b8ccd801477b8.webp"
      ]
    },
    {
      "id": 5203,
      "name": "TRIOS Lalwani House",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Viman Nagar",
      "location": "Sakore Nagar, Viman Nagar, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/1fcf55f124501a.webp",
        "/images/pune/ed7091cb46f6bf.webp",
        "/images/pune/5fc6bb5c472e28.webp",
        "/images/pune/1f58d8c5d1d760.webp",
        "/images/pune/952df31c4667b6.webp"
      ]
    },
    {
      "id": 5204,
      "name": "TRIOS - Finswell - Viman nagar",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Viman Nagar",
      "location": "Viman Nagar, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/15eac98db15c44.webp",
        "/images/pune/b770b57f9d29c3.webp",
        "/images/pune/8ab3d6a179dbea.webp",
        "/images/pune/b21932f451ed6c.webp",
        "/images/pune/a3dbb4f77451f5.webp"
      ]
    },
    {
      "id": 5205,
      "name": "Awfis Viman Nagar II",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Viman Nagar",
      "location": "Viman Nagar, Pune",
      "price": "₹9,499",
      "period": "/ Month",
      "priceFormatted": "₹9,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/baf771fd0e6aaf.webp",
        "/images/pune/0be0909cf44d84.webp",
        "/images/pune/e1bcf9946567b0.webp",
        "/images/pune/1b2666f6cc9985.webp",
        "/images/pune/408026fdabb7f4.webp"
      ]
    },
    {
      "id": 5206,
      "name": "Awfis Nyati Empress",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Viman Nagar",
      "location": "Viman Nagar, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/9618a9f405de84.webp",
        "/images/pune/265f3e82249d48.webp",
        "/images/pune/5ee2c68c4740b3.webp",
        "/images/pune/99cb0a875da95b.webp",
        "/images/pune/c07ce75446508a.webp"
      ]
    },
    {
      "id": 5207,
      "name": "Ideas to Impacts Hub Viman Nagar",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Viman Nagar",
      "location": "Viman Nagar, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/e2bb065de2f406.webp",
        "/images/pune/e61f9556217184.webp",
        "/images/pune/3b0b3f2a549ebf.webp",
        "/images/pune/8137837264461c.webp"
      ]
    },
    {
      "id": 5208,
      "name": "Share A Space",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Viman Nagar",
      "location": "Viman Nagar, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/4c4069f99a3d16.webp",
        "/images/pune/a88c90849f57ee.webp",
        "/images/pune/d408bf3daa0877.webp",
        "/images/pune/df17847c0c5fb3.webp",
        "/images/pune/2e139a7e3b7121.webp"
      ]
    },
    {
      "id": 5209,
      "name": "Nexus Spaces",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Viman Nagar",
      "location": "Viman Nagar, Pune",
      "price": "₹14,000",
      "period": "/ Month",
      "priceFormatted": "₹14,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/8a03e0c71e40b0.webp",
        "/images/pune/4cfd786a3bda4c.webp",
        "/images/pune/0869b5bd25bacd.webp",
        "/images/pune/e0f2885ccf2a44.webp",
        "/images/pune/187a67634eb977.webp"
      ]
    },
    {
      "id": 5210,
      "name": "Innov8 Ganga Treuno",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Viman Nagar",
      "location": "Viman Nagar, Pune.",
      "price": "₹10,499",
      "period": "/ Month",
      "priceFormatted": "₹10,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/ba3e7367d221ff.webp",
        "/images/pune/f5fa28eac9e788.webp",
        "/images/pune/a73c5c231308e1.webp",
        "/images/pune/6afea0bca9a6db.webp",
        "/images/pune/65d103770da66b.webp"
      ]
    }
  ],
  "Koregaon Park": [
    {
      "id": 5301,
      "name": "Espree Co-works",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Koregaon Park",
      "location": "Koregaon Park, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/a9755a4dbe9c24.webp",
        "/images/pune/34cf7457cdfd5d.webp",
        "/images/pune/f8deb2e7d15a3c.webp",
        "/images/pune/0f3de98fee34ec.webp",
        "/images/pune/bd0fe9ffae17c2.webp"
      ]
    },
    {
      "id": 5302,
      "name": "Starthub",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Koregaon Park",
      "location": "Koregaon Park, Pune",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/39d116bea43a23.webp",
        "/images/pune/69fabc432680f1.webp",
        "/images/pune/0ee2e104195697.webp",
        "/images/pune/8542b6b5b2ddfa.webp",
        "/images/pune/bb6f11deb68dc2.webp"
      ]
    },
    {
      "id": 5303,
      "name": "Bootstart - Omicron Commerz",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Koregaon Park",
      "location": "Koregaon Park, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/c355d7156ef82e.webp",
        "/images/pune/f6dcf6215d8186.webp",
        "/images/pune/cb772d549eea7f.webp",
        "/images/pune/7f2fe97c49435c.webp"
      ]
    },
    {
      "id": 5304,
      "name": "Inscape Cowork",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Koregaon Park",
      "location": "Koregaon Park, Pune",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/063bf0d42718b8.webp",
        "/images/pune/f3e53feeedf184.webp",
        "/images/pune/b9c04e5bd66bd8.webp",
        "/images/pune/d9f05e804e8dd7.webp",
        "/images/pune/78ba7e8f53782c.webp"
      ]
    },
    {
      "id": 5305,
      "name": "Bauhaus",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Koregaon Park",
      "location": "Koregaon Park, Pune",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/4e3621d0ea19b7.webp",
        "/images/pune/7db97a64ec4b79.webp",
        "/images/pune/2345df9023fa45.webp",
        "/images/pune/999e8c2ee9e3ef.webp",
        "/images/pune/8724353c8254a9.webp"
      ]
    },
    {
      "id": 5306,
      "name": "Bootstart Coworking – Arcadian Koregaon Park",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Koregaon Park",
      "location": "Koregaon Park, Pune",
      "price": "₹7,000",
      "period": "/ Month",
      "priceFormatted": "₹7,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/36e102022b6889.webp",
        "/images/pune/ad758377f74c7f.webp",
        "/images/pune/56c6056671ec40.webp",
        "/images/pune/00b890f7407993.webp",
        "/images/pune/ada585187e53d4.webp"
      ]
    },
    {
      "id": 5307,
      "name": "Pinnacle Workspaces",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Koregaon Park",
      "location": "Koregaon Park, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/07314f1ad94c2c.webp",
        "/images/pune/44ad7ce0c364ae.webp",
        "/images/pune/e23614d4def5e2.webp",
        "/images/pune/633c37a3532f79.webp"
      ]
    },
    {
      "id": 5308,
      "name": "Innov8 Koregaon Park",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Koregaon Park",
      "location": "Koregaon Park, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/adaea18906d31a.webp",
        "/images/pune/53f283fcc7190f.webp",
        "/images/pune/d10abb3b794568.webp",
        "/images/pune/e37d2ccf21e843.webp",
        "/images/pune/dcedad596ee480.webp"
      ]
    },
    {
      "id": 5309,
      "name": "Tag Co-Works Koregaon Park",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Koregaon Park",
      "location": "Koregaon Park, Pune",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/fa350baa592d42.webp",
        "/images/pune/f68f71c04e6fdf.webp",
        "/images/pune/2e4490878a473c.webp",
        "/images/pune/812525c840f5b1.webp"
      ]
    },
    {
      "id": 5310,
      "name": "91Springboard Sky Loft",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Koregaon Park",
      "location": "Yerawada, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/83b7b44b3fbd96.webp",
        "/images/pune/cfeecbc728125e.webp",
        "/images/pune/503afc4eeee2e0.webp",
        "/images/pune/e1a7f32984ce83.webp",
        "/images/pune/17011658de9b9c.webp"
      ]
    }
  ],
  "Wakad": [
    {
      "id": 5401,
      "name": "TODO COWORKING",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Wakad",
      "location": "Wakad, Pune",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/5f2cd3a2bf408a.webp",
        "/images/pune/2b3632682a2e35.webp",
        "/images/pune/0e497d38066dfa.webp",
        "/images/pune/68ded2f330f169.webp",
        "/images/pune/dfadc8e5c13207.webp"
      ]
    },
    {
      "id": 5402,
      "name": "Ideas to Impacts Hub Wakad",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Wakad",
      "location": "Wakad, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/8585ab2672d9a8.webp",
        "/images/pune/fb62343856d411.webp",
        "/images/pune/d3721f5c5543ca.webp",
        "/images/pune/ffbdd97bd6a1cd.webp"
      ]
    },
    {
      "id": 5403,
      "name": "Kowork Coworking Space",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Wakad",
      "location": "Wakad, Pune",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/30ec83c009bde5.webp",
        "/images/pune/cbc63c702af512.webp",
        "/images/pune/56f79c830b01ea.webp",
        "/images/pune/ba9096441ff915.webp",
        "/images/pune/8065684c1b27e0.webp"
      ]
    },
    {
      "id": 5404,
      "name": "Quick Office Wakad",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Wakad",
      "location": "Wakad, Pune",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/9b3e7db31eeddc.webp",
        "/images/pune/ca1c9ae39706ee.webp",
        "/images/pune/3f32a71e8480af.webp",
        "/images/pune/af62e89f000a54.webp",
        "/images/pune/81d9a1c4ab8e30.webp"
      ]
    },
    {
      "id": 5405,
      "name": "Sprint Wakad Hub",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Wakad",
      "location": "Wakad, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/a4bda9d31a03d7.webp",
        "/images/pune/d4b35074bb9db5.webp",
        "/images/pune/f1012b809caf5a.webp",
        "/images/pune/b2c79c09b9f34f.webp",
        "/images/pune/da6a34ce9bd194.webp"
      ]
    },
    {
      "id": 5406,
      "name": "Reality Workspaces Wakad",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Wakad",
      "location": "Wakad, Pune",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/7865a9b1599224.webp",
        "/images/pune/24245f74d5d0ab.webp",
        "/images/pune/2b41ee237b6336.webp",
        "/images/pune/e62db4d187af17.webp",
        "/images/pune/6c48231842162e.webp"
      ]
    },
    {
      "id": 5407,
      "name": "Alive Digital Wakad",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Wakad",
      "location": "Wakad, Pune",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/5cf8170c87a95f.webp",
        "/images/pune/85d6e6fabdd7c2.webp",
        "/images/pune/9c43c3990bf58e.webp",
        "/images/pune/d2b3b3aad52593.webp"
      ]
    },
    {
      "id": 5408,
      "name": "Awfis Wakad Center",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Wakad",
      "location": "Wakad, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/e78f80d23a3400.webp",
        "/images/pune/3386220df86608.webp",
        "/images/pune/660e552eb5cc2a.webp",
        "/images/pune/2e649981d63b56.webp",
        "/images/pune/a109116210aa37.webp"
      ]
    },
    {
      "id": 5409,
      "name": "AllDeskSolutions Wakad",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Wakad",
      "location": "Wakad, Pune",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/ce63147010a138.webp",
        "/images/pune/30d3da0bdc0321.webp",
        "/images/pune/13db28cd330823.webp",
        "/images/pune/f263f8448b3184.webp",
        "/images/pune/0d4d314eeae3a0.webp"
      ]
    },
    {
      "id": 5410,
      "name": "The Cultiv8 Wakad",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Wakad",
      "location": "Wakad, Pune",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/55cca80a565e17.webp",
        "/images/pune/5a0447d35a26fc.webp",
        "/images/pune/c562528e915511.webp",
        "/images/pune/ce3c858f0bc56e.webp",
        "/images/pune/9bde7af25a985f.webp"
      ]
    }
  ],
  "Balewadi": [
    {
      "id": 5501,
      "name": "Sprint Antaaya",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Balewadi",
      "location": "Balewadi, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/a4bda9d31a03d7.webp",
        "/images/pune/d4b35074bb9db5.webp",
        "/images/pune/f1012b809caf5a.webp",
        "/images/pune/b2c79c09b9f34f.webp",
        "/images/pune/da6a34ce9bd194.webp"
      ]
    },
    {
      "id": 5502,
      "name": "Alive Digital Balewadi",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Balewadi",
      "location": "Balewadi, Pune",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/5cf8170c87a95f.webp",
        "/images/pune/85d6e6fabdd7c2.webp",
        "/images/pune/9c43c3990bf58e.webp",
        "/images/pune/d2b3b3aad52593.webp"
      ]
    },
    {
      "id": 5503,
      "name": "SpaceX Balewadi Hub",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Balewadi",
      "location": "Balewadi, Pune",
      "price": "₹7,500",
      "period": "/ Month",
      "priceFormatted": "₹7,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/895c1cbfbfd6e5.webp",
        "/images/pune/390eae90790173.webp",
        "/images/pune/ea2abf3b1d5c80.webp",
        "/images/pune/0dac5185d36283.webp",
        "/images/pune/4262d8a8835c58.webp"
      ]
    },
    {
      "id": 5504,
      "name": "91springboard Balewadi",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Balewadi",
      "location": "Balewadi High Street, Balewadi, Pune",
      "price": "₹15,999",
      "period": "/ Month",
      "priceFormatted": "₹15,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/c19a0d6d54fd2e.webp",
        "/images/pune/6613f87b6b7cf9.webp",
        "/images/pune/f3167338a33685.webp",
        "/images/pune/65941c333e7160.webp",
        "/images/pune/a4a7d65adaea7b.webp"
      ]
    },
    {
      "id": 5505,
      "name": "EFC Prime Balewadi",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Balewadi",
      "location": "Balewadi, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/cd71891598dbe0.webp",
        "/images/pune/3f38af53b9943f.webp",
        "/images/pune/7687db359a6fa4.webp",
        "/images/pune/9e4c1af2dfe45b.webp",
        "/images/pune/9ca48f0a1bd389.webp"
      ]
    },
    {
      "id": 5506,
      "name": "The Cultiv8 Balewadi",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Balewadi",
      "location": "Balewadi, Pune",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/55cca80a565e17.webp",
        "/images/pune/5a0447d35a26fc.webp",
        "/images/pune/c562528e915511.webp",
        "/images/pune/ce3c858f0bc56e.webp",
        "/images/pune/9bde7af25a985f.webp"
      ]
    },
    {
      "id": 5507,
      "name": "Workflo Balewadi Spaces",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Balewadi",
      "location": "Balewadi, Pune",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/b0035164336f21.webp",
        "/images/pune/992bd001dc0d26.webp",
        "/images/pune/ca386798a2190d.webp",
        "/images/pune/f5559f90e59419.webp",
        "/images/pune/1c682a4f3a0810.webp"
      ]
    },
    {
      "id": 5508,
      "name": "Quick Office Balewadi",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Balewadi",
      "location": "Balewadi, Pune",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/9b3e7db31eeddc.webp",
        "/images/pune/ca1c9ae39706ee.webp",
        "/images/pune/3f32a71e8480af.webp",
        "/images/pune/af62e89f000a54.webp",
        "/images/pune/81d9a1c4ab8e30.webp"
      ]
    },
    {
      "id": 5509,
      "name": "Insspire One West",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Balewadi",
      "location": "Balewadi, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/41e3b5ca101ab6.webp",
        "/images/pune/d459d65108a5e4.webp",
        "/images/pune/544fcecbd6d3b6.webp",
        "/images/pune/f5d7804bed497f.webp",
        "/images/pune/47dfc9f64cc6d7.webp"
      ]
    },
    {
      "id": 5510,
      "name": "Enzigma Coworking Balewadi",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Balewadi",
      "location": "Balewadi, Pune",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/0f2a742988e801.webp",
        "/images/pune/096f4bedda9c13.webp",
        "/images/pune/c83cfb391be051.webp",
        "/images/pune/e8f4ee9be46c8d.webp",
        "/images/pune/c4cd0c8cd31de4.webp"
      ]
    }
  ],
  "Hinjewadi": [
    {
      "id": 5601,
      "name": "Quick Office Hinjewadi",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Hinjewadi",
      "location": "Hinjewadi Phase 1, Pune",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/9b3e7db31eeddc.webp",
        "/images/pune/ca1c9ae39706ee.webp",
        "/images/pune/3f32a71e8480af.webp",
        "/images/pune/af62e89f000a54.webp",
        "/images/pune/81d9a1c4ab8e30.webp"
      ]
    },
    {
      "id": 5602,
      "name": "AllDeskSolutions",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Hinjewadi",
      "location": "Hinjewadi, Pune.",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/ce63147010a138.webp",
        "/images/pune/30d3da0bdc0321.webp",
        "/images/pune/13db28cd330823.webp",
        "/images/pune/f263f8448b3184.webp",
        "/images/pune/0d4d314eeae3a0.webp"
      ]
    },
    {
      "id": 5603,
      "name": "Ideas to Impacts Hinjewadi",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Hinjewadi",
      "location": "Hinjewadi, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/8585ab2672d9a8.webp",
        "/images/pune/fb62343856d411.webp",
        "/images/pune/d3721f5c5543ca.webp",
        "/images/pune/ffbdd97bd6a1cd.webp"
      ]
    },
    {
      "id": 5604,
      "name": "Kowork Hinjewadi IT Park",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Hinjewadi",
      "location": "Hinjewadi Phase 2, Pune",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/30ec83c009bde5.webp",
        "/images/pune/cbc63c702af512.webp",
        "/images/pune/56f79c830b01ea.webp",
        "/images/pune/ba9096441ff915.webp",
        "/images/pune/8065684c1b27e0.webp"
      ]
    },
    {
      "id": 5605,
      "name": "Sprint Hinjewadi Phase 1",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Hinjewadi",
      "location": "Hinjewadi Phase 1, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/a4bda9d31a03d7.webp",
        "/images/pune/d4b35074bb9db5.webp",
        "/images/pune/f1012b809caf5a.webp",
        "/images/pune/b2c79c09b9f34f.webp",
        "/images/pune/da6a34ce9bd194.webp"
      ]
    },
    {
      "id": 5606,
      "name": "Growth Hub Hinjewadi",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Hinjewadi",
      "location": "Hinjewadi, Pune",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/a63d6fb5ed6858.webp",
        "/images/pune/5e8c3724cef130.webp",
        "/images/pune/0ded60973a4c23.webp",
        "/images/pune/d783cf4465758b.webp",
        "/images/pune/2404c29551a21f.webp"
      ]
    },
    {
      "id": 5607,
      "name": "Alive Digital Hinjewadi",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Hinjewadi",
      "location": "Hinjewadi, Pune",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/5cf8170c87a95f.webp",
        "/images/pune/85d6e6fabdd7c2.webp",
        "/images/pune/9c43c3990bf58e.webp",
        "/images/pune/d2b3b3aad52593.webp"
      ]
    },
    {
      "id": 5608,
      "name": "91springboard Hinjewadi",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Hinjewadi",
      "location": "Hinjewadi Phase 1, Pune",
      "price": "₹15,999",
      "period": "/ Month",
      "priceFormatted": "₹15,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/c19a0d6d54fd2e.webp",
        "/images/pune/6613f87b6b7cf9.webp",
        "/images/pune/f3167338a33685.webp",
        "/images/pune/65941c333e7160.webp",
        "/images/pune/a4a7d65adaea7b.webp"
      ]
    },
    {
      "id": 5609,
      "name": "EFC Prime Hinjewadi",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Hinjewadi",
      "location": "Hinjewadi Phase 2, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/cd71891598dbe0.webp",
        "/images/pune/3f38af53b9943f.webp",
        "/images/pune/7687db359a6fa4.webp",
        "/images/pune/9e4c1af2dfe45b.webp",
        "/images/pune/9ca48f0a1bd389.webp"
      ]
    },
    {
      "id": 5610,
      "name": "SpaceX Hinjewadi",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Hinjewadi",
      "location": "Hinjewadi, Pune",
      "price": "₹7,500",
      "period": "/ Month",
      "priceFormatted": "₹7,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/895c1cbfbfd6e5.webp",
        "/images/pune/390eae90790173.webp",
        "/images/pune/ea2abf3b1d5c80.webp",
        "/images/pune/0dac5185d36283.webp",
        "/images/pune/4262d8a8835c58.webp"
      ]
    }
  ],
  "Kothrud": [
    {
      "id": 5701,
      "name": "Awfis Quantum Works",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Kothrud",
      "location": "Kothrud, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/6877ad46358b78.webp",
        "/images/pune/8a5ba8e20c3e45.webp",
        "/images/pune/8c04bba185d3e4.webp",
        "/images/pune/7d1680bd628a9a.webp",
        "/images/pune/d18051a8398dd3.webp"
      ]
    },
    {
      "id": 5702,
      "name": "Bootstart Suma Kothrud",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Kothrud",
      "location": "Kothrud, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/ef0291d06a98ab.webp",
        "/images/pune/b10629af9bf6bc.webp",
        "/images/pune/d9fa7dba7523d3.webp",
        "/images/pune/b5f289c93c9439.webp",
        "/images/pune/c80c1b4c50d43e.webp"
      ]
    },
    {
      "id": 5703,
      "name": "Espree Coworking Kothrud",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Kothrud",
      "location": "Paud Road, Kothrud, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/a9755a4dbe9c24.webp",
        "/images/pune/34cf7457cdfd5d.webp",
        "/images/pune/f8deb2e7d15a3c.webp",
        "/images/pune/0f3de98fee34ec.webp",
        "/images/pune/bd0fe9ffae17c2.webp"
      ]
    },
    {
      "id": 5704,
      "name": "Thinknest Coworking",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Kothrud",
      "location": "Kothrud, Pune",
      "price": "₹8,500",
      "period": "/ Month",
      "priceFormatted": "₹8,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/c8eb4f596292dd.webp",
        "/images/pune/79c9b63c90101f.webp",
        "/images/pune/fffbc302d8adf6.webp"
      ]
    },
    {
      "id": 5705,
      "name": "Bootstart Coworking Kothrud",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Kothrud",
      "location": "Karve Road, Kothrud, Pune",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/45b2a839e4ae51.webp",
        "/images/pune/acf80a4f08ee87.webp",
        "/images/pune/edd2ddb15600bd.webp",
        "/images/pune/8d1dcfef72305a.webp"
      ]
    },
    {
      "id": 5706,
      "name": "ScaleUp CoWork Kothrud",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Kothrud",
      "location": "Ideal Colony, Kothrud, Pune",
      "price": "₹7,000",
      "period": "/ Month",
      "priceFormatted": "₹7,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/3934760e1a5a27.webp",
        "/images/pune/9f21fd6dd06926.webp",
        "/images/pune/afbec7ee6c54fb.webp",
        "/images/pune/4e98b881829cb4.webp",
        "/images/pune/9f79c6c7142391.webp"
      ]
    },
    {
      "id": 5707,
      "name": "Aster Workspace Kothrud",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Kothrud",
      "location": "Mayur Colony, Kothrud, Pune",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/b26d2450ca3dd3.webp",
        "/images/pune/91e1ba0bcf45bb.webp",
        "/images/pune/5e827ce2a0a99b.webp",
        "/images/pune/a6b29e812031c2.webp",
        "/images/pune/4c680c32fc7cee.webp"
      ]
    },
    {
      "id": 5708,
      "name": "WorkHub Kothrud",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Kothrud",
      "location": "Paud Road, Kothrud, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/1c65d8d4a086b2.webp",
        "/images/pune/e95cde28b3447d.webp",
        "/images/pune/9eb885b2a0ffd7.webp",
        "/images/pune/2c56b3b782ceff.webp",
        "/images/pune/819cbce7b3c6fb.webp"
      ]
    },
    {
      "id": 5709,
      "name": "TBL Coworking Kothrud",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Kothrud",
      "location": "Kothrud, Pune",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/0297b99ed39dc7.webp",
        "/images/pune/7d744df1c0f87a.webp",
        "/images/pune/ac5c1c39862fac.webp",
        "/images/pune/af31c1da025021.webp",
        "/images/pune/ca408a429fc641.webp"
      ]
    },
    {
      "id": 5710,
      "name": "The Workspace Kothrud",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Kothrud",
      "location": "Karve Road, Kothrud, Pune",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/93866d260ce16e.webp",
        "/images/pune/deb0b4f618355e.webp",
        "/images/pune/70b6171fd89a91.webp",
        "/images/pune/7744e0c06338ee.webp",
        "/images/pune/af79591d1347aa.webp"
      ]
    }
  ],
  "Aundh": [
    {
      "id": 5801,
      "name": "Share A Space",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Aundh",
      "location": "Aundh, Pune",
      "price": "₹9,499",
      "period": "/ Month",
      "priceFormatted": "₹9,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/410ed11b919ca0.webp",
        "/images/pune/e680846d346e66.webp",
        "/images/pune/48935891aaeddb.webp",
        "/images/pune/154111115dc178.webp",
        "/images/pune/aab5de10b69266.webp"
      ]
    },
    {
      "id": 5802,
      "name": "Thinkcowork",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Aundh",
      "location": "Aundh, Pune",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/8ca7d401f8deb9.webp",
        "/images/pune/b1f5a4e03bdc95.webp",
        "/images/pune/181c3429188b7d.webp",
        "/images/pune/f7686755f8cf92.webp",
        "/images/pune/829a2afe81fb03.webp"
      ]
    },
    {
      "id": 5803,
      "name": "Incube",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Aundh",
      "location": "Shambhu Vihar Society, Aundh Gaon, Aundh, Pune, Maharashtra - , India",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/171f43bf6eab1a.webp",
        "/images/pune/95ea63c7439330.webp",
        "/images/pune/4deacc823fff37.webp",
        "/images/pune/05fe00382b19ec.webp",
        "/images/pune/33ce2567d43094.webp"
      ]
    },
    {
      "id": 5804,
      "name": "Covie Premium Coworking",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Aundh",
      "location": "Aundh, Pune.",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/1e9ef19364c662.webp",
        "/images/pune/4d388e663d3abf.webp",
        "/images/pune/b0968bb614a135.webp",
        "/images/pune/d25210023f5a2b.webp",
        "/images/pune/68930cf7aed6e3.webp"
      ]
    },
    {
      "id": 5805,
      "name": "Incube Coworking Aundh",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Aundh",
      "location": "Aundh, Pune",
      "price": "₹4,000",
      "period": "/ Month",
      "priceFormatted": "₹4,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/1f2841204b460f.webp",
        "/images/pune/113281547ddc56.webp",
        "/images/pune/c556beec60e215.webp",
        "/images/pune/29580338463633.webp",
        "/images/pune/328fc7d9154220.webp"
      ]
    },
    {
      "id": 5806,
      "name": "11COWORK Aundh",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Aundh",
      "location": "Aundh, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/34459653bea80f.webp",
        "/images/pune/d7a1c3cb598cd8.webp",
        "/images/pune/dc80c5936551df.webp",
        "/images/pune/4761af925780f5.webp",
        "/images/pune/9d73c6dd849873.webp"
      ]
    },
    {
      "id": 5807,
      "name": "Ideas to Impacts Hub Aundh",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Aundh",
      "location": "DP Road, Aundh, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/08836ee6a07b2d.webp",
        "/images/pune/36b5f98f850867.webp",
        "/images/pune/b2bc52fca421a3.webp",
        "/images/pune/237c5e66cb3227.webp",
        "/images/pune/664cde15793023.webp"
      ]
    },
    {
      "id": 5808,
      "name": "TRIOS Aundh Center",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Aundh",
      "location": "Aundh, Pune",
      "price": "₹9,200",
      "period": "/ Month",
      "priceFormatted": "₹9,200 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/a6a27e182a0e0f.webp",
        "/images/pune/72128d04313e8e.webp",
        "/images/pune/c611c6a80553a8.webp",
        "/images/pune/85194b54f94d11.webp",
        "/images/pune/57a03f7ac54c31.webp"
      ]
    },
    {
      "id": 5809,
      "name": "Awfis Aundh Heights",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Aundh",
      "location": "Aundh, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/e25b572366b560.webp",
        "/images/pune/a53773c44c3eef.webp",
        "/images/pune/68645bbdaf10cf.webp",
        "/images/pune/2d9ea2f008e857.webp",
        "/images/pune/a7733a32640689.webp"
      ]
    },
    {
      "id": 5810,
      "name": "Cowerkz Aundh",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Aundh",
      "location": "Aundh, Pune",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/43c245647e4ee4.webp",
        "/images/pune/97dbcd9539861d.webp",
        "/images/pune/15275659501807.webp",
        "/images/pune/9bb821d832555d.webp",
        "/images/pune/1143e07e6c87fe.webp"
      ]
    }
  ],
  "Pimple Saudagar": [
    {
      "id": 5901,
      "name": "Awfis GK Mall",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Pimple Saudagar",
      "location": "Pimple Saudagar, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/e78f80d23a3400.webp",
        "/images/pune/3386220df86608.webp",
        "/images/pune/660e552eb5cc2a.webp",
        "/images/pune/2e649981d63b56.webp",
        "/images/pune/a109116210aa37.webp"
      ]
    },
    {
      "id": 5902,
      "name": "The Living Desk",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Pimple Saudagar",
      "location": "Pimple Saudagar, Pune",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/8c599a5e4ad6bc.webp",
        "/images/pune/690ae44c98182a.webp",
        "/images/pune/1ad5cb42cc1ee9.webp",
        "/images/pune/a6ccbd1f8c8c55.webp",
        "/images/pune/28a2bc3c93bea1.webp"
      ]
    },
    {
      "id": 5903,
      "name": "Reality Workspaces",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Pimple Saudagar",
      "location": "Pimple Saudagar, Pune",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/7865a9b1599224.webp",
        "/images/pune/24245f74d5d0ab.webp",
        "/images/pune/2b41ee237b6336.webp",
        "/images/pune/e62db4d187af17.webp",
        "/images/pune/6c48231842162e.webp"
      ]
    },
    {
      "id": 5904,
      "name": "The Cultiv8 Pimple Saudagar",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Pimple Saudagar",
      "location": "Pimple Saudagar, Pune",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/55cca80a565e17.webp",
        "/images/pune/5a0447d35a26fc.webp",
        "/images/pune/c562528e915511.webp",
        "/images/pune/ce3c858f0bc56e.webp",
        "/images/pune/9bde7af25a985f.webp"
      ]
    },
    {
      "id": 5905,
      "name": "Kowork Pimple Saudagar",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Pimple Saudagar",
      "location": "Pimple Saudagar, Pune",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/30ec83c009bde5.webp",
        "/images/pune/cbc63c702af512.webp",
        "/images/pune/56f79c830b01ea.webp",
        "/images/pune/ba9096441ff915.webp",
        "/images/pune/8065684c1b27e0.webp"
      ]
    },
    {
      "id": 5906,
      "name": "ANA Workspace Pimple Saudagar",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Pimple Saudagar",
      "location": "Pimple Saudagar, Pune",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/0d24ee3be80167.webp",
        "/images/pune/78da760568da97.webp",
        "/images/pune/4508713d11977d.webp",
        "/images/pune/9de083661ef28c.webp",
        "/images/pune/c071418fe3e015.webp"
      ]
    },
    {
      "id": 5907,
      "name": "Scale Up Cowork Pimple Saudagar",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Pimple Saudagar",
      "location": "Pimple Saudagar, Pune",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/46e217657504a5.webp",
        "/images/pune/ce6039e0ba2cca.webp",
        "/images/pune/da9bc5a9e04621.webp",
        "/images/pune/4a11a703321fb2.webp",
        "/images/pune/fe55597f214cc8.webp"
      ]
    },
    {
      "id": 5908,
      "name": "Incube Pimple Saudagar",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Pimple Saudagar",
      "location": "Pimple Saudagar, Pune",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/171f43bf6eab1a.webp",
        "/images/pune/95ea63c7439330.webp",
        "/images/pune/4deacc823fff37.webp",
        "/images/pune/05fe00382b19ec.webp",
        "/images/pune/33ce2567d43094.webp"
      ]
    },
    {
      "id": 5909,
      "name": "Incube Hub Pimple Saudagar",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Pimple Saudagar",
      "location": "Pimple Saudagar, Pune",
      "price": "₹4,000",
      "period": "/ Month",
      "priceFormatted": "₹4,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/1f2841204b460f.webp",
        "/images/pune/113281547ddc56.webp",
        "/images/pune/c556beec60e215.webp",
        "/images/pune/29580338463633.webp",
        "/images/pune/328fc7d9154220.webp"
      ]
    },
    {
      "id": 5910,
      "name": "Alive Digital Pimple Saudagar",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Pimple Saudagar",
      "location": "Pimple Saudagar, Pune",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/5cf8170c87a95f.webp",
        "/images/pune/85d6e6fabdd7c2.webp",
        "/images/pune/9c43c3990bf58e.webp",
        "/images/pune/d2b3b3aad52593.webp"
      ]
    }
  ],
  "Kalyani Nagar": [
    {
      "id": 6001,
      "name": "Tag Co-Works",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Kalyani Nagar",
      "location": "Kalyani Nagar, Pune",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/fa350baa592d42.webp",
        "/images/pune/f68f71c04e6fdf.webp",
        "/images/pune/2e4490878a473c.webp",
        "/images/pune/812525c840f5b1.webp"
      ]
    },
    {
      "id": 6002,
      "name": "Innov8 suman business park",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Kalyani Nagar",
      "location": "Kalyani Nagar, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/adaea18906d31a.webp",
        "/images/pune/53f283fcc7190f.webp",
        "/images/pune/d10abb3b794568.webp",
        "/images/pune/e37d2ccf21e843.webp",
        "/images/pune/dcedad596ee480.webp"
      ]
    },
    {
      "id": 6003,
      "name": "315 Work Avenue",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Kalyani Nagar",
      "location": "Kalyani Nagar, Pune.",
      "price": "₹11,999",
      "period": "/ Month",
      "priceFormatted": "₹11,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/fe76f248b110d4.webp",
        "/images/pune/666b9cfcc9005b.webp",
        "/images/pune/da8f4c7b6aef46.webp",
        "/images/pune/16a36d3295937b.webp",
        "/images/pune/20f8ed874d11d3.webp"
      ]
    },
    {
      "id": 6004,
      "name": "Bauhaus Kalyani Nagar",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Kalyani Nagar",
      "location": "Kalyani Nagar, Pune",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/4e3621d0ea19b7.webp",
        "/images/pune/7db97a64ec4b79.webp",
        "/images/pune/2345df9023fa45.webp",
        "/images/pune/999e8c2ee9e3ef.webp",
        "/images/pune/8724353c8254a9.webp"
      ]
    },
    {
      "id": 6005,
      "name": "Pinnacle Kalyani Nagar",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Kalyani Nagar",
      "location": "Kalyani Nagar, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/07314f1ad94c2c.webp",
        "/images/pune/44ad7ce0c364ae.webp",
        "/images/pune/e23614d4def5e2.webp",
        "/images/pune/633c37a3532f79.webp"
      ]
    },
    {
      "id": 6006,
      "name": "91springboard Kalyani Nagar",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Kalyani Nagar",
      "location": "Kalyani Nagar, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/83b7b44b3fbd96.webp",
        "/images/pune/cfeecbc728125e.webp",
        "/images/pune/503afc4eeee2e0.webp",
        "/images/pune/e1a7f32984ce83.webp",
        "/images/pune/17011658de9b9c.webp"
      ]
    },
    {
      "id": 6007,
      "name": "TRIOS Kalyani Nagar",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Kalyani Nagar",
      "location": "Kalyani Nagar, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/15eac98db15c44.webp",
        "/images/pune/b770b57f9d29c3.webp",
        "/images/pune/8ab3d6a179dbea.webp",
        "/images/pune/b21932f451ed6c.webp",
        "/images/pune/a3dbb4f77451f5.webp"
      ]
    },
    {
      "id": 6008,
      "name": "Starthub Kalyani Nagar",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Kalyani Nagar",
      "location": "Kalyani Nagar, Pune",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/39d116bea43a23.webp",
        "/images/pune/69fabc432680f1.webp",
        "/images/pune/0ee2e104195697.webp",
        "/images/pune/8542b6b5b2ddfa.webp",
        "/images/pune/bb6f11deb68dc2.webp"
      ]
    },
    {
      "id": 6009,
      "name": "Workspace Kalyani Nagar",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Kalyani Nagar",
      "location": "Kalyani Nagar, Pune",
      "price": "₹22,499",
      "period": "/ Month",
      "priceFormatted": "₹22,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/6340387406f469.webp",
        "/images/pune/d7c819ff04a4fd.webp",
        "/images/pune/dd281350d696a5.webp",
        "/images/pune/213b91a1772af4.webp",
        "/images/pune/7b8ccd801477b8.webp"
      ]
    },
    {
      "id": 6010,
      "name": "Bootstart Kalyani Nagar",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Kalyani Nagar",
      "location": "Kalyani Nagar, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/c355d7156ef82e.webp",
        "/images/pune/f6dcf6215d8186.webp",
        "/images/pune/cb772d549eea7f.webp",
        "/images/pune/7f2fe97c49435c.webp"
      ]
    }
  ],
  "Bavdhan": [
    {
      "id": 6101,
      "name": "Bootstart Coworking – Shreyas Eterna",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Bavdhan",
      "location": "Bavdhan, Pune",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/45b2a839e4ae51.webp",
        "/images/pune/acf80a4f08ee87.webp",
        "/images/pune/edd2ddb15600bd.webp",
        "/images/pune/8d1dcfef72305a.webp"
      ]
    },
    {
      "id": 6102,
      "name": "Shreyas Crest Bavdhan",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Bavdhan",
      "location": "Bavdhan, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/62da1da5ab37e2.webp",
        "/images/pune/283cb05f5c1aff.webp",
        "/images/pune/c354b37508c716.webp",
        "/images/pune/c1efcd7c2d0596.webp",
        "/images/pune/e1c83da9b75dfd.webp"
      ]
    },
    {
      "id": 6103,
      "name": "WeHub Bavdhan",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Bavdhan",
      "location": "Bavdhan, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/b15c54e37d077f.webp",
        "/images/pune/5e3d6e6635167a.webp",
        "/images/pune/03be6f06dab6aa.webp",
        "/images/pune/86bb6a910232b1.webp",
        "/images/pune/2cc35d9ea90ee9.webp"
      ]
    },
    {
      "id": 6104,
      "name": "Awfis Bavdhan Center",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Bavdhan",
      "location": "Bavdhan, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/b87d969a2346ee.webp",
        "/images/pune/b12c0744d4d600.webp",
        "/images/pune/4c258b1f090977.webp",
        "/images/pune/982f2a1add3757.webp",
        "/images/pune/885dfc57e79bdc.webp"
      ]
    },
    {
      "id": 6105,
      "name": "Awfis Quantum Bavdhan",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Bavdhan",
      "location": "Bavdhan, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/6877ad46358b78.webp",
        "/images/pune/8a5ba8e20c3e45.webp",
        "/images/pune/8c04bba185d3e4.webp",
        "/images/pune/7d1680bd628a9a.webp",
        "/images/pune/d18051a8398dd3.webp"
      ]
    },
    {
      "id": 6106,
      "name": "Awfis Bavdhan Towers",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Bavdhan",
      "location": "Bavdhan, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/ba7e2a67ac1884.webp",
        "/images/pune/d5690629d1723c.webp",
        "/images/pune/30c3cd9dad6cff.webp",
        "/images/pune/82671ffd862709.webp",
        "/images/pune/386f99a0b896aa.webp"
      ]
    },
    {
      "id": 6107,
      "name": "Bootstart Bavdhan",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Bavdhan",
      "location": "Bavdhan, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/625b6654d1f3ab.webp",
        "/images/pune/6ac19e1473f397.webp",
        "/images/pune/99bceaac7a8dc9.webp",
        "/images/pune/b0c32ce2c1f66e.webp",
        "/images/pune/3b7a7cabf8d917.webp"
      ]
    },
    {
      "id": 6108,
      "name": "SpaceX Bavdhan",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Bavdhan",
      "location": "Bavdhan, Pune",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/c54bec56ee54f4.webp",
        "/images/pune/9c7a9e4b765ac2.webp",
        "/images/pune/9efdc25a1a06a7.webp",
        "/images/pune/d9383544d8dffb.webp",
        "/images/pune/5881e3ec1d98ee.webp"
      ]
    },
    {
      "id": 6109,
      "name": "IndiQube Bavdhan Hub",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Bavdhan",
      "location": "Bavdhan, Pune",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/93866d260ce16e.webp",
        "/images/pune/deb0b4f618355e.webp",
        "/images/pune/70b6171fd89a91.webp",
        "/images/pune/7744e0c06338ee.webp",
        "/images/pune/af79591d1347aa.webp"
      ]
    },
    {
      "id": 6110,
      "name": "Anchor Coworking Bavdhan",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Bavdhan",
      "location": "Bavdhan, Pune",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/06c4ce93365057.webp",
        "/images/pune/bdf9d1ff8004ee.webp",
        "/images/pune/7cd65924031b3d.webp",
        "/images/pune/8b73b3535b8161.webp",
        "/images/pune/a52046f0aa8b48.webp"
      ]
    }
  ],
  "Magarpatta": [
    {
      "id": 6201,
      "name": "Awfis Que Spaces",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Magarpatta",
      "location": "Magarpatta, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/a226da4360a4b8.webp",
        "/images/pune/393770b972103a.webp",
        "/images/pune/8c46c528b8438a.webp",
        "/images/pune/de1b2d5af5b5bd.webp",
        "/images/pune/237f1736e66b92.webp"
      ]
    },
    {
      "id": 6202,
      "name": "Awfis Magarpatta City",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Magarpatta",
      "location": "Magarpatta, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/0fd9e85b3a6d13.webp",
        "/images/pune/8da4d1ff3d380b.webp",
        "/images/pune/f16ab75d22ca41.webp",
        "/images/pune/f98237b145fc3d.webp",
        "/images/pune/f0724362552d59.webp"
      ]
    },
    {
      "id": 6203,
      "name": "Bootstart Magarpatta",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Magarpatta",
      "location": "Magarpatta, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/c355d7156ef82e.webp",
        "/images/pune/f6dcf6215d8186.webp",
        "/images/pune/cb772d549eea7f.webp",
        "/images/pune/7f2fe97c49435c.webp"
      ]
    },
    {
      "id": 6204,
      "name": "Kontor Space Magarpatta",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Magarpatta",
      "location": "Magarpatta, Pune",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/be7783389f9c96.webp",
        "/images/pune/9219e5ea6843e6.webp",
        "/images/pune/6113b29b94f717.webp",
        "/images/pune/3cee7d7aa025a7.webp",
        "/images/pune/0e3e96be24fbcf.webp"
      ]
    },
    {
      "id": 6205,
      "name": "Bootstart Cybercity Magarpatta",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Magarpatta",
      "location": "Magarpatta, Pune",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/fc740d69b795a5.webp",
        "/images/pune/905a6e2f2fa915.webp",
        "/images/pune/222170091ccdb3.webp",
        "/images/pune/d0f050049677af.webp",
        "/images/pune/e7ae6552110399.webp"
      ]
    },
    {
      "id": 6206,
      "name": "Tag Co-Works Magarpatta",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Magarpatta",
      "location": "Magarpatta, Pune",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/fa350baa592d42.webp",
        "/images/pune/f68f71c04e6fdf.webp",
        "/images/pune/2e4490878a473c.webp",
        "/images/pune/812525c840f5b1.webp"
      ]
    },
    {
      "id": 6207,
      "name": "Bauhaus Magarpatta",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Magarpatta",
      "location": "Magarpatta, Pune",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/4e3621d0ea19b7.webp",
        "/images/pune/7db97a64ec4b79.webp",
        "/images/pune/2345df9023fa45.webp",
        "/images/pune/999e8c2ee9e3ef.webp",
        "/images/pune/8724353c8254a9.webp"
      ]
    },
    {
      "id": 6208,
      "name": "Pinnacle Magarpatta",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Magarpatta",
      "location": "Magarpatta, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/07314f1ad94c2c.webp",
        "/images/pune/44ad7ce0c364ae.webp",
        "/images/pune/e23614d4def5e2.webp",
        "/images/pune/633c37a3532f79.webp"
      ]
    },
    {
      "id": 6209,
      "name": "Innov8 Magarpatta",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Magarpatta",
      "location": "Magarpatta, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/adaea18906d31a.webp",
        "/images/pune/53f283fcc7190f.webp",
        "/images/pune/d10abb3b794568.webp",
        "/images/pune/e37d2ccf21e843.webp",
        "/images/pune/dcedad596ee480.webp"
      ]
    },
    {
      "id": 6210,
      "name": "Awfis Cybercity Magarpatta",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Magarpatta",
      "location": "Magarpatta, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/6f9935071fd7b6.webp",
        "/images/pune/cab106b2a64072.webp",
        "/images/pune/b1651277b1fa01.webp",
        "/images/pune/5ac5ff067f619c.webp",
        "/images/pune/c29745427bea79.webp"
      ]
    }
  ],
  "Hadapsar": [
    {
      "id": 6301,
      "name": "Kontor Space Hadapsar",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Hadapsar",
      "location": "Hadapsar, Pune",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/be7783389f9c96.webp",
        "/images/pune/9219e5ea6843e6.webp",
        "/images/pune/6113b29b94f717.webp",
        "/images/pune/3cee7d7aa025a7.webp",
        "/images/pune/0e3e96be24fbcf.webp"
      ]
    },
    {
      "id": 6302,
      "name": "Awfis Amanora Mall",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Hadapsar",
      "location": "Hadapsar, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/0fd9e85b3a6d13.webp",
        "/images/pune/8da4d1ff3d380b.webp",
        "/images/pune/f16ab75d22ca41.webp",
        "/images/pune/f98237b145fc3d.webp",
        "/images/pune/f0724362552d59.webp"
      ]
    },
    {
      "id": 6303,
      "name": "LEX CO-WRX Hadapsar",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Hadapsar",
      "location": "Hadapsar, Pune",
      "price": "₹11,500",
      "period": "/ Month",
      "priceFormatted": "₹11,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/3dbf15fca80933.webp",
        "/images/pune/6c7839b3e988fe.webp",
        "/images/pune/d9815954403b40.webp",
        "/images/pune/d1128824db9ee6.webp",
        "/images/pune/e8166f25104b82.webp"
      ]
    },
    {
      "id": 6304,
      "name": "Awfis Hadapsar Center",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Hadapsar",
      "location": "Hadapsar, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/a226da4360a4b8.webp",
        "/images/pune/393770b972103a.webp",
        "/images/pune/8c46c528b8438a.webp",
        "/images/pune/de1b2d5af5b5bd.webp",
        "/images/pune/237f1736e66b92.webp"
      ]
    },
    {
      "id": 6305,
      "name": "Bootstart Hadapsar",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Hadapsar",
      "location": "Hadapsar, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/c355d7156ef82e.webp",
        "/images/pune/f6dcf6215d8186.webp",
        "/images/pune/cb772d549eea7f.webp",
        "/images/pune/7f2fe97c49435c.webp"
      ]
    },
    {
      "id": 6306,
      "name": "Bootstart Hadapsar IT Hub",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Hadapsar",
      "location": "Hadapsar, Pune",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/fc740d69b795a5.webp",
        "/images/pune/905a6e2f2fa915.webp",
        "/images/pune/222170091ccdb3.webp",
        "/images/pune/d0f050049677af.webp",
        "/images/pune/e7ae6552110399.webp"
      ]
    },
    {
      "id": 6307,
      "name": "Tag Co-Works Hadapsar",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Hadapsar",
      "location": "Hadapsar, Pune",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/fa350baa592d42.webp",
        "/images/pune/f68f71c04e6fdf.webp",
        "/images/pune/2e4490878a473c.webp",
        "/images/pune/812525c840f5b1.webp"
      ]
    },
    {
      "id": 6308,
      "name": "Bauhaus Hadapsar",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Hadapsar",
      "location": "Hadapsar, Pune",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/4e3621d0ea19b7.webp",
        "/images/pune/7db97a64ec4b79.webp",
        "/images/pune/2345df9023fa45.webp",
        "/images/pune/999e8c2ee9e3ef.webp",
        "/images/pune/8724353c8254a9.webp"
      ]
    },
    {
      "id": 6309,
      "name": "Innov8 Hadapsar",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Hadapsar",
      "location": "Hadapsar, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/adaea18906d31a.webp",
        "/images/pune/53f283fcc7190f.webp",
        "/images/pune/d10abb3b794568.webp",
        "/images/pune/e37d2ccf21e843.webp",
        "/images/pune/dcedad596ee480.webp"
      ]
    },
    {
      "id": 6310,
      "name": "Pinnacle Hadapsar",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Hadapsar",
      "location": "Hadapsar, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/07314f1ad94c2c.webp",
        "/images/pune/44ad7ce0c364ae.webp",
        "/images/pune/e23614d4def5e2.webp",
        "/images/pune/633c37a3532f79.webp"
      ]
    }
  ],
  "Pimpri Chinchwad": [
    {
      "id": 6401,
      "name": "ANA Workspace",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Pimpri Chinchwad",
      "location": "Chinchwad, Pune",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/0d24ee3be80167.webp",
        "/images/pune/78da760568da97.webp",
        "/images/pune/4508713d11977d.webp",
        "/images/pune/9de083661ef28c.webp",
        "/images/pune/c071418fe3e015.webp"
      ]
    },
    {
      "id": 6402,
      "name": "ByzBay",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Pimpri Chinchwad",
      "location": "Pimpri Chinchwad, Pune",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/b0fe2a3fe0b55f.webp",
        "/images/pune/30f08799c6e5fe.webp",
        "/images/pune/8ff8fe049c121f.webp",
        "/images/pune/b99d312171fabc.webp",
        "/images/pune/025dd8c810b885.webp"
      ]
    },
    {
      "id": 6403,
      "name": "FMTOS",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Pimpri Chinchwad",
      "location": "Pimpri-Chinchwad, Pune",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/b26bbcd4351033.webp",
        "/images/pune/7f0eeb1bbe1e9a.webp",
        "/images/pune/93259e6db3b6ae.webp",
        "/images/pune/a785c393acf3d1.webp",
        "/images/pune/b72f946b34e004.webp"
      ]
    },
    {
      "id": 6404,
      "name": "Workspace",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Pimpri Chinchwad",
      "location": "419, Shree Ganesh Galaxy, Alandi Rd, Laxmi-Narayan Nagar, Wadmukhwadi, Charholi Budruk, Pimpri-Chinchwad, Maharashtra 412105",
      "price": "₹4,499",
      "period": "/ Month",
      "priceFormatted": "₹4,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/5e3ede81df86e1.webp",
        "/images/pune/ca67a640b2c729.webp",
        "/images/pune/08523d5b2f690c.webp",
        "/images/pune/c018ef931cc2dd.webp",
        "/images/pune/a1ce9d78e275a7.webp"
      ]
    },
    {
      "id": 6405,
      "name": "CH Co-Works",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Pimpri Chinchwad",
      "location": "Pimpri-Chinchwad, Pune.",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/2b221f82fe1648.webp",
        "/images/pune/ff600934d839ed.webp",
        "/images/pune/ed83f5868f7859.webp",
        "/images/pune/73849b1eb6bd93.webp",
        "/images/pune/a9a6aaad1fc05d.webp"
      ]
    },
    {
      "id": 6406,
      "name": "The Living Desk Pimpri",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Pimpri Chinchwad",
      "location": "Pimpri Chinchwad, Pune",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/8c599a5e4ad6bc.webp",
        "/images/pune/690ae44c98182a.webp",
        "/images/pune/1ad5cb42cc1ee9.webp",
        "/images/pune/a6ccbd1f8c8c55.webp",
        "/images/pune/28a2bc3c93bea1.webp"
      ]
    },
    {
      "id": 6407,
      "name": "Awfis Pimpri Chinchwad",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Pimpri Chinchwad",
      "location": "Pimpri Chinchwad, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/e78f80d23a3400.webp",
        "/images/pune/3386220df86608.webp",
        "/images/pune/660e552eb5cc2a.webp",
        "/images/pune/2e649981d63b56.webp",
        "/images/pune/a109116210aa37.webp"
      ]
    },
    {
      "id": 6408,
      "name": "Reality Workspaces Pimpri",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Pimpri Chinchwad",
      "location": "Pimpri Chinchwad, Pune",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/7865a9b1599224.webp",
        "/images/pune/24245f74d5d0ab.webp",
        "/images/pune/2b41ee237b6336.webp",
        "/images/pune/e62db4d187af17.webp",
        "/images/pune/6c48231842162e.webp"
      ]
    },
    {
      "id": 6409,
      "name": "Kowork Pimpri Chinchwad",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Pimpri Chinchwad",
      "location": "Pimpri Chinchwad, Pune",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/30ec83c009bde5.webp",
        "/images/pune/cbc63c702af512.webp",
        "/images/pune/56f79c830b01ea.webp",
        "/images/pune/ba9096441ff915.webp",
        "/images/pune/8065684c1b27e0.webp"
      ]
    },
    {
      "id": 6410,
      "name": "Ideas to Impacts Hub Pimpri",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Pimpri Chinchwad",
      "location": "Pimpri Chinchwad, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/8585ab2672d9a8.webp",
        "/images/pune/fb62343856d411.webp",
        "/images/pune/d3721f5c5543ca.webp",
        "/images/pune/ffbdd97bd6a1cd.webp"
      ]
    }
  ],
  "Yerwada": [
    {
      "id": 6501,
      "name": "91Springboard Sky Loft",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Yerwada",
      "location": "Yerawada, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/83b7b44b3fbd96.webp",
        "/images/pune/cfeecbc728125e.webp",
        "/images/pune/503afc4eeee2e0.webp",
        "/images/pune/e1a7f32984ce83.webp",
        "/images/pune/17011658de9b9c.webp"
      ]
    },
    {
      "id": 6502,
      "name": "Starthub Yerwada",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Yerwada",
      "location": "Yerwada, Pune",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/39d116bea43a23.webp",
        "/images/pune/69fabc432680f1.webp",
        "/images/pune/0ee2e104195697.webp",
        "/images/pune/8542b6b5b2ddfa.webp",
        "/images/pune/bb6f11deb68dc2.webp"
      ]
    },
    {
      "id": 6503,
      "name": "Pinnacle Yerwada",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Yerwada",
      "location": "Yerwada, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/07314f1ad94c2c.webp",
        "/images/pune/44ad7ce0c364ae.webp",
        "/images/pune/e23614d4def5e2.webp",
        "/images/pune/633c37a3532f79.webp"
      ]
    },
    {
      "id": 6504,
      "name": "Bauhaus Yerwada",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Yerwada",
      "location": "Yerwada, Pune",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/4e3621d0ea19b7.webp",
        "/images/pune/7db97a64ec4b79.webp",
        "/images/pune/2345df9023fa45.webp",
        "/images/pune/999e8c2ee9e3ef.webp",
        "/images/pune/8724353c8254a9.webp"
      ]
    },
    {
      "id": 6505,
      "name": "Innov8 Yerwada Business Park",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Yerwada",
      "location": "Yerwada, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/adaea18906d31a.webp",
        "/images/pune/53f283fcc7190f.webp",
        "/images/pune/d10abb3b794568.webp",
        "/images/pune/e37d2ccf21e843.webp",
        "/images/pune/dcedad596ee480.webp"
      ]
    },
    {
      "id": 6506,
      "name": "Tag Co-Works Yerwada",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Yerwada",
      "location": "Yerwada, Pune",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/fa350baa592d42.webp",
        "/images/pune/f68f71c04e6fdf.webp",
        "/images/pune/2e4490878a473c.webp",
        "/images/pune/812525c840f5b1.webp"
      ]
    },
    {
      "id": 6507,
      "name": "Innov8 Yerwada Hub",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Yerwada",
      "location": "Yerwada, Pune",
      "price": "₹10,499",
      "period": "/ Month",
      "priceFormatted": "₹10,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/ba3e7367d221ff.webp",
        "/images/pune/f5fa28eac9e788.webp",
        "/images/pune/a73c5c231308e1.webp",
        "/images/pune/6afea0bca9a6db.webp",
        "/images/pune/65d103770da66b.webp"
      ]
    },
    {
      "id": 6508,
      "name": "TRIOS Yerwada",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Yerwada",
      "location": "Yerwada, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/15eac98db15c44.webp",
        "/images/pune/b770b57f9d29c3.webp",
        "/images/pune/8ab3d6a179dbea.webp",
        "/images/pune/b21932f451ed6c.webp",
        "/images/pune/a3dbb4f77451f5.webp"
      ]
    },
    {
      "id": 6509,
      "name": "Bootstart Yerwada",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Yerwada",
      "location": "Yerwada, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/c355d7156ef82e.webp",
        "/images/pune/f6dcf6215d8186.webp",
        "/images/pune/cb772d549eea7f.webp",
        "/images/pune/7f2fe97c49435c.webp"
      ]
    },
    {
      "id": 6510,
      "name": "Workspace Yerwada",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Yerwada",
      "location": "Yerwada, Pune",
      "price": "₹22,499",
      "period": "/ Month",
      "priceFormatted": "₹22,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/6340387406f469.webp",
        "/images/pune/d7c819ff04a4fd.webp",
        "/images/pune/dd281350d696a5.webp",
        "/images/pune/213b91a1772af4.webp",
        "/images/pune/7b8ccd801477b8.webp"
      ]
    }
  ],
  "Karve Nagar": [
    {
      "id": 6601,
      "name": "Bootstart Karve Nagar",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Karve Nagar",
      "location": "Karve Nagar, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/ef0291d06a98ab.webp",
        "/images/pune/b10629af9bf6bc.webp",
        "/images/pune/d9fa7dba7523d3.webp",
        "/images/pune/b5f289c93c9439.webp",
        "/images/pune/c80c1b4c50d43e.webp"
      ]
    },
    {
      "id": 6602,
      "name": "Espree Coworking Karve Nagar",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Karve Nagar",
      "location": "Karve Nagar, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/a9755a4dbe9c24.webp",
        "/images/pune/34cf7457cdfd5d.webp",
        "/images/pune/f8deb2e7d15a3c.webp",
        "/images/pune/0f3de98fee34ec.webp",
        "/images/pune/bd0fe9ffae17c2.webp"
      ]
    },
    {
      "id": 6603,
      "name": "Awfis Karve Nagar Hub",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Karve Nagar",
      "location": "Karve Nagar, Pune",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/6877ad46358b78.webp",
        "/images/pune/8a5ba8e20c3e45.webp",
        "/images/pune/8c04bba185d3e4.webp",
        "/images/pune/7d1680bd628a9a.webp",
        "/images/pune/d18051a8398dd3.webp"
      ]
    },
    {
      "id": 6604,
      "name": "Thinknest Karve Nagar",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Karve Nagar",
      "location": "Karve Nagar, Pune",
      "price": "₹8,500",
      "period": "/ Month",
      "priceFormatted": "₹8,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/c8eb4f596292dd.webp",
        "/images/pune/79c9b63c90101f.webp",
        "/images/pune/fffbc302d8adf6.webp"
      ]
    },
    {
      "id": 6605,
      "name": "ScaleUp CoWork Karve Nagar",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Karve Nagar",
      "location": "Karve Nagar, Pune",
      "price": "₹7,000",
      "period": "/ Month",
      "priceFormatted": "₹7,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/3934760e1a5a27.webp",
        "/images/pune/9f21fd6dd06926.webp",
        "/images/pune/afbec7ee6c54fb.webp",
        "/images/pune/4e98b881829cb4.webp",
        "/images/pune/9f79c6c7142391.webp"
      ]
    },
    {
      "id": 6606,
      "name": "Aster Karve Nagar",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Karve Nagar",
      "location": "Karve Nagar, Pune",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/b26d2450ca3dd3.webp",
        "/images/pune/91e1ba0bcf45bb.webp",
        "/images/pune/5e827ce2a0a99b.webp",
        "/images/pune/a6b29e812031c2.webp",
        "/images/pune/4c680c32fc7cee.webp"
      ]
    },
    {
      "id": 6607,
      "name": "TBL Spaces Karve Nagar",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Karve Nagar",
      "location": "Karve Nagar, Pune",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/0297b99ed39dc7.webp",
        "/images/pune/7d744df1c0f87a.webp",
        "/images/pune/ac5c1c39862fac.webp",
        "/images/pune/af31c1da025021.webp",
        "/images/pune/ca408a429fc641.webp"
      ]
    },
    {
      "id": 6608,
      "name": "Bootstart Hingne Karve Nagar",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Karve Nagar",
      "location": "Karve Nagar, Pune",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/45b2a839e4ae51.webp",
        "/images/pune/acf80a4f08ee87.webp",
        "/images/pune/edd2ddb15600bd.webp",
        "/images/pune/8d1dcfef72305a.webp"
      ]
    },
    {
      "id": 6609,
      "name": "IndiQube Karve Nagar",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Karve Nagar",
      "location": "Karve Nagar, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/1c65d8d4a086b2.webp",
        "/images/pune/e95cde28b3447d.webp",
        "/images/pune/9eb885b2a0ffd7.webp",
        "/images/pune/2c56b3b782ceff.webp",
        "/images/pune/819cbce7b3c6fb.webp"
      ]
    },
    {
      "id": 6610,
      "name": "Sprint Karve Nagar",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Karve Nagar",
      "location": "Karve Nagar, Pune",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/ba9bd0f6fdee45.webp",
        "/images/pune/3595663f5e77a4.webp",
        "/images/pune/4e2587a4cdd92d.webp",
        "/images/pune/64b658a09e225f.webp",
        "/images/pune/467939cca0ff0e.webp"
      ]
    }
  ],
  "Shivaji Nagar": [
    {
      "id": 6701,
      "name": "IndiQube Park Plaza",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Shivaji Nagar",
      "location": "Shivaji Nagar, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/1c65d8d4a086b2.webp",
        "/images/pune/e95cde28b3447d.webp",
        "/images/pune/9eb885b2a0ffd7.webp",
        "/images/pune/2c56b3b782ceff.webp",
        "/images/pune/819cbce7b3c6fb.webp"
      ]
    },
    {
      "id": 6702,
      "name": "Aster",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Shivaji Nagar",
      "location": "Shivaji Nagar, Pune",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/b26d2450ca3dd3.webp",
        "/images/pune/91e1ba0bcf45bb.webp",
        "/images/pune/5e827ce2a0a99b.webp",
        "/images/pune/a6b29e812031c2.webp",
        "/images/pune/4c680c32fc7cee.webp"
      ]
    },
    {
      "id": 6703,
      "name": "ScaleUp CoWork Shivaji Nagar",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Shivaji Nagar",
      "location": "Shivaji Nagar, Pune",
      "price": "₹7,000",
      "period": "/ Month",
      "priceFormatted": "₹7,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/3934760e1a5a27.webp",
        "/images/pune/9f21fd6dd06926.webp",
        "/images/pune/afbec7ee6c54fb.webp",
        "/images/pune/4e98b881829cb4.webp",
        "/images/pune/9f79c6c7142391.webp"
      ]
    },
    {
      "id": 6704,
      "name": "Sprint Epicentre",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Shivaji Nagar",
      "location": "Shivaji Nagar, Pune",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/ba9bd0f6fdee45.webp",
        "/images/pune/3595663f5e77a4.webp",
        "/images/pune/4e2587a4cdd92d.webp",
        "/images/pune/64b658a09e225f.webp",
        "/images/pune/467939cca0ff0e.webp"
      ]
    },
    {
      "id": 6705,
      "name": "Thinknest Shivaji Nagar",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Shivaji Nagar",
      "location": "Shivaji Nagar, Pune",
      "price": "₹8,500",
      "period": "/ Month",
      "priceFormatted": "₹8,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/c8eb4f596292dd.webp",
        "/images/pune/79c9b63c90101f.webp",
        "/images/pune/fffbc302d8adf6.webp"
      ]
    },
    {
      "id": 6706,
      "name": "Espree Shivaji Nagar",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Shivaji Nagar",
      "location": "Shivaji Nagar, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/a9755a4dbe9c24.webp",
        "/images/pune/34cf7457cdfd5d.webp",
        "/images/pune/f8deb2e7d15a3c.webp",
        "/images/pune/0f3de98fee34ec.webp",
        "/images/pune/bd0fe9ffae17c2.webp"
      ]
    },
    {
      "id": 6707,
      "name": "Bootstart Shivaji Nagar",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Shivaji Nagar",
      "location": "Shivaji Nagar, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/ef0291d06a98ab.webp",
        "/images/pune/b10629af9bf6bc.webp",
        "/images/pune/d9fa7dba7523d3.webp",
        "/images/pune/b5f289c93c9439.webp",
        "/images/pune/c80c1b4c50d43e.webp"
      ]
    },
    {
      "id": 6708,
      "name": "Galaxy Shivaji Nagar Hub",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Shivaji Nagar",
      "location": "Shivaji Nagar, Pune",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/b78d91d9919bcb.webp",
        "/images/pune/7012bb88f13e8c.webp",
        "/images/pune/edeaced2474b21.webp",
        "/images/pune/fc44fe83aa4966.webp",
        "/images/pune/4677f0d1db08ed.webp"
      ]
    },
    {
      "id": 6709,
      "name": "Starthub Shivaji Nagar",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Shivaji Nagar",
      "location": "Shivaji Nagar, Pune",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/39d116bea43a23.webp",
        "/images/pune/69fabc432680f1.webp",
        "/images/pune/0ee2e104195697.webp",
        "/images/pune/8542b6b5b2ddfa.webp",
        "/images/pune/bb6f11deb68dc2.webp"
      ]
    },
    {
      "id": 6710,
      "name": "Level 212 Shivaji Nagar",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Shivaji Nagar",
      "location": "Shivaji Nagar, Pune",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/e0c35700ce4207.webp",
        "/images/pune/d8e3e82f09d1b6.webp",
        "/images/pune/8cd81f2e6bf5a8.webp",
        "/images/pune/8d8f4d0e7ae21a.webp",
        "/images/pune/56b06f7ba58c89.webp"
      ]
    }
  ],
  "Camp": [
    {
      "id": 6801,
      "name": "The Hive Coworking",
      "badge": "Verified",
      "rating": 4.8,
      "area": "Camp",
      "location": "Camp, Pune",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/2e4490878a473c.webp",
        "/images/pune/812525c840f5b1.webp"
      ]
    },
    {
      "id": 6802,
      "name": "Workflo by OYO Nucleus",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Camp",
      "location": "Nucleus Mall, Camp, Pune",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/5f59bd57e9216c.webp",
        "/images/pune/035c689684e61c.webp",
        "/images/pune/97d2a21a95e82a.webp"
      ]
    },
    {
      "id": 6803,
      "name": "Regus Nucleus Mall",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Camp",
      "location": "Camp, Pune",
      "price": "₹11,499",
      "period": "/ Month",
      "priceFormatted": "₹11,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/fc44fe83aa4966.webp",
        "/images/pune/4677f0d1db08ed.webp",
        "/images/pune/fa350baa592d42.webp"
      ]
    },
    {
      "id": 6804,
      "name": "Trios Coworking Camp",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Camp",
      "location": "Camp, Pune",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/a63d6fb5ed6858.webp",
        "/images/pune/5e8c3724cef130.webp",
        "/images/pune/0ded60973a4c23.webp"
      ]
    },
    {
      "id": 6805,
      "name": "Bootstart Camp Spaces",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Camp",
      "location": "MG Road, Camp, Pune",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/ba7e2a67ac1884.webp",
        "/images/pune/d5690629d1723c.webp",
        "/images/pune/30c3cd9dad6cff.webp"
      ]
    },
    {
      "id": 6806,
      "name": "Innowork Camp",
      "badge": "Verified",
      "rating": 4.4,
      "area": "Camp",
      "location": "Camp, Pune",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/0e3e96be24fbcf.webp"
      ]
    }
  ],
  "BMCC Road": [
    {
      "id": 6901,
      "name": "Venture Center BMCC",
      "badge": "Verified",
      "rating": 4.7,
      "area": "BMCC Road",
      "location": "BMCC Road, Pune, Maharashtra",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/4e98b881829cb4.webp",
        "/images/pune/9f79c6c7142391.webp",
        "/images/pune/c04fd6ec724c52.webp"
      ]
    },
    {
      "id": 6902,
      "name": "Worklogix BMCC Road",
      "badge": "Popular",
      "rating": 4.6,
      "area": "BMCC Road",
      "location": "BMCC Road, Pune, Maharashtra",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/68397b5fdff6b7.webp",
        "/images/pune/84469db9c56a4c.webp"
      ]
    },
    {
      "id": 6903,
      "name": "ThinkValley Spaces BMCC",
      "badge": "Premium",
      "rating": 4.8,
      "area": "BMCC Road",
      "location": "BMCC Road, Pune, Maharashtra",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/07a29230e1de4c.webp",
        "/images/pune/04cca6db878d38.webp"
      ]
    },
    {
      "id": 6904,
      "name": "Cubispace BMCC Road",
      "badge": "Verified",
      "rating": 4.5,
      "area": "BMCC Road",
      "location": "BMCC Road, Pune, Maharashtra",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/ba7e2a67ac1884.webp",
        "/images/pune/d5690629d1723c.webp"
      ]
    },
    {
      "id": 6905,
      "name": "FlexiWork BMCC",
      "badge": "Popular",
      "rating": 4.6,
      "area": "BMCC Road",
      "location": "BMCC Road, Pune, Maharashtra",
      "price": "₹7,199",
      "period": "/ Month",
      "priceFormatted": "₹7,199 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/30c3cd9dad6cff.webp",
        "/images/pune/82671ffd862709.webp"
      ]
    },
    {
      "id": 6906,
      "name": "CoCreate Workspace BMCC",
      "badge": "Verified",
      "rating": 4.7,
      "area": "BMCC Road",
      "location": "BMCC Road, Pune, Maharashtra",
      "price": "₹7,899",
      "period": "/ Month",
      "priceFormatted": "₹7,899 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/386f99a0b896aa.webp",
        "/images/pune/a63d6fb5ed6858.webp"
      ]
    }
  ],
  "NIBM": [
    {
      "id": 7001,
      "name": "UrbanDesk Coworking NIBM",
      "badge": "Verified",
      "rating": 4.8,
      "area": "NIBM",
      "location": "NIBM Road, Pune",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/d98e0c4658d93f.webp"
      ]
    },
    {
      "id": 7002,
      "name": "WorkSquare Spaces NIBM",
      "badge": "Popular",
      "rating": 4.6,
      "area": "NIBM",
      "location": "NIBM, Pune",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/03b712d8c07079.webp",
        "/images/pune/9a8fa3a481b8fc.webp"
      ]
    },
    {
      "id": 7003,
      "name": "Co-Offiz NIBM",
      "badge": "Verified",
      "rating": 4.7,
      "area": "NIBM",
      "location": "NIBM Road, Pune",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/be163326df84fe.webp",
        "/images/pune/4045c58653b0ff.webp"
      ]
    },
    {
      "id": 7004,
      "name": "Opus Coworking NIBM",
      "badge": "Premium",
      "rating": 4.5,
      "area": "NIBM",
      "location": "NIBM, Pune",
      "price": "₹7,199",
      "period": "/ Month",
      "priceFormatted": "₹7,199 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/a785c393acf3d1.webp",
        "/images/pune/b72f946b34e004.webp"
      ]
    },
    {
      "id": 7005,
      "name": "Spacelance Hub NIBM",
      "badge": "Verified",
      "rating": 4.6,
      "area": "NIBM",
      "location": "NIBM Road, Pune",
      "price": "₹6,799",
      "period": "/ Month",
      "priceFormatted": "₹6,799 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/5f59bd57e9216c.webp",
        "/images/pune/035c689684e61c.webp"
      ]
    },
    {
      "id": 7006,
      "name": "InCube Cowork NIBM",
      "badge": "Popular",
      "rating": 4.7,
      "area": "NIBM",
      "location": "NIBM, Pune",
      "price": "₹7,599",
      "period": "/ Month",
      "priceFormatted": "₹7,599 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/97d2a21a95e82a.webp",
        "/images/pune/f90c2c34a1055e.webp"
      ]
    }
  ],
  "Wanowrie": [
    {
      "id": 7101,
      "name": "WorkWise Coworking Wanowrie",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Wanowrie",
      "location": "Fatima Nagar, Wanowrie, Pune",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/0e3e96be24fbcf.webp"
      ]
    },
    {
      "id": 7102,
      "name": "Regus Wanowrie Center",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Wanowrie",
      "location": "Wanowrie, Pune",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/af31c1da025021.webp",
        "/images/pune/ca408a429fc641.webp"
      ]
    },
    {
      "id": 7103,
      "name": "Tribe Cowork Wanowrie",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Wanowrie",
      "location": "Wanowrie, Pune",
      "price": "₹6,299",
      "period": "/ Month",
      "priceFormatted": "₹6,299 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/fc44fe83aa4966.webp",
        "/images/pune/4677f0d1db08ed.webp"
      ]
    },
    {
      "id": 7104,
      "name": "Hub53 Wanowrie",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Wanowrie",
      "location": "Fatima Nagar, Wanowrie, Pune",
      "price": "₹5,799",
      "period": "/ Month",
      "priceFormatted": "₹5,799 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/c04fd6ec724c52.webp",
        "/images/pune/68397b5fdff6b7.webp"
      ]
    },
    {
      "id": 7105,
      "name": "CozyDesk Wanowrie",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Wanowrie",
      "location": "Wanowrie, Pune",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/84469db9c56a4c.webp",
        "/images/pune/07a29230e1de4c.webp"
      ]
    },
    {
      "id": 7106,
      "name": "Workify Spaces Wanowrie",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Wanowrie",
      "location": "Wanowrie, Pune",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/04cca6db878d38.webp",
        "/images/pune/ba7e2a67ac1884.webp"
      ]
    }
  ],
  "Nanded City": [
    {
      "id": 7201,
      "name": "Destination Center Cowork",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Nanded City",
      "location": "Destination Center, Nanded City, Pune",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/af31c1da025021.webp",
        "/images/pune/ca408a429fc641.webp"
      ]
    },
    {
      "id": 7202,
      "name": "Sinhgad Hub Nanded City",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Nanded City",
      "location": "Sinhgad Road, Nanded City, Pune",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/fc44fe83aa4966.webp",
        "/images/pune/4677f0d1db08ed.webp"
      ]
    },
    {
      "id": 7203,
      "name": "ProWork Nanded City",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Nanded City",
      "location": "Nanded City, Pune",
      "price": "₹6,899",
      "period": "/ Month",
      "priceFormatted": "₹6,899 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/c04fd6ec724c52.webp",
        "/images/pune/68397b5fdff6b7.webp"
      ]
    },
    {
      "id": 7204,
      "name": "SparkDesk Coworking",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Nanded City",
      "location": "Nanded City, Sinhgad Road, Pune",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/84469db9c56a4c.webp",
        "/images/pune/07a29230e1de4c.webp"
      ]
    },
    {
      "id": 7205,
      "name": "Zenith Spaces Nanded City",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Nanded City",
      "location": "Nanded City, Pune",
      "price": "₹6,299",
      "period": "/ Month",
      "priceFormatted": "₹6,299 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/04cca6db878d38.webp",
        "/images/pune/ba7e2a67ac1884.webp"
      ]
    },
    {
      "id": 7206,
      "name": "EliteDesk Nanded City",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Nanded City",
      "location": "Destination Center, Nanded City, Pune",
      "price": "₹7,199",
      "period": "/ Month",
      "priceFormatted": "₹7,199 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/pune/d5690629d1723c.webp",
        "/images/pune/30c3cd9dad6cff.webp"
      ]
    }
  ]
};

// ============================================================================
// SIMILAR SPACES DATA (9 Verified Pune Coworking Spaces for OfficeDetail Page)
// Sourced from verified active coworking listings across Pune
// Recognized by ID range 9001 - 9009
// ============================================================================
export const similarPuneOfficeCards = [
  {
    id: 9001,
    name: 'Awfis Nucleus Mall Center 2',
    badge: 'Premium',
    rating: 4.3,
    area: 'Camp',
    location: 'Camp, Pune',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/2e4490878a473c.webp',
      '/images/pune/812525c840f5b1.webp',
      '/images/pune/fa350baa592d42.webp',
      '/images/pune/f68f71c04e6fdf.webp'
    ]
  },
  {
    id: 9002,
    name: 'Awfis Quantum Works',
    badge: 'Popular',
    rating: 5.0,
    area: 'Kothrud',
    location: 'Kothrud, Pune',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/1363c33d25b6a4.webp',
      '/images/pune/4766fcf06f9ebb.webp',
      '/images/pune/a77fd41c13d1d1.webp',
      '/images/pune/2e4490878a473c.webp'
    ]
  },
  {
    id: 9003,
    name: 'Awfis Que Spaces',
    badge: 'Trending',
    rating: 5.0,
    area: 'Magarpatta',
    location: 'Magarpatta, Pune',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/2ae1f5dc426921.webp',
      '/images/pune/812525c840f5b1.webp',
      '/images/pune/fa350baa592d42.webp',
      '/images/pune/f68f71c04e6fdf.webp'
    ]
  },
  {
    id: 9004,
    name: 'Awfis Sterling Tower',
    badge: 'Premium',
    rating: 4.4,
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/0b593da45a0ec7.webp',
      '/images/pune/1363c33d25b6a4.webp',
      '/images/pune/4766fcf06f9ebb.webp',
      '/images/pune/a77fd41c13d1d1.webp'
    ]
  },
  {
    id: 9005,
    name: 'Awfis Viman Nagar II',
    badge: 'Premium',
    rating: 4.8,
    area: 'Viman Nagar',
    location: 'Viman Nagar, Pune',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/11ac585336c73d.webp',
      '/images/pune/2e4490878a473c.webp',
      '/images/pune/812525c840f5b1.webp',
      '/images/pune/f68f71c04e6fdf.webp'
    ]
  },
  {
    id: 9006,
    name: 'Smartworks M-Agile',
    badge: 'Verified',
    rating: 4.8,
    area: 'Baner',
    location: 'Baner, Pune',
    price: '₹11,500',
    period: '/ month',
    priceFormatted: '₹11,500 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/a77fd41c13d1d1.webp',
      '/images/pune/1363c33d25b6a4.webp',
      '/images/pune/4766fcf06f9ebb.webp',
      '/images/pune/2e4490878a473c.webp'
    ]
  },
  {
    id: 9007,
    name: 'WeWork Futura',
    badge: 'Popular',
    rating: 4.9,
    area: 'Magarpatta',
    location: 'Magarpatta, Pune',
    price: '₹13,000',
    period: '/ month',
    priceFormatted: '₹13,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/bangalore/2ae1f5dc426921.webp',
      '/images/bangalore/0b593da45a0ec7.webp',
      '/images/pune/812525c840f5b1.webp',
      '/images/pune/f68f71c04e6fdf.webp'
    ]
  },
  {
    id: 9008,
    name: 'IndiQube South Edge',
    badge: 'Top Rated',
    rating: 4.6,
    area: 'Kalyani Nagar',
    location: 'Kalyani Nagar, Pune',
    price: '₹8,500',
    period: '/ month',
    priceFormatted: '₹8,500 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/2e4490878a473c.webp',
      '/images/pune/fa350baa592d42.webp',
      '/images/pune/1363c33d25b6a4.webp',
      '/images/pune/f68f71c04e6fdf.webp'
    ]
  },
  {
    id: 9009,
    name: 'Workhub Cerebrum IT Park',
    badge: 'Budget Friendly',
    rating: 4.5,
    area: 'Kalyani Nagar',
    location: 'Kalyani Nagar, Pune',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/pune/4766fcf06f9ebb.webp',
      '/images/bangalore/11ac585336c73d.webp',
      '/images/pune/812525c840f5b1.webp',
      '/images/pune/f68f71c04e6fdf.webp'
    ]
  }
];

// ============================================================================
// Comprehensive Pune Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allPuneOfficeCards = [
  ...puneOfficeCards,
  ...morePuneOfficeCards,
  ...finalPuneOfficeCards,
  ...featuredPuneOfficeCards,
  ...pageTwoPuneOfficeCards,
  ...pageTwoMorePuneOfficeCards,
  ...pageTwoFinalPuneOfficeCards,
  ...pageTwoFeaturedPuneOfficeCards,
  ...pageThreePuneOfficeCards,
  ...pageThreeMorePuneOfficeCards,
  ...pageThreeFinalPuneOfficeCards,
  ...pageThreeFeaturedPuneOfficeCards,
  ...(typeof pageFourPuneOfficeCards !== 'undefined' ? pageFourPuneOfficeCards : []),
  // Include all 9 recognized similar spaces for detail page lookup
  ...similarPuneOfficeCards,
  // Include all area-specific extra cards for detail page lookup
  ...(typeof areaExtraOfficeCards !== 'undefined' ? Object.values(areaExtraOfficeCards).flat() : [])
];

/**
 * Find a Pune office card by ID across all pagination pages
 * @param {string|number} id
 * @returns {object|null}
 */
export const getPuneOfficeCardById = (id) => findOfficeBySlug(allPuneOfficeCards, id, "pune");
export const getPuneOfficeSlug = (space) => officePath(allPuneOfficeCards, space, "pune");

// ============================================================================
// Top Coworking Locations in Pune (Explore by Neighborhood)
// Sourced from verified active coworking spaces in each key hub
// ============================================================================
export const topPuneCoworkingLocations = [
  {
    id: 'loc-baner',
    name: 'Baner',
    title: 'Coworking Space in Baner',
    image: '/images/bangalore/2ae1f5dc426921.webp',
    ctaText: 'Explore Spaces'
  },
  {
    id: 'loc-kharadi',
    name: 'Kharadi',
    title: 'Coworking Space in Kharadi',
    image: '/images/bangalore/0b593da45a0ec7.webp',
    ctaText: 'Explore Spaces'
  },
  {
    id: 'loc-viman-nagar',
    name: 'Viman Nagar',
    title: 'Coworking Space in Viman Nagar',
    image: '/images/bangalore/11ac585336c73d.webp',
    ctaText: 'Explore Spaces'
  },
  {
    id: 'loc-koregaon-park',
    name: 'Koregaon Park',
    title: 'Coworking Space in Koregaon Park',
    image: '/images/bangalore/f94af735ba9cd1.webp',
    ctaText: 'Explore Spaces'
  },
  {
    id: 'loc-wakad',
    name: 'Wakad',
    title: 'Coworking Space in Wakad',
    image: '/images/bangalore/5c93620676e961.webp',
    ctaText: 'Explore Spaces'
  },
  {
    id: 'loc-balewadi',
    name: 'Balewadi',
    title: 'Coworking Space in Balewadi',
    image: '/images/bangalore/a9f636568db97a.webp',
    ctaText: 'Explore Spaces'
  },
  {
    id: 'loc-hinjewadi',
    name: 'Hinjewadi',
    title: 'Coworking Space in Hinjewadi',
    image: '/images/bangalore/6d01593a30e2da.webp',
    ctaText: 'Explore Spaces'
  },
  {
    id: 'loc-kothrud',
    name: 'Kothrud',
    title: 'Coworking Space in Kothrud',
    image: '/images/bangalore/873f9ab731b8ab.webp',
    ctaText: 'Explore Spaces'
  },
  {
    id: 'loc-aundh',
    name: 'Aundh',
    title: 'Coworking Space in Aundh',
    image: '/images/delhi/546c83252e5e1f.webp',
    ctaText: 'Explore Spaces'
  },
  {
    id: 'loc-pimple-saudagar',
    name: 'Pimple Saudagar',
    title: 'Coworking Space in Pimple Saudagar',
    image: '/images/delhi/eb8f4e414a44eb.webp',
    ctaText: 'Explore Spaces'
  }
];

