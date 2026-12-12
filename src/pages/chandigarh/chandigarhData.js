import { findOfficeBySlug, officePath } from "../../common/slug.js";
/**
 * Chandigarh Coworking Spaces Matrix Layout Data & Neighborhood Filters
 * Sourced from verified active coworking listings in the Chandigarh tricity (cofynd.com, qdesq.com, daftar.com, houssed.com).
 */

export const chandigarhNeighborhoods = [
  "Mohali",
  "Zirakpur",
  "Madhya Marg",
  "Sahibzada Ajit Singh Nagar",
  "Sector 34A",
  "Phase 8B",
  "Phase 7",
  "Industrial Area Phase 1"
];

// ============================================================================
// Page 1 cards - top grid (right under the area filter buttons).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const chandigarhOfficeCards = [
  // 1. Spacejam Coworking Chandigarh - Industrial Area Phase 1
  {
    id: 1,
    name: "Spacejam Coworking Chandigarh",
    badge: null,
    rating: null,
    area: "Industrial Area Phase 1",
    location: "Industrial Area Phase 1, Chandigarh",
    price: "₹3,279",
    period: "/ Month",
    priceFormatted: "₹3,279 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/c337f9e3ff1045.webp",
      "/images/chandigarh/4f149a8fd0c57c.webp",
      "/images/chandigarh/1abaec6b2c934a.webp",
      "/images/chandigarh/9b446ac823c28e.webp",
      "/images/chandigarh/8e71bd338d5190.webp"
    ]
  },
  // 2. Magnet Cowork - Sector 34A
  {
    id: 2,
    name: "Magnet Cowork",
    badge: null,
    rating: null,
    area: "Sector 34A",
    location: "Sector 34A, Chandigarh",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/c56a53e8c2fd99.webp",
      "/images/chandigarh/9a75699d488c2d.webp",
      "/images/chandigarh/f5f8c86e57be2d.webp",
      "/images/chandigarh/791424e5447e2e.webp",
      "/images/chandigarh/d673a732a40413.webp",
      "/images/chandigarh/525d4b355ea18e.webp"
    ]
  },
  // 3. Next57 Coworking - Sector 34A
  {
    id: 3,
    name: "Next57 Coworking",
    badge: null,
    rating: null,
    area: "Sector 34A",
    location: "Sector 34A, Chandigarh",
    price: "₹1,899",
    period: "/ Month",
    priceFormatted: "₹1,899 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/25f0cc55065a0b.webp",
      "/images/chandigarh/458128badd478e.webp",
      "/images/chandigarh/6a823f385739f2.webp",
      "/images/chandigarh/eeb7cf6fbd2fd5.webp",
      "/images/chandigarh/9b952cb971df37.webp",
      "/images/chandigarh/4c730f09482f41.webp"
    ]
  },
  // 4. Work Yard - Sahibzada Ajit Singh Nagar
  {
    id: 4,
    name: "Work Yard",
    badge: null,
    rating: null,
    area: "Sahibzada Ajit Singh Nagar",
    location: "Sahibzada Ajit Singh Nagar, Chandigarh",
    price: "₹5,999",
    period: "/ Month",
    priceFormatted: "₹5,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/7daab0b3af5375.webp",
      "/images/chandigarh/771418329fad4e.webp",
      "/images/chandigarh/08a66ddaa9c46e.webp",
      "/images/chandigarh/c082e5fe618152.webp",
      "/images/chandigarh/6b19b1c5fa840d.webp",
      "/images/chandigarh/3d8dc2aae82bf7.webp"
    ]
  },
  // 5. MySoho - Madhya Marg
  {
    id: 5,
    name: "MySoho",
    badge: null,
    rating: null,
    area: "Madhya Marg",
    location: "Madhya Marg, Chandigarh",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/61d9db95a4b48c.webp",
      "/images/chandigarh/1f75d7b453d0f0.webp",
      "/images/chandigarh/0d09a5c95a5383.webp",
      "/images/chandigarh/a65b7f03e30cca.webp",
      "/images/chandigarh/08f6904c36f7de.webp"
    ]
  },
  // 6. Qowork - Madhya Marg
  {
    id: 6,
    name: "Qowork",
    badge: null,
    rating: null,
    area: "Madhya Marg",
    location: "Madhya Marg, Chandigarh",
    price: "₹7,999",
    period: "/ Month",
    priceFormatted: "₹7,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/88d86f853c215a.webp",
      "/images/chandigarh/40b4384e79e6d8.webp",
      "/images/chandigarh/e8730411392f9b.webp",
      "/images/chandigarh/760ab3ec7a0dd9.webp",
      "/images/chandigarh/a7c017af9e1c80.webp"
    ]
  },
  // 7. Roadies Koffeehouz - Madhya Marg
  {
    id: 7,
    name: "Roadies Koffeehouz",
    badge: null,
    rating: null,
    area: "Madhya Marg",
    location: "Madhya Marg, Chandigarh",
    price: "₹2,999",
    period: "/ Month",
    priceFormatted: "₹2,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/3d087bc01706f6.webp",
      "/images/chandigarh/29354be3028798.webp",
      "/images/chandigarh/78109af7e10ef9.webp",
      "/images/chandigarh/79f2a00996ab69.webp",
      "/images/chandigarh/4b8cbb1c45f8c7.webp"
    ]
  },
  // 8. SpaceJam - Sector 34A
  {
    id: 8,
    name: "SpaceJam",
    badge: null,
    rating: null,
    area: "Sector 34A",
    location: "Sector 34A, Chandigarh",
    price: "₹3,279",
    period: "/ Month",
    priceFormatted: "₹3,279 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/1ed3267b6603af.webp",
      "/images/chandigarh/3162ffc7796cfb.webp",
      "/images/chandigarh/32d4cbf76c8bc9.webp",
      "/images/chandigarh/8499d4e80f6c00.webp",
      "/images/chandigarh/1ad6924023d40d.webp",
      "/images/chandigarh/ff69a2d88be6d4.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const moreChandigarhOfficeCards = [
  // 1. Workaholics workzone - Sector 34A
  {
    id: 9,
    name: "Workaholics workzone",
    badge: null,
    rating: null,
    area: "Sector 34A",
    location: "Sector 34A, Chandigarh",
    price: "₹5,189",
    period: "/ Month",
    priceFormatted: "₹5,189 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/8f3b447d5ccd8c.webp",
      "/images/chandigarh/9d613936e2eab1.webp",
      "/images/chandigarh/3dfdedb03f57a5.webp",
      "/images/chandigarh/974afc5c1f06fd.webp",
      "/images/chandigarh/531919d1785c8f.webp",
      "/images/chandigarh/0c0a7339ff36ab.webp"
    ]
  },
  // 2. MyBranch Chandigarh - Madhya Marg
  {
    id: 10,
    name: "MyBranch Chandigarh",
    badge: null,
    rating: null,
    area: "Madhya Marg",
    location: "Madhya Marg, Chandigarh",
    price: "₹7,500",
    period: "/ Month",
    priceFormatted: "₹7,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/148fc386126054.webp",
      "/images/chandigarh/644d037c84062f.webp",
      "/images/chandigarh/14d8f3e5770d81.webp",
      "/images/chandigarh/300c0cb6051a81.webp",
      "/images/chandigarh/0be400e31693db.webp",
      "/images/chandigarh/af55acccb2fd5b.webp"
    ]
  },
  // 3. IDEA Coworking - Madhya Marg
  {
    id: 11,
    name: "IDEA Coworking",
    badge: null,
    rating: null,
    area: "Madhya Marg",
    location: "Madhya Marg, Chandigarh",
    price: "₹3,279",
    period: "/ Month",
    priceFormatted: "₹3,279 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/c1dcc8e5f04d86.webp",
      "/images/chandigarh/f9df5379575cd5.webp",
      "/images/chandigarh/6b301c204b5a4a.webp",
      "/images/chandigarh/8689b259c74fa0.webp",
      "/images/chandigarh/8a8c3b693e59b5.webp"
    ]
  },
  // 4. iMesh lab - Zirakpur
  {
    id: 12,
    name: "iMesh lab",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/bfe270f347ed06.webp",
      "/images/chandigarh/20742e82da4cc8.webp",
      "/images/chandigarh/2bf96c74c1bc9c.webp",
      "/images/chandigarh/556cede889d695.webp",
      "/images/chandigarh/5c0b21e2e03299.webp",
      "/images/chandigarh/ba4e19622dde37.webp"
    ]
  },
  // 5. City Court - Zirakpur
  {
    id: 13,
    name: "City Court",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹2,500",
    period: "/ Month",
    priceFormatted: "₹2,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/c4dca5cc0d98f7.webp",
      "/images/chandigarh/0f7508e56dacdf.webp",
      "/images/chandigarh/e61dbbd2e5c2f0.webp",
      "/images/chandigarh/efa40ddf842e91.webp",
      "/images/chandigarh/15117298ad233c.webp"
    ]
  },
  // 6. Coworque - Mohali
  {
    id: 14,
    name: "Coworque",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Mohali, Chandigarh",
    price: "₹2,990",
    period: "/ Month",
    priceFormatted: "₹2,990 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/eb23c8ff09fae8.webp",
      "/images/chandigarh/dfea8000e2e26b.webp",
      "/images/chandigarh/fb96934a6427a9.webp",
      "/images/chandigarh/c8e02e69b4f2ad.webp",
      "/images/chandigarh/f94b0c2af45b86.webp"
    ]
  },
  // 7. Incodesk - Mohali
  {
    id: 15,
    name: "Incodesk",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Zirakpur, Mohali",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/4f5b31f40d656f.webp",
      "/images/chandigarh/0d1c1985963934.webp",
      "/images/chandigarh/4ad9da13299266.webp",
      "/images/chandigarh/dfdcdf4ea41ee6.webp"
    ]
  },
  // 8. The Day - Mohali
  {
    id: 16,
    name: "The Day",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "MS Enclave, Dhakoli, Zirakpur",
    price: "₹7,500",
    period: "/ Month",
    priceFormatted: "₹7,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/226ab44e698152.webp",
      "/images/chandigarh/37923cc3892b58.webp",
      "/images/chandigarh/2c6f2244a2594b.webp",
      "/images/chandigarh/f8fdbd48520f59.webp",
      "/images/chandigarh/4b52e31b8ad173.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const finalChandigarhOfficeCards = [
  // 1. Workaholics - Sector 34A
  {
    id: 17,
    name: "Workaholics",
    badge: null,
    rating: null,
    area: "Sector 34A",
    location: "Sector 34A, Chandigarh",
    price: "₹5,189",
    period: "/ Month",
    priceFormatted: "₹5,189 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/b9b5822f389a64.webp",
      "/images/chandigarh/d15c3b1976b284.webp",
      "/images/chandigarh/43273cd26d22cc.webp",
      "/images/chandigarh/7f43b5dd26266b.webp"
    ]
  },
  // 2. Awfis - Zirakpur
  {
    id: 18,
    name: "Awfis",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/b3ca502fc478ba.webp",
      "/images/chandigarh/d44b9751f46730.webp",
      "/images/chandigarh/00d44bf8c28e15.webp",
      "/images/chandigarh/90c828bcabdd2e.webp",
      "/images/chandigarh/ad84d8adcc586a.webp"
    ]
  },
  // 3. Biggbang - Mohali
  {
    id: 19,
    name: "Biggbang",
    badge: "Premium",
    rating: 4.8,
    area: "Mohali",
    location: "Phase 8A, Mohali",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/d349dcb392513a.webp",
      "/images/chandigarh/b974d7a41a7fa1.webp",
      "/images/chandigarh/f607fbeda835ad.webp",
      "/images/chandigarh/02c01ec397865b.webp",
      "/images/chandigarh/0bc4d8a2d49c65.webp"
    ]
  },
  // 4. Flow Workspaces - Sahibzada Ajit Singh Nagar
  {
    id: 20,
    name: "Flow Workspaces",
    badge: null,
    rating: null,
    area: "Sahibzada Ajit Singh Nagar",
    location: "Sahibzada Ajit Singh Nagar, Chandigarh",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/6eead673abdee9.webp",
      "/images/chandigarh/1922ea2d6f6bea.webp",
      "/images/chandigarh/814da67346097c.webp",
      "/images/chandigarh/a1f5c9191d7efe.webp",
      "/images/chandigarh/f9f57de80454a0.webp"
    ]
  },
  // 5. Begin coworking - Phase 8B
  {
    id: 21,
    name: "Begin coworking",
    badge: null,
    rating: null,
    area: "Phase 8B",
    location: "Phase 8B, Chandigarh",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/1f658d03c3646b.webp",
      "/images/chandigarh/abcc1c9374c466.webp",
      "/images/chandigarh/1929385b152e95.webp",
      "/images/chandigarh/33c12d30eb76cd.webp",
      "/images/chandigarh/e57ea5d5fa13d5.webp",
      "/images/chandigarh/fdf26bea378fcf.webp"
    ]
  },
  // 6. Next57 coworking - Mohali
  {
    id: 22,
    name: "Next57 coworking",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Sector 74, Chandigarh",
    price: "₹6,500",
    period: "/ Month",
    priceFormatted: "₹6,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/42ff8a26c2aaaf.webp",
      "/images/chandigarh/266fc19715a2a7.webp",
      "/images/chandigarh/8bb650a27c2ca3.webp",
      "/images/chandigarh/76b83861df7a9c.webp",
      "/images/chandigarh/71872044a014b8.webp"
    ]
  },
  // 7. First Hi-Tech Business - Mohali
  {
    id: 23,
    name: "First Hi-Tech Business",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Road, New Chandigarh",
    price: "₹7,000",
    period: "/ Month",
    priceFormatted: "₹7,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/dc6b03eca30ed0.webp",
      "/images/chandigarh/edf70833c7076a.webp",
      "/images/chandigarh/5d035cc7bfe68d.webp",
      "/images/chandigarh/8bc6901465b98d.webp",
      "/images/chandigarh/cb0f179ce89aeb.webp",
      "/images/chandigarh/b5055e3fb69d90.webp"
    ]
  },
  // 8. Wotta Workspace - Sahibzada Ajit Singh Nagar
  {
    id: 24,
    name: "Wotta Workspace",
    badge: null,
    rating: null,
    area: "Sahibzada Ajit Singh Nagar",
    location: "Sahibzada Ajit Singh Nagar, Chandigarh",
    price: "₹799",
    period: "/ Month",
    priceFormatted: "₹799 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/1a23e267c9f512.webp",
      "/images/chandigarh/001ba65a797faa.webp",
      "/images/chandigarh/c901238bc5574c.webp",
      "/images/chandigarh/1c7623c4dad25d.webp",
      "/images/chandigarh/12c541d10c6ed8.webp",
      "/images/chandigarh/9e62808da6868a.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const featuredChandigarhOfficeCards = [
  // 1. STARTHUB NATION - Mohali
  {
    id: 25,
    name: "STARTHUB NATION",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Industrial Area Mohali, Mohali, Punjab",
    price: "₹5,500",
    period: "/ Month",
    priceFormatted: "₹5,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/0b50eb214caab4.webp",
      "/images/chandigarh/a010f5df1d6706.webp",
      "/images/chandigarh/28215195e31808.webp",
      "/images/chandigarh/b1a5f6dcab36a7.webp",
      "/images/chandigarh/fa7190fac9a8e7.webp",
      "/images/chandigarh/45d51b5af2e365.webp"
    ]
  },
  // 2. Startup in a box - Sahibzada Ajit Singh Nagar
  {
    id: 26,
    name: "Startup in a box",
    badge: null,
    rating: null,
    area: "Sahibzada Ajit Singh Nagar",
    location: "Sahibzada Ajit Singh Nagar, Chandigarh",
    price: "₹4,000",
    period: "/ Month",
    priceFormatted: "₹4,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/22f1575577a41c.webp",
      "/images/chandigarh/e2e2f1aa4e6bdf.webp",
      "/images/chandigarh/0e31ce7d54a932.webp",
      "/images/chandigarh/864f540414a33f.webp",
      "/images/chandigarh/73ecb28148ecb6.webp"
    ]
  },
  // 3. Big Coworking - Sahibzada Ajit Singh Nagar
  {
    id: 27,
    name: "Big Coworking",
    badge: null,
    rating: null,
    area: "Sahibzada Ajit Singh Nagar",
    location: "Sahibzada Ajit Singh Nagar, Chandigarh",
    price: "₹4,999",
    period: "/ Month",
    priceFormatted: "₹4,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/783e6d926db232.webp",
      "/images/chandigarh/2720a6d91bdfcf.webp",
      "/images/chandigarh/dc3a20470455fb.webp",
      "/images/chandigarh/4bd76dee957fe5.webp",
      "/images/chandigarh/f51c98b54bce65.webp"
    ]
  },
  // 4. The Groove - Mohali
  {
    id: 28,
    name: "The Groove",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Sector 73, Chandigarh",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/e568a1daebf0fd.webp",
      "/images/chandigarh/f06d35d084843c.webp",
      "/images/chandigarh/fc7e9957889a6c.webp",
      "/images/chandigarh/9845772eea2354.webp",
      "/images/chandigarh/8a72a2e41f9760.webp",
      "/images/chandigarh/f0351bba1e3406.webp"
    ]
  },
  // 5. PounceThat - Sahibzada Ajit Singh Nagar
  {
    id: 29,
    name: "PounceThat",
    badge: null,
    rating: null,
    area: "Sahibzada Ajit Singh Nagar",
    location: "Sahibzada Ajit Singh Nagar, Chandigarh",
    price: "₹300",
    period: "/ Day",
    priceFormatted: "₹300 / Day",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/4ccf871864c9ca.webp",
      "/images/chandigarh/d7459daef49e96.webp",
      "/images/chandigarh/6253dbd4971e83.webp",
      "/images/chandigarh/9b006894a7d8b4.webp",
      "/images/chandigarh/af5f41d57bb1ab.webp",
      "/images/chandigarh/060b3227ce0c58.webp"
    ]
  },
  // 6. Space For Work - Phase 8B
  {
    id: 30,
    name: "Space For Work",
    badge: null,
    rating: null,
    area: "Phase 8B",
    location: "Phase 8B, Chandigarh",
    price: "₹3,999",
    period: "/ Month",
    priceFormatted: "₹3,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/9e2665959563fd.webp",
      "/images/chandigarh/f9341a654d1bb5.webp",
      "/images/chandigarh/4f09b936b10332.webp",
      "/images/chandigarh/e3298e345fc5dc.webp",
      "/images/chandigarh/ffd1d20ff1dba1.webp"
    ]
  },
  // 7. Hokis Virtual Office - Mohali
  {
    id: 31,
    name: "Hokis Virtual Office",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Sahibzada Ajit Singh Nagar, Mohali",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/5ca51f0725d1ae.webp",
      "/images/chandigarh/8de421b8dd9ab0.webp",
      "/images/chandigarh/973e16e83d4e0a.webp",
      "/images/chandigarh/b109551db1e335.webp",
      "/images/chandigarh/818244a298ad2f.webp"
    ]
  },
  // 8. AD Office Spaces - Zirakpur
  {
    id: 32,
    name: "AD Office Spaces",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹9,999",
    period: "/ Month",
    priceFormatted: "₹9,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/9cac44c63ee87d.webp",
      "/images/chandigarh/b0b695adbd010c.webp",
      "/images/chandigarh/395ef6873aea57.webp",
      "/images/chandigarh/32f546ac40f1d0.webp",
      "/images/chandigarh/6a543827bbab29.webp"
    ]
  }
];

