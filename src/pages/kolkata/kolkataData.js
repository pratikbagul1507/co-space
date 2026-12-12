import { findOfficeBySlug, officePath } from "../../common/slug.js";
/**
 * Kolkata Coworking Spaces Matrix Layout Data & Neighborhood Filters
 * Sourced from verified active coworking listings in Kolkata.
 */

export const kolkataNeighborhoods = [
  "Camac Street",
  "Salt Lake",
  "Sarani Road",
  "Dalhousie",
  "New Town",
  "Dharmatala",
  "Bidhannagar",
  "Kasba",
  "Rajarhat",
  "Ballygunge",
  "Park Street",
  "Chowringhee",
  "Golaghata Road",
  "Gariahat",
  "Bhowanipore",
  "Sector V",
  "Bose Road"
];

export const kolkataOfficeCards = [
  {
    "id": 1,
    "name": "Linked Offices",
    "badge": "Premium",
    "rating": 5,
    "area": "Camac Street",
    "location": "21 Camac Street, Kolkata",
    "price": "₹500",
    "period": "/ Hour",
    "priceFormatted": "₹500 / Hour",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/ddb42c3c3a475b.webp"
    ]
  },
  {
    "id": 2,
    "name": "Work Chaupal",
    "badge": "Premium",
    "rating": 4.5,
    "area": "Salt Lake",
    "location": "Salt Lake, Kolkata",
    "price": "₹7,000",
    "period": "/ Month",
    "priceFormatted": "₹7,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/16dc6ecd85b208.webp",
      "/images/kolkata/d57cc13d1f4d82.webp",
      "/images/kolkata/a64d5cb78756ad.webp",
      "/images/kolkata/3a97e780fcbf94.webp"
    ]
  },
  {
    "id": 3,
    "name": "GreenCove Coworking",
    "badge": "Verified",
    "rating": 4.3,
    "area": "Sarani Road",
    "location": "Sarani Road, Kolkata",
    "price": "₹6,500",
    "period": "/ Month",
    "priceFormatted": "₹6,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/53837a5c47477c.webp"
    ]
  },
  {
    "id": 4,
    "name": "East India Works: Eden",
    "badge": "Premium",
    "rating": 4.5,
    "area": "Dalhousie",
    "location": "Dalhousie, Kolkata",
    "price": "₹7,500",
    "period": "/ Month",
    "priceFormatted": "₹7,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/fc9e7b17a0594b.webp",
      "/images/kolkata/da1f0c0b5f90ad.webp",
      "/images/kolkata/88229bb90edcb4.webp"
    ]
  },
  {
    "id": 5,
    "name": "Awfis Coworking",
    "badge": "Verified",
    "rating": 4.1,
    "area": "Salt Lake",
    "location": "Sri Manjari, Salt Lake, Kolkata",
    "price": "₹9,500",
    "period": "/ Month",
    "priceFormatted": "₹9,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/9f75a67a2fec02.webp",
      "/images/kolkata/2a8db31d476766.webp",
      "/images/kolkata/30d2b49083d30b.webp"
    ]
  },
  {
    "id": 6,
    "name": "AWFIS Ecospace",
    "badge": "Verified",
    "rating": 4.1,
    "area": "New Town",
    "location": "Ecospace Business Park, New Town, Kolkata",
    "price": "₹7,500",
    "period": "/ Month",
    "priceFormatted": "₹7,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/6cfb0b05e89c93.webp",
      "/images/kolkata/ca51dcd3e9853f.webp"
    ]
  },
  {
    "id": 7,
    "name": "Ideapod Coworking",
    "badge": "Verified",
    "rating": 4.3,
    "area": "Dharmatala",
    "location": "Dharmatala, Kolkata",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/f52168fd955356.webp",
      "/images/kolkata/08485caed5185d.webp",
      "/images/kolkata/611c429faa168b.webp"
    ]
  },
  {
    "id": 8,
    "name": "AKASA Coworking",
    "badge": "Verified",
    "rating": 4.3,
    "area": "Bidhannagar",
    "location": "PS Srijan Corporate Park, Bidhannagar, Kolkata",
    "price": "₹9,500",
    "period": "/ Month",
    "priceFormatted": "₹9,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/90eebd08cb2538.webp",
      "/images/kolkata/dae33ef0dce096.webp",
      "/images/kolkata/295a0d6a6ba023.webp"
    ]
  }
];

