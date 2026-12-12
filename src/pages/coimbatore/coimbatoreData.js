import { findOfficeBySlug, officePath } from "../../common/slug.js";
/**
 * Coimbatore Coworking Spaces Matrix Layout Data & Neighborhood Filters
 * Sourced from verified active coworking listings in Coimbatore (cofynd.com and qdesq.com):
 * name, area, starting price and photos are taken from each real listing.
 * Prices are the monthly price per seat shown on the listing ("On Request" when none is published).
 * Ratings are not published for these listings, so they are left empty.
 */

export const coimbatoreNeighborhoods = [
  "Avinashi Road",
  "Peelamedu",
  "Saravanampatti",
  "Gandhipuram",
  "Ram Nagar",
  "Vadavalli",
  "RS Puram",
  "Cheran Ma Nagar",
  "Civil Aerodrome Post",
  "Kalapatti",
  "Saibaba Colony",
  "Tatabad",
  "100 Feet Road",
  "Amman Nagar",
  "Annur",
  "Avarampalayam",
  "Brookefields",
  "Chinnavedampatti",
  "Eachanari",
  "Edayarpalayam",
  "Ganapathy",
  "GKS Nagar",
  "Induma Nagar",
  "Kamarajar Road",
  "Kovai",
  "Lakshmipuram",
  "Nadar Colony",
  "Nehru Nagar West",
  "Pappanaickenpalayam",
  "Peelamedu West",
  "Race Course",
  "Sidhapudur",
  "Singanallur",
  "Sitra",
  "STV Nagar",
  "TNHB Colony"
];

// ============================================================================
// Page 1 (blocks: top grid, second, third, featured)
// ============================================================================
export const coimbatoreOfficeCards = [
  {
    "id": 1,
    "name": "Uffizi Coworking Spaces",
    "badge": "Premium",
    "rating": null,
    "area": "Avinashi Road",
    "location": "Avinashi Road, Coimbatore",
    "price": "₹7,000",
    "period": "/ Month",
    "priceFormatted": "₹7,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/e112a584d661d7.webp",
      "/images/coimbatore/04387340d83aec.webp",
      "/images/coimbatore/a7d181745556bb.webp",
      "/images/coimbatore/4781ec18859e66.webp",
      "/images/coimbatore/034b9cebc4c866.webp",
      "/images/coimbatore/350ce0ca183d4e.webp",
      "/images/coimbatore/d8a99db513d13f.webp",
      "/images/coimbatore/c730c5de7ed9c3.webp",
      "/images/coimbatore/f52c1555c204d6.webp",
      "/images/coimbatore/2ae36261f6c8ee.webp",
      "/images/coimbatore/2082d95478e9f0.webp"
    ]
  },
  {
    "id": 2,
    "name": "Sanctum Spaze",
    "badge": null,
    "rating": null,
    "area": "Cheran Ma Nagar",
    "location": "Cheran Ma Nagar, Coimbatore",
    "price": "₹5,999",
    "period": "/ Month",
    "priceFormatted": "₹5,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/33142420494fcf.webp",
      "/images/coimbatore/34c21a253e11ab.webp",
      "/images/coimbatore/be133992fb99ca.webp",
      "/images/coimbatore/ed4bd17e22a9d2.webp",
      "/images/coimbatore/d55f2f21ba57e2.webp",
      "/images/coimbatore/aff3735d502b19.webp",
      "/images/coimbatore/4a7c5616221766.webp",
      "/images/coimbatore/1747f2bcb7cbee.webp",
      "/images/coimbatore/9f56d30a93b911.webp",
      "/images/coimbatore/ef39bb23fc18c0.webp"
    ]
  },
  {
    "id": 3,
    "name": "Genora Workspace",
    "badge": "Premium",
    "rating": null,
    "area": "Avinashi Road",
    "location": "Avinashi Road, Coimbatore",
    "price": "₹5,499",
    "period": "/ Month",
    "priceFormatted": "₹5,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/38f44cd9a3a562.webp",
      "/images/coimbatore/7eae85f0060d3c.webp",
      "/images/coimbatore/7f8fbf8187217f.webp",
      "/images/coimbatore/e0dba5a0fcc887.webp",
      "/images/coimbatore/88b88e91bf9d75.webp",
      "/images/coimbatore/a93b79226129ae.webp",
      "/images/coimbatore/39f27866c8098b.webp",
      "/images/coimbatore/358cf2f6eca14e.webp",
      "/images/coimbatore/68eb6b865e4817.webp",
      "/images/coimbatore/df12937d3676d1.webp"
    ]
  },
  {
    "id": 4,
    "name": "Smart Spaces",
    "badge": "Popular",
    "rating": null,
    "area": "Saibaba Colony",
    "location": "Saibaba Colony, Coimbatore",
    "price": "₹7,500",
    "period": "/ Month",
    "priceFormatted": "₹7,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/9b075ff7a184ec.webp",
      "/images/coimbatore/a2b4cceee54f0a.webp",
      "/images/coimbatore/16d3e99dc1e8f4.webp",
      "/images/coimbatore/65977be8c68425.webp"
    ]
  },
  {
    "id": 5,
    "name": "Focospaces",
    "badge": null,
    "rating": null,
    "area": "Gandhipuram",
    "location": "Gandhipuram, Coimbatore",
    "price": "₹5,500",
    "period": "/ Month",
    "priceFormatted": "₹5,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/56c5d9eb2146c1.webp",
      "/images/coimbatore/805437562fa517.webp",
      "/images/coimbatore/242e9a184e118f.webp",
      "/images/coimbatore/a0a136c02538b8.webp",
      "/images/coimbatore/74c9077131e658.webp"
    ]
  },
  {
    "id": 6,
    "name": "Spazeone KVR HUB",
    "badge": "Premium",
    "rating": null,
    "area": "Kamarajar Road",
    "location": "Kamarajar Road, Coimbatore",
    "price": "₹7,499",
    "period": "/ Month",
    "priceFormatted": "₹7,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/3f1c4271292287.webp",
      "/images/coimbatore/da1267bef55682.webp",
      "/images/coimbatore/d5f7d8a998d31c.webp",
      "/images/coimbatore/42258559a895f5.webp",
      "/images/coimbatore/43b691ad3da9ef.webp",
      "/images/coimbatore/db7ea30c02c2d1.webp"
    ]
  }
];