// Content of the "Discover your perfect workspace" banner (title, subtitle, button text, background photo).
export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with Mycoworking',
  subtitle: 'Explore Flexible Coworking Solutions, Premium Amenities, and Prime Locations Across India',
  ctaText: 'Enquire Now',
  bgImage: '/images/agartala/cd75d854faa96b.webp'
};

// Aliases for compatibility
export const chandigarhAreas = chandigarhNeighborhoods;
export const chandigarhSpaces = chandigarhOfficeCards;
export const areas = chandigarhNeighborhoods;
export const spaces = chandigarhOfficeCards;

// Content of the "Customized office solutions for your team" banner (title, feature list, button, background photo).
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

// Content of the "Still not able to find coworking space?" banner (title, subtitle, button, background photo).
export const stillNotFindingBanner = {
  title: 'Still not able to find coworking space?',
  subtitle: 'Our space experts will help you find the perfect coworking space in prime locations',
  ctaText: 'Enquire Now',
  bgImage: '/images/agartala/fff0755762f50b.webp'
};

// Pagination settings: total number of pages and the page that opens first.
export const paginationData = {
  totalPages: 3,
  initialPage: 1
};

// ============================================================================
// Page 2 cards - top grid (right under the area filter buttons).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoChandigarhOfficeCards = [
  // 1. The Aerohub Coworking Space by Ideashacks - Zirakpur
  {
    id: 33,
    name: "The Aerohub Coworking Space by Ideashacks",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹4,999",
    period: "/ Month",
    priceFormatted: "₹4,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/0839b883104b4c.webp",
      "/images/chandigarh/24af780b39d1e0.webp",
      "/images/chandigarh/edaa4c0b01f163.webp",
      "/images/chandigarh/89e79972b75b30.webp",
      "/images/chandigarh/97c11ae20975b4.webp"
    ]
  },
  // 2. Skytrails - Mohali
  {
    id: 34,
    name: "Skytrails",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Mohali, Chandigarh",
    price: "₹5,500",
    period: "/ Month",
    priceFormatted: "₹5,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/185044371310b9.webp",
      "/images/chandigarh/d8a90e4d8a9020.webp",
      "/images/chandigarh/7343fb93d47491.webp",
      "/images/chandigarh/162fbec5dc3ffc.webp",
      "/images/chandigarh/23b52f50315317.webp",
      "/images/chandigarh/fa85915e5b3cb7.webp"
    ]
  },
  // 3. Girl Power Talk - Sahibzada Ajit Singh Nagar
  {
    id: 35,
    name: "Girl Power Talk",
    badge: null,
    rating: null,
    area: "Sahibzada Ajit Singh Nagar",
    location: "Sahibzada Ajit Singh Nagar, Chandigarh",
    price: "₹3,500",
    period: "/ Month",
    priceFormatted: "₹3,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/8e09c93880299b.webp",
      "/images/chandigarh/1bedc540f46fb3.webp",
      "/images/chandigarh/b0b92e8caf888e.webp",
      "/images/chandigarh/e63c0ef2c3a325.webp",
      "/images/chandigarh/2341f5ec734ef3.webp",
      "/images/chandigarh/4204fcdff133a6.webp"
    ]
  },
  // 4. Office On Demand Coworking - Zirakpur
  {
    id: 36,
    name: "Office On Demand Coworking",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹4,500",
    period: "/ Month",
    priceFormatted: "₹4,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/1440042e58eb92.webp",
      "/images/chandigarh/a703421c38aee4.webp",
      "/images/chandigarh/6e5a3428d912c5.webp",
      "/images/chandigarh/b206e82bea7e8d.webp"
    ]
  },
  // 5. MY MATHS LEARNING ZONE - Mohali
  {
    id: 37,
    name: "MY MATHS LEARNING ZONE",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Sahibzada Ajit Singh Nagar, Mohali",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/423b9e30ebb7ee.webp",
      "/images/chandigarh/b093854b04d2ec.webp",
      "/images/chandigarh/f782263e787986.webp",
      "/images/chandigarh/db64c3dff855a1.webp",
      "/images/chandigarh/c460eaf005ff21.webp"
    ]
  },
  // 6. Triam Centre - Madhya Marg
  {
    id: 38,
    name: "Triam Centre",
    badge: null,
    rating: null,
    area: "Madhya Marg",
    location: "Madhya Marg, Chandigarh",
    price: "₹7,500",
    period: "/ Month",
    priceFormatted: "₹7,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/b1658699a273d1.webp",
      "/images/chandigarh/051fa5a540f25a.webp",
      "/images/chandigarh/4dd665832541bc.webp",
      "/images/chandigarh/ca13816b219984.webp"
    ]
  },
  // 7. MEE Spaces - Industrial Area Phase 1
  {
    id: 39,
    name: "MEE Spaces",
    badge: null,
    rating: null,
    area: "Industrial Area Phase 1",
    location: "Industrial Area Phase 1, Chandigarh",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/23bf56a969f383.webp",
      "/images/chandigarh/9a64a6c2fed177.webp",
      "/images/chandigarh/436a3bb7c1a444.webp",
      "/images/chandigarh/575ab9e79d4587.webp",
      "/images/chandigarh/9fd63ae1e3edad.webp",
      "/images/chandigarh/08376550c46356.webp"
    ]
  },
  // 8. MySoho - Industrial Area Phase 1
  {
    id: 40,
    name: "MySoho",
    badge: null,
    rating: null,
    area: "Industrial Area Phase 1",
    location: "Industrial Area Phase 1, Chandigarh",
    price: "₹1",
    period: "/ Month",
    priceFormatted: "₹1 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/23e7eec4710457.webp",
      "/images/chandigarh/bae5fe462dc553.webp",
      "/images/chandigarh/166206fdf4ecbb.webp",
      "/images/chandigarh/eb556bb308d336.webp",
      "/images/chandigarh/b155c422845925.webp",
      "/images/chandigarh/b978ad27939f62.webp"
    ]
  }
];

