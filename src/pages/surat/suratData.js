import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Surat, ordered area by area.
// Space list, areas, ratings, prices and photos come from the supplied data (Coworking Cafe, Office Hub, CoFynd and myHQ
// listings of each centre). Google place IDs were converted to standard Google Maps links (maps.google.com/?cid=...).
// Spaces with no genuine photos found were left out. Checked 17 Nov 2026.

const MAPS = (cid) => `https://maps.google.com/?cid=${cid}`;

export const suratCoworking = [
  {
    id: 50,
    name: 'WorkSpaceCo. Skyline',
    badge: 'Top Rated',
    rating: 4.8,
    area: 'Adajan',
    location: 'Adajan, Surat',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('3165010408710803835'),
    images: [
      '/images/surat/7be41ff3743949.webp',
      '/images/surat/03c5e9199f73ad.webp',
      '/images/surat/9b1de1f5b1649f.webp',
      '/images/surat/58853f8b5a605a.webp',
      '/images/surat/7509025bd9d21c.webp'
    ]
  },
  {
    id: 51,
    name: 'WorkSpaceCo. Home - Vesu',
    badge: 'Popular',
    rating: 4.8,
    area: 'Vesu',
    location: 'Vesu, Surat',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('12850435920797013711'),
    images: [
      '/images/surat/d003619787ee5c.webp',
      '/images/surat/33f1dd1175cada.webp',
      '/images/surat/7cec21d5ab6c11.webp',
      '/images/surat/551e0f5264f4b9.webp',
      '/images/surat/2bbf792587e883.webp'
    ]
  },
  {
    id: 52,
    name: 'WorkSpaceCo. Citylight',
    badge: 'Verified',
    rating: 4.6,
    area: 'Athwa',
    location: 'Athwa, Surat',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('17671929780127302364'),
    images: [
      '/images/surat/f697df4a85b121.webp',
      '/images/surat/4db5c017909f0e.webp',
      '/images/surat/4d15b00740be02.webp',
      '/images/surat/b60506bba200bb.webp',
      '/images/surat/e3dc39d69f255e.webp'
    ]
  },
  {
    id: 53,
    name: 'WorkSpaceCo. - The Junomoneta Tower',
    badge: 'Verified',
    rating: 4.6,
    area: 'Pal',
    location: 'Pal, Surat',
    address: '1806 to 1815, 18th Floor, Junomoneta Tower, next to Rajhans Cinemas, Adajan Pal, Surat',
    price: '₹8,000',
    period: '/ Month',
    priceFormatted: '₹8,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('2092154415369854261'),
    images: [
      '/images/surat/f87165724e3f90.webp',
      '/images/surat/6da339be1a9ad2.webp',
      '/images/surat/988e4e3a08e2b4.webp',
      '/images/surat/6d1583fca6b2bb.webp',
      '/images/surat/2ef3d2617931e5.webp'
    ]
  },
  {
    id: 58,
    name: 'The Address - Velocity Business Hub',
    badge: 'Verified',
    rating: 4.6,
    area: 'Adajan',
    location: 'Adajan, Surat',
    address: '12th and 13th Floor, Velocity Business Hub, LP Savani Road, near Madhuvan Circle, Adajan Gam, Adajan, Surat 395009',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('134712489903277225'),
    images: [
      '/images/surat/5338b32c722c87.webp',
      '/images/surat/3aff5f13dbcdb1.webp',
      '/images/surat/23c9b9a340a5e5.webp',
      '/images/surat/4f8882255ad5fb.webp',
      '/images/surat/9fbe2061d9d180.webp'
    ]
  },
  {
    id: 59,
    name: 'Space Lounge Coworking Space',
    badge: 'Verified',
    rating: 4.6,
    area: 'Majura Gate',
    location: 'Majura Gate, Surat',
    address: 'A-4, Vishwakarma Chambers, behind International Trade Centre Building, Majura Gate, Surat 395002',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('13441907742919623112'),
    images: [
      '/images/surat/1282b29fc38fde.webp',
      '/images/surat/90736cb6ef5676.webp',
      '/images/surat/55356d51411f30.webp',
      '/images/surat/a59f3b9cee1734.webp'
    ]
  },
  {
    id: 61,
    name: 'iKoVerk - Nanpura',
    badge: 'Verified',
    rating: 3.9,
    area: 'Nanpura',
    location: 'Nanpura, Surat',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('9620781222515806738'),
    images: [
      '/images/surat/74960db3bb213e.webp',
      '/images/surat/aa861cd2a13463.webp',
      '/images/surat/d1685e2d215abb.webp',
      '/images/surat/d94c706720a73c.webp',
      '/images/surat/caf60344b9a6f1.webp'
    ]
  },
  {
    id: 62,
    name: 'iKoVerk - Althan',
    badge: 'New Listing',
    rating: null,
    area: 'Althan',
    location: 'Althan, Surat',
    address: '10th Floor, Titaanium Business, Bhimrad Road, Althan, Surat 395017',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=iKoVerk+Althan+Surat',
    images: [
      '/images/surat/c30e8a642ec425.webp',
      '/images/surat/f69ec5064c2ba5.webp',
      '/images/surat/211be22abcf0e0.webp',
      '/images/surat/d185642bb78532.webp',
      '/images/surat/f2237b4edc86ad.webp'
    ]
  },
  {
    id: 63,
    name: 'iKoVerk - Piplod',
    badge: 'New Listing',
    rating: null,
    area: 'Piplod',
    location: 'Piplod, Surat',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=iKoVerk+Piplod+Surat',
    images: [
      '/images/surat/9cdd7c4b849a1f.webp',
      '/images/surat/ff105f054b9c8a.webp',
      '/images/surat/419e946a6da768.webp',
      '/images/surat/b7d89d98642c32.webp',
      '/images/surat/98db027d08b348.webp'
    ]
  },
  {
    id: 64,
    name: 'Wibes Coworking Space',
    badge: 'Popular',
    rating: 4.8,
    area: 'Begampura, Ring Road',
    location: 'Begampura, Ring Road, Surat',
    address: '9th Floor, APMC Krushi Bazaar, 901 to 910, Ring Road, beside North Extension, Sahara Darwaja, Begampura, Surat 395003',
    price: '₹8,900',
    period: '/ Month',
    priceFormatted: '₹8,900 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('8261420756567980510'),
    images: [
      '/images/surat/051a5267b7f839.webp',
      '/images/surat/53028662b2c5a9.webp',
      '/images/surat/78d021a796681f.webp'
    ]
  },
  {
    id: 65,
    name: 'Wibes Coworking - Adajan Pal',
    badge: 'New Listing',
    rating: null,
    area: 'Pal',
    location: 'Pal, Surat',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Wibes+Coworking+Unity+Corner+Pal+Surat',
    images: [
      '/images/surat/a8e8f1a56a9bda.webp',
      '/images/surat/a3cee6cd2de4c9.webp',
      '/images/surat/da2dff75e817b5.webp',
      '/images/surat/99d01ef6a05125.webp',
      '/images/surat/85bad08a3363df.webp'
    ]
  },
  {
    id: 66,
    name: 'HEYKN Coworking',
    badge: 'Budget Friendly',
    rating: 5.0,
    area: 'Nanpura',
    location: 'Nanpura, Surat',
    address: 'River Palace, A-35, near Bahumali Building, opp. Ramji Temple, Kharwawad, Nanpura, Surat 395001',
    price: '₹3,500',
    period: '/ Month',
    priceFormatted: '₹3,500 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('15802436840697384422'),
    images: [
      '/images/surat/6e01b2b2640fde.webp',
      '/images/surat/fc3a70e6e82e37.webp',
      '/images/surat/f8a9bb4551411c.webp',
      '/images/surat/74709e18857a85.webp'
    ]
  },
  {
    id: 68,
    name: 'Kommune Coworking Space',
    badge: 'Verified',
    rating: 5.0,
    area: 'Vesu',
    location: 'Vesu, Surat',
    address: 'Avadh Arena, 249-52, VIP Road, Vesu, Surat 395007',
    price: '₹7,000',
    period: '/ Month',
    priceFormatted: '₹7,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kommune+Coworking+Vesu+Surat',
    images: [
      '/images/surat/805b3b2de0cba4.webp',
      '/images/surat/8ee35fc1109992.webp',
      '/images/surat/6435e91271723b.webp'
    ]
  },
  {
    id: 69,
    name: 'Excluzo - Union Heights',
    badge: 'New Listing',
    rating: null,
    area: 'Vesu',
    location: 'Vesu, Surat',
    address: 'A Wing, 202-203, Union Heights, Rahulraj Mall Lane, Maharana Pratap Road, Vesu, Surat 395007',
    price: '₹9,000',
    period: '/ Month',
    priceFormatted: '₹9,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Excluzo+Union+Heights+Vesu+Surat',
    images: [
      '/images/surat/47da7b1db32dba.webp',
      '/images/surat/e33809dfc69a01.webp',
      '/images/surat/2d6d5ba990465d.webp',
      '/images/surat/70884a65d1d7f2.webp',
      '/images/surat/91e06fa393abe3.webp'
    ]
  },
  {
    id: 71,
    name: 'Provyz Coworking - SNS Atria',
    badge: 'New Listing',
    rating: null,
    area: 'Vesu',
    location: 'Vesu, Surat',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Provyz+Coworking+SNS+Atria+Vesu+Surat',
    images: [
      '/images/surat/a1f5c7130eb010.webp',
      '/images/surat/5d9c271882d770.webp',
      '/images/surat/ce8286655aef77.webp',
      '/images/surat/15b2d53a915e0e.webp',
      '/images/surat/3edde6d154bd31.webp'
    ]
  },
  {
    id: 74,
    name: 'Min Max Coworx',
    badge: 'New Listing',
    rating: null,
    area: 'Vesu',
    location: 'Vesu, Surat',
    address: '203-A, Trinity Cyggnus, University Road, above Maruti Suzuki Nexa showroom, Someshwara Chokadi, Vesu, Surat 395007',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Min+Max+Coworx+Vesu+Surat',
    images: [
      '/images/surat/aaad0abe338f9d.webp',
      '/images/surat/7471a6feedc1b4.webp',
      '/images/surat/e652a1785ab0e4.webp',
      '/images/surat/5723a357acc2cd.webp',
      '/images/surat/f607a1c07c4456.webp'
    ]
  },
  {
    id: 75,
    name: 'Bigbull Workspace',
    badge: 'New Listing',
    rating: null,
    area: 'Vesu',
    location: 'Vesu, Surat',
    address: '807, Homeland City, Piplod, Surat 394210',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bigbull+Workspace+Vesu+Surat',
    images: [
      '/images/surat/caf224f532d825.webp',
      '/images/surat/f2f0746779b744.webp',
      '/images/surat/0a4f49241c30cc.webp',
      '/images/surat/57469f9e2a3172.webp',
      '/images/surat/95dd90199d68b0.webp'
    ]
  },
  {
    id: 76,
    name: 'COSTART Workspaces',
    badge: 'New Listing',
    rating: null,
    area: 'Vesu',
    location: 'Vesu, Surat',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=COSTART+workspaces+Vesu+Surat',
    images: [
      '/images/surat/d8df7064092ccb.webp',
      '/images/surat/f8886d0077b23a.webp',
      '/images/surat/a025f66470fbc1.webp',
      '/images/surat/529ef4139be9ce.webp',
      '/images/surat/bc1248b24e23ad.webp'
    ]
  },
  {
    id: 78,
    name: 'Careeriaa Co-Working - Joyos Hubtown',
    badge: 'New Listing',
    rating: null,
    area: 'Adajan',
    location: 'Adajan, Surat',
    address: '701/702, 7th Floor, Joyos Hubtown, Bus Port, Adajan, Surat 395009',
    price: '₹7,000',
    period: '/ Month',
    priceFormatted: '₹7,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Careeriaa+Co-Working+Joyos+Hubtown+Adajan+Surat',
    images: [
      '/images/surat/7a6029da2e17fd.webp',
      '/images/surat/c1f1c2c336adf9.webp',
      '/images/surat/dfa0f681796b10.webp',
      '/images/surat/e0b4a0a9aad70f.webp'
    ]
  },
  {
    id: 80,
    name: 'Sai WorkSpace',
    badge: 'New Listing',
    rating: null,
    area: 'Adajan',
    location: 'Adajan, Surat',
    address: 'Deepa Complex, beside Bajaj Showroom, Krishna Nagar Society, Kalpana Society Part-2, Choksi Wadi, Adajan, Surat 395009',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sai+WorkSpace+Adajan+Surat',
    images: [
      '/images/surat/36f29a9bf1e447.webp',
      '/images/surat/8ad8247ced2d62.webp',
      '/images/surat/9ca5d664d15d2a.webp'
    ]
  },
  {
    id: 90,
    name: 'Mexus Cowork Space',
    badge: 'New Listing',
    rating: null,
    area: 'Nanpura',
    location: 'Nanpura, Surat',
    address: '106, Shree Apartment, Adajan Road, beside Chamber of Commerce, Nanpura, Surat 395001',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mexus+Cowork+Space+Nanpura+Surat',
    images: [
      '/images/surat/efaf60bb3e7372.webp',
      '/images/surat/8aaf11ca3551ac.webp',
      '/images/surat/a5990c989fa83c.webp'
    ]
  },
  {
    id: 92,
    name: 'SharingDesk',
    badge: 'New Listing',
    rating: null,
    area: 'Katargam',
    location: 'Katargam, Surat',
    address: '402, Avalon The Business Hub, Aamba Talavadi Road, Katargam, Surat 395004',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=SharingDesk+Katargam+Surat',
    images: [
      '/images/surat/1daaed28ecf771.webp',
      '/images/surat/292aee116245c1.webp',
      '/images/surat/f028df2b9337f2.webp',
      '/images/surat/9f8a22af0330eb.webp',
      '/images/surat/8b8f1e69fc9b65.webp'
    ]
  },
  {
    id: 96,
    name: 'Desk26',
    badge: 'New Listing',
    rating: null,
    area: 'Palanpur',
    location: 'Palanpur, Surat',
    address: 'Green Palladia, 346-348 and 446-448, opp. Raj World Road, near Gaurav Path Road, Palanpur, Surat 395009',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Desk26+coworking+Palanpur+Surat',
    images: [
      '/images/surat/600490f1d75796.webp',
      '/images/surat/5d14bc2bfa91fb.webp',
      '/images/surat/246ae50deeb680.webp',
      '/images/surat/655329f2369671.webp'
    ]
  },
  {
    id: 97,
    name: 'Hallstatt Coworking Space',
    badge: 'New Listing',
    rating: null,
    area: 'Amroli',
    location: 'Amroli, Surat',
    address: 'Devi Ashish Society, 5 to 8, Amroli Village Road, near Jain Derasar, Amroli Char Rasta, Amroli, Surat 394107',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hallstatt+Coworking+Amroli+Surat',
    images: [
      '/images/surat/c4222fbf6b2138.webp',
      '/images/surat/5ded1d229f3942.webp',
      '/images/surat/dd46d9d2a81a83.webp',
      '/images/surat/0ec342852bbb76.webp',
      '/images/surat/5e473c3303c1bf.webp',
      '/images/surat/d15e1baf37401f.webp'
    ]
  },
  {
    id: 98,
    name: 'IA Spaces - Surana Supremus',
    badge: 'New Listing',
    rating: null,
    area: 'Udhna-Magdalla Road',
    location: 'Udhna-Magdalla Road, Surat',
    address: '4th Floor, Surana Supremus, Udhna-Magdalla Road, Rundh, Vesu, Surat 395007',
    price: 'On Request',
    period: '',
    priceFormatted: 'Price on Request',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=IA+Spaces+Surana+Supremus+Surat',
    images: [
      '/images/surat/1c67ede79d870f.webp',
      '/images/surat/fc6231cb5d1564.webp',
      '/images/surat/cab079de3a0225.webp',
      '/images/surat/014aed4e156041.webp',
      '/images/surat/1e2759a83f050d.webp',
      '/images/surat/12c9ceaeaa4e64.webp',
      '/images/surat/c825cc05c7d953.webp',
      '/images/surat/7af089d6375ed6.webp'
    ]
  }
];