export const moreCoimbatoreOfficeCards = [
  {
    "id": 7,
    "name": "Workfiiy Spaces",
    "badge": null,
    "rating": null,
    "area": "Saravanampatti",
    "location": "Saravanampatti, Coimbatore",
    "price": "₹10,000",
    "period": "/ Month",
    "priceFormatted": "₹10,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/8e19c23e0830b7.webp",
      "/images/coimbatore/fbe7c9f5e44db6.webp",
      "/images/coimbatore/ea21d5d52765dd.webp",
      "/images/coimbatore/a3e2488667245b.webp"
    ]
  },
  {
    "id": 8,
    "name": "IndiQube Emerald",
    "badge": "Popular",
    "rating": null,
    "area": "Saravanampatti",
    "location": "Saravanampatti, Coimbatore",
    "price": "₹8,999",
    "period": "/ Month",
    "priceFormatted": "₹8,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/515758b23fd405.webp",
      "/images/coimbatore/eb310a960be7a6.webp",
      "/images/coimbatore/cfebfc2cdb5003.webp",
      "/images/coimbatore/0f231d201aecc1.webp",
      "/images/coimbatore/f74895237b75ed.webp"
    ]
  },
  {
    "id": 9,
    "name": "IndiQube Echo",
    "badge": "Premium",
    "rating": null,
    "area": "Avinashi Road",
    "location": "Avinashi Road, Coimbatore",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/cc109236066146.webp",
      "/images/coimbatore/03aa5c04031243.webp",
      "/images/coimbatore/7125ba5106420e.webp",
      "/images/coimbatore/8a32779b4222db.webp",
      "/images/coimbatore/d96f860492b761.webp",
      "/images/coimbatore/172fed8acdc8c6.webp"
    ]
  },
  {
    "id": 10,
    "name": "IndiQube Kovai",
    "badge": "Popular",
    "rating": null,
    "area": "Avinashi Road",
    "location": "Avinashi Road, Coimbatore",
    "price": "₹8,999",
    "period": "/ Month",
    "priceFormatted": "₹8,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/afcb5d3be87a59.webp",
      "/images/coimbatore/d933aeb304c303.webp",
      "/images/coimbatore/6e296a882478f0.webp",
      "/images/coimbatore/d555d341b17015.webp",
      "/images/coimbatore/dec93241db1c99.webp",
      "/images/coimbatore/72c60271469913.webp"
    ]
  },
  {
    "id": 11,
    "name": "LL space",
    "badge": null,
    "rating": null,
    "area": "Sidhapudur",
    "location": "Sidhapudur, Coimbatore",
    "price": "₹8,500",
    "period": "/ Month",
    "priceFormatted": "₹8,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/e476dc69523046.webp",
      "/images/coimbatore/7faba5835a3428.webp",
      "/images/coimbatore/1fee37a93e40ea.webp",
      "/images/coimbatore/3419ffdb51f16a.webp",
      "/images/coimbatore/de205ff480e0fe.webp"
    ]
  },
  {
    "id": 12,
    "name": "SpazeOne Arima wakefield",
    "badge": "Premium",
    "rating": null,
    "area": "Avinashi Road",
    "location": "Avinashi Road, Coimbatore",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/4def49d9f92a64.webp",
      "/images/coimbatore/c82b8c42234353.webp",
      "/images/coimbatore/136ffec8dea0fd.webp",
      "/images/coimbatore/a9d5a7b9a63620.webp",
      "/images/coimbatore/0042465c2d7278.webp",
      "/images/coimbatore/d642cdf3d7b552.webp",
      "/images/coimbatore/a0f3e94a655c3d.webp"
    ]
  }
];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with Mycoworking',
  subtitle: 'Explore Flexible Coworking Solutions, Premium Amenities, and Prime Locations Across India',
  ctaText: 'Enquire Now',
  bgImage: '/images/agartala/cd75d854faa96b.webp'
};

// Page 1 - third block