// ============================================================================
// Page 2 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoMoreChandigarhOfficeCards = [
  // 1. Imagine - Industrial Area Phase 1
  {
    id: 41,
    name: "Imagine",
    badge: null,
    rating: null,
    area: "Industrial Area Phase 1",
    location: "Industrial Area Phase 1, Chandigarh",
    price: "₹7,000",
    period: "/ Month",
    priceFormatted: "₹7,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/419914e9ab4121.webp",
      "/images/chandigarh/11467406f41dc0.webp",
      "/images/chandigarh/ab6047b569622a.webp",
      "/images/chandigarh/df67a474c6776b.webp",
      "/images/chandigarh/bfb4fdb52f870a.webp",
      "/images/chandigarh/672a3dba701d8e.webp"
    ]
  },
  // 2. Trading Cowork - Industrial Area Phase 1
  {
    id: 42,
    name: "Trading Cowork",
    badge: null,
    rating: null,
    area: "Industrial Area Phase 1",
    location: "Industrial Area Phase 1, Chandigarh",
    price: "₹7,500",
    period: "/ Month",
    priceFormatted: "₹7,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/7f15aa8750df48.webp",
      "/images/chandigarh/e8befbdff7b61c.webp",
      "/images/chandigarh/db5844cd7a4b6b.webp",
      "/images/chandigarh/24f74314afa093.webp",
      "/images/chandigarh/fdffed5d97e71f.webp",
      "/images/chandigarh/1facc1e5d0847e.webp"
    ]
  },
  // 3. MAGNET COWORK - Industrial Area Phase 1
  {
    id: 43,
    name: "MAGNET COWORK",
    badge: null,
    rating: null,
    area: "Industrial Area Phase 1",
    location: "Industrial Area Phase 1, Chandigarh",
    price: "₹7,000",
    period: "/ Month",
    priceFormatted: "₹7,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/c621330d0927ee.webp",
      "/images/chandigarh/4d3f4102d8d0ad.webp",
      "/images/chandigarh/42dd5b9a482c8b.webp",
      "/images/chandigarh/01616f1992afc3.webp",
      "/images/chandigarh/1ed7c860b47779.webp",
      "/images/chandigarh/ce2bf3f6c691f5.webp"
    ]
  },
  // 4. Magnet Coworks - Industrial Area Phase 1
  {
    id: 44,
    name: "Magnet Coworks",
    badge: null,
    rating: null,
    area: "Industrial Area Phase 1",
    location: "Industrial Area Phase 1, Chandigarh",
    price: "₹14,000",
    period: "/ Month",
    priceFormatted: "₹14,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/2cdefa1ccfda21.webp",
      "/images/chandigarh/90cbfa75dacef1.webp",
      "/images/chandigarh/cec840574fcb3d.webp",
      "/images/chandigarh/10b1ecbb1f5243.webp",
      "/images/chandigarh/97c2541c87cb3e.webp",
      "/images/chandigarh/92dacdb67bb855.webp"
    ]
  },
  // 5. Next 57 - Industrial Area Phase 1
  {
    id: 45,
    name: "Next 57",
    badge: null,
    rating: null,
    area: "Industrial Area Phase 1",
    location: "Industrial Area Phase 1, Chandigarh",
    price: "₹6,500",
    period: "/ Month",
    priceFormatted: "₹6,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/939787d37f53f7.webp",
      "/images/chandigarh/9b440f204da5db.webp",
      "/images/chandigarh/8d9626f0ca4b55.webp"
    ]
  },
  // 6. WORKAHOLICS - Industrial Area Phase 1
  {
    id: 46,
    name: "WORKAHOLICS",
    badge: null,
    rating: null,
    area: "Industrial Area Phase 1",
    location: "Industrial Area Phase 1, Chandigarh",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/b56a408ba5b74b.webp",
      "/images/chandigarh/c894f9e4ff0216.webp",
      "/images/chandigarh/c7ffd1ad4dd1ac.webp",
      "/images/chandigarh/87127edd81f500.webp",
      "/images/chandigarh/9d2b29ca204887.webp",
      "/images/chandigarh/c086abbd66e76d.webp"
    ]
  },
  // 7. Manthan Work Spaces - Industrial Area Phase 1
  {
    id: 47,
    name: "Manthan Work Spaces",
    badge: null,
    rating: null,
    area: "Industrial Area Phase 1",
    location: "Industrial Area Phase 1, Chandigarh",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/b2a38bcfc2401c.webp",
      "/images/chandigarh/7afe6a8acf499f.webp",
      "/images/chandigarh/2596df8e2a6dd2.webp",
      "/images/chandigarh/b80be5dff97443.webp",
      "/images/chandigarh/0549b539916d33.webp",
      "/images/chandigarh/73e6f1e8f9fae7.webp"
    ]
  },
  // 8. The Workerry - Mohali
  {
    id: 48,
    name: "The Workerry",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Mohali, Chandigarh",
    price: "₹7,500",
    period: "/ Month",
    priceFormatted: "₹7,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/c8ad2524c30856.webp",
      "/images/chandigarh/9662786f190905.webp",
      "/images/chandigarh/03a40126e6ce95.webp",
      "/images/chandigarh/de0f1f419313fd.webp",
      "/images/chandigarh/d92b2b599f6610.webp",
      "/images/chandigarh/cb937e7a83859a.webp"
    ]
  }
];