export const moreKolkataOfficeCards = [
  {
    "id": 9,
    "name": "Just@Work",
    "badge": null,
    "rating": null,
    "area": "Kasba",
    "location": "Kasba, Kolkata",
    "price": "₹4,500",
    "period": "/ Month",
    "priceFormatted": "₹4,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/dde02c6fcb5599.webp"
    ]
  },
  {
    "id": 10,
    "name": "CoKarya Shared Office Spaces",
    "badge": "Popular",
    "rating": null,
    "area": "New Town",
    "location": "Unitech The Chambers, New Town, Kolkata",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/7f3b09758b522c.webp",
      "/images/kolkata/fb87b4f9652642.webp",
      "/images/kolkata/17bfc0388e267d.webp"
    ]
  },
  {
    "id": 11,
    "name": "Myofyc Chinar Park",
    "badge": null,
    "rating": null,
    "area": "Rajarhat",
    "location": "Chinar Park, Rajarhat, Kolkata",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/6c6621115c4bf1.webp",
      "/images/kolkata/591504e358ee6c.webp"
    ]
  },
  {
    "id": 12,
    "name": "Workport",
    "badge": null,
    "rating": null,
    "area": "Salt Lake",
    "location": "Salt Lake, Kolkata",
    "price": "₹6,500",
    "period": "/ Month",
    "priceFormatted": "₹6,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/8c0f9954088b64.webp",
      "/images/kolkata/85accf8f1a0227.webp"
    ]
  },
  {
    "id": 13,
    "name": "Myofyc New Town",
    "badge": "Popular",
    "rating": null,
    "area": "New Town",
    "location": "New Town, Kolkata",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/3cd324c080e719.webp",
      "/images/kolkata/674a29083aacc3.webp",
      "/images/kolkata/7bc8228c81b941.webp"
    ]
  },
  {
    "id": 14,
    "name": "MYOFYC Premium",
    "badge": null,
    "rating": null,
    "area": "New Town",
    "location": "New Town, Kolkata",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/345717418305b2.webp",
      "/images/kolkata/acd95ea74fae66.webp"
    ]
  },
  {
    "id": 15,
    "name": "Speed Work Pod",
    "badge": null,
    "rating": null,
    "area": "Ballygunge",
    "location": "Ballygunge, Kolkata",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/33d996be1547e7.webp",
      "/images/kolkata/d02080e922e5b9.webp"
    ]
  },
  {
    "id": 16,
    "name": "Jainco Business Centre",
    "badge": "Popular",
    "rating": null,
    "area": "Park Street",
    "location": "Palace Court, 1 Kyd Street, Kolkata",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/c30c3be45396d7.webp",
      "/images/kolkata/a012a2eb155dc6.webp"
    ]
  }
];

//export const allKolkataOfficeCards = [...kolkataOfficeCards, ...moreKolkataOfficeCards];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with Mycoworking',
  subtitle: 'Explore Flexible Coworking Solutions, Premium Amenities, and Prime Locations Across India',
  ctaText: 'Enquire Now',
  bgImage: '/images/agartala/cd75d854faa96b.webp'
};

export const finalKolkataOfficeCards = [
  {
    "id": 17,
    "name": "Corner Desk",
    "badge": null,
    "rating": null,
    "area": "Dharmatala",
    "location": "Raja Subodh Mullick Square Rd, Kolkata",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/c114018b2bcb44.webp",
      "/images/kolkata/d0812059dc623c.webp",
      "/images/kolkata/0dea490a90b522.webp"
    ]
  },
  {
    "id": 18,
    "name": "Chowringhee Court Chambers",
    "badge": null,
    "rating": null,
    "area": "Chowringhee",
    "location": "55 Chowringhee Road, Kolkata",
    "price": "₹11,000",
    "period": "/ Month",
    "priceFormatted": "₹11,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/a8358cec6bb43c.webp",
      "/images/kolkata/e3b535325dd2fa.webp"
    ]
  },
  {
    "id": 19,
    "name": "Infinite Qube",
    "badge": "Popular",
    "rating": null,
    "area": "New Town",
    "location": "New Town, Kolkata",
    "price": "₹5,500",
    "period": "/ Month",
    "priceFormatted": "₹5,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/777d30abc60d96.webp",
      "/images/kolkata/6bfa0763a7dd08.webp",
      "/images/kolkata/7b1d95de171aa8.webp"
    ]
  },
  {
    "id": 20,
    "name": "BLOB",
    "badge": null,
    "rating": null,
    "area": "Golaghata Road",
    "location": "Golaghata Road, Kolkata",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/7d325a9bd3020e.webp"
    ]
  },
  {
    "id": 21,
    "name": "The Think Tank",
    "badge": null,
    "rating": null,
    "area": "Salt Lake",
    "location": "Salt Lake, Kolkata",
    "price": "₹6,500",
    "period": "/ Month",
    "priceFormatted": "₹6,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/425f61092c9fba.webp",
      "/images/kolkata/3e5cd60ad3f8ff.webp",
      "/images/kolkata/3fd3adcfbfdf00.webp"
    ]
  },
  {
    "id": 22,
    "name": "EasyDaftar",
    "badge": "Popular",
    "rating": null,
    "area": "Salt Lake",
    "location": "CK 233 Sector 2, Salt Lake, Kolkata",
    "price": "₹9,000",
    "period": "/ Month",
    "priceFormatted": "₹9,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/1eb8d9342945c1.webp",
      "/images/kolkata/7319393d2619f9.webp"
    ]
  },
  {
    "id": 23,
    "name": "Workzone Park Street",
    "badge": null,
    "rating": null,
    "area": "Park Street",
    "location": "Park Street, Kolkata",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/e541b162864f76.webp",
      "/images/kolkata/dee5a39096a7c9.webp"
    ]
  },
  {
    "id": 24,
    "name": "Workzone Camac Street",
    "badge": "Premium",
    "rating": 4.4,
    "area": "Camac Street",
    "location": "Industry House, Camac Street, Kolkata",
    "price": "₹8,500",
    "period": "/ Month",
    "priceFormatted": "₹8,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/e7a4a04db5e23c.webp"
    ]
  }
];

