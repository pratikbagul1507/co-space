import { findOfficeBySlug, officePath } from "../../common/slug.js";
/**
 * Goa Coworking Spaces Matrix Layout Data & Neighborhood Filters
 * Sourced from verified active coworking listings in Goa (cofynd.com and qdesq.com):
 * name, area, starting price and photos are taken from each real listing.
 * Prices are the monthly price per seat shown on the listing ("On Request" when none is published).
 * Ratings are not published for these listings, so they are left empty.
 */

export const goaNeighborhoods = [
  "Panjim",
  "Porvorim",
  "Margao",
  "Candolim",
  "Anjuna",
  "Verna",
  "Dona Paula",
  "Penha de Franca",
  "Parra",
  "Arambol",
  "Vagator",
  "Mandrem",
  "Ucassaim"
];

// ============================================================================
// Page 1 (blocks: top grid, second, third, featured)
// ============================================================================
export const goaOfficeCards = [
  {
    "id": 1,
    "name": "91Springboard Goa",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Panjim, Goa",
    "price": "₹8,650",
    "period": "/ Month",
    "priceFormatted": "₹8,650 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/99a19f8ec96bcb.webp",
      "/images/goa/e6cc26798e9785.webp",
      "/images/goa/7ae33f4519983a.webp",
      "/images/goa/28ea99986c0d6d.webp",
      "/images/goa/2629c3825fc5e8.webp"
    ]
  },
  {
    "id": 2,
    "name": "Nomadgao",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Panjim, Goa",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/c729f739d067e8.webp",
      "/images/goa/2e8aea381a63f9.webp",
      "/images/goa/564bcac6d9a22e.webp",
      "/images/goa/e5cff78d63fc12.webp",
      "/images/goa/44704f589d8081.webp"
    ]
  },
  {
    "id": 3,
    "name": "Ignite Edc Innovation Hub",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Panjim, Goa",
    "price": "₹4,500",
    "period": "/ Month",
    "priceFormatted": "₹4,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/63c9db05cf95bd.webp",
      "/images/goa/3653a4bf4267f9.webp",
      "/images/goa/e96fcf9d3f551f.webp",
      "/images/goa/b2e53304b7ffa3.webp",
      "/images/goa/70fa9c7a32dfa8.webp"
    ]
  },
  {
    "id": 4,
    "name": "MeWo - Meetings, Co-Working & Kaffe",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Panjim, Goa",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/f3de26cb9837b6.webp",
      "/images/goa/1fdea0a63bcf9e.webp",
      "/images/goa/2a17d6dfb0ec92.webp",
      "/images/goa/bf2884ca707424.webp",
      "/images/goa/7ce57523cecca4.webp",
      "/images/goa/eff918370a3f11.webp",
      "/images/goa/07f59b7448c8a5.webp",
      "/images/goa/7d342db8ce2a5e.webp",
      "/images/goa/44bce85f8a4d43.webp",
      "/images/goa/590e9773a1e7d3.webp",
      "/images/goa/ec78279ea8a52b.webp",
      "/images/goa/2eb6353eb97813.webp",
      "/images/goa/f8535f38db233a.webp"
    ]
  },
  {
    "id": 5,
    "name": "Mybranch Panjim",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Panjim, Goa",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/a50e7a4dc1a0e7.webp",
      "/images/goa/5c2f295842f52d.webp",
      "/images/goa/c10f7f25d4544d.webp",
      "/images/goa/ce30eff11e8a96.webp",
      "/images/goa/43be8e28828201.webp",
      "/images/goa/4469ff368d7b5f.webp"
    ]
  },
  {
    "id": 6,
    "name": "Corporate Deck",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Panjim, Goa",
    "price": "₹5,500",
    "period": "/ Month",
    "priceFormatted": "₹5,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/e18bc5a436efc6.webp",
      "/images/goa/31feac549589f2.webp",
      "/images/goa/084cfd3a6353fe.webp",
      "/images/goa/2d0ebc4bab25ca.webp",
      "/images/goa/0f69b4db334e26.webp",
      "/images/goa/e5ef5da9a08463.webp"
    ]
  },
  {
    "id": 7,
    "name": "B2B Business Service",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Panjim, Goa",
    "price": "₹22,000",
    "period": "/ Month",
    "priceFormatted": "₹22,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/3986c54d29576b.webp",
      "/images/goa/3c33ff58bc8244.webp",
      "/images/goa/9772b4d7ab75f7.webp",
      "/images/goa/fd5ef33be688ac.webp",
      "/images/goa/67aba23927c60a.webp"
    ]
  },
  {
    "id": 8,
    "name": "SMVV Desk Community",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Panjim, Goa",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/cd49919472e75a.webp",
      "/images/goa/cfed2afbae179e.webp",
      "/images/goa/22a6f239eaf561.webp",
      "/images/goa/bb167268e74b0b.webp",
      "/images/goa/afb15bfc0458d6.webp",
      "/images/goa/fb3b7e7077a4f0.webp",
      "/images/goa/4eff3d2eefa3df.webp",
      "/images/goa/f31ffbb7925edd.webp",
      "/images/goa/2e417de020d197.webp",
      "/images/goa/12a5f0d7e223a3.webp",
      "/images/goa/ec2c381a7fff9c.webp",
      "/images/goa/021fd064ee816e.webp",
      "/images/goa/09edb8b6ed9d47.webp",
      "/images/goa/02c8dcc6c3e377.webp",
      "/images/goa/428397205424cc.webp"
    ]
  }
];