// ============================================================================
// Page 2 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoFinalChandigarhOfficeCards = [
  // 1. Next 57 - Sahibzada Ajit Singh Nagar
  {
    id: 49,
    name: "Next 57",
    badge: null,
    rating: null,
    area: "Sahibzada Ajit Singh Nagar",
    location: "Sahibzada Ajit Singh Nagar, Chandigarh",
    price: "₹6,600",
    period: "/ Month",
    priceFormatted: "₹6,600 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/6d68425ac8a6b3.webp",
      "/images/chandigarh/6e9bfdbe3e4a01.webp",
      "/images/chandigarh/6563645556739e.webp",
      "/images/chandigarh/7cb0be4642799f.webp",
      "/images/chandigarh/4fe828db11d9bc.webp",
      "/images/chandigarh/10ec5185aced4d.webp"
    ]
  },
  // 2. IDEA COWORKING - Sahibzada Ajit Singh Nagar
  {
    id: 50,
    name: "IDEA COWORKING",
    badge: null,
    rating: null,
    area: "Sahibzada Ajit Singh Nagar",
    location: "Sahibzada Ajit Singh Nagar, Chandigarh",
    price: "₹5,500",
    period: "/ Month",
    priceFormatted: "₹5,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/2ab530e34928cb.webp",
      "/images/chandigarh/8526adb03c5154.webp",
      "/images/chandigarh/33f90670e8af2c.webp",
      "/images/chandigarh/d027ca27c79e5a.webp",
      "/images/chandigarh/d2f67b565352fa.webp",
      "/images/chandigarh/d1a4efe3de5472.webp"
    ]
  },
  // 3. Nano Shell - Sahibzada Ajit Singh Nagar
  {
    id: 51,
    name: "Nano Shell",
    badge: null,
    rating: null,
    area: "Sahibzada Ajit Singh Nagar",
    location: "Sahibzada Ajit Singh Nagar, Chandigarh",
    price: "₹4,500",
    period: "/ Month",
    priceFormatted: "₹4,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/267217145e3a83.webp",
      "/images/chandigarh/64ea8ab680b502.webp",
      "/images/chandigarh/688702ced3c6f5.webp",
      "/images/chandigarh/5212ab181a15a8.webp",
      "/images/chandigarh/6ffd90f547972b.webp",
      "/images/chandigarh/a2bf7f63c527ce.webp"
    ]
  },
  // 4. ELEV8 Coworking - Mohali
  {
    id: 52,
    name: "ELEV8 Coworking",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Phase 8B, Mohali",
    price: "₹5,999",
    period: "/ Month",
    priceFormatted: "₹5,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/97645da4ef3eb7.webp",
      "/images/chandigarh/2b6736aa69b7e6.webp",
      "/images/chandigarh/5d6098d682140e.webp",
      "/images/chandigarh/0d0911b3b18eac.webp",
      "/images/chandigarh/871a97c3998c38.webp",
      "/images/chandigarh/5496fe384ae9b4.webp"
    ]
  },
  // 5. MySoho - Mohali
  {
    id: 53,
    name: "MySoho",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Mohali, Chandigarh",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/ea0510d8df10dc.webp",
      "/images/chandigarh/fb33ed945c1388.webp",
      "/images/chandigarh/332508de8732b1.webp",
      "/images/chandigarh/ab1feb24ae7d6b.webp",
      "/images/chandigarh/a8b990ed07997a.webp",
      "/images/chandigarh/66825021b7eadc.webp"
    ]
  },
  // 6. Incodesk Coworking Center - Zirakpur
  {
    id: 54,
    name: "Incodesk Coworking Center",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/12feb2d8331598.webp",
      "/images/chandigarh/657adf921cfb3c.webp",
      "/images/chandigarh/fb3d3670286d0f.webp",
      "/images/chandigarh/997735f4feb090.webp"
    ]
  },
  // 7. Chargingbull - Zirakpur
  {
    id: 55,
    name: "Chargingbull",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹6,600",
    period: "/ Month",
    priceFormatted: "₹6,600 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/8ee9dd6012f378.webp",
      "/images/chandigarh/f0196ca3914ed6.webp",
      "/images/chandigarh/6523d5475ded0f.webp",
      "/images/chandigarh/8465b02ba7c9e3.webp",
      "/images/chandigarh/0ad51388b972f6.webp",
      "/images/chandigarh/32fcb048a5270e.webp"
    ]
  },
  // 8. Firstbase Coworking - Zirakpur
  {
    id: 56,
    name: "Firstbase Coworking",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/690dde1b738321.webp",
      "/images/chandigarh/1f2db0f0d79f6f.webp",
      "/images/chandigarh/38847fe501c318.webp",
      "/images/chandigarh/3362f5844b0b18.webp",
      "/images/chandigarh/84f7a2ed9ea946.webp",
      "/images/chandigarh/838fa41f828d92.webp"
    ]
  }
];