// Spaces with no genuine photos found are left out of the site entirely.
// Operating, but no genuine photos of the space published yet.
export const suratCoworkingPendingPhotos = [];

// Single listing page: the first 8 spaces show on top, the rest fill the sections below (Pune layout).
export const suratSpaces = suratCoworking;

// True when a space has a real price; 'On Request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const suratNeighborhoods = Object.entries(
  suratSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const suratOfficeCards = suratSpaces.slice(0, 8);
export const moreSuratOfficeCards = suratSpaces.slice(8, 16);
export const finalSuratOfficeCards = suratSpaces.slice(16, 24);
export const featuredSuratOfficeCards = suratSpaces.slice(24);

export const suratAreas = suratNeighborhoods;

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
// Surat Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allSuratOfficeCards = suratSpaces;

export const getSuratOfficeCardById = (id) => findOfficeBySlug(allSuratOfficeCards, id, "surat");
export const getSuratOfficeSlug = (space) => officePath(allSuratOfficeCards, space, "surat");

// ============================================================================
// Top Coworking Locations in Surat (Explore by Neighborhood)
// One tile for each of the busiest areas (up to 10), using a photo from a space in that area
// ============================================================================
export const topSuratCoworkingLocations = suratNeighborhoods.slice(0, 10).map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: suratSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