export const moreGoaOfficeCards = [
  {
    "id": 9,
    "name": "FiiRE HQ",
    "badge": null,
    "rating": null,
    "area": "Margao",
    "location": "Margao, Goa",
    "price": "₹4,999",
    "period": "/ Month",
    "priceFormatted": "₹4,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/56b40f801cc547.webp",
      "/images/goa/11363da9733a25.webp",
      "/images/goa/7375c42a19b3b3.webp",
      "/images/goa/57fbda5f14a107.webp"
    ]
  },
  {
    "id": 10,
    "name": "KOWO WorkSpaces",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Panjim, Goa",
    "price": "₹8,500",
    "period": "/ Month",
    "priceFormatted": "₹8,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/c859c54add640e.webp",
      "/images/goa/c0f0ed95c001a3.webp",
      "/images/goa/6ce5acd5631cff.webp",
      "/images/goa/b273f32acc457b.webp",
      "/images/goa/06d9ce78cfa364.webp"
    ]
  },
  {
    "id": 11,
    "name": "Wisdomlab",
    "badge": "Popular",
    "rating": null,
    "area": "Verna",
    "location": "Verna, Goa",
    "price": "₹7,749",
    "period": "/ Month",
    "priceFormatted": "₹7,749 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/f50ba65587cc09.webp",
      "/images/goa/883c30e1285e1f.webp",
      "/images/goa/d5048b8f2ba786.webp",
      "/images/goa/8f342ff2419093.webp",
      "/images/goa/5c40aefceebb24.webp"
    ]
  },
  {
    "id": 12,
    "name": "TIMEBOX",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Panjim, Goa",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/7ad69435cde7bd.webp",
      "/images/goa/827fecd1f79127.webp",
      "/images/goa/7b8b2bc3f68741.webp",
      "/images/goa/916c9fed8e09d2.webp",
      "/images/goa/f08f3469664f32.webp",
      "/images/goa/9da518d5126bcb.webp",
      "/images/goa/958cfa42841216.webp",
      "/images/goa/364f5f39545015.webp",
      "/images/goa/58c95aa67190b8.webp"
    ]
  },
  {
    "id": 13,
    "name": "KOENIG Solutions",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Santa Inez, Panjim, Goa",
    "price": "₹7,000",
    "period": "/ Month",
    "priceFormatted": "₹7,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/89a3c71a7c65c4.webp",
      "/images/goa/f0da05fd5997d6.webp",
      "/images/goa/b6b950f0a17b47.webp",
      "/images/goa/ccbffc202714ed.webp",
      "/images/goa/a972247cee2fbd.webp",
      "/images/goa/597a7381e9c450.webp",
      "/images/goa/90687792e1afba.webp",
      "/images/goa/b312b74a2ac449.webp"
    ]
  },
  {
    "id": 14,
    "name": "The Cove",
    "badge": null,
    "rating": null,
    "area": "Dona Paula",
    "location": "Dona Paula, Goa",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/79147f6d97f5aa.webp",
      "/images/goa/5a13ef68472a52.webp",
      "/images/goa/722d201a05adef.webp",
      "/images/goa/7cea2357e5f2ed.webp",
      "/images/goa/5c29ac7968b5bf.webp",
      "/images/goa/8d9e412ce92a62.webp"
    ]
  },
  {
    "id": 15,
    "name": "Clay Coworking Cafe",
    "badge": null,
    "rating": null,
    "area": "Anjuna",
    "location": "Anjuna, Goa",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/2c8cc94056ba4f.webp",
      "/images/goa/89dfcda83fe8df.webp",
      "/images/goa/d7827c848adae6.webp",
      "/images/goa/b7fcdf6f16ccea.webp",
      "/images/goa/7c8ee5ce6b1fcc.webp",
      "/images/goa/ea16b5705c0470.webp",
      "/images/goa/0c13977dfb0b66.webp"
    ]
  },
  {
    "id": 16,
    "name": "Barabor Betim",
    "badge": null,
    "rating": null,
    "area": "Penha de Franca",
    "location": "Penha de Franca, Goa",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/c85e77059fe932.webp",
      "/images/goa/4811a209f817b5.webp",
      "/images/goa/aa27831e8f8796.webp",
      "/images/goa/9365c783c87eee.webp",
      "/images/goa/116bae47199b95.webp",
      "/images/goa/0f1a579006377c.webp"
    ]
  }
];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with Mycoworking',
  subtitle: 'Explore Flexible Coworking Solutions, Premium Amenities, and Prime Locations Across India',
  ctaText: 'Enquire Now',
  bgImage: '/images/agartala/cd75d854faa96b.webp'
};