// ============================================================================
// Page 2 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoFeaturedChandigarhOfficeCards = [
  // 1. Ace Coworking - Zirakpur
  {
    id: 57,
    name: "Ace Coworking",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/0e4a063a3a5b55.webp",
      "/images/chandigarh/d56b2608713383.webp",
      "/images/chandigarh/fb6ed398cf0ad9.webp",
      "/images/chandigarh/ece4725c5407fb.webp",
      "/images/chandigarh/24617d04d1b665.webp",
      "/images/chandigarh/29818821533f30.webp"
    ]
  },
  // 2. Meshink - Zirakpur
  {
    id: 58,
    name: "Meshink",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹8,000",
    period: "/ Month",
    priceFormatted: "₹8,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/c24ef7420573c8.webp",
      "/images/chandigarh/f44274eee4363c.webp",
      "/images/chandigarh/a7670f576b9a62.webp",
      "/images/chandigarh/e59604b98385b7.webp",
      "/images/chandigarh/6573cf820c971c.webp",
      "/images/chandigarh/ebb98715ee0b1b.webp"
    ]
  },
  // 3. Saludos - Sahibzada Ajit Singh Nagar
  {
    id: 59,
    name: "Saludos",
    badge: null,
    rating: null,
    area: "Sahibzada Ajit Singh Nagar",
    location: "Sahibzada Ajit Singh Nagar, Chandigarh",
    price: "₹4,500",
    period: "/ Month",
    priceFormatted: "₹4,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/06cd2dd9d99730.webp",
      "/images/chandigarh/12b6c347bfe454.webp",
      "/images/chandigarh/bd4e8df2656b8b.webp",
      "/images/chandigarh/b04e5528fd054f.webp",
      "/images/chandigarh/323497887f8080.webp",
      "/images/chandigarh/64c4b03ca18b06.webp"
    ]
  },
  // 4. Workyard Coworking, Zirakpur - Zirakpur
  {
    id: 60,
    name: "Workyard Coworking, Zirakpur",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹3,500",
    period: "/ Month",
    priceFormatted: "₹3,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/2654e15e74ca58.webp",
      "/images/chandigarh/493e7cac2c6146.webp",
      "/images/chandigarh/a737fd9174c92a.webp",
      "/images/chandigarh/f5a13eb965e2f9.webp",
      "/images/chandigarh/8d48f1b19d74fc.webp",
      "/images/chandigarh/ffa1a30e9ba798.webp"
    ]
  },
  // 5. IDEA COWORKING - Zirakpur
  {
    id: 61,
    name: "IDEA COWORKING",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/10d192f39ea40f.webp",
      "/images/chandigarh/be2c78e5300ff4.webp",
      "/images/chandigarh/d5dfa39ce36f99.webp",
      "/images/chandigarh/40f790a706670e.webp",
      "/images/chandigarh/23a9293b7021c6.webp",
      "/images/chandigarh/88f9e76ee8bd77.webp"
    ]
  },
  // 6. Begin Coworking - Mohali
  {
    id: 62,
    name: "Begin Coworking",
    badge: "People Choice",
    rating: 4.8,
    area: "Mohali",
    location: "Industrial Area, Chandigarh",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/e34656f9002c66.webp",
      "/images/chandigarh/a5631850888a2c.webp",
      "/images/chandigarh/331723eb091252.webp",
      "/images/chandigarh/5e0fecc2295457.webp",
      "/images/chandigarh/cc89fcbbfb6d52.webp",
      "/images/chandigarh/42796c861a20dc.webp"
    ]
  },
  // 7. Wotta Workspace - Mohali
  {
    id: 63,
    name: "Wotta Workspace",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Sahibzada Ajit Singh Nagar, Chandigarh",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/1634bf317d2c58.webp",
      "/images/chandigarh/d9d93cec5d8c4e.webp",
      "/images/chandigarh/7931d9c82d059a.webp",
      "/images/chandigarh/d45fb8c79403e1.webp",
      "/images/chandigarh/f9b17c503cc2b3.webp"
    ]
  },
  // 8. Uttam Coworking - Mohali
  {
    id: 64,
    name: "Uttam Coworking",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Mohali, Chandigarh",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/7d3d0f3818ab55.webp",
      "/images/chandigarh/b1428547264b3d.webp",
      "/images/chandigarh/e7f3313f347ad8.webp",
      "/images/chandigarh/67ae95453583ba.webp",
      "/images/chandigarh/0cddc0f53fea71.webp",
      "/images/chandigarh/e94a2af300a283.webp"
    ]
  }
];

// ============================================================================
// Page 3 cards - top grid (right under the area filter buttons).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeChandigarhOfficeCards = [
  // 1. The Cube Mohali - Mohali
  {
    id: 65,
    name: "The Cube Mohali",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Mohali, Chandigarh",
    price: "₹4,499",
    period: "/ Month",
    priceFormatted: "₹4,499 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/da0449f9672edc.webp",
      "/images/chandigarh/748ddb7bb50959.webp",
      "/images/chandigarh/f0174d83d28fe3.webp",
      "/images/chandigarh/563100a2b5c500.webp",
      "/images/chandigarh/ef565e2edf284d.webp",
      "/images/chandigarh/b8e454a61e0a74.webp"
    ]
  },
  // 2. Space For Work - Mohali
  {
    id: 66,
    name: "Space For Work",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Mohali, Chandigarh",
    price: "₹3,999",
    period: "/ Month",
    priceFormatted: "₹3,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/338d2ed7e829ce.webp"
    ]
  },
  // 3. Girl Power Talk - Mohali
  {
    id: 67,
    name: "Girl Power Talk",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Mohali, Chandigarh",
    price: "₹3,500",
    period: "/ Month",
    priceFormatted: "₹3,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/c6bf25c1127d40.webp",
      "/images/chandigarh/f3cff5291dc6ec.webp",
      "/images/chandigarh/1d1e7b3b7fc2a5.webp",
      "/images/chandigarh/bd07011d4be5b3.webp",
      "/images/chandigarh/183c3d3c3f6457.webp",
      "/images/chandigarh/644bf7972be43c.webp"
    ]
  },
  // 4. SpaceJam Mohali - Mohali
  {
    id: 68,
    name: "SpaceJam Mohali",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Mohali, Chandigarh",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/b44d83d1add3fd.webp",
      "/images/chandigarh/3299fddd6ecc0a.webp",
      "/images/chandigarh/384f93713352fe.webp",
      "/images/chandigarh/048972ffc3638c.webp",
      "/images/chandigarh/391f6afc918b08.webp"
    ]
  },
  // 5. The Power Study Cafe - Zirakpur
  {
    id: 69,
    name: "The Power Study Cafe",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹5,999",
    period: "/ Month",
    priceFormatted: "₹5,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/4568a234b45901.webp",
      "/images/chandigarh/0b4a5bcf90b6ba.webp",
      "/images/chandigarh/d923e4088fa65f.webp",
      "/images/chandigarh/4079188f6b6417.webp",
      "/images/chandigarh/9758ccbf9e8a26.webp",
      "/images/chandigarh/40af9b0e8b23ef.webp"
    ]
  }
];

// ============================================================================
// Page 3 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeMoreChandigarhOfficeCards = [
  // 1. COWORKING LABS - Zirakpur
  {
    id: 70,
    name: "COWORKING LABS",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹7,500",
    period: "/ Month",
    priceFormatted: "₹7,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/14b9b90c54cb65.webp",
      "/images/chandigarh/618e7523fc87eb.webp",
      "/images/chandigarh/b42345d5461447.webp",
      "/images/chandigarh/ba8418e4ec9129.webp",
      "/images/chandigarh/1625953eb4a9ac.webp"
    ]
  },
  // 2. IDEA Coworking Zirakpur - Zirakpur
  {
    id: 71,
    name: "IDEA Coworking Zirakpur",
    badge: null,
    rating: null,
    area: "Zirakpur",
    location: "Zirakpur, Chandigarh",
    price: "₹7,000",
    period: "/ Month",
    priceFormatted: "₹7,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/a18f2b2bffa732.webp",
      "/images/chandigarh/be32d323c84b2e.webp",
      "/images/chandigarh/4ce4f5eaa26b67.webp",
      "/images/chandigarh/341d65bfa9b7a1.webp",
      "/images/chandigarh/ba34c3c032be12.webp"
    ]
  },
  // 3. Next57 Coworking Chandigarh - Industrial Area Phase 1
  {
    id: 72,
    name: "Next57 Coworking Chandigarh",
    badge: null,
    rating: null,
    area: "Industrial Area Phase 1",
    location: "Industrial Area Phase 1, Chandigarh",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/a3606091c05511.webp",
      "/images/chandigarh/9985ca637e9205.webp",
      "/images/chandigarh/5a3fe87423267f.webp",
      "/images/chandigarh/d7bb586bdc2715.webp",
      "/images/chandigarh/ae74ad92b7a081.webp",
      "/images/chandigarh/c3a2d00f123ede.webp"
    ]
  },
  // 4. Workspace Junction - Industrial Area Phase 1
  {
    id: 73,
    name: "Workspace Junction",
    badge: null,
    rating: null,
    area: "Industrial Area Phase 1",
    location: "Industrial Area Phase 1, Chandigarh",
    price: "₹7,000",
    period: "/ Month",
    priceFormatted: "₹7,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/bb98e4fc5b18b2.webp",
      "/images/chandigarh/898aea6c307551.webp",
      "/images/chandigarh/8135ffc066b2b6.webp",
      "/images/chandigarh/d8daac04be2b7e.webp",
      "/images/chandigarh/b714fe0ce7d51b.webp",
      "/images/chandigarh/d368fefd27b968.webp"
    ]
  },
  // 5. Caryakshetra - Industrial Area Phase 1
  {
    id: 74,
    name: "Caryakshetra",
    badge: null,
    rating: null,
    area: "Industrial Area Phase 1",
    location: "Industrial Area Phase 1, Chandigarh",
    price: "₹6,999",
    period: "/ Month",
    priceFormatted: "₹6,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/408461ccec8117.webp",
      "/images/chandigarh/579ceb72e04557.webp",
      "/images/chandigarh/ab0bf0b941b5cc.webp",
      "/images/chandigarh/e34be7b0699afc.webp",
      "/images/chandigarh/98c1d4eac32372.webp",
      "/images/chandigarh/197d0d969d5e54.webp"
    ]
  }
];