export const finalCoimbatoreOfficeCards = [
  {
    "id": 13,
    "name": "Lotus Startup-zone",
    "badge": null,
    "rating": null,
    "area": "Peelamedu",
    "location": "Peelamedu, Coimbatore",
    "price": "₹5,500",
    "period": "/ Month",
    "priceFormatted": "₹5,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/e33665e8b49f82.webp",
      "/images/coimbatore/54b83eae784f70.webp",
      "/images/coimbatore/79fa3c797ff142.webp",
      "/images/coimbatore/6bed681a01d6e7.webp",
      "/images/coimbatore/342287a2e976d1.webp"
    ]
  },
  {
    "id": 14,
    "name": "K-CUBE HIVE",
    "badge": null,
    "rating": null,
    "area": "Saravanampatti",
    "location": "Saravanampatti, Coimbatore",
    "price": "₹5,499",
    "period": "/ Month",
    "priceFormatted": "₹5,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/efc8c603193a01.webp",
      "/images/coimbatore/84b1207909edb2.webp",
      "/images/coimbatore/6c0172688bfd7b.webp",
      "/images/coimbatore/449a59b104c39c.webp",
      "/images/coimbatore/3a36b5225abe5f.webp",
      "/images/coimbatore/335b9c9c010133.webp",
      "/images/coimbatore/624a56b1e10e52.webp",
      "/images/coimbatore/34635e1c3554c8.webp",
      "/images/coimbatore/00b61f48493da3.webp",
      "/images/coimbatore/1ad8d4b23b3224.webp",
      "/images/coimbatore/70f07f9017e668.webp"
    ]
  },
  {
    "id": 15,
    "name": "Sabol coworks",
    "badge": null,
    "rating": null,
    "area": "100 Feet Road",
    "location": "100 Feet Road, Coimbatore",
    "price": "₹7,777",
    "period": "/ Month",
    "priceFormatted": "₹7,777 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/c095f1280f3824.webp",
      "/images/coimbatore/2b36845397e4f1.webp",
      "/images/coimbatore/7040b875bb5519.webp",
      "/images/coimbatore/30b4da8e91f863.webp",
      "/images/coimbatore/0c7bf5f8a858ed.webp",
      "/images/coimbatore/306da152a9ed37.webp"
    ]
  },
  {
    "id": 16,
    "name": "Spazeone Pricol caledon square",
    "badge": "Premium",
    "rating": null,
    "area": "Peelamedu",
    "location": "Peelamedu, Coimbatore",
    "price": "₹8,999",
    "period": "/ Month",
    "priceFormatted": "₹8,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/c24a68f83dd18a.webp",
      "/images/coimbatore/98d0b96de117f5.webp",
      "/images/coimbatore/859bcb74d387b6.webp",
      "/images/coimbatore/201c5f1a388974.webp",
      "/images/coimbatore/15c158c4807652.webp"
    ]
  },
  {
    "id": 17,
    "name": "Icity Inc Coworking",
    "badge": null,
    "rating": null,
    "area": "Vadavalli",
    "location": "Vadavalli, Coimbatore",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/5c13c2beec0b99.webp",
      "/images/coimbatore/b3645d1ed0095f.webp",
      "/images/coimbatore/49ba40302d6bfc.webp",
      "/images/coimbatore/dc63f4dc93e7aa.webp",
      "/images/coimbatore/3465e48361d149.webp",
      "/images/coimbatore/04fccf9322ccae.webp",
      "/images/coimbatore/8729842432d02d.webp",
      "/images/coimbatore/9617abc1fee473.webp",
      "/images/coimbatore/0f15aa1f2d1c6d.webp",
      "/images/coimbatore/a1844c34ad9484.webp",
      "/images/coimbatore/aa5a52f1ba986e.webp",
      "/images/coimbatore/5320ab9c922edb.webp",
      "/images/coimbatore/cffbc07e6010d8.webp",
      "/images/coimbatore/bcf3d145be9920.webp"
    ]
  },
  {
    "id": 18,
    "name": "The Syndicate Space",
    "badge": null,
    "rating": null,
    "area": "Tatabad",
    "location": "Tatabad, Coimbatore",
    "price": "₹6,500",
    "period": "/ Month",
    "priceFormatted": "₹6,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/60c31ff0d5f908.webp",
      "/images/coimbatore/1dae0602fba6bc.webp",
      "/images/coimbatore/d21841a13b72ca.webp",
      "/images/coimbatore/99e94718f6b996.webp"
    ]
  }
];