export const finalGoaOfficeCards = [
  {
    "id": 17,
    "name": "Barefoot Goa",
    "badge": null,
    "rating": null,
    "area": "Parra",
    "location": "Parra, Goa",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/c3de1c65bd23e5.webp",
      "/images/goa/adfda7431581da.webp",
      "/images/goa/1db445c03f4e6f.webp",
      "/images/goa/65769fbabdb030.webp",
      "/images/goa/6a4062113af6aa.webp",
      "/images/goa/1d8a2625ed84f7.webp"
    ]
  },
  {
    "id": 19,
    "name": "Ashvattha Technology Park",
    "badge": null,
    "rating": null,
    "area": "Verna",
    "location": "Verna Industrial Estate, Nagve, Goa",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/cde0498d10212f.webp",
      "/images/goa/56bc99f42b1343.webp",
      "/images/goa/c7bcf970f769c9.webp",
      "/images/goa/8a1c68f4f495b1.webp",
      "/images/goa/64d3993c59d737.webp"
    ]
  },
  {
    "id": 20,
    "name": "NomadGao Parra Coconuts",
    "badge": null,
    "rating": null,
    "area": "Parra",
    "location": "Parra, Goa",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/683faa575597ad.webp",
      "/images/goa/1d140bbe127609.webp",
      "/images/goa/631cc0c82df6e9.webp",
      "/images/goa/459649d639b85e.webp",
      "/images/goa/efb5b242ce5c49.webp",
      "/images/goa/a9d0d7962c1ba8.webp",
      "/images/goa/c8d749f75eb5b7.webp"
    ]
  },
  {
    "id": 21,
    "name": "Corporate Deck Margao",
    "badge": null,
    "rating": null,
    "area": "Margao",
    "location": "Gogol, Margao, Goa",
    "price": "₹2,999",
    "period": "/ Month",
    "priceFormatted": "₹2,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/c848fb579fdef9.webp",
      "/images/goa/6227df49722e38.webp",
      "/images/goa/644f5927f72e72.webp",
      "/images/goa/eb0cede2b2af44.webp",
      "/images/goa/9bed167c1a25a3.webp"
    ]
  },
  {
    "id": 22,
    "name": "Workflo by OYO",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Patto Centre, Panjim, Goa",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/6637aedbf53109.webp",
      "/images/goa/8a167d8b924bce.webp",
      "/images/goa/b4bb856ce1a9f8.webp",
      "/images/goa/299153834e461d.webp",
      "/images/goa/0b0c1241026d7d.webp",
      "/images/goa/2527cc1232deec.webp",
      "/images/goa/09faa2512ea3fd.webp"
    ]
  },
  {
    "id": 23,
    "name": "The Noname Coworking Rooftop",
    "badge": null,
    "rating": null,
    "area": "Arambol",
    "location": "Arambol, Goa",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/f4b2c1d68d6bab.webp",
      "/images/goa/beb98f73163f31.webp",
      "/images/goa/8f76dfbe057eae.webp",
      "/images/goa/624e57523e039d.webp",
      "/images/goa/1602e795178eb9.webp",
      "/images/goa/c53a94f7cfff09.webp"
    ]
  },
  {
    "id": 24,
    "name": "My Branch - Campal",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Campal, Panjim, Goa",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/093fb4c8dbb18d.webp",
      "/images/goa/bf4ce5bcbdf6fe.webp",
      "/images/goa/2777bcfd5abb5e.webp",
      "/images/goa/0ae2cd57a40950.webp",
      "/images/goa/1ec6706c9804f9.webp"
    ]
  }
];