// ============================================================================
// Page 3 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeFinalChandigarhOfficeCards = [
  // 1. Fullcircle HD - Madhya Marg
  {
    id: 75,
    name: "Fullcircle HD",
    badge: null,
    rating: null,
    area: "Madhya Marg",
    location: "Madhya Marg, Chandigarh",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/bdb8e4c1a6ff6b.webp",
      "/images/chandigarh/e888999d065503.webp",
      "/images/chandigarh/597b1f2ad7071e.webp",
      "/images/chandigarh/53f51e28e71357.webp",
      "/images/chandigarh/70eac2df8ab4b5.webp"
    ]
  },
  // 2. SpaceJam Chandigarh - Sector 34A
  {
    id: 76,
    name: "SpaceJam Chandigarh",
    badge: null,
    rating: null,
    area: "Sector 34A",
    location: "Sector 34A, Chandigarh",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/e7293fb7c093d2.webp",
      "/images/chandigarh/3f105157b69792.webp",
      "/images/chandigarh/e99fdeee0cca84.webp",
      "/images/chandigarh/e42b51dbcc62b9.webp",
      "/images/chandigarh/fdf9fc25ecdc6c.webp",
      "/images/chandigarh/d2f616bee6359b.webp"
    ]
  },
  // 3. Next57 Coworking Chandigarh Phase 1 - Industrial Area Phase 1
  {
    id: 77,
    name: "Next57 Coworking Chandigarh Phase 1",
    badge: null,
    rating: null,
    area: "Industrial Area Phase 1",
    location: "Industrial Area Phase 1, Chandigarh",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/07d1f5b934414a.webp",
      "/images/chandigarh/95d3ba62435913.webp",
      "/images/chandigarh/3fd349cc8c6378.webp",
      "/images/chandigarh/3b3b44bc5b7ea5.webp",
      "/images/chandigarh/40ac26d8313323.webp"
    ]
  },
  // 4. Next57 Jlpl Industrial Area - Mohali
  {
    id: 78,
    name: "Next57 Jlpl Industrial Area",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Mohali, Chandigarh",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/b6324167f847ff.webp",
      "/images/chandigarh/827be222e0657d.webp",
      "/images/chandigarh/e9e8fe1fdb031e.webp"
    ]
  },
  // 5. Nex57 Phase 7 - Phase 7
  {
    id: 79,
    name: "Nex57 Phase 7",
    badge: null,
    rating: null,
    area: "Phase 7",
    location: "Phase 7, Chandigarh",
    price: "₹4,000",
    period: "/ Month",
    priceFormatted: "₹4,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/013d991ca099d7.webp",
      "/images/chandigarh/d96b64460cf2f1.webp",
      "/images/chandigarh/21fa25d20e091e.webp",
      "/images/chandigarh/4a501cf362d9fc.webp",
      "/images/chandigarh/4009744e496e5c.webp",
      "/images/chandigarh/28c9bbffff1f13.webp"
    ]
  }
];

// ============================================================================
// Page 3 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeFeaturedChandigarhOfficeCards = [
  // 1. Regus Citi Centre - Mohali
  {
    id: 80,
    name: "Regus Citi Centre",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Mohali, Chandigarh",
    price: "₹6,750",
    period: "/ Month",
    priceFormatted: "₹6,750 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/5001ecd7caa317.webp",
      "/images/chandigarh/77706464b8e9e1.webp",
      "/images/chandigarh/2b47326ff70e7f.webp",
      "/images/chandigarh/5ec37e7681d015.webp",
      "/images/chandigarh/16459e90be479d.webp",
      "/images/chandigarh/7d1bc82fd411e6.webp"
    ]
  },
  // 2. Regus 42 Works - Mohali
  {
    id: 81,
    name: "Regus 42 Works",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Mohali, Chandigarh",
    price: "₹6,350",
    period: "/ Month",
    priceFormatted: "₹6,350 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/fdc567fadf4ed9.webp",
      "/images/chandigarh/578e4d9d5adcbd.webp",
      "/images/chandigarh/c432d68c416e29.webp",
      "/images/chandigarh/e4e22b3ecb2acc.webp",
      "/images/chandigarh/4f18861705ee89.webp",
      "/images/chandigarh/cfd21037c22a95.webp"
    ]
  },
  // 3. Next57 Industrial Area Phase 9 - Mohali
  {
    id: 82,
    name: "Next57 Industrial Area Phase 9",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Mohali, Chandigarh",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/70b4d3296c2cf0.webp",
      "/images/chandigarh/60aede6cf4f5fd.webp",
      "/images/chandigarh/03c7571d6a7335.webp",
      "/images/chandigarh/69850eb0aaa826.webp"
    ]
  },
  // 4. Next57 Phase 8B - Phase 8B
  {
    id: 83,
    name: "Next57 Phase 8B",
    badge: null,
    rating: null,
    area: "Phase 8B",
    location: "Phase 8B, Chandigarh",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/214f7fe67b096a.webp",
      "/images/chandigarh/ec9ade88cc5729.webp",
      "/images/chandigarh/4d63d9c9bdbb45.webp",
      "/images/chandigarh/e6a69a9847d722.webp"
    ]
  },
  // 5. IndiQube Biz - Mohali
  {
    id: 84,
    name: "IndiQube Biz",
    badge: null,
    rating: null,
    area: "Mohali",
    location: "Mohali, Chandigarh",
    price: "₹5,600",
    period: "/ Month",
    priceFormatted: "₹5,600 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/b2563a98528224.webp",
      "/images/chandigarh/bb53341b7b01f7.webp",
      "/images/chandigarh/492b753e138ad1.webp",
      "/images/chandigarh/2a71e17b9e7721.webp",
      "/images/chandigarh/485dbdef9985c9.webp"
    ]
  }
];

// ============================================================================
// Page 4 cards - top grid (right under the area filter buttons).
// Shown when pagination button 4 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageFourChandigarhOfficeCards = [];

// Area-specific extra cards (only real same-area listings; shown only when that area filter is active).
export const areaExtraOfficeCards = {
  // Extra cards for the "Mohali" filter
  "Mohali": [
    // 1. Big Coworking - Sahibzada Ajit Singh Nagar
    {
      id: 27,
      name: "Big Coworking",
      badge: null,
      rating: null,
      area: "Sahibzada Ajit Singh Nagar",
      location: "Sahibzada Ajit Singh Nagar, Chandigarh",
      price: "₹4,999",
      period: "/ Month",
      priceFormatted: "₹4,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/chandigarh/783e6d926db232.webp",
        "/images/chandigarh/2720a6d91bdfcf.webp",
        "/images/chandigarh/dc3a20470455fb.webp",
        "/images/chandigarh/4bd76dee957fe5.webp",
        "/images/chandigarh/f51c98b54bce65.webp"
      ]
    }
  ],
  // Extra cards for the "Zirakpur" filter
  "Zirakpur": [],
  // Extra cards for the "Madhya Marg" filter
  "Madhya Marg": [],
  // Extra cards for the "Sahibzada Ajit Singh Nagar" filter
  "Sahibzada Ajit Singh Nagar": [],
  // Extra cards for the "Sector 34A" filter
  "Sector 34A": [],
  // Extra cards for the "Phase 8B" filter
  "Phase 8B": [
    // 2. Imagine Coworking - Industrial Area Phase 1
    {
      id: 85,
      name: "Imagine Coworking",
      badge: null,
      rating: null,
      area: "Industrial Area Phase 1",
      location: "Industrial Area Phase I, Chandigarh",
      price: "₹7,000",
      period: "/ Month",
      priceFormatted: "₹7,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/chandigarh/2286ae12f44229.webp",
        "/images/chandigarh/ca37ac017a0420.webp",
        "/images/chandigarh/c77e25d3ae8e25.webp",
        "/images/chandigarh/7e65c3cb91094a.webp",
        "/images/chandigarh/7dbd480c0dff34.webp",
        "/images/chandigarh/9ec3ba64819015.webp"
      ]
    },
    // 3. Magnet Cowork - Sector 34A
    {
      id: 2,
      name: "Magnet Cowork",
      badge: "Trending",
      rating: 4.2,
      area: "Sector 34A",
      location: "Opp. Hyatt Regency, Chandigarh",
      price: "₹7,500",
      period: "/ Month",
      priceFormatted: "₹7,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/chandigarh/c56a53e8c2fd99.webp",
        "/images/chandigarh/9a75699d488c2d.webp",
        "/images/chandigarh/f5f8c86e57be2d.webp",
        "/images/chandigarh/791424e5447e2e.webp",
        "/images/chandigarh/d673a732a40413.webp",
        "/images/chandigarh/525d4b355ea18e.webp"
      ]
    },
    // 4. Next57 Coworking - Sector 34A
    {
      id: 3,
      name: "Next57 Coworking",
      badge: null,
      rating: null,
      area: "Sector 34A",
      location: "Industrial Area Phase I, Chandigarh",
      price: "₹5,000",
      period: "/ Month",
      priceFormatted: "₹5,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/chandigarh/25f0cc55065a0b.webp",
        "/images/chandigarh/458128badd478e.webp",
        "/images/chandigarh/6a823f385739f2.webp",
        "/images/chandigarh/eeb7cf6fbd2fd5.webp",
        "/images/chandigarh/9b952cb971df37.webp",
        "/images/chandigarh/4c730f09482f41.webp"
      ]
    },
    // 5. The Hive Coworking and Business Centre - Industrial Area Phase 2
    {
      id: 86,
      name: "The Hive Coworking and Business Centre",
      badge: "Popular",
      rating: 4.1,
      area: "Industrial Area Phase 2",
      location: "Industrial Area Phase II, Chandigarh",
      price: "₹7,999",
      period: "/ Month",
      priceFormatted: "₹7,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/chandigarh/460aa3576e5e91.webp",
        "/images/chandigarh/eac67a227e7c5a.webp",
        "/images/chandigarh/8315dc7623d98f.webp",
        "/images/chandigarh/f710bc1d190314.webp",
        "/images/chandigarh/8d5ddc53538d64.webp",
        "/images/chandigarh/45c68f44f2d815.webp"
      ]
    },
    // 6. Work Yard - Sahibzada Ajit Singh Nagar
    {
      id: 4,
      name: "Work Yard",
      badge: null,
      rating: null,
      area: "Sahibzada Ajit Singh Nagar",
      location: "Industrial Area Phase 2, Chandigarh",
      price: "₹5,999",
      period: "/ Month",
      priceFormatted: "₹5,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/chandigarh/7daab0b3af5375.webp",
        "/images/chandigarh/771418329fad4e.webp",
        "/images/chandigarh/08a66ddaa9c46e.webp",
        "/images/chandigarh/c082e5fe618152.webp",
        "/images/chandigarh/6b19b1c5fa840d.webp",
        "/images/chandigarh/3d8dc2aae82bf7.webp"
      ]
    },
    // 7. MySoho - Madhya Marg
    {
      id: 5,
      name: "MySoho",
      badge: "Trending",
      rating: 4.9,
      area: "Madhya Marg",
      location: "Sector 26, Chandigarh",
      price: "₹10,000",
      period: "/ Month",
      priceFormatted: "₹10,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/chandigarh/61d9db95a4b48c.webp",
        "/images/chandigarh/1f75d7b453d0f0.webp",
        "/images/chandigarh/0d09a5c95a5383.webp",
        "/images/chandigarh/a65b7f03e30cca.webp",
        "/images/chandigarh/08f6904c36f7de.webp"
      ]
    },
    // 8. Qowork - Madhya Marg
    {
      id: 6,
      name: "Qowork",
      badge: null,
      rating: null,
      area: "Madhya Marg",
      location: "Sector 26, Chandigarh",
      price: "₹7,999",
      period: "/ Month",
      priceFormatted: "₹7,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/chandigarh/88d86f853c215a.webp",
        "/images/chandigarh/40b4384e79e6d8.webp",
        "/images/chandigarh/e8730411392f9b.webp",
        "/images/chandigarh/760ab3ec7a0dd9.webp",
        "/images/chandigarh/a7c017af9e1c80.webp"
      ]
    },
    // 9. Roadies Koffeehouz - Madhya Marg
    {
      id: 7,
      name: "Roadies Koffeehouz",
      badge: null,
      rating: null,
      area: "Madhya Marg",
      location: "Sector 7, Madhya Marg, Chandigarh",
      price: "₹2,999",
      period: "/ Month",
      priceFormatted: "₹2,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/chandigarh/3d087bc01706f6.webp",
        "/images/chandigarh/29354be3028798.webp",
        "/images/chandigarh/78109af7e10ef9.webp",
        "/images/chandigarh/79f2a00996ab69.webp",
        "/images/chandigarh/4b8cbb1c45f8c7.webp"
      ]
    },
    // 10. SpaceJam - Sector 34A
    {
      id: 8,
      name: "SpaceJam",
      badge: null,
      rating: null,
      area: "Sector 34A",
      location: "Sector 34, Chandigarh",
      price: "₹7,999",
      period: "/ Month",
      priceFormatted: "₹7,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/chandigarh/1ed3267b6603af.webp",
        "/images/chandigarh/3162ffc7796cfb.webp",
        "/images/chandigarh/32d4cbf76c8bc9.webp",
        "/images/chandigarh/8499d4e80f6c00.webp",
        "/images/chandigarh/1ad6924023d40d.webp",
        "/images/chandigarh/ff69a2d88be6d4.webp"
      ]
    },
    // 11. Workaholics workzone - Sector 34A
    {
      id: 9,
      name: "Workaholics workzone",
      badge: null,
      rating: null,
      area: "Sector 34A",
      location: "Sector 34A, Chandigarh",
      price: "₹5,500",
      period: "/ Month",
      priceFormatted: "₹5,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/chandigarh/8f3b447d5ccd8c.webp",
        "/images/chandigarh/9d613936e2eab1.webp",
        "/images/chandigarh/3dfdedb03f57a5.webp",
        "/images/chandigarh/974afc5c1f06fd.webp",
        "/images/chandigarh/531919d1785c8f.webp",
        "/images/chandigarh/0c0a7339ff36ab.webp"
      ]
    },
    // 12. MyBranch Chandigarh - Madhya Marg
    {
      id: 10,
      name: "MyBranch Chandigarh",
      badge: null,
      rating: null,
      area: "Madhya Marg",
      location: "Madhya Marg, Chandigarh",
      price: "₹7,500",
      period: "/ Month",
      priceFormatted: "₹7,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/chandigarh/148fc386126054.webp",
        "/images/chandigarh/644d037c84062f.webp",
        "/images/chandigarh/14d8f3e5770d81.webp",
        "/images/chandigarh/300c0cb6051a81.webp",
        "/images/chandigarh/0be400e31693db.webp",
        "/images/chandigarh/af55acccb2fd5b.webp"
      ]
    },
    // 13. Next57 coworking - Sector 34A
    {
      id: 87,
      name: "Next57 coworking",
      badge: null,
      rating: null,
      area: "Sector 34A",
      location: "Sco 170-1-2, Chandigarh",
      price: "₹7,000",
      period: "/ Month",
      priceFormatted: "₹7,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/chandigarh/3adfc0adcbd2d2.webp",
        "/images/chandigarh/65fb4df22fe2ae.webp",
        "/images/chandigarh/9c7b82ed9103a9.webp",
        "/images/chandigarh/8205256683ebe7.webp",
        "/images/chandigarh/6e428b042eba50.webp",
        "/images/chandigarh/ea173488d1cb1a.webp"
      ]
    },
    // 14. IDEA Coworking - Madhya Marg
    {
      id: 11,
      name: "IDEA Coworking",
      badge: "People Choice",
      rating: 4.9,
      area: "Madhya Marg",
      location: "Bridge Market, Chandigarh",
      price: "₹6,000",
      period: "/ Month",
      priceFormatted: "₹6,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/chandigarh/c1dcc8e5f04d86.webp",
        "/images/chandigarh/f9df5379575cd5.webp",
        "/images/chandigarh/6b301c204b5a4a.webp",
        "/images/chandigarh/8689b259c74fa0.webp",
        "/images/chandigarh/8a8c3b693e59b5.webp"
      ]
    },
    // 15. iMesh lab - Zirakpur
    {
      id: 12,
      name: "iMesh lab",
      badge: null,
      rating: null,
      area: "Zirakpur",
      location: "NH 21, Chandigarh",
      price: "₹5,000",
      period: "/ Month",
      priceFormatted: "₹5,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/chandigarh/bfe270f347ed06.webp",
        "/images/chandigarh/20742e82da4cc8.webp",
        "/images/chandigarh/2bf96c74c1bc9c.webp",
        "/images/chandigarh/556cede889d695.webp",
        "/images/chandigarh/5c0b21e2e03299.webp",
        "/images/chandigarh/ba4e19622dde37.webp"
      ]
    }
  ],
  // Extra cards for the "Phase 7" filter
  "Phase 7": [],
  // Extra cards for the "Industrial Area Phase 1" filter
  "Industrial Area Phase 1": []
};