export const featuredKolkataOfficeCards = [
  {
    "id": 25,
    "name": "Booker's Lounge",
    "badge": "Popular",
    "rating": null,
    "area": "Gariahat",
    "location": "Gariahat, Kolkata",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/a75fe18b9389e6.webp"
    ]
  },
  {
    "id": 26,
    "name": "See See You",
    "badge": null,
    "rating": null,
    "area": "Bhowanipore",
    "location": "Bhowanipore, Kolkata",
    "price": "₹6,500",
    "period": "/ Month",
    "priceFormatted": "₹6,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/a94c9c27c045eb.webp"
    ]
  },
  {
    "id": 27,
    "name": "Specialty Offices",
    "badge": null,
    "rating": null,
    "area": "Sector V",
    "location": "Sector V, Bidhannagar, Kolkata",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/882926f5cd8747.webp",
      "/images/kolkata/8b5e541804d47f.webp"
    ]
  },
  {
    "id": 28,
    "name": "Speed Space",
    "badge": "Popular",
    "rating": null,
    "area": "Ballygunge",
    "location": "Ballygunge Circular Road, Kolkata",
    "price": "₹10,000",
    "period": "/ Month",
    "priceFormatted": "₹10,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/33d996be1547e7.webp"
    ]
  },
  {
    "id": 29,
    "name": "My Cube Bose Road",
    "badge": null,
    "rating": null,
    "area": "Bose Road",
    "location": "Bose Road, Kolkata",
    "price": "₹7,000",
    "period": "/ Month",
    "priceFormatted": "₹7,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/fb87b4f9652642.webp"
    ]
  },
  {
    "id": 30,
    "name": "ABT Co-working Spaces",
    "badge": null,
    "rating": null,
    "area": "New Town",
    "location": "Newtown, Kolkata",
    "price": "₹2,499",
    "period": "/ Month",
    "priceFormatted": "₹2,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/50d6a3be043938.webp",
      "/images/kolkata/42a8f0ce30ce8a.webp"
    ]
  },
  {
    "id": 31,
    "name": "Workbravo",
    "badge": "Popular",
    "rating": null,
    "area": "Park Street",
    "location": "Kankaria Estates, Kolkata",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/dee5a39096a7c9.webp"
    ]
  },
  {
    "id": 32,
    "name": "My Cube Park Street",
    "badge": null,
    "rating": null,
    "area": "Park Street",
    "location": "Anuj Chambers, 24 Park Street, Kolkata",
    "price": "₹7,000",
    "period": "/ Month",
    "priceFormatted": "₹7,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/606a3898723fdf.webp",
      "/images/kolkata/fc9e7b17a0594b.webp"
    ]
  }
];

// Aliases for compatibility
export const kolkataAreas = kolkataNeighborhoods;
export const kolkataSpaces = kolkataOfficeCards;
export const areas = kolkataNeighborhoods;
export const spaces = kolkataOfficeCards;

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
  totalPages: 2,
  initialPage: 1
};

// ============================================================================
// Page 2 Coworking Office Cards (Pagination Page 2)
// ----------------------------------------------------------------------------
// Jab user pagination me button '2' par click karega, tab top 8 cards ki jagah
// ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (kolkataOfficeCards) aa jayenge.
// Har card me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageTwoKolkataOfficeCards = [
  {
    "id": 33,
    "name": "Technopreneurs' Surrogate",
    "badge": null,
    "rating": null,
    "area": "Sector V",
    "location": "Salt Lake Sector V, Kolkata",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/ddb42c3c3a475b.webp",
      "/images/kolkata/c69a1b211f83ff.webp",
      "/images/kolkata/1be1905d056b78.webp"
    ]
  },
  {
    "id": 34,
    "name": "Exospace LLP",
    "badge": "Popular",
    "rating": null,
    "area": "Salt Lake",
    "location": "Salt Lake, Kolkata",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/3b2a73d7713f34.webp",
      "/images/kolkata/661ad58af832a3.webp"
    ]
  },
  {
    "id": 35,
    "name": "East India Works: Writer's Inc",
    "badge": null,
    "rating": null,
    "area": "Dalhousie",
    "location": "Mukherjee Road, Dalhousie, Kolkata",
    "price": "₹10,000",
    "period": "/ Month",
    "priceFormatted": "₹10,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/6cfb0b05e89c93.webp",
      "/images/kolkata/8032911a687a29.webp"
    ]
  },
  {
    "id": 36,
    "name": "Junction - Workplace Solution",
    "badge": null,
    "rating": null,
    "area": "New Town",
    "location": "Newtown, Kolkata",
    "price": "₹17,999",
    "period": "/ Month",
    "priceFormatted": "₹17,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/3e5cd60ad3f8ff.webp",
      "/images/kolkata/9608af6d63e00b.webp"
    ]
  },
  {
    "id": 37,
    "name": "Junction Workplace Solutions",
    "badge": "Premium",
    "rating": 4.5,
    "area": "Bidhannagar",
    "location": "Bidhannagar, Kolkata",
    "price": "₹6,999",
    "period": "/ Month",
    "priceFormatted": "₹6,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/518cef566ebf3f.webp",
      "/images/kolkata/2dabc661b4cc17.webp",
      "/images/kolkata/c81123f1b50df5.webp"
    ]
  },
  {
    "id": 38,
    "name": "Salt Lake CoWorking",
    "badge": null,
    "rating": null,
    "area": "Bidhannagar",
    "location": "Bidhannagar, Kolkata",
    "price": "₹500",
    "period": "/ Month",
    "priceFormatted": "₹500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/9f75a67a2fec02.webp",
      "/images/kolkata/c76818701186d5.webp"
    ]
  },
  {
    "id": 39,
    "name": "Kolkata Coworking Space",
    "badge": null,
    "rating": null,
    "area": "Park Street",
    "location": "City Park Street, Kolkata",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/16dc6ecd85b208.webp",
      "/images/kolkata/514c45ffdc9130.webp",
      "/images/kolkata/dada145f9c8aaa.webp"
    ]
  }
];