export const featuredCoimbatoreOfficeCards = [
  {
    "id": 19,
    "name": "Innovspace Edge Zone",
    "badge": null,
    "rating": null,
    "area": "Kalapatti",
    "location": "Kalapatti, Coimbatore",
    "price": "₹5,999",
    "period": "/ Month",
    "priceFormatted": "₹5,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/47a4080d1f9f55.webp",
      "/images/coimbatore/f1a6b82beafe16.webp",
      "/images/coimbatore/9939eac49d3846.webp",
      "/images/coimbatore/cc30470c13780f.webp",
      "/images/coimbatore/5c7f72271a28d9.webp"
    ]
  },
  {
    "id": 20,
    "name": "Innovspace Aero Zone",
    "badge": null,
    "rating": null,
    "area": "Sitra",
    "location": "Sitra, Coimbatore",
    "price": "₹6,999",
    "period": "/ Month",
    "priceFormatted": "₹6,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/17947fc5c6aceb.webp",
      "/images/coimbatore/b2a7b54c87938f.webp",
      "/images/coimbatore/2cec8e911d06a9.webp",
      "/images/coimbatore/28e350c7a1d344.webp"
    ]
  },
  {
    "id": 21,
    "name": "Innovspace Tech Zone",
    "badge": null,
    "rating": null,
    "area": "Kalapatti",
    "location": "Kalapatti, Coimbatore",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/3c901d6a44eb7e.webp",
      "/images/coimbatore/020a953549beb3.webp",
      "/images/coimbatore/c0c1188144b18a.webp",
      "/images/coimbatore/90fe765ab90d64.webp",
      "/images/coimbatore/ef11d06ae855ae.webp",
      "/images/coimbatore/5f714b42c0b688.webp"
    ]
  },
  {
    "id": 22,
    "name": "Betaspace",
    "badge": "Premium",
    "rating": null,
    "area": "Ram Nagar",
    "location": "Ram Nagar, Coimbatore",
    "price": "₹5,999",
    "period": "/ Month",
    "priceFormatted": "₹5,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/825170125c8053.webp",
      "/images/coimbatore/caec1c4cbd9aa6.webp",
      "/images/coimbatore/0acd6aeeb68f67.webp",
      "/images/coimbatore/919becfa591508.webp",
      "/images/coimbatore/898ed28dcf7f92.webp"
    ]
  },
  {
    "id": 23,
    "name": "Annur Tech Park",
    "badge": "Premium",
    "rating": null,
    "area": "Annur",
    "location": "Annur, Coimbatore",
    "price": "₹3,500",
    "period": "/ Month",
    "priceFormatted": "₹3,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/56f57555ad8c01.webp",
      "/images/coimbatore/77b7d623668ed0.webp",
      "/images/coimbatore/6007bd8c846894.webp",
      "/images/coimbatore/9a084afa84f62a.webp",
      "/images/coimbatore/63f76878edfc00.webp",
      "/images/coimbatore/0d0cff2da5038a.webp"
    ]
  },
  {
    "id": 24,
    "name": "Workov",
    "badge": null,
    "rating": null,
    "area": "Avinashi Road",
    "location": "Avinashi Road, Coimbatore",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/99409a99c0e3b7.webp",
      "/images/coimbatore/cdb8a3833c9262.webp",
      "/images/coimbatore/acf423b937c3d8.webp"
    ]
  }
];

// Aliases for compatibility
export const coimbatoreAreas = coimbatoreNeighborhoods;
export const coimbatoreSpaces = coimbatoreOfficeCards;
export const areas = coimbatoreNeighborhoods;
export const spaces = coimbatoreOfficeCards;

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
  totalPages: 3,
  initialPage: 1
};

// ============================================================================
// Page 2
// ============================================================================
export const pageTwoCoimbatoreOfficeCards = [
  {
    "id": 25,
    "name": "OneDesq",
    "badge": null,
    "rating": null,
    "area": "Induma Nagar",
    "location": "Induma Nagar, Coimbatore",
    "price": "₹7,499",
    "period": "/ Month",
    "priceFormatted": "₹7,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/b878d64a0d61f7.webp",
      "/images/coimbatore/f381a21e68dec8.webp",
      "/images/coimbatore/62ae72a10e46bc.webp",
      "/images/coimbatore/7e530b4f46b10f.webp",
      "/images/coimbatore/eff725edd24e2f.webp",
      "/images/coimbatore/0422117eeeed0a.webp"
    ]
  },
  {
    "id": 26,
    "name": "Code Base",
    "badge": "Special Offer",
    "rating": null,
    "area": "Cheran Ma Nagar",
    "location": "Cheran Ma Nagar, Coimbatore",
    "price": "₹4,499",
    "period": "/ Month",
    "priceFormatted": "₹4,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/b5de47922a48c5.webp",
      "/images/coimbatore/548ec34a2285f5.webp",
      "/images/coimbatore/f0f42454fff774.webp",
      "/images/coimbatore/c11f9595bc25d0.webp",
      "/images/coimbatore/ff541a151c0d08.webp",
      "/images/coimbatore/c8dccb70a4b0ae.webp"
    ]
  },
  {
    "id": 27,
    "name": "TSS",
    "badge": null,
    "rating": null,
    "area": "Tatabad",
    "location": "Tatabad, Coimbatore",
    "price": "₹6,499",
    "period": "/ Month",
    "priceFormatted": "₹6,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/f190d5964be829.webp",
      "/images/coimbatore/9af1d43078bdf7.webp",
      "/images/coimbatore/8f0458d341a97e.webp",
      "/images/coimbatore/0cec3410fb9cd6.webp",
      "/images/coimbatore/fd2965519a237b.webp"
    ]
  },
  {
    "id": 28,
    "name": "BlueDesk",
    "badge": null,
    "rating": null,
    "area": "Saravanampatti",
    "location": "Saravanampatti, Coimbatore",
    "price": "₹4,499",
    "period": "/ Month",
    "priceFormatted": "₹4,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/ab19baea32c8e4.webp",
      "/images/coimbatore/6925ed1acf34b4.webp",
      "/images/coimbatore/1f45af8e6330df.webp",
      "/images/coimbatore/e68db80159d887.webp",
      "/images/coimbatore/67703ca6851c74.webp",
      "/images/coimbatore/f78f6a79b5e314.webp"
    ]
  },
  {
    "id": 29,
    "name": "Vaa Work",
    "badge": null,
    "rating": null,
    "area": "Avinashi Road",
    "location": "Avinashi Road, Coimbatore",
    "price": "₹5,499",
    "period": "/ Month",
    "priceFormatted": "₹5,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/5dcce06ed78495.webp",
      "/images/coimbatore/094a759883ccd2.webp",
      "/images/coimbatore/8aca69da89a849.webp",
      "/images/coimbatore/f4454c64a4ef4b.webp",
      "/images/coimbatore/58ac0a99515970.webp",
      "/images/coimbatore/fb55d222cc7c4f.webp",
      "/images/coimbatore/fed1f7e9bcaf64.webp",
      "/images/coimbatore/66bd432d30ec48.webp",
      "/images/coimbatore/4161716e8f71e3.webp",
      "/images/coimbatore/a918069b616ad8.webp"
    ]
  },
  {
    "id": 30,
    "name": "Desq Workspace",
    "badge": null,
    "rating": null,
    "area": "Singanallur",
    "location": "Singanallur, Coimbatore",
    "price": "₹6,999",
    "period": "/ Month",
    "priceFormatted": "₹6,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/f9bfcb299ab02d.webp",
      "/images/coimbatore/5cdc23155f6f69.webp",
      "/images/coimbatore/9dbff09e69b1c5.webp",
      "/images/coimbatore/65f0ba122d5be9.webp",
      "/images/coimbatore/c639aac4b3b412.webp"
    ]
  }
];

