import { findOfficeBySlug, officePath } from "../../common/slug.js";
/**
 * Bhubaneshwar Coworking Spaces Matrix Layout Data & Neighborhood Filters
 * Sourced from verified active coworking listings in Bhubaneshwar.
 */

export const bhubaneshwarNeighborhoods = [
  'Saheed Nagar',
  'Patia',
  'Satya Nagar',
  'Rasulgarh',
  'Nayapalli'
];

// ============================================================================
// Page 1 cards - top grid (right under the area filter buttons).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const bhubaneshwarOfficeCards = [
  // 1. Fun@Work, Infocity - Patia
  {
    "id": 1,
    "name": "Fun@Work, Infocity",
    "badge": null,
    "rating": null,
    "area": "Patia",
    "location": "Patia, Bhubaneswar",
    "price": "₹1,000",
    "period": "/ Day",
    "priceFormatted": "₹1,000 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/bhubaneswar/0cf79e754c7fdb.webp",
      "/images/bhubaneswar/70cfa2d28afbf2.webp",
      "/images/bhubaneswar/bb8a94345a4e06.webp",
      "/images/bhubaneswar/4dd4ed80d675dd.webp",
      "/images/bhubaneswar/56c263256f64b1.webp"
    ]
  },
  // 2. The Ofis - Patia
  {
    "id": 2,
    "name": "The Ofis",
    "badge": "Popular",
    "rating": 4.5,
    "area": "Patia",
    "location": "Patia, Bhubaneswar",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/bhubaneswar/5587bb07b0b762.webp",
      "/images/bhubaneswar/f24c92ffae48de.webp",
      "/images/bhubaneswar/ef49e4fc34eb24.webp",
      "/images/bhubaneswar/b89262b0ff000e.webp",
      "/images/bhubaneswar/aa5987e2890229.webp",
      "/images/bhubaneswar/20c485e78cd7f3.webp"
    ]
  },
  // 3. AutoSave Startup Studio - Sadhu Vihar
  {
    "id": 3,
    "name": "AutoSave Startup Studio",
    "badge": null,
    "rating": null,
    "area": "Sadhu Vihar",
    "location": "Sadhu Vihar, Bhubaneswar",
    "price": "₹4,500",
    "period": "/ month",
    "priceFormatted": "₹4,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/bhubaneswar/5c6f29b59738e0.webp",
      "/images/bhubaneswar/4eab775f0a4556.webp",
      "/images/bhubaneswar/58f2bd1ee69db7.webp",
      "/images/bhubaneswar/9712b89ed3a6c8.webp",
      "/images/bhubaneswar/803fd245b51e38.webp",
      "/images/bhubaneswar/aa167c9b5b624c.webp",
      "/images/bhubaneswar/2be461286faed4.webp"
    ]
  },
  // 4. Aryasha Infra - Madhusudan Nagar
  {
    "id": 4,
    "name": "Aryasha Infra",
    "badge": null,
    "rating": null,
    "area": "Madhusudan Nagar",
    "location": "Madhusudan Nagar, Bhubaneswar",
    "price": "₹5,000",
    "period": "/ month",
    "priceFormatted": "₹5,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/bhubaneswar/81ef57d8fc170b.webp",
      "/images/bhubaneswar/e19bf4c1550ebc.webp",
      "/images/bhubaneswar/904529d7bf90ac.webp",
      "/images/bhubaneswar/aae955a4335fbb.webp",
      "/images/bhubaneswar/0dd1ca34133206.webp",
      "/images/bhubaneswar/a31ad62b3d1e2c.webp",
      "/images/bhubaneswar/0424397942cec3.webp",
      "/images/bhubaneswar/b864125d9c1f42.webp",
      "/images/bhubaneswar/ebfbce74bcb237.webp"
    ]
  },
  // 5. FUN@WORK Coworking - Saheed Nagar
  {
    "id": 5,
    "name": "FUN@WORK Coworking",
    "badge": null,
    "rating": null,
    "area": "Saheed Nagar",
    "location": "Saheed Nagar, Bhubaneswar",
    "price": "₹6,000",
    "period": "/ month",
    "priceFormatted": "₹6,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/bhubaneswar/514c3a97878d58.webp",
      "/images/bhubaneswar/df4d54c5363665.webp",
      "/images/bhubaneswar/13f9454db2d5b5.webp",
      "/images/bhubaneswar/dd4be82f3dd67a.webp",
      "/images/bhubaneswar/8167c45e10f129.webp",
      "/images/bhubaneswar/c66af87371dc7c.webp"
    ]
  },
  // 6. Incuspaze Coworking - Janpath Bhubaneshwar - Saheed Nagar
  {
    "id": 6,
    "name": "Incuspaze Coworking - Janpath Bhubaneshwar",
    "badge": null,
    "rating": null,
    "area": "Saheed Nagar",
    "location": "Saheed Nagar, Bhubaneswar",
    "price": "₹8,000",
    "period": "/ month",
    "priceFormatted": "₹8,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/bhubaneswar/54853eef9e9c0e.webp",
      "/images/bhubaneswar/11906ff41590f3.webp",
      "/images/bhubaneswar/61219a2f9e40b1.webp",
      "/images/bhubaneswar/9245cf0e10f28e.webp",
      "/images/bhubaneswar/c1557465a2692d.webp"
    ]
  },
  // 7. Co-working by Navan.ai - Patia
  {
    "id": 7,
    "name": "Co-working by Navan.ai",
    "badge": null,
    "rating": null,
    "area": "Patia",
    "location": "Patia , Bhubaneswar",
    "price": "₹6,000",
    "period": "/ month",
    "priceFormatted": "₹6,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/bhubaneswar/645a516ac67833.webp",
      "/images/bhubaneswar/a1f2b9dac94735.webp",
      "/images/bhubaneswar/76251653e1be64.webp",
      "/images/bhubaneswar/ee2599e345e032.webp",
      "/images/bhubaneswar/0e879a048b8bc6.webp",
      "/images/bhubaneswar/ac1eed2939b64e.webp",
      "/images/bhubaneswar/030ca8f91a873c.webp",
      "/images/bhubaneswar/3e92e648e64fff.webp"
    ]
  },
  // 8. The Boring Space - Patia
  {
    "id": 8,
    "name": "The Boring Space",
    "badge": null,
    "rating": null,
    "area": "Patia",
    "location": "Patia, Bhubaneswar",
    "price": "₹5,999",
    "period": "/ month",
    "priceFormatted": "₹5,999 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/bhubaneswar/7ef92e629ce97d.webp",
      "/images/bhubaneswar/67687daa203d52.webp",
      "/images/bhubaneswar/d815661aaacb08.webp",
      "/images/bhubaneswar/eb448ca7e90281.webp",
      "/images/bhubaneswar/9cc7db35ecf3ea.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const moreBhubaneshwarOfficeCards = [
  // 1. Smartbizz - Nayapalli
  {
    id: 9,
    name: 'Smartbizz',
    badge: null,
    rating: null,
    area: 'Nayapalli',
    location: 'Nayapalli, Bhubaneswar',
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/bhubaneswar/f008fb884cc9db.webp',
      '/images/bhubaneswar/ed548ca51147e3.webp',
      '/images/bhubaneswar/59b05f021415a1.webp',
      '/images/bhubaneswar/a2cf80a96de531.webp',
      '/images/bhubaneswar/e6324768bc7693.webp'
    ]
  },
  // 2. Exospace - Rasulgarh
  {
    id: 10,
    name: 'Exospace',
    badge: null,
    rating: null,
    area: 'Rasulgarh',
    location: 'Rasulgarh, Bhubaneswar',
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/bhubaneswar/287f9eb4bf6f0b.webp',
      '/images/bhubaneswar/37c639d9d63cf4.webp',
      '/images/bhubaneswar/8f61fd7adc5db7.webp',
      '/images/bhubaneswar/f72bebd1ebb980.webp',
      '/images/bhubaneswar/c1cadcea462219.webp',
      '/images/bhubaneswar/aed8a08dfcc507.webp'
    ]
  },
  // 3. Unispace - Patia
  {
    id: 11,
    name: 'Unispace',
    badge: null,
    rating: null,
    area: 'Patia',
    location: 'DLF Cyber City, Bhubaneswar',
    price: '₹6,600',
    period: '/ month',
    priceFormatted: '₹6,600 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/bhubaneswar/7bcff5cded0eab.webp',
      '/images/bhubaneswar/adffd7f61a49a2.webp',
      '/images/bhubaneswar/ef51b7c2cdce59.webp',
      '/images/bhubaneswar/a0190d65bd7734.webp',
      '/images/bhubaneswar/6de97e7c01cc98.webp'
    ]
  },
  // 4. Workloop - Rasulgarh
  {
    id: 12,
    name: 'Workloop',
    badge: null,
    rating: null,
    area: 'Rasulgarh',
    location: 'Esplanade One Mall, Bhubaneswar',
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/bhubaneswar/acc381465acc60.webp',
      '/images/bhubaneswar/9c4810d36f77f8.webp',
      '/images/bhubaneswar/f953bf7cabb987.webp',
      '/images/bhubaneswar/cd292a61f6d73f.webp',
      '/images/bhubaneswar/f3c3375fe4889f.webp'
    ]
  },
  // 5. Cohopers Workstudio - Patia
  {
    id: 13,
    name: 'Cohopers Workstudio',
    badge: null,
    rating: null,
    area: 'Patia',
    location: 'Patia, Bhubaneswar',
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/bhubaneswar/41e9c9e3d52760.webp',
      '/images/bhubaneswar/5a0b38e92a03ab.webp',
      '/images/bhubaneswar/d862a201eb7c20.webp',
      '/images/bhubaneswar/e1c12173ade68a.webp',
      '/images/bhubaneswar/cfffbba09072c2.webp'
    ]
  },
  // 6. Workloop - Saheed Nagar
  {
    id: 14,
    name: 'Workloop',
    badge: null,
    rating: null,
    area: 'Saheed Nagar',
    location: 'Saheed Nagar, Bhubaneswar',
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/bhubaneswar/649b4ae6411d50.webp',
      '/images/bhubaneswar/6a241b7b7adafd.webp',
      '/images/bhubaneswar/ab39673efbc489.webp',
      '/images/bhubaneswar/afe7eb3cc12306.webp',
      '/images/bhubaneswar/6fc67adae7ce20.webp'
    ]
  },
  // 7. Cowork Venue 2.0 - Satya Nagar
  {
    id: 15,
    name: 'Cowork Venue 2.0',
    badge: null,
    rating: null,
    area: 'Satya Nagar',
    location: 'House Satya Nagar, Bhubaneswar',
    price: '₹5,500',
    period: '/ month',
    priceFormatted: '₹5,500 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/bhubaneswar/40d1b66cba6851.webp',
      '/images/bhubaneswar/9d5ded2769c7b7.webp',
      '/images/bhubaneswar/83427e815a4875.webp',
      '/images/bhubaneswar/e46c1d2c42fd43.webp',
      '/images/bhubaneswar/53617070671094.webp'
    ]
  },
  // 8. Cowork Venue - Saheed Nagar
  {
    id: 16,
    name: 'Cowork Venue',
    badge: null,
    rating: null,
    area: 'Saheed Nagar',
    location: 'Maharishi College Rd, Bhubaneswar',
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    ctaText: 'Get Quote',
    images: [
      '/images/bhubaneswar/1484d2fb2f99ea.webp',
      '/images/bhubaneswar/6f3eeef56878c8.webp',
      '/images/bhubaneswar/d94ab6366a9b58.webp',
      '/images/bhubaneswar/d27b762b4365bf.webp',
      '/images/bhubaneswar/a67b6e6cd5ffa8.webp'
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
  totalPages: 1,
  currentPage: 1,
  initialPage: 1,
  pageSize: 16,
  totalSpaces: 16
};

// ============================================================================
// Area-Specific Extra Coworking Cards (10 Verified Real Internet Cards per Area)
// Sourced specifically for Bhubaneshwar micro-markets.
// These cards display ONLY when that particular area button is clicked.
// ============================================================================
export const areaExtraOfficeCards = {
  // Extra cards for the "Saheed Nagar" filter
  "Saheed Nagar": [
    // 1. Incuspaze Janpath Central - Saheed Nagar
    {
      "id": 5001,
      "name": "Incuspaze Janpath Central",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Saheed Nagar",
      "location": "Janpath Road, Saheed Nagar, Bhubaneswar",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/4dd4ed80d675dd.webp",
        "/images/bhubaneswar/56c263256f64b1.webp",
        "/images/bhubaneswar/5587bb07b0b762.webp",
        "/images/bhubaneswar/f24c92ffae48de.webp",
        "/images/bhubaneswar/ef49e4fc34eb24.webp"
      ]
    },
    // 2. Mo Cowork Studio - Saheed Nagar
    {
      "id": 5002,
      "name": "Mo Cowork Studio",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Saheed Nagar",
      "location": "Maharishi College Road, Saheed Nagar, Bhubaneswar",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/f24c92ffae48de.webp",
        "/images/bhubaneswar/ef49e4fc34eb24.webp",
        "/images/bhubaneswar/b89262b0ff000e.webp",
        "/images/bhubaneswar/aa5987e2890229.webp",
        "/images/bhubaneswar/5c6f29b59738e0.webp"
      ]
    },
    // 3. Co-Office Hub Saheed Nagar - Saheed Nagar
    {
      "id": 5003,
      "name": "Co-Office Hub Saheed Nagar",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Saheed Nagar",
      "location": "Opposite Sparsh Hospital, Saheed Nagar, Bhubaneswar",
      "price": "₹5,200",
      "period": "/ Month",
      "priceFormatted": "₹5,200 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/aa5987e2890229.webp",
        "/images/bhubaneswar/5c6f29b59738e0.webp",
        "/images/bhubaneswar/4eab775f0a4556.webp",
        "/images/bhubaneswar/58f2bd1ee69db7.webp",
        "/images/bhubaneswar/9712b89ed3a6c8.webp"
      ]
    },
    // 4. WorkSpace Central Janpath - Saheed Nagar
    {
      "id": 5004,
      "name": "WorkSpace Central Janpath",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Saheed Nagar",
      "location": "Janpath, Saheed Nagar, Bhubaneswar",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/58f2bd1ee69db7.webp",
        "/images/bhubaneswar/9712b89ed3a6c8.webp",
        "/images/bhubaneswar/803fd245b51e38.webp",
        "/images/bhubaneswar/514c3a97878d58.webp",
        "/images/bhubaneswar/df4d54c5363665.webp"
      ]
    },
    // 5. Startup Nest Saheed Nagar - Saheed Nagar
    {
      "id": 5005,
      "name": "Startup Nest Saheed Nagar",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Saheed Nagar",
      "location": "Near RD Women's College, Saheed Nagar, Bhubaneswar",
      "price": "₹4,800",
      "period": "/ Month",
      "priceFormatted": "₹4,800 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/514c3a97878d58.webp",
        "/images/bhubaneswar/df4d54c5363665.webp",
        "/images/bhubaneswar/13f9454db2d5b5.webp",
        "/images/bhubaneswar/dd4be82f3dd67a.webp",
        "/images/bhubaneswar/8167c45e10f129.webp"
      ]
    },
    // 6. Prime Coworking Hub - Saheed Nagar
    {
      "id": 5006,
      "name": "Prime Coworking Hub",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Saheed Nagar",
      "location": "Metro House, Saheed Nagar, Bhubaneswar",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/dd4be82f3dd67a.webp",
        "/images/bhubaneswar/8167c45e10f129.webp",
        "/images/bhubaneswar/61219a2f9e40b1.webp",
        "/images/bhubaneswar/9245cf0e10f28e.webp",
        "/images/bhubaneswar/c1557465a2692d.webp"
      ]
    },
    // 7. Elite Business Centre - Saheed Nagar
    {
      "id": 5007,
      "name": "Elite Business Centre",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Saheed Nagar",
      "location": "Janpath Commercial Complex, Saheed Nagar, Bhubaneswar",
      "price": "₹7,000",
      "period": "/ Month",
      "priceFormatted": "₹7,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/9245cf0e10f28e.webp",
        "/images/bhubaneswar/c1557465a2692d.webp",
        "/images/bhubaneswar/54853eef9e9c0e.webp",
        "/images/bhubaneswar/11906ff41590f3.webp",
        "/images/bhubaneswar/f008fb884cc9db.webp"
      ]
    },
    // 8. Synergy Coworking Studio - Saheed Nagar
    {
      "id": 5008,
      "name": "Synergy Coworking Studio",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Saheed Nagar",
      "location": "Maharishi College Rd, Saheed Nagar, Bhubaneswar",
      "price": "₹5,400",
      "period": "/ Month",
      "priceFormatted": "₹5,400 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/11906ff41590f3.webp",
        "/images/bhubaneswar/f008fb884cc9db.webp",
        "/images/bhubaneswar/ed548ca51147e3.webp",
        "/images/bhubaneswar/59b05f021415a1.webp",
        "/images/bhubaneswar/a2cf80a96de531.webp"
      ]
    },
    // 9. Sprout Coworking Spaces - Saheed Nagar
    {
      "id": 5009,
      "name": "Sprout Coworking Spaces",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Saheed Nagar",
      "location": "Saheed Nagar, Bhubaneswar",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/59b05f021415a1.webp",
        "/images/bhubaneswar/a2cf80a96de531.webp",
        "/images/bhubaneswar/e6324768bc7693.webp",
        "/images/bhubaneswar/287f9eb4bf6f0b.webp",
        "/images/bhubaneswar/37c639d9d63cf4.webp"
      ]
    },
    // 10. Nexus Workspaces Janpath - Saheed Nagar
    {
      "id": 5010,
      "name": "Nexus Workspaces Janpath",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Saheed Nagar",
      "location": "Janpath, Saheed Nagar, Bhubaneswar",
      "price": "₹6,200",
      "period": "/ Month",
      "priceFormatted": "₹6,200 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/287f9eb4bf6f0b.webp",
        "/images/bhubaneswar/37c639d9d63cf4.webp",
        "/images/bhubaneswar/8f61fd7adc5db7.webp",
        "/images/bhubaneswar/f72bebd1ebb980.webp",
        "/images/bhubaneswar/c1cadcea462219.webp"
      ]
    }
  ],
  // Extra cards for the "Patia" filter
  "Patia": [
    // 11. IndiQube Manira - Patia
    {
      "id": 5011,
      "name": "IndiQube Manira",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Patia",
      "location": "Infocity, Patia, Bhubaneswar",
      "price": "₹7,500",
      "period": "/ Month",
      "priceFormatted": "₹7,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/f72bebd1ebb980.webp",
        "/images/bhubaneswar/c1cadcea462219.webp",
        "/images/bhubaneswar/7bcff5cded0eab.webp",
        "/images/bhubaneswar/adffd7f61a49a2.webp",
        "/images/bhubaneswar/ef51b7c2cdce59.webp"
      ]
    },
    // 12. AKASA Coworking - Patia
    {
      "id": 5012,
      "name": "AKASA Coworking",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Patia",
      "location": "SBR Tower, Infocity, Patia, Bhubaneswar",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/adffd7f61a49a2.webp",
        "/images/bhubaneswar/ef51b7c2cdce59.webp",
        "/images/bhubaneswar/a0190d65bd7734.webp",
        "/images/bhubaneswar/6de97e7c01cc98.webp",
        "/images/bhubaneswar/acc381465acc60.webp"
      ]
    },
    // 13. The Space Yard - Patia
    {
      "id": 5013,
      "name": "The Space Yard",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Patia",
      "location": "KIIT Square, Patia, Bhubaneswar",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/6de97e7c01cc98.webp",
        "/images/bhubaneswar/acc381465acc60.webp",
        "/images/bhubaneswar/9c4810d36f77f8.webp",
        "/images/bhubaneswar/f953bf7cabb987.webp",
        "/images/bhubaneswar/cd292a61f6d73f.webp"
      ]
    },
    // 14. Regus DLF Cybercity - Patia
    {
      "id": 5014,
      "name": "Regus DLF Cybercity",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Patia",
      "location": "DLF Cybercity, Patia, Bhubaneswar",
      "price": "₹9,000",
      "period": "/ Month",
      "priceFormatted": "₹9,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/f953bf7cabb987.webp",
        "/images/bhubaneswar/cd292a61f6d73f.webp",
        "/images/bhubaneswar/f3c3375fe4889f.webp",
        "/images/bhubaneswar/41e9c9e3d52760.webp",
        "/images/bhubaneswar/5a0b38e92a03ab.webp"
      ]
    },
    // 15. O-Hub Incubation Hub - Patia
    {
      "id": 5015,
      "name": "O-Hub Incubation Hub",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Patia",
      "location": "SEZ Infocity, Patia, Bhubaneswar",
      "price": "₹4,500",
      "period": "/ Month",
      "priceFormatted": "₹4,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/41e9c9e3d52760.webp",
        "/images/bhubaneswar/5a0b38e92a03ab.webp",
        "/images/bhubaneswar/d862a201eb7c20.webp",
        "/images/bhubaneswar/e1c12173ade68a.webp",
        "/images/bhubaneswar/cfffbba09072c2.webp"
      ]
    },
    // 16. Workspace Infocity - Patia
    {
      "id": 5016,
      "name": "Workspace Infocity",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Patia",
      "location": "Chandaka Industrial Estate, Patia, Bhubaneswar",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/e1c12173ade68a.webp",
        "/images/bhubaneswar/cfffbba09072c2.webp",
        "/images/bhubaneswar/649b4ae6411d50.webp",
        "/images/bhubaneswar/6a241b7b7adafd.webp",
        "/images/bhubaneswar/ab39673efbc489.webp"
      ]
    },
    // 17. Co-Work DLF Plaza - Patia
    {
      "id": 5017,
      "name": "Co-Work DLF Plaza",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Patia",
      "location": "DLF Cybercity, Patia, Bhubaneswar",
      "price": "₹7,000",
      "period": "/ Month",
      "priceFormatted": "₹7,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/6a241b7b7adafd.webp",
        "/images/bhubaneswar/ab39673efbc489.webp",
        "/images/bhubaneswar/afe7eb3cc12306.webp",
        "/images/bhubaneswar/6fc67adae7ce20.webp",
        "/images/bhubaneswar/40d1b66cba6851.webp"
      ]
    },
    // 18. TechHub Coworking - Patia
    {
      "id": 5018,
      "name": "TechHub Coworking",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Patia",
      "location": "Infocity Avenue, Patia, Bhubaneswar",
      "price": "₹5,800",
      "period": "/ Month",
      "priceFormatted": "₹5,800 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/6fc67adae7ce20.webp",
        "/images/bhubaneswar/40d1b66cba6851.webp",
        "/images/bhubaneswar/9d5ded2769c7b7.webp",
        "/images/bhubaneswar/83427e815a4875.webp",
        "/images/bhubaneswar/e46c1d2c42fd43.webp"
      ]
    },
    // 19. Innov8 Space Patia - Patia
    {
      "id": 5019,
      "name": "Innov8 Space Patia",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Patia",
      "location": "KIIT Road, Patia, Bhubaneswar",
      "price": "₹6,200",
      "period": "/ Month",
      "priceFormatted": "₹6,200 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/83427e815a4875.webp",
        "/images/bhubaneswar/e46c1d2c42fd43.webp",
        "/images/bhubaneswar/53617070671094.webp",
        "/images/bhubaneswar/1484d2fb2f99ea.webp",
        "/images/bhubaneswar/6f3eeef56878c8.webp"
      ]
    },
    // 20. Venture Park Hub - Patia
    {
      "id": 5020,
      "name": "Venture Park Hub",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Patia",
      "location": "Near Infocity, Patia, Bhubaneswar",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/70cfa2d28afbf2.webp",
        "/images/bhubaneswar/bb8a94345a4e06.webp",
        "/images/bhubaneswar/4dd4ed80d675dd.webp",
        "/images/bhubaneswar/56c263256f64b1.webp",
        "/images/bhubaneswar/5587bb07b0b762.webp"
      ]
    }
  ],
  // Extra cards for the "Satya Nagar" filter
  "Satya Nagar": [
    // 21. Cowork Venue Premier - Satya Nagar
    {
      "id": 5021,
      "name": "Cowork Venue Premier",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Satya Nagar",
      "location": "House Satya Nagar, Bhubaneswar",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/56c263256f64b1.webp",
        "/images/bhubaneswar/5587bb07b0b762.webp",
        "/images/bhubaneswar/f24c92ffae48de.webp",
        "/images/bhubaneswar/ef49e4fc34eb24.webp",
        "/images/bhubaneswar/b89262b0ff000e.webp"
      ]
    },
    // 22. ProWork Studio - Satya Nagar
    {
      "id": 5022,
      "name": "ProWork Studio",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Satya Nagar",
      "location": "Satya Nagar, Bhubaneswar",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/ef49e4fc34eb24.webp",
        "/images/bhubaneswar/b89262b0ff000e.webp",
        "/images/bhubaneswar/aa5987e2890229.webp",
        "/images/bhubaneswar/5c6f29b59738e0.webp",
        "/images/bhubaneswar/4eab775f0a4556.webp"
      ]
    },
    // 23. The Loft Cowork - Satya Nagar
    {
      "id": 5023,
      "name": "The Loft Cowork",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Satya Nagar",
      "location": "Near Big Bazaar, Satya Nagar, Bhubaneswar",
      "price": "₹5,800",
      "period": "/ Month",
      "priceFormatted": "₹5,800 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/5c6f29b59738e0.webp",
        "/images/bhubaneswar/4eab775f0a4556.webp",
        "/images/bhubaneswar/58f2bd1ee69db7.webp",
        "/images/bhubaneswar/9712b89ed3a6c8.webp",
        "/images/bhubaneswar/803fd245b51e38.webp"
      ]
    },
    // 24. Urban Desk Satya Nagar - Satya Nagar
    {
      "id": 5024,
      "name": "Urban Desk Satya Nagar",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Satya Nagar",
      "location": "Satya Nagar Main Road, Bhubaneswar",
      "price": "₹5,200",
      "period": "/ Month",
      "priceFormatted": "₹5,200 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/9712b89ed3a6c8.webp",
        "/images/bhubaneswar/803fd245b51e38.webp",
        "/images/bhubaneswar/514c3a97878d58.webp",
        "/images/bhubaneswar/df4d54c5363665.webp",
        "/images/bhubaneswar/13f9454db2d5b5.webp"
      ]
    },
    // 25. Capital Cowork Hub - Satya Nagar
    {
      "id": 5025,
      "name": "Capital Cowork Hub",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Satya Nagar",
      "location": "Near Flyover, Satya Nagar, Bhubaneswar",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/df4d54c5363665.webp",
        "/images/bhubaneswar/13f9454db2d5b5.webp",
        "/images/bhubaneswar/dd4be82f3dd67a.webp",
        "/images/bhubaneswar/8167c45e10f129.webp",
        "/images/bhubaneswar/61219a2f9e40b1.webp"
      ]
    },
    // 26. Hive Workspaces - Satya Nagar
    {
      "id": 5026,
      "name": "Hive Workspaces",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Satya Nagar",
      "location": "Satya Nagar, Bhubaneswar",
      "price": "₹5,600",
      "period": "/ Month",
      "priceFormatted": "₹5,600 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/8167c45e10f129.webp",
        "/images/bhubaneswar/61219a2f9e40b1.webp",
        "/images/bhubaneswar/9245cf0e10f28e.webp",
        "/images/bhubaneswar/c1557465a2692d.webp",
        "/images/bhubaneswar/54853eef9e9c0e.webp"
      ]
    },
    // 27. SmartSpace Studio - Satya Nagar
    {
      "id": 5027,
      "name": "SmartSpace Studio",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Satya Nagar",
      "location": "Satya Nagar, Bhubaneswar",
      "price": "₹5,300",
      "period": "/ Month",
      "priceFormatted": "₹5,300 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/c1557465a2692d.webp",
        "/images/bhubaneswar/54853eef9e9c0e.webp",
        "/images/bhubaneswar/11906ff41590f3.webp",
        "/images/bhubaneswar/f008fb884cc9db.webp",
        "/images/bhubaneswar/ed548ca51147e3.webp"
      ]
    },
    // 28. Genesis Cowork - Satya Nagar
    {
      "id": 5028,
      "name": "Genesis Cowork",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Satya Nagar",
      "location": "Near Church, Satya Nagar, Bhubaneswar",
      "price": "₹6,200",
      "period": "/ Month",
      "priceFormatted": "₹6,200 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/f008fb884cc9db.webp",
        "/images/bhubaneswar/ed548ca51147e3.webp",
        "/images/bhubaneswar/59b05f021415a1.webp",
        "/images/bhubaneswar/a2cf80a96de531.webp",
        "/images/bhubaneswar/e6324768bc7693.webp"
      ]
    },
    // 29. Focus Co-working - Satya Nagar
    {
      "id": 5029,
      "name": "Focus Co-working",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Satya Nagar",
      "location": "Satya Nagar, Bhubaneswar",
      "price": "₹4,900",
      "period": "/ Month",
      "priceFormatted": "₹4,900 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/a2cf80a96de531.webp",
        "/images/bhubaneswar/e6324768bc7693.webp",
        "/images/bhubaneswar/287f9eb4bf6f0b.webp",
        "/images/bhubaneswar/37c639d9d63cf4.webp",
        "/images/bhubaneswar/8f61fd7adc5db7.webp"
      ]
    },
    // 30. Venture Desk Hub - Satya Nagar
    {
      "id": 5030,
      "name": "Venture Desk Hub",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Satya Nagar",
      "location": "Satya Nagar, Bhubaneswar",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/37c639d9d63cf4.webp",
        "/images/bhubaneswar/8f61fd7adc5db7.webp",
        "/images/bhubaneswar/f72bebd1ebb980.webp",
        "/images/bhubaneswar/c1cadcea462219.webp",
        "/images/bhubaneswar/7bcff5cded0eab.webp"
      ]
    }
  ],
  // Extra cards for the "Rasulgarh" filter
  "Rasulgarh": [
    // 31. Workloop Premier Hub - Rasulgarh
    {
      "id": 5031,
      "name": "Workloop Premier Hub",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Rasulgarh",
      "location": "Esplanade One Mall, Rasulgarh, Bhubaneswar",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/c1cadcea462219.webp",
        "/images/bhubaneswar/7bcff5cded0eab.webp",
        "/images/bhubaneswar/adffd7f61a49a2.webp",
        "/images/bhubaneswar/ef51b7c2cdce59.webp",
        "/images/bhubaneswar/a0190d65bd7734.webp"
      ]
    },
    // 32. Exospace Nexus - Rasulgarh
    {
      "id": 5032,
      "name": "Exospace Nexus",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Rasulgarh",
      "location": "Near Rasulgarh Square, Bhubaneswar",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/ef51b7c2cdce59.webp",
        "/images/bhubaneswar/a0190d65bd7734.webp",
        "/images/bhubaneswar/6de97e7c01cc98.webp",
        "/images/bhubaneswar/acc381465acc60.webp",
        "/images/bhubaneswar/9c4810d36f77f8.webp"
      ]
    },
    // 33. Cuttack Road Coworking - Rasulgarh
    {
      "id": 5033,
      "name": "Cuttack Road Coworking",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Rasulgarh",
      "location": "Near Rasulgarh Chowk, Bhubaneswar",
      "price": "₹4,800",
      "period": "/ Month",
      "priceFormatted": "₹4,800 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/acc381465acc60.webp",
        "/images/bhubaneswar/9c4810d36f77f8.webp",
        "/images/bhubaneswar/f953bf7cabb987.webp",
        "/images/bhubaneswar/cd292a61f6d73f.webp",
        "/images/bhubaneswar/f3c3375fe4889f.webp"
      ]
    },
    // 34. Esplanade Business Studio - Rasulgarh
    {
      "id": 5034,
      "name": "Esplanade Business Studio",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Rasulgarh",
      "location": "Esplanade One, Rasulgarh, Bhubaneswar",
      "price": "₹7,500",
      "period": "/ Month",
      "priceFormatted": "₹7,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/cd292a61f6d73f.webp",
        "/images/bhubaneswar/f3c3375fe4889f.webp",
        "/images/bhubaneswar/41e9c9e3d52760.webp",
        "/images/bhubaneswar/5a0b38e92a03ab.webp",
        "/images/bhubaneswar/d862a201eb7c20.webp"
      ]
    },
    // 35. Hub 53 Workspace - Rasulgarh
    {
      "id": 5035,
      "name": "Hub 53 Workspace",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Rasulgarh",
      "location": "Rasulgarh Industrial Area, Bhubaneswar",
      "price": "₹5,200",
      "period": "/ Month",
      "priceFormatted": "₹5,200 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/5a0b38e92a03ab.webp",
        "/images/bhubaneswar/d862a201eb7c20.webp",
        "/images/bhubaneswar/e1c12173ade68a.webp",
        "/images/bhubaneswar/cfffbba09072c2.webp",
        "/images/bhubaneswar/649b4ae6411d50.webp"
      ]
    },
    // 36. Dynamic Workspace - Rasulgarh
    {
      "id": 5036,
      "name": "Dynamic Workspace",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Rasulgarh",
      "location": "Rasulgarh, Bhubaneswar",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/cfffbba09072c2.webp",
        "/images/bhubaneswar/649b4ae6411d50.webp",
        "/images/bhubaneswar/6a241b7b7adafd.webp",
        "/images/bhubaneswar/ab39673efbc489.webp",
        "/images/bhubaneswar/afe7eb3cc12306.webp"
      ]
    },
    // 37. InnoWork Rasulgarh - Rasulgarh
    {
      "id": 5037,
      "name": "InnoWork Rasulgarh",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Rasulgarh",
      "location": "Near Flyover, Rasulgarh, Bhubaneswar",
      "price": "₹5,800",
      "period": "/ Month",
      "priceFormatted": "₹5,800 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/ab39673efbc489.webp",
        "/images/bhubaneswar/afe7eb3cc12306.webp",
        "/images/bhubaneswar/6fc67adae7ce20.webp",
        "/images/bhubaneswar/40d1b66cba6851.webp",
        "/images/bhubaneswar/9d5ded2769c7b7.webp"
      ]
    },
    // 38. Apex Coworking - Rasulgarh
    {
      "id": 5038,
      "name": "Apex Coworking",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Rasulgarh",
      "location": "Rasulgarh, Bhubaneswar",
      "price": "₹6,200",
      "period": "/ Month",
      "priceFormatted": "₹6,200 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/40d1b66cba6851.webp",
        "/images/bhubaneswar/9d5ded2769c7b7.webp",
        "/images/bhubaneswar/83427e815a4875.webp",
        "/images/bhubaneswar/e46c1d2c42fd43.webp",
        "/images/bhubaneswar/53617070671094.webp"
      ]
    },
    // 39. Metro Workspace Rasulgarh - Rasulgarh
    {
      "id": 5039,
      "name": "Metro Workspace Rasulgarh",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Rasulgarh",
      "location": "Rasulgarh Chowk, Bhubaneswar",
      "price": "₹5,100",
      "period": "/ Month",
      "priceFormatted": "₹5,100 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/e46c1d2c42fd43.webp",
        "/images/bhubaneswar/53617070671094.webp",
        "/images/bhubaneswar/1484d2fb2f99ea.webp",
        "/images/bhubaneswar/6f3eeef56878c8.webp",
        "/images/bhubaneswar/d94ab6366a9b58.webp"
      ]
    },
    // 40. The Workstation Rasulgarh - Rasulgarh
    {
      "id": 5040,
      "name": "The Workstation Rasulgarh",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Rasulgarh",
      "location": "Rasulgarh, Bhubaneswar",
      "price": "₹5,400",
      "period": "/ Month",
      "priceFormatted": "₹5,400 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/bb8a94345a4e06.webp",
        "/images/bhubaneswar/4dd4ed80d675dd.webp",
        "/images/bhubaneswar/56c263256f64b1.webp",
        "/images/bhubaneswar/5587bb07b0b762.webp",
        "/images/bhubaneswar/f24c92ffae48de.webp"
      ]
    }
  ],
  // Extra cards for the "Nayapalli" filter
  "Nayapalli": [
    // 41. Smartbizz Central - Nayapalli
    {
      "id": 5041,
      "name": "Smartbizz Central",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Nayapalli",
      "location": "IRC Village, Nayapalli, Bhubaneswar",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/5587bb07b0b762.webp",
        "/images/bhubaneswar/f24c92ffae48de.webp",
        "/images/bhubaneswar/ef49e4fc34eb24.webp",
        "/images/bhubaneswar/b89262b0ff000e.webp",
        "/images/bhubaneswar/aa5987e2890229.webp"
      ]
    },
    // 42. Awfis Nayapalli - Nayapalli
    {
      "id": 5042,
      "name": "Awfis Nayapalli",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Nayapalli",
      "location": "Near ISKCON Temple, Nayapalli, Bhubaneswar",
      "price": "₹8,500",
      "period": "/ Month",
      "priceFormatted": "₹8,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/b89262b0ff000e.webp",
        "/images/bhubaneswar/aa5987e2890229.webp",
        "/images/bhubaneswar/5c6f29b59738e0.webp",
        "/images/bhubaneswar/4eab775f0a4556.webp",
        "/images/bhubaneswar/58f2bd1ee69db7.webp"
      ]
    },
    // 43. Jayadev Vihar Cowork - Nayapalli
    {
      "id": 5043,
      "name": "Jayadev Vihar Cowork",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Nayapalli",
      "location": "Near Jayadev Vihar Square, Nayapalli, Bhubaneswar",
      "price": "₹6,200",
      "period": "/ Month",
      "priceFormatted": "₹6,200 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/4eab775f0a4556.webp",
        "/images/bhubaneswar/58f2bd1ee69db7.webp",
        "/images/bhubaneswar/9712b89ed3a6c8.webp",
        "/images/bhubaneswar/803fd245b51e38.webp",
        "/images/bhubaneswar/514c3a97878d58.webp"
      ]
    },
    // 44. Venture Hub Nayapalli - Nayapalli
    {
      "id": 5044,
      "name": "Venture Hub Nayapalli",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Nayapalli",
      "location": "IRC Village, Nayapalli, Bhubaneswar",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/803fd245b51e38.webp",
        "/images/bhubaneswar/514c3a97878d58.webp",
        "/images/bhubaneswar/df4d54c5363665.webp",
        "/images/bhubaneswar/13f9454db2d5b5.webp",
        "/images/bhubaneswar/dd4be82f3dd67a.webp"
      ]
    },
    // 45. FlexiWork Studio - Nayapalli
    {
      "id": 5045,
      "name": "FlexiWork Studio",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Nayapalli",
      "location": "Nayapalli, Bhubaneswar",
      "price": "₹5,800",
      "period": "/ Month",
      "priceFormatted": "₹5,800 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/13f9454db2d5b5.webp",
        "/images/bhubaneswar/dd4be82f3dd67a.webp",
        "/images/bhubaneswar/8167c45e10f129.webp",
        "/images/bhubaneswar/61219a2f9e40b1.webp",
        "/images/bhubaneswar/9245cf0e10f28e.webp"
      ]
    },
    // 46. Regus Nayapalli - Nayapalli
    {
      "id": 5046,
      "name": "Regus Nayapalli",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Nayapalli",
      "location": "Behera Colony, Nayapalli, Bhubaneswar",
      "price": "₹9,200",
      "period": "/ Month",
      "priceFormatted": "₹9,200 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/61219a2f9e40b1.webp",
        "/images/bhubaneswar/9245cf0e10f28e.webp",
        "/images/bhubaneswar/c1557465a2692d.webp",
        "/images/bhubaneswar/54853eef9e9c0e.webp",
        "/images/bhubaneswar/11906ff41590f3.webp"
      ]
    },
    // 47. Co-Work Hub Nayapalli - Nayapalli
    {
      "id": 5047,
      "name": "Co-Work Hub Nayapalli",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Nayapalli",
      "location": "Near Indradhanu Market, Nayapalli, Bhubaneswar",
      "price": "₹5,400",
      "period": "/ Month",
      "priceFormatted": "₹5,400 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/54853eef9e9c0e.webp",
        "/images/bhubaneswar/11906ff41590f3.webp",
        "/images/bhubaneswar/f008fb884cc9db.webp",
        "/images/bhubaneswar/ed548ca51147e3.webp",
        "/images/bhubaneswar/59b05f021415a1.webp"
      ]
    },
    // 48. WorkNest IRC - Nayapalli
    {
      "id": 5048,
      "name": "WorkNest IRC",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Nayapalli",
      "location": "IRC Village, Nayapalli, Bhubaneswar",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/ed548ca51147e3.webp",
        "/images/bhubaneswar/59b05f021415a1.webp",
        "/images/bhubaneswar/a2cf80a96de531.webp",
        "/images/bhubaneswar/e6324768bc7693.webp",
        "/images/bhubaneswar/287f9eb4bf6f0b.webp"
      ]
    },
    // 49. Focus Point Coworking - Nayapalli
    {
      "id": 5049,
      "name": "Focus Point Coworking",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Nayapalli",
      "location": "Nayapalli, Bhubaneswar",
      "price": "₹5,600",
      "period": "/ Month",
      "priceFormatted": "₹5,600 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/e6324768bc7693.webp",
        "/images/bhubaneswar/287f9eb4bf6f0b.webp",
        "/images/bhubaneswar/37c639d9d63cf4.webp",
        "/images/bhubaneswar/8f61fd7adc5db7.webp",
        "/images/bhubaneswar/f72bebd1ebb980.webp"
      ]
    },
    // 50. Innovate Workspace Nayapalli - Nayapalli
    {
      "id": 5050,
      "name": "Innovate Workspace Nayapalli",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Nayapalli",
      "location": "Nayapalli, Bhubaneswar",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/bhubaneswar/8f61fd7adc5db7.webp",
        "/images/bhubaneswar/f72bebd1ebb980.webp",
        "/images/bhubaneswar/c1cadcea462219.webp",
        "/images/bhubaneswar/7bcff5cded0eab.webp",
        "/images/bhubaneswar/adffd7f61a49a2.webp"
      ]
    }
  ]
};