// ============================================================================
// Page 2 Second Batch Coworking Office Cards (Pagination Page 2 - Second 8 Cards)
// ----------------------------------------------------------------------------
// Jab user pagination me button '2' par click karega, tab "Find Your Perfect Office
// Solution" box ke niche wale second 8 cards ki jagah ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (moreKolkataOfficeCards) aa jayenge.
// Sabhi cards me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageTwoMoreKolkataOfficeCards = [];

// ============================================================================
// Page 2 Third Batch Coworking Office Cards (Pagination Page 2 - Third 8 Cards)
// ----------------------------------------------------------------------------
// Jab user pagination me button '2' par click karega, tab "Discover your perfect
// workspace with Mycoworking" banner ke niche wale third 8 cards ki jagah ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (finalKolkataOfficeCards) aa jayenge.
// Sabhi cards me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageTwoFinalKolkataOfficeCards = [];

// ============================================================================
// Page 2 Fourth Batch Coworking Office Cards (Pagination Page 2 - Fourth 8 Cards)
// ----------------------------------------------------------------------------
// Jab user pagination me button '2' par click karega, tab "Customized office
// solutions for your team" banner ke niche wale fourth 8 cards ki jagah ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (featuredKolkataOfficeCards) aa jayenge.
// Sabhi cards me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageTwoFeaturedKolkataOfficeCards = [];

















// ============================================================================
// Page 3 Coworking Office Cards (Pagination Page 3)
// ----------------------------------------------------------------------------
// Jab user pagination me button '3' par click karega, tab top 8 cards ki jagah
// ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (kolkataOfficeCards) aa jayenge.
// Har card me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageThreeKolkataOfficeCards = [];

// ============================================================================
// Page 3 Second Batch Coworking Office Cards (Pagination Page 3 - Second 8 Cards)
// ----------------------------------------------------------------------------
// Jab user pagination me button '3' par click karega, tab "Find Your Perfect Office
// Solution" box ke niche wale second 8 cards ki jagah ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (moreKolkataOfficeCards) aa jayenge.
// Sabhi cards me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageThreeMoreKolkataOfficeCards = [];

// ============================================================================
// Page 3 Third Batch Coworking Office Cards (Pagination Page 3 - Third 8 Cards)
// ----------------------------------------------------------------------------
// Jab user pagination me button '3' par click karega, tab "Discover your perfect
// workspace with Mycoworking" banner ke niche wale third 8 cards ki jagah ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (finalKolkataOfficeCards) aa jayenge.
// Sabhi cards me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageThreeFinalKolkataOfficeCards = [];

// ============================================================================
// Page 3 Fourth Batch Coworking Office Cards (Pagination Page 3 - Fourth 8 Cards)
// ----------------------------------------------------------------------------
// Jab user pagination me button '3' par click karega, tab "Customized office
// solutions for your team" banner ke niche wale fourth 8 cards ki jagah ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (featuredKolkataOfficeCards) aa jayenge.
// Sabhi cards me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageThreeFeaturedKolkataOfficeCards = [];











// ============================================================================
// Page 4 Coworking Office Cards (Pagination Page 4)
// ----------------------------------------------------------------------------
// Jab user pagination me button '4' par click karega, tab top 8 cards ki jagah
// ye 8 naye cards display honge.
// Button '1' click karne par wapas pehle wale 8 cards (kolkataOfficeCards) aa jayenge.
// Har card me real internet images, badge, rating, location aur price di gayi hai.
// ============================================================================
export const pageFourKolkataOfficeCards = [];