export const featuredGoaOfficeCards = [
  {
    "id": 25,
    "name": "My Branch - JN Chambers",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Dr P Shivgaonkar Road, Panjim, Goa",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/6afd14be1ed28b.webp",
      "/images/goa/abb52e3efc51fc.webp",
      "/images/goa/5f6e3904dd8169.webp",
      "/images/goa/e736835a8eb682.webp",
      "/images/goa/ac93d950a65fc2.webp",
      "/images/goa/ba62c0b83f32bb.webp"
    ]
  },
  {
    "id": 26,
    "name": "Gera Imperium",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Panjim, Goa",
    "price": "₹4,500",
    "period": "/ Month",
    "priceFormatted": "₹4,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/9dde1c920c1e72.webp"
    ]
  },
  {
    "id": 27,
    "name": "Goan Paradise",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Panjim, Goa",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/5d6eb2b1aff76a.webp"
    ]
  },
  {
    "id": 28,
    "name": "GreenSpace Bistro",
    "badge": null,
    "rating": null,
    "area": "Vagator",
    "location": "Vagator, Goa",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/77c989768df288.webp"
    ]
  },
  {
    "id": 29,
    "name": "Moustache Cowork Hostel",
    "badge": null,
    "rating": null,
    "area": "Mandrem",
    "location": "Mandrem, Goa",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/c6310c3b0d7f35.webp"
    ]
  },
  {
    "id": 30,
    "name": "Old Quarter Hostel",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Fontainhas, Panjim, Goa",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/af783a0b3d8a32.webp"
    ]
  },
  {
    "id": 31,
    "name": "Blue Lotus",
    "badge": null,
    "rating": null,
    "area": "Ucassaim",
    "location": "Ucassaim, Goa",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/4c0fe80d2714db.webp"
    ]
  },
  {
    "id": 32,
    "name": "Bootstart",
    "badge": null,
    "rating": null,
    "area": "Mandrem",
    "location": "Mandrem, Goa",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/a70a0c3b92b433.webp"
    ]
  },
  {
    "id": 33,
    "name": "Cafe Rasa",
    "badge": null,
    "rating": null,
    "area": "Panjim",
    "location": "Fontainhas, Panjim, Goa",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/goa/2a3a8a586d1b9c.webp"
    ]
  }
];