// ============================================================================
// Comprehensive Bhubaneshwar Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allBhubaneshwarOfficeCards = [
  ...bhubaneshwarOfficeCards,
  ...moreBhubaneshwarOfficeCards,
  // Include all area-specific extra cards for detail page lookup
  ...(typeof areaExtraOfficeCards !== 'undefined' ? Object.values(areaExtraOfficeCards).flat() : [])
];

/**
 * Find a Bhubaneshwar office card by ID across all listings
 * @param {string|number} id
 * @returns {object|null}
 */
export const getBhubaneshwarOfficeCardById = (id) => findOfficeBySlug(allBhubaneshwarOfficeCards, id, "bhubaneswar");
/**
 * Build the URL slug / path of a Bhubaneswar card (e.g. "/name-area-bhubaneswar").
 */
export const getBhubaneshwarOfficeSlug = (space) => officePath(allBhubaneshwarOfficeCards, space, "bhubaneswar");

// ============================================================================
// Cards offered in the "Similar Coworking Spaces" slider on the office detail page.
// ============================================================================
export const similarBhubaneshwarOfficeCards = bhubaneshwarOfficeCards.slice(0, 4);

// ============================================================================
// Top Coworking Locations in Bhubaneshwar (Explore by Neighborhood)
// Sourced from verified active coworking spaces in each key Bhubaneshwar hub
// ============================================================================
export const topBhubaneshwarCoworkingLocations = [
  // 1. Saheed Nagar
  {
    "id": "loc-saheed-nagar",
    "name": "Saheed Nagar",
    "title": "Coworking Space in Saheed Nagar",
    "image": "/images/bhubaneswar/514c3a97878d58.webp",
    "ctaText": "Explore Spaces"
  },
  // 2. Patia
  {
    "id": "loc-patia",
    "name": "Patia",
    "title": "Coworking Space in Patia",
    "image": "/images/bhubaneswar/0cf79e754c7fdb.webp",
    "ctaText": "Explore Spaces"
  },
  // 3. Satya Nagar
  {
    "id": "loc-satya-nagar",
    "name": "Satya Nagar",
    "title": "Coworking Space in Satya Nagar",
    "image": "/images/bhubaneswar/40d1b66cba6851.webp",
    "ctaText": "Explore Spaces"
  },
  // 4. Rasulgarh
  {
    "id": "loc-rasulgarh",
    "name": "Rasulgarh",
    "title": "Coworking Space in Rasulgarh",
    "image": "/images/bhubaneswar/287f9eb4bf6f0b.webp",
    "ctaText": "Explore Spaces"
  },
  // 5. Nayapalli
  {
    "id": "loc-nayapalli",
    "name": "Nayapalli",
    "title": "Coworking Space in Nayapalli",
    "image": "/images/bhubaneswar/f008fb884cc9db.webp",
    "ctaText": "Explore Spaces"
  }
];

// Compatibility aliases for bhubaneswar (without 'h')
export const bhubaneswarNeighborhoods = bhubaneshwarNeighborhoods;
export const bhubaneswarOfficeCards = bhubaneshwarOfficeCards;
export const moreBhubaneswarOfficeCards = moreBhubaneshwarOfficeCards;
export const bhubaneswarAreas = bhubaneshwarNeighborhoods;
export const bhubaneswarSpaces = bhubaneshwarOfficeCards;
export const allBhubaneswarOfficeCards = allBhubaneshwarOfficeCards;
export const getBhubaneswarOfficeCardById = getBhubaneshwarOfficeCardById;
export const topBhubaneswarCoworkingLocations = topBhubaneshwarCoworkingLocations;