// ============================================================================
// Area-Specific Extra Coworking Cards (10 New Verified Real Internet Cards per Area)
// ----------------------------------------------------------------------------
// NOTE: These cards are ONLY shown when a specific area filter button is clicked.
// When all cards are displayed (default view without area filter), these cards remain hidden.
// ============================================================================
export const areaExtraOfficeCards = {
  "Camac Street": [
    {
      "id": 5001,
      "name": "Linked Offices",
      "badge": "Premium",
      "rating": 5,
      "area": "Camac Street",
      "location": "21 Camac Street, Kolkata",
      "price": "₹500",
      "period": "/ Hour",
      "priceFormatted": "₹500 / Hour",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/ddb42c3c3a475b.webp"
      ]
    },
    {
      "id": 5002,
      "name": "Workzone Camac Street",
      "badge": "Premium",
      "rating": 4.4,
      "area": "Camac Street",
      "location": "Industry House, Camac Street, Kolkata",
      "price": "₹8,500",
      "period": "/ Month",
      "priceFormatted": "₹8,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/e7a4a04db5e23c.webp"
      ]
    }
  ],
  "Salt Lake": [
    {
      "id": 5003,
      "name": "Work Chaupal",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Salt Lake",
      "location": "Salt Lake, Kolkata",
      "price": "₹7,000",
      "period": "/ Month",
      "priceFormatted": "₹7,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/16dc6ecd85b208.webp",
        "/images/kolkata/d57cc13d1f4d82.webp",
        "/images/kolkata/a64d5cb78756ad.webp",
        "/images/kolkata/3a97e780fcbf94.webp"
      ]
    },
    {
      "id": 5004,
      "name": "Awfis Coworking",
      "badge": "Verified",
      "rating": 4.1,
      "area": "Salt Lake",
      "location": "Sri Manjari, Salt Lake, Kolkata",
      "price": "₹9,500",
      "period": "/ Month",
      "priceFormatted": "₹9,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/9f75a67a2fec02.webp",
        "/images/kolkata/2a8db31d476766.webp",
        "/images/kolkata/30d2b49083d30b.webp"
      ]
    },
    {
      "id": 5005,
      "name": "Workport",
      "badge": "Verified",
      "rating": null,
      "area": "Salt Lake",
      "location": "Salt Lake, Kolkata",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/8c0f9954088b64.webp",
        "/images/kolkata/85accf8f1a0227.webp"
      ]
    },
    {
      "id": 5006,
      "name": "The Think Tank",
      "badge": "Verified",
      "rating": null,
      "area": "Salt Lake",
      "location": "Salt Lake, Kolkata",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/425f61092c9fba.webp",
        "/images/kolkata/3e5cd60ad3f8ff.webp",
        "/images/kolkata/3fd3adcfbfdf00.webp"
      ]
    },
    {
      "id": 5007,
      "name": "EasyDaftar",
      "badge": "Popular",
      "rating": null,
      "area": "Salt Lake",
      "location": "CK 233 Sector 2, Salt Lake, Kolkata",
      "price": "₹9,000",
      "period": "/ Month",
      "priceFormatted": "₹9,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/1eb8d9342945c1.webp",
        "/images/kolkata/7319393d2619f9.webp"
      ]
    },
    {
      "id": 5008,
      "name": "Exospace LLP",
      "badge": "Popular",
      "rating": null,
      "area": "Salt Lake",
      "location": "Salt Lake, Kolkata",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/3b2a73d7713f34.webp",
        "/images/kolkata/661ad58af832a3.webp"
      ]
    }
  ],
  "Sarani Road": [
    {
      "id": 5009,
      "name": "GreenCove Coworking",
      "badge": "Verified",
      "rating": 4.3,
      "area": "Sarani Road",
      "location": "Sarani Road, Kolkata",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/53837a5c47477c.webp"
      ]
    }
  ],
  "Dalhousie": [
    {
      "id": 5010,
      "name": "East India Works: Eden",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Dalhousie",
      "location": "Dalhousie, Kolkata",
      "price": "₹7,500",
      "period": "/ Month",
      "priceFormatted": "₹7,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/fc9e7b17a0594b.webp",
        "/images/kolkata/da1f0c0b5f90ad.webp",
        "/images/kolkata/88229bb90edcb4.webp"
      ]
    },
    {
      "id": 5011,
      "name": "East India Works: Writer's Inc",
      "badge": "Verified",
      "rating": null,
      "area": "Dalhousie",
      "location": "Mukherjee Road, Dalhousie, Kolkata",
      "price": "₹10,000",
      "period": "/ Month",
      "priceFormatted": "₹10,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/6cfb0b05e89c93.webp",
        "/images/kolkata/8032911a687a29.webp"
      ]
    }
  ],
  "New Town": [
    {
      "id": 5012,
      "name": "AWFIS Ecospace",
      "badge": "Verified",
      "rating": 4.1,
      "area": "New Town",
      "location": "Ecospace Business Park, New Town, Kolkata",
      "price": "₹7,500",
      "period": "/ Month",
      "priceFormatted": "₹7,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/6cfb0b05e89c93.webp",
        "/images/kolkata/ca51dcd3e9853f.webp"
      ]
    },
    {
      "id": 5013,
      "name": "CoKarya Shared Office Spaces",
      "badge": "Popular",
      "rating": null,
      "area": "New Town",
      "location": "Unitech The Chambers, New Town, Kolkata",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/7f3b09758b522c.webp",
        "/images/kolkata/fb87b4f9652642.webp",
        "/images/kolkata/17bfc0388e267d.webp"
      ]
    },
    {
      "id": 5014,
      "name": "Myofyc New Town",
      "badge": "Popular",
      "rating": null,
      "area": "New Town",
      "location": "New Town, Kolkata",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/3cd324c080e719.webp",
        "/images/kolkata/674a29083aacc3.webp",
        "/images/kolkata/7bc8228c81b941.webp"
      ]
    },
    {
      "id": 5015,
      "name": "MYOFYC Premium",
      "badge": "Verified",
      "rating": null,
      "area": "New Town",
      "location": "New Town, Kolkata",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/345717418305b2.webp",
        "/images/kolkata/acd95ea74fae66.webp"
      ]
    },
    {
      "id": 5016,
      "name": "Infinite Qube",
      "badge": "Popular",
      "rating": null,
      "area": "New Town",
      "location": "New Town, Kolkata",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/777d30abc60d96.webp",
        "/images/kolkata/6bfa0763a7dd08.webp",
        "/images/kolkata/7b1d95de171aa8.webp"
      ]
    },
    {
      "id": 5017,
      "name": "ABT Co-working Spaces",
      "badge": "Verified",
      "rating": null,
      "area": "New Town",
      "location": "Newtown, Kolkata",
      "price": "₹2,499",
      "period": "/ Month",
      "priceFormatted": "₹2,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/50d6a3be043938.webp",
        "/images/kolkata/42a8f0ce30ce8a.webp"
      ]
    },
    {
      "id": 5018,
      "name": "Junction - Workplace Solution",
      "badge": "Verified",
      "rating": null,
      "area": "New Town",
      "location": "Newtown, Kolkata",
      "price": "₹17,999",
      "period": "/ Month",
      "priceFormatted": "₹17,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/3e5cd60ad3f8ff.webp",
        "/images/kolkata/9608af6d63e00b.webp"
      ]
    }
  ],
  "Dharmatala": [
    {
      "id": 5019,
      "name": "Ideapod Coworking",
      "badge": "Verified",
      "rating": 4.3,
      "area": "Dharmatala",
      "location": "Dharmatala, Kolkata",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/f52168fd955356.webp",
        "/images/kolkata/08485caed5185d.webp",
        "/images/kolkata/611c429faa168b.webp"
      ]
    },
    {
      "id": 5020,
      "name": "Corner Desk",
      "badge": "Verified",
      "rating": null,
      "area": "Dharmatala",
      "location": "Raja Subodh Mullick Square Rd, Kolkata",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/c114018b2bcb44.webp",
        "/images/kolkata/d0812059dc623c.webp",
        "/images/kolkata/0dea490a90b522.webp"
      ]
    }
  ],
  "Bidhannagar": [
    {
      "id": 5021,
      "name": "AKASA Coworking",
      "badge": "Verified",
      "rating": 4.3,
      "area": "Bidhannagar",
      "location": "PS Srijan Corporate Park, Bidhannagar, Kolkata",
      "price": "₹9,500",
      "period": "/ Month",
      "priceFormatted": "₹9,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/90eebd08cb2538.webp",
        "/images/kolkata/dae33ef0dce096.webp",
        "/images/kolkata/295a0d6a6ba023.webp"
      ]
    },
    {
      "id": 5022,
      "name": "Junction Workplace Solutions",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Bidhannagar",
      "location": "Bidhannagar, Kolkata",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/518cef566ebf3f.webp",
        "/images/kolkata/2dabc661b4cc17.webp",
        "/images/kolkata/c81123f1b50df5.webp"
      ]
    },
    {
      "id": 5023,
      "name": "Salt Lake CoWorking",
      "badge": "Verified",
      "rating": null,
      "area": "Bidhannagar",
      "location": "Bidhannagar, Kolkata",
      "price": "₹500",
      "period": "/ Month",
      "priceFormatted": "₹500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/9f75a67a2fec02.webp",
        "/images/kolkata/c76818701186d5.webp"
      ]
    }
  ],
  "Kasba": [
    {
      "id": 5024,
      "name": "Just@Work",
      "badge": "Verified",
      "rating": null,
      "area": "Kasba",
      "location": "Kasba, Kolkata",
      "price": "₹4,500",
      "period": "/ Month",
      "priceFormatted": "₹4,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/dde02c6fcb5599.webp"
      ]
    }
  ],
  "Rajarhat": [
    {
      "id": 5025,
      "name": "Myofyc Chinar Park",
      "badge": "Verified",
      "rating": null,
      "area": "Rajarhat",
      "location": "Chinar Park, Rajarhat, Kolkata",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/6c6621115c4bf1.webp",
        "/images/kolkata/591504e358ee6c.webp"
      ]
    }
  ],
  "Ballygunge": [
    {
      "id": 5026,
      "name": "Speed Work Pod",
      "badge": "Verified",
      "rating": null,
      "area": "Ballygunge",
      "location": "Ballygunge, Kolkata",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/33d996be1547e7.webp",
        "/images/kolkata/d02080e922e5b9.webp"
      ]
    },
    {
      "id": 5027,
      "name": "Speed Space",
      "badge": "Popular",
      "rating": null,
      "area": "Ballygunge",
      "location": "Ballygunge Circular Road, Kolkata",
      "price": "₹10,000",
      "period": "/ Month",
      "priceFormatted": "₹10,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/33d996be1547e7.webp"
      ]
    }
  ],
  "Park Street": [
    {
      "id": 5028,
      "name": "Jainco Business Centre",
      "badge": "Popular",
      "rating": null,
      "area": "Park Street",
      "location": "Palace Court, 1 Kyd Street, Kolkata",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/c30c3be45396d7.webp",
        "/images/kolkata/a012a2eb155dc6.webp"
      ]
    },
    {
      "id": 5029,
      "name": "Workzone Park Street",
      "badge": "Verified",
      "rating": null,
      "area": "Park Street",
      "location": "Park Street, Kolkata",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/e541b162864f76.webp",
        "/images/kolkata/dee5a39096a7c9.webp"
      ]
    },
    {
      "id": 5030,
      "name": "Workbravo",
      "badge": "Popular",
      "rating": null,
      "area": "Park Street",
      "location": "Kankaria Estates, Kolkata",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/dee5a39096a7c9.webp"
      ]
    },
    {
      "id": 5031,
      "name": "My Cube Park Street",
      "badge": "Verified",
      "rating": null,
      "area": "Park Street",
      "location": "Anuj Chambers, 24 Park Street, Kolkata",
      "price": "₹7,000",
      "period": "/ Month",
      "priceFormatted": "₹7,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/606a3898723fdf.webp",
        "/images/kolkata/fc9e7b17a0594b.webp"
      ]
    },
    {
      "id": 5032,
      "name": "Kolkata Coworking Space",
      "badge": "Verified",
      "rating": null,
      "area": "Park Street",
      "location": "City Park Street, Kolkata",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/16dc6ecd85b208.webp",
        "/images/kolkata/514c45ffdc9130.webp",
        "/images/kolkata/dada145f9c8aaa.webp"
      ]
    }
  ],
  "Chowringhee": [
    {
      "id": 5033,
      "name": "Chowringhee Court Chambers",
      "badge": "Verified",
      "rating": null,
      "area": "Chowringhee",
      "location": "55 Chowringhee Road, Kolkata",
      "price": "₹11,000",
      "period": "/ Month",
      "priceFormatted": "₹11,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/a8358cec6bb43c.webp",
        "/images/kolkata/e3b535325dd2fa.webp"
      ]
    }
  ],
  "Golaghata Road": [
    {
      "id": 5034,
      "name": "BLOB",
      "badge": "Verified",
      "rating": null,
      "area": "Golaghata Road",
      "location": "Golaghata Road, Kolkata",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/7d325a9bd3020e.webp"
      ]
    }
  ],
  "Gariahat": [
    {
      "id": 5035,
      "name": "Booker's Lounge",
      "badge": "Popular",
      "rating": null,
      "area": "Gariahat",
      "location": "Gariahat, Kolkata",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/a75fe18b9389e6.webp"
      ]
    }
  ],
  "Bhowanipore": [
    {
      "id": 5036,
      "name": "See See You",
      "badge": "Verified",
      "rating": null,
      "area": "Bhowanipore",
      "location": "Bhowanipore, Kolkata",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/a94c9c27c045eb.webp"
      ]
    }
  ],
  "Sector V": [
    {
      "id": 5037,
      "name": "Specialty Offices",
      "badge": "Verified",
      "rating": null,
      "area": "Sector V",
      "location": "Sector V, Bidhannagar, Kolkata",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/882926f5cd8747.webp",
        "/images/kolkata/8b5e541804d47f.webp"
      ]
    },
    {
      "id": 5038,
      "name": "Technopreneurs' Surrogate",
      "badge": "Verified",
      "rating": null,
      "area": "Sector V",
      "location": "Salt Lake Sector V, Kolkata",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/ddb42c3c3a475b.webp",
        "/images/kolkata/c69a1b211f83ff.webp",
        "/images/kolkata/1be1905d056b78.webp"
      ]
    }
  ],
  "Bose Road": [
    {
      "id": 5039,
      "name": "My Cube Bose Road",
      "badge": "Verified",
      "rating": null,
      "area": "Bose Road",
      "location": "Bose Road, Kolkata",
      "price": "₹7,000",
      "period": "/ Month",
      "priceFormatted": "₹7,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/kolkata/fb87b4f9652642.webp"
      ]
    }
  ]
};