// Aliases for compatibility
export const goaAreas = goaNeighborhoods;
export const goaSpaces = goaOfficeCards;
export const areas = goaNeighborhoods;
export const spaces = goaOfficeCards;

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
  totalPages: 1,
  initialPage: 1
};

// Page 2
export const pageTwoGoaOfficeCards = [];

export const pageTwoMoreGoaOfficeCards = [];

export const pageTwoFinalGoaOfficeCards = [];

export const pageTwoFeaturedGoaOfficeCards = [];

// Pages 3-4 have no listings
export const pageThreeGoaOfficeCards = [];
export const pageThreeMoreGoaOfficeCards = [];
export const pageThreeFinalGoaOfficeCards = [];
export const pageThreeFeaturedGoaOfficeCards = [];
export const pageFourGoaOfficeCards = [];

// Extra cards shown only when an area filter is clicked (none needed - every listing is already in the page above)
export const areaExtraOfficeCards = {};

// Similar spaces on the detail page are picked from the same area of the listings above
export const similarGoaOfficeCards = [];

// ============================================================================
// Comprehensive Goa Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allGoaOfficeCards = [
  ...goaOfficeCards,
  ...moreGoaOfficeCards,
  ...finalGoaOfficeCards,
  ...featuredGoaOfficeCards,
  ...pageTwoGoaOfficeCards,
  ...pageTwoMoreGoaOfficeCards,
  ...pageTwoFinalGoaOfficeCards,
  ...pageTwoFeaturedGoaOfficeCards,
  ...pageThreeGoaOfficeCards,
  ...pageThreeMoreGoaOfficeCards,
  ...pageThreeFinalGoaOfficeCards,
  ...pageThreeFeaturedGoaOfficeCards,
  ...pageFourGoaOfficeCards,
  ...similarGoaOfficeCards,
  ...Object.values(areaExtraOfficeCards).flat()
];

/**
 * Find a Goa office card by slug (or legacy numeric id)
 * @param {string|number} id
 * @returns {object|null}
 */
export const getGoaOfficeCardById = (id) => findOfficeBySlug(allGoaOfficeCards, id, "goa");
export const getGoaOfficeSlug = (space) => officePath(allGoaOfficeCards, space, "goa");

// ============================================================================
// Top Coworking Locations in Goa (Explore by Neighborhood)
// ============================================================================
export const topGoaCoworkingLocations = [
  {
    "id": "loc-panjim",
    "name": "Panjim",
    "title": "Coworking Space in Panjim",
    "image": "/images/goa/99a19f8ec96bcb.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-margao",
    "name": "Margao",
    "title": "Coworking Space in Margao",
    "image": "/images/goa/56b40f801cc547.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-verna",
    "name": "Verna",
    "title": "Coworking Space in Verna",
    "image": "/images/goa/f50ba65587cc09.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-anjuna",
    "name": "Anjuna",
    "title": "Coworking Space in Anjuna",
    "image": "/images/goa/2c8cc94056ba4f.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-parra",
    "name": "Parra",
    "title": "Coworking Space in Parra",
    "image": "/images/goa/c3de1c65bd23e5.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-mandrem",
    "name": "Mandrem",
    "title": "Coworking Space in Mandrem",
    "image": "/images/goa/c6310c3b0d7f35.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-dona-paula",
    "name": "Dona Paula",
    "title": "Coworking Space in Dona Paula",
    "image": "/images/goa/79147f6d97f5aa.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-penha-de-franca",
    "name": "Penha de Franca",
    "title": "Coworking Space in Penha de Franca",
    "image": "/images/goa/c85e77059fe932.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-arambol",
    "name": "Arambol",
    "title": "Coworking Space in Arambol",
    "image": "/images/goa/f4b2c1d68d6bab.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-vagator",
    "name": "Vagator",
    "title": "Coworking Space in Vagator",
    "image": "/images/goa/77c989768df288.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-ucassaim",
    "name": "Ucassaim",
    "title": "Coworking Space in Ucassaim",
    "image": "/images/goa/4c0fe80d2714db.webp",
    "ctaText": "Explore Spaces"
  }
];