export const pageTwoMoreCoimbatoreOfficeCards = [
  {
    "id": 31,
    "name": "Learning Loft",
    "badge": null,
    "rating": null,
    "area": "Eachanari",
    "location": "Eachanari, Coimbatore",
    "price": "₹6,500",
    "period": "/ Month",
    "priceFormatted": "₹6,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/3bdd6d6b0d2e68.webp"
    ]
  },
  {
    "id": 32,
    "name": "MyWork",
    "badge": null,
    "rating": null,
    "area": "Nadar Colony",
    "location": "Nadar Colony, Coimbatore",
    "price": "₹7,500",
    "period": "/ Month",
    "priceFormatted": "₹7,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/8d1a3dd486f98d.webp",
      "/images/coimbatore/0bf50f23b5d1b4.webp",
      "/images/coimbatore/0d47bdec756ea8.webp",
      "/images/coimbatore/127fa840545f95.webp",
      "/images/coimbatore/ad9663425c5445.webp",
      "/images/coimbatore/7d6f4e214516e7.webp",
      "/images/coimbatore/f1eacea23066ce.webp",
      "/images/coimbatore/0616c15975a9f8.webp"
    ]
  },
  {
    "id": 33,
    "name": "Regus",
    "badge": null,
    "rating": null,
    "area": "Race Course",
    "location": "Race Course, Coimbatore",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/e5d58ef49dd5c6.webp"
    ]
  },
  {
    "id": 34,
    "name": "Aztech Lotus Workspace",
    "badge": null,
    "rating": null,
    "area": "Brookefields",
    "location": "Brookefields, Coimbatore",
    "price": "₹6,500",
    "period": "/ Month",
    "priceFormatted": "₹6,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/6082dcc477b44e.webp",
      "/images/coimbatore/492977d30d0789.webp"
    ]
  },
  {
    "id": 35,
    "name": "Aztech coworking",
    "badge": null,
    "rating": null,
    "area": "RS Puram",
    "location": "RS Puram, Coimbatore",
    "price": "₹5,500",
    "period": "/ Month",
    "priceFormatted": "₹5,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/dad0501ec1a3b2.webp"
    ]
  },
  {
    "id": 36,
    "name": "Krisan Workspaces",
    "badge": null,
    "rating": null,
    "area": "RS Puram",
    "location": "RS Puram, Coimbatore",
    "price": "₹12,500",
    "period": "/ Month",
    "priceFormatted": "₹12,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/98163dff238f59.webp",
      "/images/coimbatore/1824f0408744c0.webp"
    ]
  }
];

export const pageTwoFinalCoimbatoreOfficeCards = [
  {
    "id": 37,
    "name": "Aztech coworking space",
    "badge": null,
    "rating": null,
    "area": "RS Puram",
    "location": "RS Puram, Coimbatore",
    "price": "₹3,000",
    "period": "/ Month",
    "priceFormatted": "₹3,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/6c283c322a9fa3.webp",
      "/images/coimbatore/95132d0f425b1f.webp",
      "/images/coimbatore/34432fc993671a.webp"
    ]
  },
  {
    "id": 38,
    "name": "Mikro Grafeio Services Private Limited",
    "badge": null,
    "rating": null,
    "area": "Saibaba Colony",
    "location": "Saibaba Colony, Coimbatore",
    "price": "₹6,200",
    "period": "/ Month",
    "priceFormatted": "₹6,200 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/8e1adf46da1cd2.webp"
    ]
  },
  {
    "id": 39,
    "name": "Discover workspace",
    "badge": null,
    "rating": null,
    "area": "Ram Nagar",
    "location": "Ram Nagar, Coimbatore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/63372e3a82333f.webp"
    ]
  },
  {
    "id": 40,
    "name": "Aztech Coworks",
    "badge": null,
    "rating": null,
    "area": "Ram Nagar",
    "location": "Ram Nagar, Coimbatore",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/8e7fcbd92275ee.webp"
    ]
  },
  {
    "id": 41,
    "name": "Beta Space",
    "badge": null,
    "rating": null,
    "area": "Gandhipuram",
    "location": "Gandhipuram, Coimbatore",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/44fba72adfd92b.webp",
      "/images/coimbatore/c7a944029811e1.webp",
      "/images/coimbatore/7a08989ced3bb7.webp",
      "/images/coimbatore/99bc4dca263d27.webp",
      "/images/coimbatore/d14f2250b77f44.webp"
    ]
  },
  {
    "id": 42,
    "name": "Perfect Space",
    "badge": null,
    "rating": null,
    "area": "Ram Nagar",
    "location": "Ram Nagar, Coimbatore",
    "price": "₹3,000",
    "period": "/ Month",
    "priceFormatted": "₹3,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/420373e6172dc6.webp"
    ]
  }
];