// ============================================================================
// SIMILAR SPACES DATA (9 Verified Kolkata Coworking Spaces for OfficeDetail Page)
// Sourced from verified active coworking listings across Kolkata
// Recognized by ID range 9001 - 9009
// ============================================================================
export const similarKolkataOfficeCards = [
  {
    "id": 9001,
    "name": "Linked Offices",
    "badge": "Premium",
    "rating": 5,
    "area": "Camac Street",
    "location": "21 Camac Street, Kolkata",
    "price": "₹500",
    "period": "/ Hour",
    "priceFormatted": "₹500 / Hour",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/ddb42c3c3a475b.webp"
    ]
  },
  {
    "id": 9002,
    "name": "Work Chaupal",
    "badge": "Premium",
    "rating": 4.5,
    "area": "Salt Lake",
    "location": "Salt Lake, Kolkata",
    "price": "₹7,000",
    "period": "/ Month",
    "priceFormatted": "₹7,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/16dc6ecd85b208.webp",
      "/images/kolkata/d57cc13d1f4d82.webp",
      "/images/kolkata/a64d5cb78756ad.webp",
      "/images/kolkata/3a97e780fcbf94.webp"
    ]
  },
  {
    "id": 9003,
    "name": "GreenCove Coworking",
    "badge": "Verified",
    "rating": 4.3,
    "area": "Sarani Road",
    "location": "Sarani Road, Kolkata",
    "price": "₹6,500",
    "period": "/ Month",
    "priceFormatted": "₹6,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/53837a5c47477c.webp"
    ]
  },
  {
    "id": 9004,
    "name": "East India Works: Eden",
    "badge": "Premium",
    "rating": 4.5,
    "area": "Dalhousie",
    "location": "Dalhousie, Kolkata",
    "price": "₹7,500",
    "period": "/ Month",
    "priceFormatted": "₹7,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/fc9e7b17a0594b.webp",
      "/images/kolkata/da1f0c0b5f90ad.webp",
      "/images/kolkata/88229bb90edcb4.webp"
    ]
  },
  {
    "id": 9005,
    "name": "Awfis Coworking",
    "badge": "Verified",
    "rating": 4.1,
    "area": "Salt Lake",
    "location": "Sri Manjari, Salt Lake, Kolkata",
    "price": "₹9,500",
    "period": "/ Month",
    "priceFormatted": "₹9,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/9f75a67a2fec02.webp",
      "/images/kolkata/2a8db31d476766.webp",
      "/images/kolkata/30d2b49083d30b.webp"
    ]
  },
  {
    "id": 9006,
    "name": "AWFIS Ecospace",
    "badge": "Verified",
    "rating": 4.1,
    "area": "New Town",
    "location": "Ecospace Business Park, New Town, Kolkata",
    "price": "₹7,500",
    "period": "/ Month",
    "priceFormatted": "₹7,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/6cfb0b05e89c93.webp",
      "/images/kolkata/ca51dcd3e9853f.webp"
    ]
  },
  {
    "id": 9007,
    "name": "Ideapod Coworking",
    "badge": "Verified",
    "rating": 4.3,
    "area": "Dharmatala",
    "location": "Dharmatala, Kolkata",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/f52168fd955356.webp",
      "/images/kolkata/08485caed5185d.webp",
      "/images/kolkata/611c429faa168b.webp"
    ]
  },
  {
    "id": 9008,
    "name": "AKASA Coworking",
    "badge": "Verified",
    "rating": 4.3,
    "area": "Bidhannagar",
    "location": "PS Srijan Corporate Park, Bidhannagar, Kolkata",
    "price": "₹9,500",
    "period": "/ Month",
    "priceFormatted": "₹9,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/90eebd08cb2538.webp",
      "/images/kolkata/dae33ef0dce096.webp",
      "/images/kolkata/295a0d6a6ba023.webp"
    ]
  },
  {
    "id": 9009,
    "name": "Just@Work",
    "badge": null,
    "rating": null,
    "area": "Kasba",
    "location": "Kasba, Kolkata",
    "price": "₹4,500",
    "period": "/ Month",
    "priceFormatted": "₹4,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/kolkata/dde02c6fcb5599.webp"
    ]
  }
];