// ============================================================================
// Page 1 cards - top grid (right under the area filter buttons).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const similarChandigarhOfficeCards = [
  // 1. Spacejam Coworking Chandigarh - Industrial Area Phase 1
  {
    id: 1,
    name: "Spacejam Coworking Chandigarh",
    badge: null,
    rating: null,
    area: "Industrial Area Phase 1",
    location: "Industrial Area Phase 1, Chandigarh",
    price: "₹3,279",
    period: "/ Month",
    priceFormatted: "₹3,279 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/c337f9e3ff1045.webp",
      "/images/chandigarh/4f149a8fd0c57c.webp",
      "/images/chandigarh/1abaec6b2c934a.webp",
      "/images/chandigarh/9b446ac823c28e.webp",
      "/images/chandigarh/8e71bd338d5190.webp"
    ]
  },
  // 2. Magnet Cowork - Sector 34A
  {
    id: 2,
    name: "Magnet Cowork",
    badge: null,
    rating: null,
    area: "Sector 34A",
    location: "Sector 34A, Chandigarh",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/c56a53e8c2fd99.webp",
      "/images/chandigarh/9a75699d488c2d.webp",
      "/images/chandigarh/f5f8c86e57be2d.webp",
      "/images/chandigarh/791424e5447e2e.webp",
      "/images/chandigarh/d673a732a40413.webp",
      "/images/chandigarh/525d4b355ea18e.webp"
    ]
  },
  // 3. Next57 Coworking - Sector 34A
  {
    id: 3,
    name: "Next57 Coworking",
    badge: null,
    rating: null,
    area: "Sector 34A",
    location: "Sector 34A, Chandigarh",
    price: "₹1,899",
    period: "/ Month",
    priceFormatted: "₹1,899 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/25f0cc55065a0b.webp",
      "/images/chandigarh/458128badd478e.webp",
      "/images/chandigarh/6a823f385739f2.webp",
      "/images/chandigarh/eeb7cf6fbd2fd5.webp",
      "/images/chandigarh/9b952cb971df37.webp",
      "/images/chandigarh/4c730f09482f41.webp"
    ]
  },
  // 4. Work Yard - Sahibzada Ajit Singh Nagar
  {
    id: 4,
    name: "Work Yard",
    badge: null,
    rating: null,
    area: "Sahibzada Ajit Singh Nagar",
    location: "Sahibzada Ajit Singh Nagar, Chandigarh",
    price: "₹5,999",
    period: "/ Month",
    priceFormatted: "₹5,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/7daab0b3af5375.webp",
      "/images/chandigarh/771418329fad4e.webp",
      "/images/chandigarh/08a66ddaa9c46e.webp",
      "/images/chandigarh/c082e5fe618152.webp",
      "/images/chandigarh/6b19b1c5fa840d.webp",
      "/images/chandigarh/3d8dc2aae82bf7.webp"
    ]
  },
  // 5. MySoho - Madhya Marg
  {
    id: 5,
    name: "MySoho",
    badge: null,
    rating: null,
    area: "Madhya Marg",
    location: "Madhya Marg, Chandigarh",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/61d9db95a4b48c.webp",
      "/images/chandigarh/1f75d7b453d0f0.webp",
      "/images/chandigarh/0d09a5c95a5383.webp",
      "/images/chandigarh/a65b7f03e30cca.webp",
      "/images/chandigarh/08f6904c36f7de.webp"
    ]
  },
  // 6. Qowork - Madhya Marg
  {
    id: 6,
    name: "Qowork",
    badge: null,
    rating: null,
    area: "Madhya Marg",
    location: "Madhya Marg, Chandigarh",
    price: "₹7,999",
    period: "/ Month",
    priceFormatted: "₹7,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/88d86f853c215a.webp",
      "/images/chandigarh/40b4384e79e6d8.webp",
      "/images/chandigarh/e8730411392f9b.webp",
      "/images/chandigarh/760ab3ec7a0dd9.webp",
      "/images/chandigarh/a7c017af9e1c80.webp"
    ]
  },
  // 7. Roadies Koffeehouz - Madhya Marg
  {
    id: 7,
    name: "Roadies Koffeehouz",
    badge: null,
    rating: null,
    area: "Madhya Marg",
    location: "Madhya Marg, Chandigarh",
    price: "₹2,999",
    period: "/ Month",
    priceFormatted: "₹2,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/3d087bc01706f6.webp",
      "/images/chandigarh/29354be3028798.webp",
      "/images/chandigarh/78109af7e10ef9.webp",
      "/images/chandigarh/79f2a00996ab69.webp",
      "/images/chandigarh/4b8cbb1c45f8c7.webp"
    ]
  },
  // 8. SpaceJam - Sector 34A
  {
    id: 8,
    name: "SpaceJam",
    badge: null,
    rating: null,
    area: "Sector 34A",
    location: "Sector 34A, Chandigarh",
    price: "₹3,279",
    period: "/ Month",
    priceFormatted: "₹3,279 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/1ed3267b6603af.webp",
      "/images/chandigarh/3162ffc7796cfb.webp",
      "/images/chandigarh/32d4cbf76c8bc9.webp",
      "/images/chandigarh/8499d4e80f6c00.webp",
      "/images/chandigarh/1ad6924023d40d.webp",
      "/images/chandigarh/ff69a2d88be6d4.webp"
    ]
  },
  // 9. Workaholics workzone - Sector 34A
  {
    id: 9,
    name: "Workaholics workzone",
    badge: null,
    rating: null,
    area: "Sector 34A",
    location: "Sector 34A, Chandigarh",
    price: "₹5,189",
    period: "/ Month",
    priceFormatted: "₹5,189 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/chandigarh/8f3b447d5ccd8c.webp",
      "/images/chandigarh/9d613936e2eab1.webp",
      "/images/chandigarh/3dfdedb03f57a5.webp",
      "/images/chandigarh/974afc5c1f06fd.webp",
      "/images/chandigarh/531919d1785c8f.webp",
      "/images/chandigarh/0c0a7339ff36ab.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - top grid (right under the area filter buttons).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const allChandigarhOfficeCards = [
  ...chandigarhOfficeCards,
  ...moreChandigarhOfficeCards,
  ...finalChandigarhOfficeCards,
  ...featuredChandigarhOfficeCards,
  ...pageTwoChandigarhOfficeCards,
  ...pageTwoMoreChandigarhOfficeCards,
  ...pageTwoFinalChandigarhOfficeCards,
  ...pageTwoFeaturedChandigarhOfficeCards,
  ...pageThreeChandigarhOfficeCards,
  ...pageThreeMoreChandigarhOfficeCards,
  ...pageThreeFinalChandigarhOfficeCards,
  ...pageThreeFeaturedChandigarhOfficeCards,
  ...pageFourChandigarhOfficeCards,
  ...similarChandigarhOfficeCards,
  ...Object.values(areaExtraOfficeCards).flat()
];

/**
 * Find a Chandigarh card from its URL slug (or numeric id). Returns the card or null.
 */
export const getChandigarhOfficeCardById = (id) => findOfficeBySlug(allChandigarhOfficeCards, id, "chandigarh");
/**
 * Build the URL slug / path of a Chandigarh card (e.g. "/name-area-chandigarh").
 */
export const getChandigarhOfficeSlug = (space) => officePath(allChandigarhOfficeCards, space, "chandigarh");

// ============================================================================
// "Explore Top Coworking Locations" tiles at the bottom of the page (area name, title, photo). Clicking a tile filters by that area.
// ============================================================================
export const topChandigarhCoworkingLocations = [
  // 1. Mohali
  {
    id: "loc-mohali",
    name: "Mohali",
    title: "Coworking Space in Mohali",
    image: "/images/chandigarh/eb23c8ff09fae8.webp",
    ctaText: "Explore Spaces"
  },
  // 2. Zirakpur
  {
    id: "loc-zirakpur",
    name: "Zirakpur",
    title: "Coworking Space in Zirakpur",
    image: "/images/chandigarh/bfe270f347ed06.webp",
    ctaText: "Explore Spaces"
  },
  // 3. Madhya Marg
  {
    id: "loc-madhya-marg",
    name: "Madhya Marg",
    title: "Coworking Space in Madhya Marg",
    image: "/images/chandigarh/61d9db95a4b48c.webp",
    ctaText: "Explore Spaces"
  },
  // 4. Sahibzada Ajit Singh Nagar
  {
    id: "loc-sahibzada-ajit-singh-nagar",
    name: "Sahibzada Ajit Singh Nagar",
    title: "Coworking Space in Sahibzada Ajit Singh Nagar",
    image: "/images/chandigarh/7daab0b3af5375.webp",
    ctaText: "Explore Spaces"
  },
  // 5. Sector 34A
  {
    id: "loc-sector-34a",
    name: "Sector 34A",
    title: "Coworking Space in Sector 34A",
    image: "/images/chandigarh/c56a53e8c2fd99.webp",
    ctaText: "Explore Spaces"
  },
  // 6. Phase 8B
  {
    id: "loc-phase-8b",
    name: "Phase 8B",
    title: "Coworking Space in Phase 8B",
    image: "/images/chandigarh/1f658d03c3646b.webp",
    ctaText: "Explore Spaces"
  },
  // 7. Phase 7
  {
    id: "loc-phase-7",
    name: "Phase 7",
    title: "Coworking Space in Phase 7",
    image: "/images/chandigarh/013d991ca099d7.webp",
    ctaText: "Explore Spaces"
  },
  // 8. Industrial Area Phase 1
  {
    id: "loc-industrial-area-phase-1",
    name: "Industrial Area Phase 1",
    title: "Coworking Space in Industrial Area Phase 1",
    image: "/images/chandigarh/c337f9e3ff1045.webp",
    ctaText: "Explore Spaces"
  }
];