export const pageTwoFeaturedCoimbatoreOfficeCards = [
  {
    "id": 43,
    "name": "Covai Tech Park",
    "badge": null,
    "rating": null,
    "area": "Kovai",
    "location": "Kovai, Coimbatore",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/c25dd9ecb86323.webp",
      "/images/coimbatore/1ebf0b584f81b4.webp",
      "/images/coimbatore/a6fb7f8ca18d9c.webp"
    ]
  },
  {
    "id": 44,
    "name": "Innovspace",
    "badge": null,
    "rating": null,
    "area": "Nehru Nagar West",
    "location": "Nehru Nagar West, Coimbatore",
    "price": "₹14,80,000",
    "period": "/ Month",
    "priceFormatted": "₹14,80,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/159e5b0d918657.webp",
      "/images/coimbatore/f1ea58cff440ac.webp",
      "/images/coimbatore/03da5bdb4622e9.webp",
      "/images/coimbatore/fa368ab752e5a3.webp",
      "/images/coimbatore/57994f99805e08.webp"
    ]
  },
  {
    "id": 45,
    "name": "CoSpazes",
    "badge": null,
    "rating": null,
    "area": "Civil Aerodrome Post",
    "location": "Civil Aerodrome Post, Coimbatore",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/aa4a8e6cc9d76a.webp",
      "/images/coimbatore/ddbbeb9cb54bdf.webp",
      "/images/coimbatore/8d0d47f52174b8.webp",
      "/images/coimbatore/7bbbd8cd48ed03.webp",
      "/images/coimbatore/fe619c936d853e.webp"
    ]
  },
  {
    "id": 46,
    "name": "Indiqube",
    "badge": null,
    "rating": null,
    "area": "TNHB Colony",
    "location": "TNHB Colony, Coimbatore",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/ce264022c6f466.webp",
      "/images/coimbatore/df861cca584ab0.webp"
    ]
  },
  {
    "id": 47,
    "name": "GRG Incubators",
    "badge": null,
    "rating": null,
    "area": "Civil Aerodrome Post",
    "location": "Civil Aerodrome Post, Coimbatore",
    "price": "₹4,500",
    "period": "/ Month",
    "priceFormatted": "₹4,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/ea62a50c7bcce6.webp",
      "/images/coimbatore/bb5b8dadd0ba78.webp",
      "/images/coimbatore/d31d4a4f53da36.webp"
    ]
  },
  {
    "id": 48,
    "name": "Ecowrkz",
    "badge": null,
    "rating": null,
    "area": "STV Nagar",
    "location": "STV Nagar, Coimbatore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/eff8bf9e981fff.webp"
    ]
  }
];

// ============================================================================
// Page 3
// ============================================================================
export const pageThreeCoimbatoreOfficeCards = [
  {
    "id": 49,
    "name": "Ravaan Workspace",
    "badge": null,
    "rating": null,
    "area": "Avinashi Road",
    "location": "Avinashi Road, Coimbatore",
    "price": "₹6,500",
    "period": "/ Month",
    "priceFormatted": "₹6,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/fe1a4479214655.webp",
      "/images/coimbatore/2c7a1cc03ed13a.webp"
    ]
  },
  {
    "id": 50,
    "name": "Krisan Workspaces",
    "badge": null,
    "rating": null,
    "area": "Avinashi Road",
    "location": "Avinashi Road, Coimbatore",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/88efe7f74c740c.webp",
      "/images/coimbatore/7e14412ef56ee3.webp",
      "/images/coimbatore/57771775311a2d.webp",
      "/images/coimbatore/66f18a353c36ca.webp",
      "/images/coimbatore/9cfe8f13283f5f.webp",
      "/images/coimbatore/00a34ebeedf11a.webp"
    ]
  },
  {
    "id": 51,
    "name": "Indiqube",
    "badge": null,
    "rating": null,
    "area": "Peelamedu West",
    "location": "Peelamedu West, Coimbatore",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/1a6ba867ead8cc.webp",
      "/images/coimbatore/8b9574c6477141.webp",
      "/images/coimbatore/f245cf12fb48c2.webp",
      "/images/coimbatore/b60b4ff5bf78d6.webp"
    ]
  },
  {
    "id": 52,
    "name": "Playworkz Coworking Space",
    "badge": null,
    "rating": null,
    "area": "Peelamedu",
    "location": "Peelamedu, Coimbatore",
    "price": "₹6,500",
    "period": "/ Month",
    "priceFormatted": "₹6,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/8c3fbcd8a55504.webp"
    ]
  },
  {
    "id": 53,
    "name": "Forge",
    "badge": null,
    "rating": null,
    "area": "Chinnavedampatti",
    "location": "Chinnavedampatti, Coimbatore",
    "price": "₹7,500",
    "period": "/ Month",
    "priceFormatted": "₹7,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/346145f47bbfb8.webp",
      "/images/coimbatore/584ac953cf1267.webp",
      "/images/coimbatore/29aaacffb0a7a0.webp",
      "/images/coimbatore/c39175f048a86d.webp"
    ]
  },
  {
    "id": 54,
    "name": "Kamsys Coworksz",
    "badge": null,
    "rating": null,
    "area": "Ganapathy",
    "location": "Ganapathy, Coimbatore",
    "price": "₹2,500",
    "period": "/ Month",
    "priceFormatted": "₹2,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/3decd6dc2c4532.webp",
      "/images/coimbatore/b36e2ef8ba9dc7.webp"
    ]
  }
];