// ============================================================================
// Comprehensive Kolkata Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allKolkataOfficeCards = [
  ...kolkataOfficeCards,
  ...moreKolkataOfficeCards,
  ...finalKolkataOfficeCards,
  ...featuredKolkataOfficeCards,
  ...pageTwoKolkataOfficeCards,
  ...pageTwoMoreKolkataOfficeCards,
  ...pageTwoFinalKolkataOfficeCards,
  ...pageTwoFeaturedKolkataOfficeCards,
  ...pageThreeKolkataOfficeCards,
  ...pageThreeMoreKolkataOfficeCards,
  ...pageThreeFinalKolkataOfficeCards,
  ...pageThreeFeaturedKolkataOfficeCards,
  ...(typeof pageFourKolkataOfficeCards !== 'undefined' ? pageFourKolkataOfficeCards : []),
  // Include all 9 recognized similar spaces for detail page lookup
  ...similarKolkataOfficeCards,
  // Include all area-specific extra cards for detail page lookup
  ...(typeof areaExtraOfficeCards !== 'undefined' ? Object.values(areaExtraOfficeCards).flat() : [])
];

/**
 * Find a Kolkata office card by ID across all pagination pages
 * @param {string|number} id
 * @returns {object|null}
 */
export const getKolkataOfficeCardById = (id) => findOfficeBySlug(allKolkataOfficeCards, id, "kolkata");
export const getKolkataOfficeSlug = (space) => officePath(allKolkataOfficeCards, space, "kolkata");