export const pageThreeMoreCoimbatoreOfficeCards = [
  {
    "id": 55,
    "name": "Cultiv8 Coworks",
    "badge": null,
    "rating": null,
    "area": "Peelamedu",
    "location": "Peelamedu, Coimbatore",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/c08a22b32bc78c.webp",
      "/images/coimbatore/ce29cf4f75d906.webp",
      "/images/coimbatore/295ffbc9585443.webp"
    ]
  },
  {
    "id": 56,
    "name": "CoSpazes",
    "badge": null,
    "rating": null,
    "area": "Amman Nagar",
    "location": "Amman Nagar, Coimbatore",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/0e7231b46fe2a4.webp",
      "/images/coimbatore/22a9568b5ce6d8.webp",
      "/images/coimbatore/0672c93ff66df5.webp",
      "/images/coimbatore/bf29a410450def.webp"
    ]
  },
  {
    "id": 57,
    "name": "iCity inc",
    "badge": null,
    "rating": null,
    "area": "Vadavalli",
    "location": "Vadavalli, Coimbatore",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/f89f107471d676.webp"
    ]
  },
  {
    "id": 58,
    "name": "Nestora CoWorking Space",
    "badge": null,
    "rating": null,
    "area": "Vadavalli",
    "location": "Vadavalli, Coimbatore",
    "price": "₹4,750",
    "period": "/ Month",
    "priceFormatted": "₹4,750 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/e11d01addd3871.webp"
    ]
  },
  {
    "id": 59,
    "name": "NexGen Space",
    "badge": null,
    "rating": null,
    "area": "Vadavalli",
    "location": "Vadavalli, Coimbatore",
    "price": "₹3,999",
    "period": "/ Month",
    "priceFormatted": "₹3,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/ebd86ac7945873.webp",
      "/images/coimbatore/7280ae3b58eeab.webp",
      "/images/coimbatore/0451d3d95d5edf.webp",
      "/images/coimbatore/85192f687dee5f.webp",
      "/images/coimbatore/22e76e9be4830e.webp",
      "/images/coimbatore/30e4d1950baf73.webp",
      "/images/coimbatore/dde7a4fc94ac81.webp",
      "/images/coimbatore/aa4f1b45690a69.webp"
    ]
  },
  {
    "id": 60,
    "name": "My Branch",
    "badge": null,
    "rating": null,
    "area": "Edayarpalayam",
    "location": "Edayarpalayam, Coimbatore",
    "price": "₹7,150",
    "period": "/ Month",
    "priceFormatted": "₹7,150 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/dca55fc5203e86.webp",
      "/images/coimbatore/f046ffbb72cc44.webp",
      "/images/coimbatore/2acead52550bda.webp",
      "/images/coimbatore/e872c531befc9e.webp",
      "/images/coimbatore/1899790e6e0340.webp"
    ]
  }
];

export const pageThreeFinalCoimbatoreOfficeCards = [
  {
    "id": 61,
    "name": "Viya Workspace",
    "badge": null,
    "rating": null,
    "area": "Saravanampatti",
    "location": "Saravanampatti, Coimbatore",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/e8d9a325b85b5f.webp"
    ]
  },
  {
    "id": 62,
    "name": "Mikro Grafeio Services Private Limited",
    "badge": null,
    "rating": null,
    "area": "Pappanaickenpalayam",
    "location": "Pappanaickenpalayam, Coimbatore",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/34f622b91da494.webp"
    ]
  },
  {
    "id": 63,
    "name": "Zyre Workspace",
    "badge": null,
    "rating": null,
    "area": "GKS Nagar",
    "location": "GKS Nagar, Coimbatore",
    "price": "₹3,699",
    "period": "/ Month",
    "priceFormatted": "₹3,699 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/54b568633a414d.webp",
      "/images/coimbatore/ae04b45bd4d5e5.webp"
    ]
  },
  {
    "id": 64,
    "name": "Spaze One",
    "badge": null,
    "rating": null,
    "area": "Peelamedu",
    "location": "Peelamedu, Coimbatore",
    "price": "₹11,000",
    "period": "/ Month",
    "priceFormatted": "₹11,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/863f1307d5b0b0.webp",
      "/images/coimbatore/43582d84565b66.webp",
      "/images/coimbatore/54d6142afb1e2b.webp",
      "/images/coimbatore/c4447bd34b35dc.webp",
      "/images/coimbatore/e849eb2087be3c.webp",
      "/images/coimbatore/d3ba27c1d3c391.webp",
      "/images/coimbatore/48267948ec0b54.webp",
      "/images/coimbatore/75096c1cde850e.webp"
    ]
  },
  {
    "id": 65,
    "name": "NEXSPACE",
    "badge": null,
    "rating": null,
    "area": "Lakshmipuram",
    "location": "Lakshmipuram, Coimbatore",
    "price": "₹6,200",
    "period": "/ Month",
    "priceFormatted": "₹6,200 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/e7605a9eb11a60.webp",
      "/images/coimbatore/57b8141573e973.webp"
    ]
  },
  {
    "id": 66,
    "name": "RMJ Hall",
    "badge": null,
    "rating": null,
    "area": "Peelamedu",
    "location": "Peelamedu, Coimbatore",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/a4599fff03ac75.webp",
      "/images/coimbatore/d4387b8222d431.webp",
      "/images/coimbatore/05fc734d9efba4.webp",
      "/images/coimbatore/ad77b03541cc9a.webp",
      "/images/coimbatore/c6fa8176faa2b2.webp"
    ]
  }
];

export const pageThreeFeaturedCoimbatoreOfficeCards = [
  {
    "id": 67,
    "name": "Wrkpod",
    "badge": null,
    "rating": null,
    "area": "Avarampalayam",
    "location": "Avarampalayam, Coimbatore",
    "price": "₹6,500",
    "period": "/ Month",
    "priceFormatted": "₹6,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/d712007555efae.webp",
      "/images/coimbatore/23507ad4dc6bea.webp",
      "/images/coimbatore/759071c3163997.webp",
      "/images/coimbatore/9edcf2d6c7257b.webp",
      "/images/coimbatore/9f0a28a49cbfba.webp",
      "/images/coimbatore/cba8d714ebeccc.webp"
    ]
  },
  {
    "id": 68,
    "name": "Ravaan Space",
    "badge": null,
    "rating": null,
    "area": "Gandhipuram",
    "location": "Gandhipuram, Coimbatore",
    "price": "₹6,500",
    "period": "/ Month",
    "priceFormatted": "₹6,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/e5c3e50bf8f537.webp"
    ]
  },
  {
    "id": 69,
    "name": "VShare Coworking Spaces",
    "badge": null,
    "rating": null,
    "area": "Gandhipuram",
    "location": "Gandhipuram, Coimbatore",
    "price": "₹6,600",
    "period": "/ Month",
    "priceFormatted": "₹6,600 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/coimbatore/39c0a101f47c78.webp",
      "/images/coimbatore/3bfe14a7a49a7c.webp",
      "/images/coimbatore/e0446fecadc3de.webp"
    ]
  }
];

export const pageFourCoimbatoreOfficeCards = [];

// Extra cards shown only when an area filter is clicked (none needed - every listing is already in the pages above)
export const areaExtraOfficeCards = {};

// Similar spaces on the detail page are picked from the same area of the listings above
export const similarCoimbatoreOfficeCards = [];

// ============================================================================
// Comprehensive Coimbatore Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allCoimbatoreOfficeCards = [
  ...coimbatoreOfficeCards,
  ...moreCoimbatoreOfficeCards,
  ...finalCoimbatoreOfficeCards,
  ...featuredCoimbatoreOfficeCards,
  ...pageTwoCoimbatoreOfficeCards,
  ...pageTwoMoreCoimbatoreOfficeCards,
  ...pageTwoFinalCoimbatoreOfficeCards,
  ...pageTwoFeaturedCoimbatoreOfficeCards,
  ...pageThreeCoimbatoreOfficeCards,
  ...pageThreeMoreCoimbatoreOfficeCards,
  ...pageThreeFinalCoimbatoreOfficeCards,
  ...pageThreeFeaturedCoimbatoreOfficeCards,
  ...pageFourCoimbatoreOfficeCards,
  ...similarCoimbatoreOfficeCards,
  ...Object.values(areaExtraOfficeCards).flat()
];

/**
 * Find a Coimbatore office card by slug (or legacy numeric id)
 * @param {string|number} id
 * @returns {object|null}
 */
export const getCoimbatoreOfficeCardById = (id) => findOfficeBySlug(allCoimbatoreOfficeCards, id, "coimbatore");
export const getCoimbatoreOfficeSlug = (space) => officePath(allCoimbatoreOfficeCards, space, "coimbatore");

// ============================================================================
// Top Coworking Locations in Coimbatore (Explore by Neighborhood)
// ============================================================================
export const topCoimbatoreCoworkingLocations = [
  {
    "id": "loc-avinashi-road",
    "name": "Avinashi Road",
    "title": "Coworking Space in Avinashi Road",
    "image": "/images/coimbatore/e112a584d661d7.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-peelamedu",
    "name": "Peelamedu",
    "title": "Coworking Space in Peelamedu",
    "image": "/images/coimbatore/e33665e8b49f82.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-saravanampatti",
    "name": "Saravanampatti",
    "title": "Coworking Space in Saravanampatti",
    "image": "/images/coimbatore/8e19c23e0830b7.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-gandhipuram",
    "name": "Gandhipuram",
    "title": "Coworking Space in Gandhipuram",
    "image": "/images/coimbatore/56c5d9eb2146c1.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-ram-nagar",
    "name": "Ram Nagar",
    "title": "Coworking Space in Ram Nagar",
    "image": "/images/coimbatore/825170125c8053.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-vadavalli",
    "name": "Vadavalli",
    "title": "Coworking Space in Vadavalli",
    "image": "/images/coimbatore/5c13c2beec0b99.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-rs-puram",
    "name": "RS Puram",
    "title": "Coworking Space in RS Puram",
    "image": "/images/coimbatore/dad0501ec1a3b2.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-cheran-ma-nagar",
    "name": "Cheran Ma Nagar",
    "title": "Coworking Space in Cheran Ma Nagar",
    "image": "/images/coimbatore/33142420494fcf.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-civil-aerodrome-post",
    "name": "Civil Aerodrome Post",
    "title": "Coworking Space in Civil Aerodrome Post",
    "image": "/images/coimbatore/aa4a8e6cc9d76a.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-kalapatti",
    "name": "Kalapatti",
    "title": "Coworking Space in Kalapatti",
    "image": "/images/coimbatore/47a4080d1f9f55.webp",
    "ctaText": "Explore Spaces"
  }
];