// ============================================================================
// Top Coworking Locations in Kolkata (Explore by Neighborhood)
// Sourced from verified active coworking spaces in each key hub
// ============================================================================
export const topKolkataCoworkingLocations = [
  {
    "id": "loc-camac-street",
    "name": "Camac Street",
    "title": "Coworking Space in Camac Street",
    "image": "/images/kolkata/ddb42c3c3a475b.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-salt-lake",
    "name": "Salt Lake",
    "title": "Coworking Space in Salt Lake",
    "image": "/images/kolkata/16dc6ecd85b208.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-sarani-road",
    "name": "Sarani Road",
    "title": "Coworking Space in Sarani Road",
    "image": "/images/kolkata/53837a5c47477c.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-dalhousie",
    "name": "Dalhousie",
    "title": "Coworking Space in Dalhousie",
    "image": "/images/kolkata/fc9e7b17a0594b.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-new-town",
    "name": "New Town",
    "title": "Coworking Space in New Town",
    "image": "/images/kolkata/6cfb0b05e89c93.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-dharmatala",
    "name": "Dharmatala",
    "title": "Coworking Space in Dharmatala",
    "image": "/images/kolkata/f52168fd955356.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-bidhannagar",
    "name": "Bidhannagar",
    "title": "Coworking Space in Bidhannagar",
    "image": "/images/kolkata/90eebd08cb2538.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-kasba",
    "name": "Kasba",
    "title": "Coworking Space in Kasba",
    "image": "/images/kolkata/dde02c6fcb5599.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-rajarhat",
    "name": "Rajarhat",
    "title": "Coworking Space in Rajarhat",
    "image": "/images/kolkata/6c6621115c4bf1.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-ballygunge",
    "name": "Ballygunge",
    "title": "Coworking Space in Ballygunge",
    "image": "/images/kolkata/33d996be1547e7.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-park-street",
    "name": "Park Street",
    "title": "Coworking Space in Park Street",
    "image": "/images/kolkata/c30c3be45396d7.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-chowringhee",
    "name": "Chowringhee",
    "title": "Coworking Space in Chowringhee",
    "image": "/images/kolkata/a8358cec6bb43c.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-golaghata-road",
    "name": "Golaghata Road",
    "title": "Coworking Space in Golaghata Road",
    "image": "/images/kolkata/7d325a9bd3020e.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-gariahat",
    "name": "Gariahat",
    "title": "Coworking Space in Gariahat",
    "image": "/images/kolkata/a75fe18b9389e6.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-bhowanipore",
    "name": "Bhowanipore",
    "title": "Coworking Space in Bhowanipore",
    "image": "/images/kolkata/a94c9c27c045eb.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-sector-v",
    "name": "Sector V",
    "title": "Coworking Space in Sector V",
    "image": "/images/kolkata/882926f5cd8747.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-bose-road",
    "name": "Bose Road",
    "title": "Coworking Space in Bose Road",
    "image": "/images/kolkata/fb87b4f9652642.webp",
    "ctaText": "Explore Spaces"
  }
];

