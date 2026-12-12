import { findOfficeBySlug, officePath } from "../../common/slug.js";
/**
 * Delhi Coworking Spaces Matrix Layout Data & Neighborhood Filters
 * Sourced from verified active coworking listings in Delhi.
 */

export const dehliNeighborhoods = [
  "Connaught Place",
  "Malviya Nagar",
  "Aerocity",
  "Mohan Cooperative",
  "Saket",
  "Okhla",
  "Netaji Subhash Place",
  "Nehru Place",
  "Janakpuri",
  "South Delhi",
  "Dwarka Delhi",
  "Rohini",
  "Rajouri Garden",
  "Vasant Kunj",
  "Laxmi Nagar",
  "Hauz Khas",
  "Green Park",
  "Pusa Road",
  "Jasola",
  "Karol Bagh",
  "Defence Colony",
  "Patel Nagar",
  "Lajpat Nagar",
  "Uttam Nagar"
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const delhiNeighborhoods = dehliNeighborhoods;

// ============================================================================
// Page 1 cards - top grid (right under the area filter buttons).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const dehliOfficeCards = [
  // 1. Innov8 Connaught Place - Connaught Place
  {
    "id": 1,
    "name": "Innov8 Connaught Place",
    "badge": "Premium",
    "rating": 4.4,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹14,999",
    "period": "/ Month",
    "priceFormatted": "₹14,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/6b3d51f3fb268d.webp",
      "/images/delhi/39d305a591370e.webp",
      "/images/delhi/ba63b29e116ffa.webp",
      "/images/delhi/1cbbe1d42bd373.webp",
      "/images/delhi/be10e7734a573d.webp"
    ]
  },
  // 2. Brain on Rent Malviya Nagar - Malviya Nagar
  {
    "id": 2,
    "name": "Brain on Rent Malviya Nagar",
    "badge": "Popular",
    "rating": 4.9,
    "area": "Malviya Nagar",
    "location": "Malviya Nagar, Delhi",
    "price": "₹6,999",
    "period": "/ Month",
    "priceFormatted": "₹6,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/30a8ed82c234d4.webp",
      "/images/delhi/3ef10e28469b48.webp",
      "/images/delhi/a0311284f86f41.webp",
      "/images/delhi/0010a34a1a70c4.webp",
      "/images/delhi/803a423d6ff17b.webp"
    ]
  },
  // 3. Innov8 Aerocity - Aerocity
  {
    "id": 3,
    "name": "Innov8 Aerocity",
    "badge": "Premium",
    "rating": 5,
    "area": "Aerocity",
    "location": "Aerocity, Delhi",
    "price": "₹22,999",
    "period": "/ Month",
    "priceFormatted": "₹22,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/126b008d3c5133.webp",
      "/images/delhi/adf6ed9aa2cad5.webp",
      "/images/delhi/e0f6bc63250c5f.webp",
      "/images/delhi/f5916f4294d79f.webp",
      "/images/delhi/37e893f9096063.webp"
    ]
  },
  // 4. 91Springboard Mohan Cooperative - Mohan Cooperative
  {
    "id": 4,
    "name": "91Springboard Mohan Cooperative",
    "badge": "Popular",
    "rating": 4.4,
    "area": "Mohan Cooperative",
    "location": "Mohan Cooperative, Delhi",
    "price": "₹9,499",
    "period": "/ Month",
    "priceFormatted": "₹9,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/7e7a45ee343c1f.webp",
      "/images/delhi/65f2073b0b6d6a.webp",
      "/images/delhi/d7d2426cf3514d.webp",
      "/images/delhi/a4374313966638.webp",
      "/images/delhi/fca1021719a54c.webp"
    ]
  },
  // 5. Innov8 Saket - Saket
  {
    "id": 5,
    "name": "Innov8 Saket",
    "badge": "Premium",
    "rating": 4.9,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/c93d3f45fe38af.webp",
      "/images/delhi/54d260e5e69264.webp",
      "/images/delhi/d58f33c8c40e77.webp",
      "/images/delhi/52a6794809d0c1.webp",
      "/images/delhi/4a34669ab04eb2.webp"
    ]
  },
  // 6. Innov8 Okhla - Okhla
  {
    "id": 6,
    "name": "Innov8 Okhla",
    "badge": "Premium",
    "rating": 4.9,
    "area": "Okhla",
    "location": "Okhla, Delhi",
    "price": "₹8,999",
    "period": "/ Month",
    "priceFormatted": "₹8,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/144a8b4d5a729c.webp",
      "/images/delhi/0f95255fe87e25.webp",
      "/images/delhi/9374ca14e630c1.webp",
      "/images/delhi/1d332f844e5afb.webp",
      "/images/delhi/5adc57ba3644b8.webp"
    ]
  },
  // 7. Co-Offiz Netaji Subhash Place - Netaji Subhash Place
  {
    "id": 7,
    "name": "Co-Offiz Netaji Subhash Place",
    "badge": "Popular",
    "rating": 4.3,
    "area": "Netaji Subhash Place",
    "location": "Netaji Subhash Place, Delhi",
    "price": "₹8,999",
    "period": "/ Month",
    "priceFormatted": "₹8,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/c7cc1bcaf20085.webp",
      "/images/delhi/521427fd720611.webp",
      "/images/delhi/83dbd95c105ba8.webp",
      "/images/delhi/609d7bd708177c.webp",
      "/images/delhi/8c3a7a2ffb6912.webp"
    ]
  },
  // 8. 91Springboard Nehru Place - Nehru Place
  {
    "id": 8,
    "name": "91Springboard Nehru Place",
    "badge": "Premium",
    "rating": 4.4,
    "area": "Nehru Place",
    "location": "Nehru Place, Delhi",
    "price": "₹12,999",
    "period": "/ Month",
    "priceFormatted": "₹12,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/4f47695a74fb24.webp",
      "/images/delhi/680914fef49391.webp",
      "/images/delhi/8d5ba36b5bbbc2.webp",
      "/images/delhi/16d39a04101843.webp",
      "/images/delhi/5cecade05fb3ce.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const delhiOfficeCards = dehliOfficeCards;

// ============================================================================
// Page 1 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const moreDehliOfficeCards = [
  // 1. Spring House SHDL001 Janakpuri - Janakpuri
  {
    "id": 9,
    "name": "Spring House SHDL001 Janakpuri",
    "badge": "Popular",
    "rating": 4.8,
    "area": "Janakpuri",
    "location": "Janakpuri, Delhi",
    "price": "₹8,499",
    "period": "/ Month",
    "priceFormatted": "₹8,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/36f698beebeb12.webp",
      "/images/delhi/ba62bcd810d5ad.webp",
      "/images/delhi/73555bae3889ef.webp",
      "/images/delhi/b90a97d6f9a4c5.webp",
      "/images/delhi/1594376d4fc150.webp"
    ]
  },
  // 2. IKSANA Workspaces by Pannal South Delhi - South Delhi
  {
    "id": 10,
    "name": "IKSANA Workspaces by Pannal South Delhi",
    "badge": "Popular",
    "rating": 4.8,
    "area": "South Delhi",
    "location": "South Delhi, Delhi",
    "price": "₹6,999",
    "period": "/ Month",
    "priceFormatted": "₹6,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/19ba25dfe67564.webp",
      "/images/delhi/65fa044472188c.webp",
      "/images/delhi/b52d8248df64a6.webp",
      "/images/delhi/be97523d0efc1c.webp",
      "/images/delhi/a8ab138c9dda7c.webp"
    ]
  },
  // 3. Workingdom Dwarka Delhi - Dwarka Delhi
  {
    "id": 11,
    "name": "Workingdom Dwarka Delhi",
    "badge": "Popular",
    "rating": 4.4,
    "area": "Dwarka Delhi",
    "location": "Dwarka Delhi, Delhi",
    "price": "₹5,999",
    "period": "/ Month",
    "priceFormatted": "₹5,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/ddc4ffd6e7f0f4.webp",
      "/images/delhi/d69758ff08def1.webp",
      "/images/delhi/3a1317de0564fb.webp",
      "/images/delhi/ace3822406a202.webp",
      "/images/delhi/d24d25e3b69d94.webp"
    ]
  },
  // 4. Team Station Rohini - Rohini
  {
    "id": 12,
    "name": "Team Station Rohini",
    "badge": "Popular",
    "rating": 4.6,
    "area": "Rohini",
    "location": "Rohini, Delhi",
    "price": "₹4,999",
    "period": "/ Month",
    "priceFormatted": "₹4,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/08e43567ae45c5.webp",
      "/images/delhi/3fedddf1454010.webp",
      "/images/delhi/8ded29b15dc8ef.webp",
      "/images/delhi/56e4683b036bac.webp",
      "/images/delhi/7ee8b01d952601.webp"
    ]
  },
  // 5. Corporate Blu A Rajouri Garden - Rajouri Garden
  {
    "id": 13,
    "name": "Corporate Blu A Rajouri Garden",
    "badge": "Popular",
    "rating": 4.7,
    "area": "Rajouri Garden",
    "location": "Rajouri Garden, Delhi",
    "price": "₹4,499",
    "period": "/ Month",
    "priceFormatted": "₹4,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/97cea9fa2c6679.webp",
      "/images/delhi/5c09bbacf3ae26.webp",
      "/images/delhi/9bdf6d598a45c2.webp",
      "/images/delhi/534a3e5dc690d6.webp"
    ]
  },
  // 6. Peer Share Vasant Kunj - Vasant Kunj
  {
    "id": 14,
    "name": "Peer Share Vasant Kunj",
    "badge": "Popular",
    "rating": 4.2,
    "area": "Vasant Kunj",
    "location": "Vasant Kunj, Delhi",
    "price": "₹11,999",
    "period": "/ Month",
    "priceFormatted": "₹11,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/2488d5c9b9b195.webp",
      "/images/delhi/0a3d822a8b1189.webp",
      "/images/delhi/2d5baeefc1acd5.webp",
      "/images/delhi/9430a632582fde.webp",
      "/images/delhi/57f764bd1598ef.webp"
    ]
  },
  // 7. Office On Laxmi Nagar - Laxmi Nagar
  {
    "id": 15,
    "name": "Office On Laxmi Nagar",
    "badge": "Special Offer",
    "rating": 4.5,
    "area": "Laxmi Nagar",
    "location": "Laxmi Nagar, Delhi",
    "price": "₹5,999",
    "period": "/ Month",
    "priceFormatted": "₹5,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/d71aea3ed86c93.webp",
      "/images/delhi/9478cd859bd746.webp",
      "/images/delhi/e215dfe80af446.webp",
      "/images/delhi/ceb4f363f5b16e.webp",
      "/images/delhi/079831ab9e92bb.webp"
    ]
  },
  // 8. Delhi Co. Hauz Khas - Hauz Khas
  {
    "id": 16,
    "name": "Delhi Co. Hauz Khas",
    "badge": "Special Offer",
    "rating": 4.1,
    "area": "Hauz Khas",
    "location": "Hauz Khas, Delhi",
    "price": "₹4,999",
    "period": "/ Month",
    "priceFormatted": "₹4,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/75842f1f809a57.webp",
      "/images/delhi/8c08fa817c1197.webp",
      "/images/delhi/5c1fba55275327.webp",
      "/images/delhi/d915d64982bd8e.webp",
      "/images/delhi/e9064f926c711a.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const moreDelhiOfficeCards = moreDehliOfficeCards;

// Content of the "Discover your perfect workspace" banner (title, subtitle, button text, background photo).
export const perfectWorkspaceBanner = {
  "title": "Discover your perfect workspace with Mycoworking",
  "subtitle": "Explore Flexible Coworking Solutions, Premium Amenities, and Prime Locations Across India",
  "ctaText": "Enquire Now",
  "bgImage": "/images/agartala/cd75d854faa96b.webp"
};

// ============================================================================
// Page 1 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const finalDehliOfficeCards = [
  // 1. DesqWorx Green Park - Green Park
  {
    "id": 17,
    "name": "DesqWorx Green Park",
    "badge": "Special Offer",
    "rating": 4.6,
    "area": "Green Park",
    "location": "Green Park, Delhi",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/645c5bf573343c.webp",
      "/images/delhi/c80528f416aece.webp",
      "/images/delhi/c52c665d498903.webp",
      "/images/delhi/76ceb2d8771687.webp",
      "/images/delhi/6290b40764d496.webp"
    ]
  },
  // 2. Urban Cabin Cowork Pusa Road - Pusa Road
  {
    "id": 18,
    "name": "Urban Cabin Cowork Pusa Road",
    "badge": "Popular",
    "rating": 5,
    "area": "Pusa Road",
    "location": "Pusa Road, Delhi",
    "price": "₹12,999",
    "period": "/ Month",
    "priceFormatted": "₹12,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/861f0b70493922.webp",
      "/images/delhi/8e967555a4098a.webp",
      "/images/delhi/7fccc15f43b294.webp",
      "/images/delhi/089ff9465d1caf.webp",
      "/images/delhi/154164a87645e2.webp"
    ]
  },
  // 3. The Circle.Work Jasola - Jasola
  {
    "id": 19,
    "name": "The Circle.Work Jasola",
    "badge": "Popular",
    "rating": 4,
    "area": "Jasola",
    "location": "Jasola, Delhi",
    "price": "₹17,999",
    "period": "/ Month",
    "priceFormatted": "₹17,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/dcedca3939f981.webp",
      "/images/delhi/2f55631c0f3336.webp",
      "/images/delhi/45f51840badcff.webp",
      "/images/delhi/786801633a7c91.webp",
      "/images/delhi/a1586f5761b108.webp"
    ]
  },
  // 4. Solace Coworks Karol Bagh - Karol Bagh
  {
    "id": 20,
    "name": "Solace Coworks Karol Bagh",
    "badge": "Popular",
    "rating": 5,
    "area": "Karol Bagh",
    "location": "Karol Bagh, Delhi",
    "price": "₹6,999",
    "period": "/ Month",
    "priceFormatted": "₹6,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/801a6d92b37d43.webp",
      "/images/delhi/29551a01437613.webp",
      "/images/delhi/0b6e4fd3dc8e8b.webp",
      "/images/delhi/497c5c214a63db.webp",
      "/images/delhi/c39bd7e7a302d1.webp"
    ]
  },
  // 5. Hub And Oak Defence Colony - Defence Colony
  {
    "id": 21,
    "name": "Hub And Oak Defence Colony",
    "badge": "Popular",
    "rating": 4.4,
    "area": "Defence Colony",
    "location": "Defence Colony, Delhi",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/2109d13a8251d1.webp",
      "/images/delhi/a9ad227d7f52c0.webp",
      "/images/delhi/3d0511d6c52c0e.webp",
      "/images/delhi/4d6e7d1299c9fe.webp",
      "/images/delhi/bce43019e523ec.webp"
    ]
  },
  // 6. Ojas Co-working Patel Nagar - Patel Nagar
  {
    "id": 22,
    "name": "Ojas Co-working Patel Nagar",
    "badge": "Popular",
    "rating": 4.5,
    "area": "Patel Nagar",
    "location": "Patel Nagar, Delhi",
    "price": "₹4,499",
    "period": "/ Month",
    "priceFormatted": "₹4,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/ebe2fc88f7e1e9.webp",
      "/images/delhi/95521593ec30e7.webp",
      "/images/delhi/78e3e9fa610fda.webp",
      "/images/delhi/4f2fc00f4d59dd.webp",
      "/images/delhi/52c3a7eb2121d3.webp"
    ]
  },
  // 7. 9 to 5 Cowork Lajpat Nagar - Lajpat Nagar
  {
    "id": 23,
    "name": "9 to 5 Cowork Lajpat Nagar",
    "badge": "Popular",
    "rating": 4.9,
    "area": "Lajpat Nagar",
    "location": "Lajpat Nagar, Delhi",
    "price": "₹14,999",
    "period": "/ Month",
    "priceFormatted": "₹14,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/6f3e599208cc51.webp",
      "/images/delhi/4dd0af7ab1c9c1.webp",
      "/images/delhi/40f97441af88ed.webp",
      "/images/delhi/cef5ac9abb2317.webp",
      "/images/delhi/b432c819be7ad0.webp"
    ]
  },
  // 8. Udyogaa Uttam Nagar - Uttam Nagar
  {
    "id": 24,
    "name": "Udyogaa Uttam Nagar",
    "badge": "Popular",
    "rating": 4.7,
    "area": "Uttam Nagar",
    "location": "Uttam Nagar, Delhi",
    "price": "₹6,999",
    "period": "/ Month",
    "priceFormatted": "₹6,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/5a3ade1ef00b88.webp",
      "/images/delhi/77e87fed5e3b90.webp",
      "/images/delhi/2276dd44f8e675.webp",
      "/images/delhi/53314d9bd6c5c1.webp",
      "/images/delhi/d8d7c9d22c3031.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const finalDelhiOfficeCards = finalDehliOfficeCards;

// ============================================================================
// Page 1 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const featuredDehliOfficeCards = [
  // 1. Nukleus R Connaught Place - Connaught Place
  {
    "id": 25,
    "name": "Nukleus R Connaught Place",
    "badge": "Premium",
    "rating": 4.8,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹13,999",
    "period": "/ Month",
    "priceFormatted": "₹13,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/64c3aecd14f0a2.webp",
      "/images/delhi/73706c2f26464f.webp",
      "/images/delhi/d3945d60e6d5f0.webp",
      "/images/delhi/810e8a8efa5656.webp",
      "/images/delhi/31d6c8006cc26f.webp"
    ]
  },
  // 2. ZO Accelerator Space Malviya Nagar - Malviya Nagar
  {
    "id": 26,
    "name": "ZO Accelerator Space Malviya Nagar",
    "badge": "Premium",
    "rating": 4.8,
    "area": "Malviya Nagar",
    "location": "Malviya Nagar, Delhi",
    "price": "₹26,999",
    "period": "/ Month",
    "priceFormatted": "₹26,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/465ba1a57435f1.webp",
      "/images/delhi/d7860dd921f848.webp",
      "/images/delhi/325b7a539277cd.webp",
      "/images/delhi/346849ad488171.webp",
      "/images/delhi/b0412cac0c281f.webp"
    ]
  },
  // 3. Cowrks Aerocity - Aerocity
  {
    "id": 27,
    "name": "Cowrks Aerocity",
    "badge": "Premium",
    "rating": 4.5,
    "area": "Aerocity",
    "location": "Aerocity, Delhi",
    "price": "₹24,999",
    "period": "/ Month",
    "priceFormatted": "₹24,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/115dfd99741bb8.webp",
      "/images/delhi/a860e78ffc5a12.webp",
      "/images/delhi/712bafb04d8b48.webp",
      "/images/delhi/a6b17019762907.webp",
      "/images/delhi/d4ec8ad00b6e03.webp"
    ]
  },
  // 4. AltF Mohan Cooperative - Mohan Cooperative
  {
    "id": 28,
    "name": "AltF Mohan Cooperative",
    "badge": "Popular",
    "rating": 4.2,
    "area": "Mohan Cooperative",
    "location": "Mohan Cooperative, Delhi",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/ba86ae0e09b788.webp",
      "/images/delhi/6149f5fd8b4cf7.webp",
      "/images/delhi/0788fba204125b.webp",
      "/images/delhi/3602f9adfc5bda.webp",
      "/images/delhi/0403e3a2ee2c28.webp"
    ]
  },
  // 5. Nukleus Saket - Saket
  {
    "id": 29,
    "name": "Nukleus Saket",
    "badge": "Premium",
    "rating": 4.9,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹14,999",
    "period": "/ Month",
    "priceFormatted": "₹14,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/71660a223317bd.webp",
      "/images/delhi/0e56e08398eed6.webp",
      "/images/delhi/6114ce7112c7e8.webp",
      "/images/delhi/c80249bad9f83d.webp",
      "/images/delhi/ca454ffa120095.webp"
    ]
  },
  // 6. AltF Okhla - Okhla
  {
    "id": 30,
    "name": "AltF Okhla",
    "badge": "Premium",
    "rating": 4.9,
    "area": "Okhla",
    "location": "Okhla, Delhi",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/11ec592c4a2225.webp",
      "/images/delhi/ed8271e0a3c3f2.webp",
      "/images/delhi/56826c14802851.webp",
      "/images/delhi/02497b555d5982.webp",
      "/images/delhi/7fd96a2b5d47f4.webp"
    ]
  },
  // 7. Fume Coworking 2.0 Netaji Subhash Place - Netaji Subhash Place
  {
    "id": 31,
    "name": "Fume Coworking 2.0 Netaji Subhash Place",
    "badge": "Popular",
    "rating": 4.5,
    "area": "Netaji Subhash Place",
    "location": "Netaji Subhash Place, Delhi",
    "price": "₹8,999",
    "period": "/ Month",
    "priceFormatted": "₹8,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/1d7eada36c910e.webp",
      "/images/delhi/d07d54a790a1d7.webp",
      "/images/delhi/c96d518d6b79f8.webp",
      "/images/delhi/5b4e4c2c2e06ef.webp",
      "/images/delhi/181565ce53fd62.webp"
    ]
  },
  // 8. Wolk B Nehru Place - Nehru Place
  {
    "id": 32,
    "name": "Wolk B Nehru Place",
    "badge": "Popular",
    "rating": 4.5,
    "area": "Nehru Place",
    "location": "Nehru Place, Delhi",
    "price": "₹12,499",
    "period": "/ Month",
    "priceFormatted": "₹12,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/0911ae770da519.webp",
      "/images/delhi/26476c66ef7596.webp",
      "/images/delhi/583f3de69d775a.webp",
      "/images/delhi/60a17780db6447.webp",
      "/images/delhi/956184a94812b8.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const featuredDelhiOfficeCards = featuredDehliOfficeCards;

// Content of the "Customized office solutions for your team" banner (title, feature list, button, background photo).
export const customizedOfficeBanner = {
  "title": "Customized office solutions for your team",
  "features": [
    {
      "id": 1,
      "text": "Customized Office Spaces"
    },
    {
      "id": 2,
      "text": "Prime Locations"
    },
    {
      "id": 3,
      "text": "Free Guided Tours"
    },
    {
      "id": 4,
      "text": "Perfect for 50+ Team Size"
    }
  ],
  "ctaText": "Enquire Now",
  "bgImage": "/images/agartala/184759e85441af.webp"
};

// Content of the "Still not able to find coworking space?" banner (title, subtitle, button, background photo).
export const stillNotFindingBanner = {
  "title": "Still not able to find coworking space?",
  "subtitle": "Our space experts will help you find the perfect coworking space in prime locations",
  "ctaText": "Enquire Now",
  "bgImage": "/images/agartala/fff0755762f50b.webp"
};

// Pagination settings: total number of pages and the page that opens first.
export const paginationData = {
  "totalPages": 8,
  "initialPage": 1
};

// ============================================================================
// Page 2 cards - top grid (right under the area filter buttons).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoDehliOfficeCards = [
  // 1. Co-Offiz Janakpuri - Janakpuri
  {
    "id": 33,
    "name": "Co-Offiz Janakpuri",
    "badge": "Popular",
    "rating": 4.5,
    "area": "Janakpuri",
    "location": "Janakpuri, Delhi",
    "price": "₹6,499",
    "period": "/ Month",
    "priceFormatted": "₹6,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/ab6350fbf9d2b9.webp",
      "/images/delhi/c073636e70c988.webp",
      "/images/delhi/01864a070b4e6e.webp",
      "/images/delhi/bd6e3a36250347.webp",
      "/images/delhi/08ec288dceae68.webp"
    ]
  },
  // 2. Zing Space 381 South Delhi - South Delhi
  {
    "id": 34,
    "name": "Zing Space 381 South Delhi",
    "badge": "Popular",
    "rating": 4.9,
    "area": "South Delhi",
    "location": "South Delhi, Delhi",
    "price": "₹5,999",
    "period": "/ Month",
    "priceFormatted": "₹5,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/10c2eab5e44e4c.webp",
      "/images/delhi/8f21aec84849d5.webp",
      "/images/delhi/bf716f56439ec8.webp",
      "/images/delhi/1935de845e41ac.webp",
      "/images/delhi/ea49dd1961c839.webp"
    ]
  },
  // 3. YC Coworking Dwarka Delhi - Dwarka Delhi
  {
    "id": 35,
    "name": "YC Coworking Dwarka Delhi",
    "badge": "Popular",
    "rating": 4.1,
    "area": "Dwarka Delhi",
    "location": "Dwarka Delhi, Delhi",
    "price": "₹8,499",
    "period": "/ Month",
    "priceFormatted": "₹8,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/2b822dc770f66e.webp",
      "/images/delhi/c0bc97afd6a0cc.webp",
      "/images/delhi/be380085d5c395.webp",
      "/images/delhi/602e0d9281097c.webp",
      "/images/delhi/b69ae39afd2962.webp"
    ]
  },
  // 4. Linkup Coworking Space Rohini - Rohini
  {
    "id": 36,
    "name": "Linkup Coworking Space Rohini",
    "badge": "Verified",
    "rating": null,
    "area": "Rohini",
    "location": "Rohini, Delhi",
    "price": "₹4,000",
    "period": "/ Month",
    "priceFormatted": "₹4,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/3295c74a0d535a.webp",
      "/images/delhi/31fe8139a6756a.webp",
      "/images/delhi/7353c5507ea2dd.webp",
      "/images/delhi/166db7c8b4db05.webp",
      "/images/delhi/27bc3ad513dd6b.webp"
    ]
  },
  // 5. Nearby Desk Vasant Kunj - Vasant Kunj
  {
    "id": 37,
    "name": "Nearby Desk Vasant Kunj",
    "badge": "Premium",
    "rating": null,
    "area": "Vasant Kunj",
    "location": "Vasant Kunj, Delhi",
    "price": "₹7,499",
    "period": "/ Month",
    "priceFormatted": "₹7,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/ce5797653b3999.webp",
      "/images/delhi/ec392325d698d8.webp",
      "/images/delhi/ec3259510c40cb.webp",
      "/images/delhi/54bfcf522f52ed.webp",
      "/images/delhi/aab490c4485537.webp"
    ]
  },
  // 6. Wbb Office Laxmi Nagar - Laxmi Nagar
  {
    "id": 38,
    "name": "Wbb Office Laxmi Nagar",
    "badge": "Special Offer",
    "rating": 4.3,
    "area": "Laxmi Nagar",
    "location": "Laxmi Nagar, Delhi",
    "price": "₹4,999",
    "period": "/ Month",
    "priceFormatted": "₹4,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/8eacdffdb851b4.webp",
      "/images/delhi/2ad05ec484700f.webp",
      "/images/delhi/7aa6e1ce3119b3.webp",
      "/images/delhi/e187da4a5270fb.webp",
      "/images/delhi/fcb9448a62c9cf.webp"
    ]
  },
  // 7. Spaced Out Hauz Khas - Hauz Khas
  {
    "id": 39,
    "name": "Spaced Out Hauz Khas",
    "badge": "Special Offer",
    "rating": 4.1,
    "area": "Hauz Khas",
    "location": "Hauz Khas, Delhi",
    "price": "₹4,999",
    "period": "/ Month",
    "priceFormatted": "₹4,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/a177e7f75ecd69.webp",
      "/images/delhi/cb7cb456f5c6b7.webp",
      "/images/delhi/29f5544226cec4.webp",
      "/images/delhi/7dd334d080f662.webp",
      "/images/delhi/89762c24464d1d.webp"
    ]
  },
  // 8. ABL Workspace Green Park - Green Park
  {
    "id": 40,
    "name": "ABL Workspace Green Park",
    "badge": "Popular",
    "rating": 4.2,
    "area": "Green Park",
    "location": "Green Park, Delhi",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/0c059d8643a892.webp",
      "/images/delhi/bce7e05cd16e34.webp",
      "/images/delhi/85ce0e75ce49bb.webp",
      "/images/delhi/fbfddf82a26720.webp",
      "/images/delhi/774ac8f67f09c4.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const pageTwoDelhiOfficeCards = pageTwoDehliOfficeCards;

// ============================================================================
// Page 2 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoMoreDehliOfficeCards = [
  // 1. Flexihub space Jasola - Jasola
  {
    "id": 41,
    "name": "Flexihub space Jasola",
    "badge": "Verified",
    "rating": 4.5,
    "area": "Jasola",
    "location": "Jasola, Delhi",
    "price": "₹9,499",
    "period": "/ Month",
    "priceFormatted": "₹9,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/a221c531690a22.webp",
      "/images/delhi/9ae4ab53870cf9.webp",
      "/images/delhi/0c30363aa94607.webp",
      "/images/delhi/a87ea415633c21.webp",
      "/images/delhi/71242f491097cc.webp"
    ]
  },
  // 2. Dynamic Desk Karol Bagh - Karol Bagh
  {
    "id": 42,
    "name": "Dynamic Desk Karol Bagh",
    "badge": "Premium",
    "rating": 4.7,
    "area": "Karol Bagh",
    "location": "Karol Bagh, Delhi",
    "price": "₹13,999",
    "period": "/ Month",
    "priceFormatted": "₹13,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/09550b9e5d437d.webp",
      "/images/delhi/813ea3848dfb98.webp",
      "/images/delhi/a0ad30eaeb3d9f.webp",
      "/images/delhi/de4148a2d0dab5.webp",
      "/images/delhi/494df9ed106b09.webp"
    ]
  },
  // 3. Cospaces Lajpat Nagar - Lajpat Nagar
  {
    "id": 43,
    "name": "Cospaces Lajpat Nagar",
    "badge": "Special Offer",
    "rating": 4.6,
    "area": "Lajpat Nagar",
    "location": "Lajpat Nagar, Delhi",
    "price": "₹6,999",
    "period": "/ Month",
    "priceFormatted": "₹6,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/ae5008ba79bdb1.webp",
      "/images/delhi/59a28f804d06ff.webp",
      "/images/delhi/69bf1740e2fdc9.webp",
      "/images/delhi/d4304145eb1355.webp",
      "/images/delhi/1dde68b0ab4c8f.webp"
    ]
  },
  // 4. Apeejay Business Center Connaught Place - Connaught Place
  {
    "id": 44,
    "name": "Apeejay Business Center Connaught Place",
    "badge": "Popular",
    "rating": 4.3,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹12,999",
    "period": "/ Month",
    "priceFormatted": "₹12,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/43d0fe4714f4e9.webp",
      "/images/delhi/73a72d7412c5b4.webp",
      "/images/delhi/d3bf7eff32c78c.webp",
      "/images/delhi/bd591242127d4f.webp",
      "/images/delhi/5af2250b178483.webp"
    ]
  },
  // 5. Atelier ( Cowrks ) Aerocity - Aerocity
  {
    "id": 45,
    "name": "Atelier ( Cowrks ) Aerocity",
    "badge": "Premium",
    "rating": 4.6,
    "area": "Aerocity",
    "location": "Aerocity, Delhi",
    "price": "₹39,999",
    "period": "/ Month",
    "priceFormatted": "₹39,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/3188189c139d08.webp",
      "/images/delhi/906b96f995502e.webp",
      "/images/delhi/633074353d1670.webp",
      "/images/delhi/add14e0622950d.webp",
      "/images/delhi/477d72c7bf6d54.webp"
    ]
  },
  // 6. Awfis Mohan Cooperative - Mohan Cooperative
  {
    "id": 46,
    "name": "Awfis Mohan Cooperative",
    "badge": "Premium",
    "rating": 4.5,
    "area": "Mohan Cooperative",
    "location": "Mohan Cooperative, Delhi",
    "price": "₹8,999",
    "period": "/ Month",
    "priceFormatted": "₹8,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/80f6eff92e4236.webp",
      "/images/delhi/9ed001faa0db42.webp",
      "/images/delhi/5cf6e156e407b3.webp",
      "/images/delhi/8de5e699617a96.webp",
      "/images/delhi/372aaaa51c0a62.webp"
    ]
  },
  // 7. Avanta Business Centre Saket - Saket
  {
    "id": 47,
    "name": "Avanta Business Centre Saket",
    "badge": "Popular",
    "rating": 4.7,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹23,999",
    "period": "/ Month",
    "priceFormatted": "₹23,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/30f225efb050e5.webp",
      "/images/delhi/322a34dcaa643a.webp",
      "/images/delhi/b89cc6e1565032.webp",
      "/images/delhi/43cf71bacb975d.webp",
      "/images/delhi/2fa654ec9970dc.webp"
    ]
  },
  // 8. Hub And Oak Okhla - Okhla
  {
    "id": 48,
    "name": "Hub And Oak Okhla",
    "badge": "Popular",
    "rating": 4.8,
    "area": "Okhla",
    "location": "Okhla, Delhi",
    "price": "₹6,999",
    "period": "/ Month",
    "priceFormatted": "₹6,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/b9d8a98b17a396.webp",
      "/images/delhi/d21cb927df9161.webp",
      "/images/delhi/5a0fe025f3b663.webp",
      "/images/delhi/96b83ea7eca2ac.webp",
      "/images/delhi/be15186b485b0a.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const pageTwoMoreDelhiOfficeCards = pageTwoMoreDehliOfficeCards;

// ============================================================================
// Page 2 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoFinalDehliOfficeCards = [
  // 1. Work Exchange Netaji Subhash Place - Netaji Subhash Place
  {
    "id": 49,
    "name": "Work Exchange Netaji Subhash Place",
    "badge": "Popular",
    "rating": 4.8,
    "area": "Netaji Subhash Place",
    "location": "Netaji Subhash Place, Delhi",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/739b238f2284d8.webp",
      "/images/delhi/9c248007e9892f.webp",
      "/images/delhi/a6d0728ce26a7f.webp",
      "/images/delhi/bae1b0682bae64.webp",
      "/images/delhi/20691288c7aafe.webp"
    ]
  },
  // 2. Avanta Business Centre Nehru Place - Nehru Place
  {
    "id": 50,
    "name": "Avanta Business Centre Nehru Place",
    "badge": "Popular",
    "rating": 4.8,
    "area": "Nehru Place",
    "location": "Nehru Place, Delhi",
    "price": "₹27,999",
    "period": "/ Month",
    "priceFormatted": "₹27,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/4b40012d7ca034.webp",
      "/images/delhi/db29d1a5bdc48b.webp",
      "/images/delhi/eeaef5e1c1efc7.webp",
      "/images/delhi/59b734c6fe5456.webp",
      "/images/delhi/126a6f40c8f895.webp"
    ]
  },
  // 3. Spring House SHDL002 Janakpuri - Janakpuri
  {
    "id": 51,
    "name": "Spring House SHDL002 Janakpuri",
    "badge": "Popular",
    "rating": 4.8,
    "area": "Janakpuri",
    "location": "Janakpuri, Delhi",
    "price": "₹8,499",
    "period": "/ Month",
    "priceFormatted": "₹8,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/715c2e722f814b.webp",
      "/images/delhi/59ffce1c0decab.webp",
      "/images/delhi/1cecdcac00ec40.webp",
      "/images/delhi/fe8e21a5a991a3.webp",
      "/images/delhi/eaef7ec3f8290b.webp"
    ]
  },
  // 4. CorporatEdge South Delhi - South Delhi
  {
    "id": 52,
    "name": "CorporatEdge South Delhi",
    "badge": "Verified",
    "rating": null,
    "area": "South Delhi",
    "location": "South Delhi, Delhi",
    "price": "₹44,999",
    "period": "/ Month",
    "priceFormatted": "₹44,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/8c8a638a5aaac9.webp",
      "/images/delhi/54041b31da1fba.webp",
      "/images/delhi/6ca6f0f307a468.webp",
      "/images/delhi/f44d0a00470c98.webp",
      "/images/delhi/e4263ac0d5cd6d.webp"
    ]
  },
  // 5. Invento Workspaces 12A Dwarka Delhi - Dwarka Delhi
  {
    "id": 53,
    "name": "Invento Workspaces 12A Dwarka Delhi",
    "badge": "Popular",
    "rating": 4.5,
    "area": "Dwarka Delhi",
    "location": "Dwarka Delhi, Delhi",
    "price": "₹8,999",
    "period": "/ Month",
    "priceFormatted": "₹8,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/440cc036ab8994.webp",
      "/images/delhi/b56ee7e69e2c20.webp",
      "/images/delhi/ffd055bf5a80ae.webp",
      "/images/delhi/a57c1f7928697b.webp",
      "/images/delhi/94936ef4192daf.webp"
    ]
  },
  // 6. Brainy Colony Rohini - Rohini
  {
    "id": 54,
    "name": "Brainy Colony Rohini",
    "badge": "Popular",
    "rating": 4.7,
    "area": "Rohini",
    "location": "Rohini, Delhi",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/9c46c8f9d89b75.webp",
      "/images/delhi/66c543de3e1167.webp",
      "/images/delhi/f955091be77a51.webp",
      "/images/delhi/0a277e2a167248.webp"
    ]
  },
  // 7. Cowork Pad Hauz Khas - Hauz Khas
  {
    "id": 55,
    "name": "Cowork Pad Hauz Khas",
    "badge": "Premium",
    "rating": 4.7,
    "area": "Hauz Khas",
    "location": "Hauz Khas, Delhi",
    "price": "₹6,999",
    "period": "/ Month",
    "priceFormatted": "₹6,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/bfe8bb2c7ae5bc.webp",
      "/images/delhi/c1e3076202526d.webp",
      "/images/delhi/a62cdb1c318450.webp",
      "/images/delhi/700eab22a1098e.webp",
      "/images/delhi/69743a9871dbc9.webp"
    ]
  },
  // 8. Green Coworking Space Green Park - Green Park
  {
    "id": 56,
    "name": "Green Coworking Space Green Park",
    "badge": "Popular",
    "rating": 4.9,
    "area": "Green Park",
    "location": "Green Park, Delhi",
    "price": "₹9,499",
    "period": "/ Month",
    "priceFormatted": "₹9,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/35b9c6fda80b31.webp",
      "/images/delhi/370953b376b04a.webp",
      "/images/delhi/a7515d164e813c.webp",
      "/images/delhi/a981346303490d.webp",
      "/images/delhi/dc8270210fe252.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const pageTwoFinalDelhiOfficeCards = pageTwoFinalDehliOfficeCards;

// ============================================================================
// Page 2 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoFeaturedDehliOfficeCards = [
  // 1. Solace Karol Bagh - Karol Bagh
  {
    "id": 57,
    "name": "Solace Karol Bagh",
    "badge": "Premium",
    "rating": 4.7,
    "area": "Karol Bagh",
    "location": "Karol Bagh, Delhi",
    "price": "₹5,499",
    "period": "/ Month",
    "priceFormatted": "₹5,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/9242fa352c4c91.webp",
      "/images/delhi/87d62e2fc956ae.webp",
      "/images/delhi/652e851502436c.webp",
      "/images/delhi/f3b3d5ec0097a6.webp",
      "/images/delhi/68b259ebd5a6d9.webp"
    ]
  },
  // 2. Awfis Connaught Place - Connaught Place
  {
    "id": 58,
    "name": "Awfis Connaught Place",
    "badge": "Premium",
    "rating": 4.4,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹15,999",
    "period": "/ Month",
    "priceFormatted": "₹15,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/a4e9450efb77e1.webp",
      "/images/delhi/ff552f2ee2ead6.webp",
      "/images/delhi/cdbbcc20713020.webp",
      "/images/delhi/53e2bfd15ecc84.webp",
      "/images/delhi/083193ecd623fb.webp"
    ]
  },
  // 3. Wework Aerocity - Aerocity
  {
    "id": 59,
    "name": "Wework Aerocity",
    "badge": "Premium",
    "rating": 5,
    "area": "Aerocity",
    "location": "Aerocity, Delhi",
    "price": "₹34,999",
    "period": "/ Month",
    "priceFormatted": "₹34,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/91b04b4079e783.webp",
      "/images/delhi/cd549147bec5c0.webp",
      "/images/delhi/21478c9c9592dc.webp",
      "/images/delhi/4710e68dc6a1b1.webp",
      "/images/delhi/6894be09ac7cfc.webp"
    ]
  },
  // 4. The Office Pass Mohan Cooperative - Mohan Cooperative
  {
    "id": 60,
    "name": "The Office Pass Mohan Cooperative",
    "badge": "Popular",
    "rating": 4.6,
    "area": "Mohan Cooperative",
    "location": "Mohan Cooperative, Delhi",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/2e53892890a898.webp",
      "/images/delhi/5172af20e4e46d.webp",
      "/images/delhi/17eed43dfc7e9f.webp",
      "/images/delhi/46516ced5c85da.webp",
      "/images/delhi/c27178ddca228e.webp"
    ]
  },
  // 5. Collative Saket - Saket
  {
    "id": 61,
    "name": "Collative Saket",
    "badge": "Popular",
    "rating": 4.6,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹26,999",
    "period": "/ Month",
    "priceFormatted": "₹26,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/37a9f7fe967d23.webp",
      "/images/delhi/4353658c06af17.webp",
      "/images/delhi/8a8ccd849ba7fb.webp",
      "/images/delhi/5c181b278a02e0.webp",
      "/images/delhi/2fb149206d1168.webp"
    ]
  },
  // 6. Onward Workspaces ||| Okhla - Okhla
  {
    "id": 62,
    "name": "Onward Workspaces ||| Okhla",
    "badge": "Popular",
    "rating": 4.7,
    "area": "Okhla",
    "location": "Okhla, Delhi",
    "price": "₹11,999",
    "period": "/ Month",
    "priceFormatted": "₹11,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/b3f157e5f6b3e0.webp",
      "/images/delhi/38baf9d48eb77d.webp",
      "/images/delhi/a8b469e2c4f562.webp",
      "/images/delhi/541642f2d26697.webp",
      "/images/delhi/9b52068fe2073a.webp"
    ]
  },
  // 7. Fume Coworking 1.0 Netaji Subhash Place - Netaji Subhash Place
  {
    "id": 63,
    "name": "Fume Coworking 1.0 Netaji Subhash Place",
    "badge": "Popular",
    "rating": 4.4,
    "area": "Netaji Subhash Place",
    "location": "Netaji Subhash Place, Delhi",
    "price": "₹9,499",
    "period": "/ Month",
    "priceFormatted": "₹9,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/328496f19c85d1.webp",
      "/images/delhi/3d7923e6a936f1.webp",
      "/images/delhi/adae9c16e57d34.webp",
      "/images/delhi/d6a3999e7895d5.webp",
      "/images/delhi/eff35d4ef90fbe.webp"
    ]
  },
  // 8. Rworkspaces B Nehru Place - Nehru Place
  {
    "id": 64,
    "name": "Rworkspaces B Nehru Place",
    "badge": "Popular",
    "rating": 4.7,
    "area": "Nehru Place",
    "location": "Nehru Place, Delhi",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/4ddeaeb89bffca.webp",
      "/images/delhi/25cef694d0778d.webp",
      "/images/delhi/8fccd5299e2ea0.webp",
      "/images/delhi/2813b4d49f81e8.webp",
      "/images/delhi/525db17d1fdedd.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const pageTwoFeaturedDelhiOfficeCards = pageTwoFeaturedDehliOfficeCards;

// ============================================================================
// Page 3 cards - top grid (right under the area filter buttons).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeDehliOfficeCards = [
  // 1. The Club Co Janakpuri - Janakpuri
  {
    "id": 65,
    "name": "The Club Co Janakpuri",
    "badge": "Popular",
    "rating": 4.8,
    "area": "Janakpuri",
    "location": "Janakpuri, Delhi",
    "price": "₹8,999",
    "period": "/ Month",
    "priceFormatted": "₹8,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/644839e33d59b9.webp",
      "/images/delhi/ba2d23a57a4aa0.webp",
      "/images/delhi/bc0d3d158ebe7c.webp",
      "/images/delhi/37dfd33c67a3ba.webp",
      "/images/delhi/2786bf387f9351.webp"
    ]
  },
  // 2. Spacify Dwarka Delhi - Dwarka Delhi
  {
    "id": 66,
    "name": "Spacify Dwarka Delhi",
    "badge": "Popular",
    "rating": 4.9,
    "area": "Dwarka Delhi",
    "location": "Dwarka Delhi, Delhi",
    "price": "₹6,499",
    "period": "/ Month",
    "priceFormatted": "₹6,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/61ddfd7bf4f366.webp",
      "/images/delhi/c4f62011e42929.webp",
      "/images/delhi/276e1adebfd519.webp",
      "/images/delhi/47c7f5a8f507fb.webp",
      "/images/delhi/6a4825daecbcb4.webp"
    ]
  },
  // 3. Martini Rohini - Rohini
  {
    "id": 67,
    "name": "Martini Rohini",
    "badge": "Popular",
    "rating": 4.5,
    "area": "Rohini",
    "location": "Rohini, Delhi",
    "price": "₹8,500",
    "period": "/ Month",
    "priceFormatted": "₹8,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/b3d0ed1ab8e910.webp",
      "/images/delhi/3110004e1ca8be.webp",
      "/images/delhi/d6ba73095fc622.webp",
      "/images/delhi/14136fe7370d36.webp",
      "/images/delhi/b76ec348316879.webp"
    ]
  },
  // 4. Avanta Business Centre B Connaught Place - Connaught Place
  {
    "id": 68,
    "name": "Avanta Business Centre B Connaught Place",
    "badge": "Popular",
    "rating": 4.8,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹24,999",
    "period": "/ Month",
    "priceFormatted": "₹24,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/be5eca3e8c5582.webp",
      "/images/delhi/3082d043ea7868.webp",
      "/images/delhi/f9448faf75bf87.webp",
      "/images/delhi/1188fb15d617be.webp",
      "/images/delhi/7e1f010162bad2.webp"
    ]
  },
  // 5. The Executive Centre Aerocity - Aerocity
  {
    "id": 69,
    "name": "The Executive Centre Aerocity",
    "badge": "Verified",
    "rating": 4.5,
    "area": "Aerocity",
    "location": "Aerocity, Delhi",
    "price": "₹41,999",
    "period": "/ Month",
    "priceFormatted": "₹41,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/91bec13c6ae7e9.webp",
      "/images/delhi/81b31f2a6dea29.webp",
      "/images/delhi/116e838fe7fb7a.webp",
      "/images/delhi/2089aac5853e98.webp",
      "/images/delhi/acf47e5ebcc578.webp"
    ]
  },
  // 6. Onward Workspaces Mohan Cooperative - Mohan Cooperative
  {
    "id": 70,
    "name": "Onward Workspaces Mohan Cooperative",
    "badge": "Popular",
    "rating": 4.7,
    "area": "Mohan Cooperative",
    "location": "Mohan Cooperative, Delhi",
    "price": "₹6,999",
    "period": "/ Month",
    "priceFormatted": "₹6,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/edf08dbe657675.webp",
      "/images/delhi/b0bfd5e5ac923a.webp",
      "/images/delhi/f854cdb9df962c.webp",
      "/images/delhi/1addba21231c5f.webp",
      "/images/delhi/9dbf646d5d1d0a.webp"
    ]
  },
  // 7. Innov8 F Saket - Saket
  {
    "id": 71,
    "name": "Innov8 F Saket",
    "badge": "Premium",
    "rating": 5,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹14,999",
    "period": "/ Month",
    "priceFormatted": "₹14,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/06c275f4c18940.webp",
      "/images/delhi/13016dc56557b5.webp",
      "/images/delhi/f4eadf1e1a6c9f.webp",
      "/images/delhi/c82aca1bba9253.webp",
      "/images/delhi/d1a89eea459f96.webp"
    ]
  },
  // 8. Desker CoWorking Okhla - Okhla
  {
    "id": 72,
    "name": "Desker CoWorking Okhla",
    "badge": "Popular",
    "rating": 4.7,
    "area": "Okhla",
    "location": "Okhla, Delhi",
    "price": "₹8,999",
    "period": "/ Month",
    "priceFormatted": "₹8,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/3da8861e6e026d.webp",
      "/images/delhi/03eebc30da855e.webp",
      "/images/delhi/d91a51f3771a41.webp",
      "/images/delhi/6e49c521cf05fd.webp",
      "/images/delhi/95d150773b10ff.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const pageThreeDelhiOfficeCards = pageThreeDehliOfficeCards;

// ============================================================================
// Page 3 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeMoreDehliOfficeCards = [
  // 1. Supreme Cowork Netaji Subhash Place - Netaji Subhash Place
  {
    "id": 73,
    "name": "Supreme Cowork Netaji Subhash Place",
    "badge": "Popular",
    "rating": 4.4,
    "area": "Netaji Subhash Place",
    "location": "Netaji Subhash Place, Delhi",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/21426566ecd19f.webp",
      "/images/delhi/caea34c5cff8a4.webp",
      "/images/delhi/97075d57649829.webp",
      "/images/delhi/1136cb87aabccd.webp",
      "/images/delhi/751b855698328a.webp"
    ]
  },
  // 2. Smartworks Nehru Place - Nehru Place
  {
    "id": 74,
    "name": "Smartworks Nehru Place",
    "badge": "Popular",
    "rating": 4.1,
    "area": "Nehru Place",
    "location": "Nehru Place, Delhi",
    "price": "₹10,999",
    "period": "/ Month",
    "priceFormatted": "₹10,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/b2018ace86ba57.webp",
      "/images/delhi/611b575ed3f431.webp",
      "/images/delhi/2670f37f5705fe.webp",
      "/images/delhi/4e059ebda6d8f0.webp",
      "/images/delhi/5aa46474577039.webp"
    ]
  },
  // 3. Spring House SHDL003 Janakpuri - Janakpuri
  {
    "id": 75,
    "name": "Spring House SHDL003 Janakpuri",
    "badge": "Premium",
    "rating": 5,
    "area": "Janakpuri",
    "location": "Janakpuri, Delhi",
    "price": "₹8,499",
    "period": "/ Month",
    "priceFormatted": "₹8,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/ce0ffde86eae91.webp",
      "/images/delhi/3f3bf79202b8f2.webp",
      "/images/delhi/19049291b4c897.webp",
      "/images/delhi/bfc1067012e796.webp",
      "/images/delhi/f3d20766fd319e.webp"
    ]
  },
  // 4. Peer 2 Desk Dwarka Delhi - Dwarka Delhi
  {
    "id": 76,
    "name": "Peer 2 Desk Dwarka Delhi",
    "badge": "Popular",
    "rating": 5,
    "area": "Dwarka Delhi",
    "location": "Dwarka Delhi, Delhi",
    "price": "₹6,499",
    "period": "/ Month",
    "priceFormatted": "₹6,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/f1a04d57669725.webp",
      "/images/delhi/ff1149ed31b7f1.webp",
      "/images/delhi/7570c29e0dbe3a.webp",
      "/images/delhi/6d28396ec49253.webp",
      "/images/delhi/0739cced9a6b6d.webp"
    ]
  },
  // 5. Sab Co-working Rohini - Rohini
  {
    "id": 77,
    "name": "Sab Co-working Rohini",
    "badge": "Popular",
    "rating": 4.6,
    "area": "Rohini",
    "location": "Rohini, Delhi",
    "price": "₹5,999",
    "period": "/ Month",
    "priceFormatted": "₹5,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/b4ef2eb39e224c.webp",
      "/images/delhi/9305e2027b116f.webp",
      "/images/delhi/45f6ef78d73bb0.webp",
      "/images/delhi/9c7e24f2456200.webp"
    ]
  },
  // 6. Workingdom B Connaught Place - Connaught Place
  {
    "id": 78,
    "name": "Workingdom B Connaught Place",
    "badge": "Popular",
    "rating": 4.6,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹16,999",
    "period": "/ Month",
    "priceFormatted": "₹16,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/74cbb56a46e90c.webp",
      "/images/delhi/373b424d98f3ea.webp",
      "/images/delhi/773d8418c8ca4b.webp",
      "/images/delhi/929b23de08a188.webp",
      "/images/delhi/da9b96c71292e9.webp"
    ]
  },
  // 7. Synq.work Aerocity - Aerocity
  {
    "id": 79,
    "name": "Synq.work Aerocity",
    "badge": "Verified",
    "rating": 4.9,
    "area": "Aerocity",
    "location": "Aerocity, Delhi",
    "price": "₹31,999",
    "period": "/ Month",
    "priceFormatted": "₹31,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/239399a57efdd7.webp",
      "/images/delhi/1989291da541dc.webp",
      "/images/delhi/8cead01fb426c1.webp",
      "/images/delhi/6ebbe3c5c4edc7.webp",
      "/images/delhi/bd1396b6654a2d.webp"
    ]
  },
  // 8. Awfis B Mohan Cooperative - Mohan Cooperative
  {
    "id": 80,
    "name": "Awfis B Mohan Cooperative",
    "badge": "Popular",
    "rating": 4,
    "area": "Mohan Cooperative",
    "location": "Mohan Cooperative, Delhi",
    "price": "₹7,799",
    "period": "/ Month",
    "priceFormatted": "₹7,799 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/6dfc6eb8996318.webp",
      "/images/delhi/ed624eb4a85512.webp",
      "/images/delhi/230fcd83751eeb.webp",
      "/images/delhi/9e59fb8f4db689.webp",
      "/images/delhi/8346b3c4e1df9c.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const pageThreeMoreDelhiOfficeCards = pageThreeMoreDehliOfficeCards;

// ============================================================================
// Page 3 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeFinalDehliOfficeCards = [
  // 1. Buzz by Spacetime Saket - Saket
  {
    "id": 81,
    "name": "Buzz by Spacetime Saket",
    "badge": "Popular",
    "rating": 4.6,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/76d3eb73fb2b41.webp",
      "/images/delhi/f884b26a27be84.webp",
      "/images/delhi/c297f5243f1567.webp",
      "/images/delhi/bd1d40787593b7.webp",
      "/images/delhi/2d76979c23f8b9.webp"
    ]
  },
  // 2. Onward Workspaces Okhla - Okhla
  {
    "id": 82,
    "name": "Onward Workspaces Okhla",
    "badge": "Popular",
    "rating": 4.6,
    "area": "Okhla",
    "location": "Okhla, Delhi",
    "price": "₹6,999",
    "period": "/ Month",
    "priceFormatted": "₹6,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/8327fb652f1cf9.webp",
      "/images/delhi/a078d8a057332a.webp",
      "/images/delhi/ceb8fbda5e9b2b.webp",
      "/images/delhi/c5919dc36dd16a.webp",
      "/images/delhi/9c6a122e836d7a.webp"
    ]
  },
  // 3. Oahfeo Business Center Netaji Subhash Place - Netaji Subhash Place
  {
    "id": 83,
    "name": "Oahfeo Business Center Netaji Subhash Place",
    "badge": "Popular",
    "rating": 4.7,
    "area": "Netaji Subhash Place",
    "location": "Netaji Subhash Place, Delhi",
    "price": "₹6,499",
    "period": "/ Month",
    "priceFormatted": "₹6,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/046c508f59a7ca.webp",
      "/images/delhi/e31d911355a58c.webp",
      "/images/delhi/05fdd5e3c0c13c.webp",
      "/images/delhi/d4c8c469bc1409.webp",
      "/images/delhi/730f9832f6df66.webp"
    ]
  },
  // 4. Workly Nehru Place - Nehru Place
  {
    "id": 84,
    "name": "Workly Nehru Place",
    "badge": "Popular",
    "rating": 4.3,
    "area": "Nehru Place",
    "location": "Nehru Place, Delhi",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/6bf16c176c32cc.webp",
      "/images/delhi/6a4d8720e49985.webp",
      "/images/delhi/f4d1a62a5134df.webp",
      "/images/delhi/f4872e3c3afd78.webp",
      "/images/delhi/92703db3da2d78.webp"
    ]
  },
  // 5. Purple Co-working Janakpuri - Janakpuri
  {
    "id": 85,
    "name": "Purple Co-working Janakpuri",
    "badge": "Popular",
    "rating": 4.6,
    "area": "Janakpuri",
    "location": "Janakpuri, Delhi",
    "price": "₹6,499",
    "period": "/ Month",
    "priceFormatted": "₹6,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/344c83ce5102be.webp",
      "/images/delhi/a0a955ca0cfca2.webp",
      "/images/delhi/3633d314ef8999.webp",
      "/images/delhi/15a26f54c0a279.webp",
      "/images/delhi/814c1b6ca92ffd.webp"
    ]
  },
  // 6. Work and Beyond Dwarka Delhi - Dwarka Delhi
  {
    "id": 86,
    "name": "Work and Beyond Dwarka Delhi",
    "badge": "Popular",
    "rating": 4.8,
    "area": "Dwarka Delhi",
    "location": "Dwarka Delhi, Delhi",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/f7108daf2d4ca8.webp",
      "/images/delhi/5951b2bd610503.webp",
      "/images/delhi/07df800caf1bb1.webp",
      "/images/delhi/dc792527dfc18e.webp",
      "/images/delhi/797d02ec5cce43.webp"
    ]
  },
  // 7. Avanta Business Centre Connaught Place - Connaught Place
  {
    "id": 87,
    "name": "Avanta Business Centre Connaught Place",
    "badge": "Popular",
    "rating": 4.9,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹23,999",
    "period": "/ Month",
    "priceFormatted": "₹23,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/fa2da69b6d449a.webp",
      "/images/delhi/2344af3269890d.webp",
      "/images/delhi/90290fcdc619b2.webp",
      "/images/delhi/d87c86160c6bcc.webp",
      "/images/delhi/36f8e2cc74cf4d.webp"
    ]
  },
  // 8. Table Space Worldmark Aerocity - Aerocity
  {
    "id": 88,
    "name": "Table Space Worldmark Aerocity",
    "badge": "Premium",
    "rating": 4.8,
    "area": "Aerocity",
    "location": "Aerocity, Delhi",
    "price": "₹49,999",
    "period": "/ Month",
    "priceFormatted": "₹49,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/5dea8550e2c1a5.webp",
      "/images/delhi/baee4af9961f27.webp",
      "/images/delhi/f46964ab707e1f.webp",
      "/images/delhi/13034bb370db69.webp",
      "/images/delhi/0a15d1db37dd5b.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const pageThreeFinalDelhiOfficeCards = pageThreeFinalDehliOfficeCards;

// ============================================================================
// Page 3 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeFeaturedDehliOfficeCards = [
  // 1. Spacetime Mohan Cooperative - Mohan Cooperative
  {
    "id": 89,
    "name": "Spacetime Mohan Cooperative",
    "badge": "Popular",
    "rating": 4,
    "area": "Mohan Cooperative",
    "location": "Mohan Cooperative, Delhi",
    "price": "₹11,499",
    "period": "/ Month",
    "priceFormatted": "₹11,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/d55dee5c76c394.webp",
      "/images/delhi/f72b9f57144883.webp",
      "/images/delhi/202232b2d1b68c.webp",
      "/images/delhi/763df9a458fef0.webp",
      "/images/delhi/d164101941d6ae.webp"
    ]
  },
  // 2. Flexihub Saket - Saket
  {
    "id": 90,
    "name": "Flexihub Saket",
    "badge": "Special Offer",
    "rating": 4.4,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹8,499",
    "period": "/ Month",
    "priceFormatted": "₹8,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/b8fae35c28cafa.webp",
      "/images/delhi/817459140039db.webp",
      "/images/delhi/080bca80c9f93f.webp",
      "/images/delhi/12b170085a3c48.webp",
      "/images/delhi/b787c2932f8445.webp"
    ]
  },
  // 3. The Social Stays (formerly ArtBuzz) Okhla - Okhla
  {
    "id": 91,
    "name": "The Social Stays (formerly ArtBuzz) Okhla",
    "badge": "Popular",
    "rating": 4.6,
    "area": "Okhla",
    "location": "Okhla, Delhi",
    "price": "₹5,999",
    "period": "/ Month",
    "priceFormatted": "₹5,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/0e8af3cfc1a49f.webp",
      "/images/delhi/f7d959e1c31b0b.webp",
      "/images/delhi/85193db2f31274.webp",
      "/images/delhi/40dc4233aa74cb.webp",
      "/images/delhi/8ccdbeb0bdbbb4.webp"
    ]
  },
  // 4. Cosphere Netaji Subhash Place - Netaji Subhash Place
  {
    "id": 92,
    "name": "Cosphere Netaji Subhash Place",
    "badge": "Popular",
    "rating": 5,
    "area": "Netaji Subhash Place",
    "location": "Netaji Subhash Place, Delhi",
    "price": "₹6,499",
    "period": "/ Month",
    "priceFormatted": "₹6,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/1206b48c24a577.webp",
      "/images/delhi/46f9f04189889b.webp",
      "/images/delhi/92f76cdd9e4e22.webp",
      "/images/delhi/54bb98317f4dfe.webp",
      "/images/delhi/b113a31900a41f.webp"
    ]
  },
  // 5. Wolk Nehru Place - Nehru Place
  {
    "id": 93,
    "name": "Wolk Nehru Place",
    "badge": "Popular",
    "rating": 5,
    "area": "Nehru Place",
    "location": "Nehru Place, Delhi",
    "price": "₹12,499",
    "period": "/ Month",
    "priceFormatted": "₹12,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/f32856ed5f223b.webp",
      "/images/delhi/9bb03cce111065.webp",
      "/images/delhi/415f83e54a5077.webp",
      "/images/delhi/a3703825e44872.webp",
      "/images/delhi/6f927b9d03e26a.webp"
    ]
  },
  // 6. Spring House SHDL006 Janakpuri - Janakpuri
  {
    "id": 94,
    "name": "Spring House SHDL006 Janakpuri",
    "badge": "Premium",
    "rating": 4.7,
    "area": "Janakpuri",
    "location": "Janakpuri, Delhi",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/8a3a36c42ff04b.webp",
      "/images/delhi/a8718e49195b84.webp",
      "/images/delhi/58c7fb1a6b3109.webp",
      "/images/delhi/f7c3a6a799c439.webp",
      "/images/delhi/2cfe6c722bf1e0.webp"
    ]
  },
  // 7. TCW Unity Work Space Dwarka Delhi - Dwarka Delhi
  {
    "id": 95,
    "name": "TCW Unity Work Space Dwarka Delhi",
    "badge": "Premium",
    "rating": 4.8,
    "area": "Dwarka Delhi",
    "location": "Dwarka Delhi, Delhi",
    "price": "₹6,499",
    "period": "/ Month",
    "priceFormatted": "₹6,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/94e694916c2c4e.webp",
      "/images/delhi/d63438218d7d7b.webp",
      "/images/delhi/cf490b9157e06b.webp",
      "/images/delhi/4f76446916011d.webp",
      "/images/delhi/8bd6d6861f9f3e.webp"
    ]
  },
  // 8. AltF Connaught Place - Connaught Place
  {
    "id": 96,
    "name": "AltF Connaught Place",
    "badge": "Premium",
    "rating": 4.9,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹13,999",
    "period": "/ Month",
    "priceFormatted": "₹13,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/a22700ef65e4fa.webp",
      "/images/delhi/e927dfb6b88a7f.webp",
      "/images/delhi/b5a3a8bd434663.webp",
      "/images/delhi/e01c48796f873c.webp",
      "/images/delhi/e6a0f31296118c.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const pageThreeFeaturedDelhiOfficeCards = pageThreeFeaturedDehliOfficeCards;

// ============================================================================
// Page 4 cards - top grid (right under the area filter buttons).
// Shown when pagination button 4 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageFourDehliOfficeCards = [
  // 1. Hub Hive 11 Mohan Cooperative - Mohan Cooperative
  {
    "id": 97,
    "name": "Hub Hive 11 Mohan Cooperative",
    "badge": "Popular",
    "rating": 4.1,
    "area": "Mohan Cooperative",
    "location": "Mohan Cooperative, Delhi",
    "price": "₹5,499",
    "period": "/ Month",
    "priceFormatted": "₹5,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/4f7f99d598498d.webp",
      "/images/delhi/a460d44d5c8951.webp",
      "/images/delhi/ad5488f235e2d5.webp",
      "/images/delhi/7a5c66fffd70c6.webp",
      "/images/delhi/85ba5c6c343644.webp"
    ]
  },
  // 2. ZO Space 274 Saket - Saket
  {
    "id": 98,
    "name": "ZO Space 274 Saket",
    "badge": "Popular",
    "rating": 4.7,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/700dc115b51970.webp",
      "/images/delhi/267178a2e4f7ff.webp",
      "/images/delhi/18ad3d2615c402.webp",
      "/images/delhi/b4acb4922466e0.webp",
      "/images/delhi/3f10de30cce51d.webp"
    ]
  },
  // 3. ABL Workspace Okhla - Okhla
  {
    "id": 99,
    "name": "ABL Workspace Okhla",
    "badge": "Popular",
    "rating": 4.1,
    "area": "Okhla",
    "location": "Okhla, Delhi",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/ad74abf594d778.webp",
      "/images/delhi/974660db8c2972.webp",
      "/images/delhi/dddcd5e5d21f34.webp",
      "/images/delhi/e391eb99758e7f.webp",
      "/images/delhi/2a88a4f8f69ac3.webp"
    ]
  },
  // 4. ASC CO-WORK Netaji Subhash Place - Netaji Subhash Place
  {
    "id": 100,
    "name": "ASC CO-WORK Netaji Subhash Place",
    "badge": "Verified",
    "rating": null,
    "area": "Netaji Subhash Place",
    "location": "Netaji Subhash Place, Delhi",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/4c255063ba4e4f.webp",
      "/images/delhi/89828f57efeff4.webp",
      "/images/delhi/1d46e4463d9677.webp",
      "/images/delhi/c9b5bde89ac5c0.webp"
    ]
  },
  // 5. Rworkspaces Nehru Place - Nehru Place
  {
    "id": 101,
    "name": "Rworkspaces Nehru Place",
    "badge": "Popular",
    "rating": 4.5,
    "area": "Nehru Place",
    "location": "Nehru Place, Delhi",
    "price": "₹7,499",
    "period": "/ Month",
    "priceFormatted": "₹7,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/c9076a36a57165.webp",
      "/images/delhi/48f5f498febc00.webp",
      "/images/delhi/1b6a94e2c2799f.webp",
      "/images/delhi/d2786f9b254ee0.webp",
      "/images/delhi/0727335b59012d.webp"
    ]
  },
  // 6. Work Exchange Dwarka Delhi - Dwarka Delhi
  {
    "id": 102,
    "name": "Work Exchange Dwarka Delhi",
    "badge": "Popular",
    "rating": 4.6,
    "area": "Dwarka Delhi",
    "location": "Dwarka Delhi, Delhi",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/d4c23db6086703.webp",
      "/images/delhi/ac3670a65c5c0f.webp",
      "/images/delhi/ba3865aec4b2f7.webp",
      "/images/delhi/e5cfbc51dad3fa.webp",
      "/images/delhi/1a5e94213bf9c2.webp"
    ]
  },
  // 7. Office On Connaught Place - Connaught Place
  {
    "id": 103,
    "name": "Office On Connaught Place",
    "badge": "Popular",
    "rating": 4.8,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/101ead48b4b744.webp",
      "/images/delhi/c2144906396ef7.webp",
      "/images/delhi/91222418440477.webp",
      "/images/delhi/c6a9ce716b0b8f.webp",
      "/images/delhi/0fd8a3a68e33b0.webp"
    ]
  },
  // 8. Cycowork Mohan Cooperative - Mohan Cooperative
  {
    "id": 104,
    "name": "Cycowork Mohan Cooperative",
    "badge": "Special Offer",
    "rating": 4.3,
    "area": "Mohan Cooperative",
    "location": "Mohan Cooperative, Delhi",
    "price": "₹6,999",
    "period": "/ Month",
    "priceFormatted": "₹6,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/54da58bab5ab1a.webp",
      "/images/delhi/af60f95a7f2d8b.webp",
      "/images/delhi/8316749e5a2a10.webp",
      "/images/delhi/63d372c60604da.webp",
      "/images/delhi/909065789a1018.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const pageFourDelhiOfficeCards = pageFourDehliOfficeCards;

// ============================================================================
// Page 5 cards - top grid (right under the area filter buttons).
// Shown when pagination button 5 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageFiveDehliOfficeCards = [
  // 1. The Executive Centre Saket - Saket
  {
    "id": 105,
    "name": "The Executive Centre Saket",
    "badge": "Premium",
    "rating": 4.5,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹59,999",
    "period": "/ Month",
    "priceFormatted": "₹59,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/b7edbbb9734c78.webp",
      "/images/delhi/da87f18acc150d.webp",
      "/images/delhi/0b387debcf6795.webp",
      "/images/delhi/3c6e15d5e36d7e.webp",
      "/images/delhi/fcf5522cf919d4.webp"
    ]
  },
  // 2. Workroom Coworking Okhla - Okhla
  {
    "id": 106,
    "name": "Workroom Coworking Okhla",
    "badge": "Special Offer",
    "rating": 4.7,
    "area": "Okhla",
    "location": "Okhla, Delhi",
    "price": "₹6,499",
    "period": "/ Month",
    "priceFormatted": "₹6,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/2dac6735455095.webp",
      "/images/delhi/86638099725d08.webp",
      "/images/delhi/ea07c67e6d7e98.webp",
      "/images/delhi/eb5e37f42b8d01.webp",
      "/images/delhi/324b4a701706cc.webp"
    ]
  },
  // 3. Galaxy Cowork Netaji Subhash Place - Netaji Subhash Place
  {
    "id": 107,
    "name": "Galaxy Cowork Netaji Subhash Place",
    "badge": "Popular",
    "rating": null,
    "area": "Netaji Subhash Place",
    "location": "Netaji Subhash Place, Delhi",
    "price": "₹8,499",
    "period": "/ Month",
    "priceFormatted": "₹8,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/115fceff1ea8f3.webp",
      "/images/delhi/dbbd2cdfc5d248.webp",
      "/images/delhi/b284f47b9a0520.webp",
      "/images/delhi/1ef7dd0dda9e41.webp",
      "/images/delhi/7ab82877600b2e.webp"
    ]
  },
  // 4. Classic Converge Nehru Place - Nehru Place
  {
    "id": 108,
    "name": "Classic Converge Nehru Place",
    "badge": "Popular",
    "rating": 5,
    "area": "Nehru Place",
    "location": "Nehru Place, Delhi",
    "price": "₹12,499",
    "period": "/ Month",
    "priceFormatted": "₹12,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/6e862d40c88549.webp",
      "/images/delhi/ef6d59c84e6b04.webp",
      "/images/delhi/3c82ec5c39ca25.webp",
      "/images/delhi/f72fd5b6b4f2f7.webp",
      "/images/delhi/c876bc504859f3.webp"
    ]
  },
  // 5. Creativity Cove Dwarka Delhi - Dwarka Delhi
  {
    "id": 109,
    "name": "Creativity Cove Dwarka Delhi",
    "badge": "Special Offer",
    "rating": 4.3,
    "area": "Dwarka Delhi",
    "location": "Dwarka Delhi, Delhi",
    "price": "₹5,500",
    "period": "/ Month",
    "priceFormatted": "₹5,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/a6ca6475c16b8e.webp",
      "/images/delhi/d85d9da2a96a35.webp",
      "/images/delhi/89fd8d30835e02.webp",
      "/images/delhi/74b20024471fe1.webp",
      "/images/delhi/97c229788a314c.webp"
    ]
  },
  // 6. Start CoWorks Connaught Place - Connaught Place
  {
    "id": 110,
    "name": "Start CoWorks Connaught Place",
    "badge": "Popular",
    "rating": 4.8,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹10,999",
    "period": "/ Month",
    "priceFormatted": "₹10,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/ce93ccd5dd8b0c.webp",
      "/images/delhi/82d55f987920b5.webp",
      "/images/delhi/9550ea3e5242b7.webp",
      "/images/delhi/a6d92ebc803da9.webp",
      "/images/delhi/ddc4936c6d470c.webp"
    ]
  },
  // 7. Hashtag Co-working Mohan Cooperative - Mohan Cooperative
  {
    "id": 111,
    "name": "Hashtag Co-working Mohan Cooperative",
    "badge": "Special Offer",
    "rating": 4.5,
    "area": "Mohan Cooperative",
    "location": "Mohan Cooperative, Delhi",
    "price": "₹5,499",
    "period": "/ Month",
    "priceFormatted": "₹5,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/2b3edde21d3b46.webp",
      "/images/delhi/41b25fee39a56c.webp",
      "/images/delhi/690daf48053f28.webp",
      "/images/delhi/8c757ca7de1435.webp",
      "/images/delhi/99ed6a8863a18f.webp"
    ]
  },
  // 8. Spacetime Saket - Saket
  {
    "id": 112,
    "name": "Spacetime Saket",
    "badge": "Popular",
    "rating": 4.5,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹12,999",
    "period": "/ Month",
    "priceFormatted": "₹12,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/fdac6018f48473.webp",
      "/images/delhi/e4a74c6bc76b63.webp",
      "/images/delhi/d128552c8500e2.webp",
      "/images/delhi/5e0235a0a6f34d.webp",
      "/images/delhi/e8aca90d04ddf8.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const pageFiveDelhiOfficeCards = pageFiveDehliOfficeCards;

// ============================================================================
// Page 6 cards - top grid (right under the area filter buttons).
// Shown when pagination button 6 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageSixDehliOfficeCards = [
  // 1. UrbanWrk Okhla - Okhla
  {
    "id": 113,
    "name": "UrbanWrk Okhla",
    "badge": "Popular",
    "rating": 4.8,
    "area": "Okhla",
    "location": "Okhla, Delhi",
    "price": "₹24,499",
    "period": "/ Month",
    "priceFormatted": "₹24,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/0d58ec28818d17.webp",
      "/images/delhi/8c8bf4ed678265.webp",
      "/images/delhi/b2d46a633a31d9.webp",
      "/images/delhi/30a30b28c6dc99.webp",
      "/images/delhi/ae2e7bee01fbbe.webp"
    ]
  },
  // 2. Fume Coworking 3.0 Netaji Subhash Place - Netaji Subhash Place
  {
    "id": 114,
    "name": "Fume Coworking 3.0 Netaji Subhash Place",
    "badge": "Verified",
    "rating": 4.5,
    "area": "Netaji Subhash Place",
    "location": "Netaji Subhash Place, Delhi",
    "price": "₹14,999",
    "period": "/ Month",
    "priceFormatted": "₹14,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/6f1dd2d376a740.webp",
      "/images/delhi/4d8bd8e2a99b52.webp",
      "/images/delhi/7afd9b579aa3aa.webp",
      "/images/delhi/0cf8690f639564.webp",
      "/images/delhi/7966e240834fbe.webp"
    ]
  },
  // 3. Cubeecle Business Centre Nehru Place - Nehru Place
  {
    "id": 115,
    "name": "Cubeecle Business Centre Nehru Place",
    "badge": "Verified",
    "rating": null,
    "area": "Nehru Place",
    "location": "Nehru Place, Delhi",
    "price": "₹12,999",
    "period": "/ Month",
    "priceFormatted": "₹12,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/4ba64583c4f0ae.webp",
      "/images/delhi/b70e2cce766a9d.webp",
      "/images/delhi/00910c884ad3b7.webp",
      "/images/delhi/cf549618cfa384.webp",
      "/images/delhi/c79577963cd51a.webp"
    ]
  },
  // 4. TCW Unity Work Space B Dwarka Delhi - Dwarka Delhi
  {
    "id": 116,
    "name": "TCW Unity Work Space B Dwarka Delhi",
    "badge": "Premium",
    "rating": 4.7,
    "area": "Dwarka Delhi",
    "location": "Dwarka Delhi, Delhi",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/a5839b95c0907d.webp",
      "/images/delhi/24211e9a44e852.webp",
      "/images/delhi/177f3f6083688c.webp",
      "/images/delhi/f32d4ed5b7f0c4.webp",
      "/images/delhi/5d5ef39d8e39cc.webp"
    ]
  },
  // 5. MyDesk Connaught Place - Connaught Place
  {
    "id": 117,
    "name": "MyDesk Connaught Place",
    "badge": "Popular",
    "rating": 4.1,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹14,999",
    "period": "/ Month",
    "priceFormatted": "₹14,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/e02aab11778483.webp",
      "/images/delhi/0465cad63afc42.webp",
      "/images/delhi/f7dae58577b99d.webp",
      "/images/delhi/ed57c586f66b86.webp",
      "/images/delhi/332dba1a3124ed.webp"
    ]
  },
  // 6. Supremework Mohan Cooperative - Mohan Cooperative
  {
    "id": 118,
    "name": "Supremework Mohan Cooperative",
    "badge": "Verified",
    "rating": 4.5,
    "area": "Mohan Cooperative",
    "location": "Mohan Cooperative, Delhi",
    "price": "₹7,499",
    "period": "/ Month",
    "priceFormatted": "₹7,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/f98f39657a6659.webp",
      "/images/delhi/480a88dd078512.webp",
      "/images/delhi/623a43bcdc0665.webp",
      "/images/delhi/d80b7bd4255efd.webp",
      "/images/delhi/61d8535d38f2b7.webp"
    ]
  },
  // 7. KraStay Saket - Saket
  {
    "id": 119,
    "name": "KraStay Saket",
    "badge": "Popular",
    "rating": 4.4,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹6,499",
    "period": "/ Month",
    "priceFormatted": "₹6,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/9c66f0d0ad1125.webp",
      "/images/delhi/f6fd22087243a9.webp",
      "/images/delhi/830f97e12e500f.webp",
      "/images/delhi/44b20c51849c5e.webp",
      "/images/delhi/7b8ddc0f2a317d.webp"
    ]
  },
  // 8. Flexihub Okhla - Okhla
  {
    "id": 120,
    "name": "Flexihub Okhla",
    "badge": "Popular",
    "rating": 4.3,
    "area": "Okhla",
    "location": "Okhla, Delhi",
    "price": "₹7,499",
    "period": "/ Month",
    "priceFormatted": "₹7,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/551171ac27c46d.webp",
      "/images/delhi/03a95a9af812bf.webp",
      "/images/delhi/0a35c77878c1e0.webp",
      "/images/delhi/df46850f09577b.webp",
      "/images/delhi/075930323b96ec.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const pageSixDelhiOfficeCards = pageSixDehliOfficeCards;

// ============================================================================
// Page 7 cards - top grid (right under the area filter buttons).
// Shown when pagination button 7 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageSevenDehliOfficeCards = [
  // 1. Zen business center Nehru Place - Nehru Place
  {
    "id": 121,
    "name": "Zen business center Nehru Place",
    "badge": "Premium",
    "rating": null,
    "area": "Nehru Place",
    "location": "Nehru Place, Delhi",
    "price": "₹24,999",
    "period": "/ Month",
    "priceFormatted": "₹24,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/55326225a931cf.webp",
      "/images/delhi/890b99220d0deb.webp",
      "/images/delhi/339eea0bb752db.webp",
      "/images/delhi/37fe878df9b171.webp",
      "/images/delhi/6c7883b8d53470.webp"
    ]
  },
  // 2. Invento Workspaces B Dwarka Delhi - Dwarka Delhi
  {
    "id": 122,
    "name": "Invento Workspaces B Dwarka Delhi",
    "badge": "Premium",
    "rating": 4.8,
    "area": "Dwarka Delhi",
    "location": "Dwarka Delhi, Delhi",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/80d9ac1b549889.webp",
      "/images/delhi/1fb09bdbca2f83.webp",
      "/images/delhi/5cd730efa2a05a.webp",
      "/images/delhi/b17b09a11163e1.webp",
      "/images/delhi/f96b1c4796122c.webp"
    ]
  },
  // 3. CorporatEdge Connaught Place - Connaught Place
  {
    "id": 123,
    "name": "CorporatEdge Connaught Place",
    "badge": "Popular",
    "rating": 4.6,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹44,999",
    "period": "/ Month",
    "priceFormatted": "₹44,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/4225cc286ce75b.webp",
      "/images/delhi/cca1141c05b76f.webp",
      "/images/delhi/709096d7e47717.webp",
      "/images/delhi/c5bca0d5c3d68c.webp",
      "/images/delhi/fbabf1269dc381.webp"
    ]
  },
  // 4. Team CoWork Saket - Saket
  {
    "id": 124,
    "name": "Team CoWork Saket",
    "badge": "Popular",
    "rating": 4.3,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹6,999",
    "period": "/ Month",
    "priceFormatted": "₹6,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/77e699e10c7afb.webp",
      "/images/delhi/9f43c14fe3fdbc.webp",
      "/images/delhi/ab51cf6fb930f8.webp",
      "/images/delhi/433e4226abafa8.webp",
      "/images/delhi/e043b33207f9cc.webp"
    ]
  },
  // 5. The Social Stays Okhla - Okhla
  {
    "id": 125,
    "name": "The Social Stays Okhla",
    "badge": "Premium",
    "rating": 4.7,
    "area": "Okhla",
    "location": "Okhla, Delhi",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/6cd908a2505fce.webp",
      "/images/delhi/d7bd4cb7ad1306.webp",
      "/images/delhi/4d4cb1f4c96ba2.webp",
      "/images/delhi/483c4c1bf6f388.webp",
      "/images/delhi/c82bfac6af2201.webp"
    ]
  },
  // 6. Avanta Nehru Place - Nehru Place
  {
    "id": 126,
    "name": "Avanta Nehru Place",
    "badge": "Premium",
    "rating": 4.7,
    "area": "Nehru Place",
    "location": "Nehru Place, Delhi",
    "price": "₹24,999",
    "period": "/ Month",
    "priceFormatted": "₹24,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/88b0450c569a72.webp",
      "/images/delhi/703171259ce23b.webp",
      "/images/delhi/8ce5db2b1910f7.webp",
      "/images/delhi/c584cc5dc182fa.webp",
      "/images/delhi/b4460cd8816b50.webp"
    ]
  },
  // 7. Nukleus Connaught Place - Connaught Place
  {
    "id": 127,
    "name": "Nukleus Connaught Place",
    "badge": "Popular",
    "rating": 5,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹21,999",
    "period": "/ Month",
    "priceFormatted": "₹21,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/4b72fc8c16b139.webp",
      "/images/delhi/cc7531ce73a84a.webp",
      "/images/delhi/bd93bd601bbb92.webp",
      "/images/delhi/ab86622aa0d833.webp",
      "/images/delhi/4e8d3f20a8613c.webp"
    ]
  },
  // 8. Cubebox Saket - Saket
  {
    "id": 128,
    "name": "Cubebox Saket",
    "badge": "Special Offer",
    "rating": 3.2,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹5,999",
    "period": "/ Month",
    "priceFormatted": "₹5,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/fa8aa988fccc67.webp",
      "/images/delhi/d9eee797889c6f.webp",
      "/images/delhi/842fd5407b5515.webp",
      "/images/delhi/3348db5ec76305.webp",
      "/images/delhi/a71d3b00e2179f.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const pageSevenDelhiOfficeCards = pageSevenDehliOfficeCards;

// ============================================================================
// Page 8 cards - top grid (right under the area filter buttons).
// Shown when pagination button 8 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageEightDehliOfficeCards = [
  // 1. Workly B Nehru Place - Nehru Place
  {
    "id": 129,
    "name": "Workly B Nehru Place",
    "badge": "Premium",
    "rating": 4.5,
    "area": "Nehru Place",
    "location": "Nehru Place, Delhi",
    "price": "₹12,999",
    "period": "/ Month",
    "priceFormatted": "₹12,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/f21e82e8121452.webp",
      "/images/delhi/a3cf73c9b75e00.webp",
      "/images/delhi/7aa06622fb584b.webp",
      "/images/delhi/b19cb61d5dc2b8.webp",
      "/images/delhi/58dbd9f2fedef8.webp"
    ]
  },
  // 2. 22 Workspace Connaught Place - Connaught Place
  {
    "id": 130,
    "name": "22 Workspace Connaught Place",
    "badge": "Special Offer",
    "rating": 3.9,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹8,999",
    "period": "/ Month",
    "priceFormatted": "₹8,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/e274d612708502.webp",
      "/images/delhi/c9c5e239ae7f18.webp",
      "/images/delhi/8a1dbfe8b152cb.webp",
      "/images/delhi/9b5229d4460914.webp",
      "/images/delhi/4ed907581fb1d0.webp"
    ]
  },
  // 3. Empowerers 275 Saket - Saket
  {
    "id": 131,
    "name": "Empowerers 275 Saket",
    "badge": "Popular",
    "rating": 5,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹8,999",
    "period": "/ Month",
    "priceFormatted": "₹8,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/0917751bcd983d.webp",
      "/images/delhi/61ad505c80702d.webp",
      "/images/delhi/84ef291b955885.webp",
      "/images/delhi/766d964148aa67.webp",
      "/images/delhi/ef61a22e7cea68.webp"
    ]
  },
  // 4. Stirring Minds Connaught Place - Connaught Place
  {
    "id": 132,
    "name": "Stirring Minds Connaught Place",
    "badge": "Popular",
    "rating": 4.2,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹5,499",
    "period": "/ Month",
    "priceFormatted": "₹5,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/9cd5b2942b1aa8.webp",
      "/images/delhi/d06aa2023cf227.webp",
      "/images/delhi/9d7af3e350173f.webp",
      "/images/delhi/17992c8f58b514.webp",
      "/images/delhi/f7d8dc37f6ce3e.webp"
    ]
  },
  // 5. Empowerers 630 Saket - Saket
  {
    "id": 133,
    "name": "Empowerers 630 Saket",
    "badge": "Verified",
    "rating": null,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/0c14b378a5406d.webp",
      "/images/delhi/02dce42779fdcf.webp",
      "/images/delhi/b06da0f241e46a.webp",
      "/images/delhi/bf06b2353824e3.webp",
      "/images/delhi/dc8b58b3002da4.webp"
    ]
  },
  // 6. TRE Coworks Connaught Place - Connaught Place
  {
    "id": 134,
    "name": "TRE Coworks Connaught Place",
    "badge": "Popular",
    "rating": 4.1,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/246a61a095916b.webp",
      "/images/delhi/4672b907e420a7.webp",
      "/images/delhi/93ffbfc30899b3.webp",
      "/images/delhi/bb86e9a1b102de.webp",
      "/images/delhi/dded0ff6d4ce2a.webp"
    ]
  },
  // 7. Empowerers 262 Saket - Saket
  {
    "id": 135,
    "name": "Empowerers 262 Saket",
    "badge": "Popular",
    "rating": 4.5,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹6,999",
    "period": "/ Month",
    "priceFormatted": "₹6,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/4cb54659d32191.webp",
      "/images/delhi/e8857688db0bc5.webp",
      "/images/delhi/31ed61a63ae920.webp",
      "/images/delhi/df4734bceb16af.webp",
      "/images/delhi/2dd775fec1122c.webp"
    ]
  },
  // 8. Quattro Spaces Connaught Place - Connaught Place
  {
    "id": 136,
    "name": "Quattro Spaces Connaught Place",
    "badge": "Luxury Coworking",
    "rating": 4.9,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹22,000",
    "period": "/ Month",
    "priceFormatted": "₹22,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/7bf57fe50ad034.webp",
      "/images/delhi/40b6cacafebd66.webp",
      "/images/delhi/b8f39f0c7d20be.webp",
      "/images/delhi/449e952009c779.webp",
      "/images/delhi/996151c2554b7b.webp"
    ]
  }
];
// Alias of the list above, kept so other files can import either spelling of the name.
export const pageEightDelhiOfficeCards = pageEightDehliOfficeCards;

// ============================================================================
// Area-specific extra cards.
// These are shown ONLY when an area filter is active, together with the existing cards of that area.
// With no area selected ("All" view) they stay hidden.
// ============================================================================
export const areaExtraOfficeCards = {
  // Extra cards for the "Connaught Place" filter
  "Connaught Place": [
    // 1. Innov8 Connaught Place - Connaught Place
    {
      "id": 1,
      "name": "Innov8 Connaught Place",
      "badge": "Premium",
      "rating": 4.4,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹14,999",
      "period": "/ Month",
      "priceFormatted": "₹14,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/6b3d51f3fb268d.webp",
        "/images/delhi/39d305a591370e.webp",
        "/images/delhi/ba63b29e116ffa.webp",
        "/images/delhi/1cbbe1d42bd373.webp",
        "/images/delhi/be10e7734a573d.webp"
      ]
    },
    // 2. Nukleus R Connaught Place - Connaught Place
    {
      "id": 25,
      "name": "Nukleus R Connaught Place",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹13,999",
      "period": "/ Month",
      "priceFormatted": "₹13,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/64c3aecd14f0a2.webp",
        "/images/delhi/73706c2f26464f.webp",
        "/images/delhi/d3945d60e6d5f0.webp",
        "/images/delhi/810e8a8efa5656.webp",
        "/images/delhi/31d6c8006cc26f.webp"
      ]
    },
    // 3. Apeejay Business Center Connaught Place - Connaught Place
    {
      "id": 44,
      "name": "Apeejay Business Center Connaught Place",
      "badge": "Popular",
      "rating": 4.3,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹12,999",
      "period": "/ Month",
      "priceFormatted": "₹12,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/43d0fe4714f4e9.webp",
        "/images/delhi/73a72d7412c5b4.webp",
        "/images/delhi/d3bf7eff32c78c.webp",
        "/images/delhi/bd591242127d4f.webp",
        "/images/delhi/5af2250b178483.webp"
      ]
    },
    // 4. Awfis Connaught Place - Connaught Place
    {
      "id": 58,
      "name": "Awfis Connaught Place",
      "badge": "Premium",
      "rating": 4.4,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹15,999",
      "period": "/ Month",
      "priceFormatted": "₹15,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/a4e9450efb77e1.webp",
        "/images/delhi/ff552f2ee2ead6.webp",
        "/images/delhi/cdbbcc20713020.webp",
        "/images/delhi/53e2bfd15ecc84.webp",
        "/images/delhi/083193ecd623fb.webp"
      ]
    },
    // 5. Avanta Business Centre B Connaught Place - Connaught Place
    {
      "id": 68,
      "name": "Avanta Business Centre B Connaught Place",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹24,999",
      "period": "/ Month",
      "priceFormatted": "₹24,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/be5eca3e8c5582.webp",
        "/images/delhi/3082d043ea7868.webp",
        "/images/delhi/f9448faf75bf87.webp",
        "/images/delhi/1188fb15d617be.webp",
        "/images/delhi/7e1f010162bad2.webp"
      ]
    },
    // 6. Workingdom B Connaught Place - Connaught Place
    {
      "id": 78,
      "name": "Workingdom B Connaught Place",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹16,999",
      "period": "/ Month",
      "priceFormatted": "₹16,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/74cbb56a46e90c.webp",
        "/images/delhi/373b424d98f3ea.webp",
        "/images/delhi/773d8418c8ca4b.webp",
        "/images/delhi/929b23de08a188.webp",
        "/images/delhi/da9b96c71292e9.webp"
      ]
    },
    // 7. Avanta Business Centre Connaught Place - Connaught Place
    {
      "id": 87,
      "name": "Avanta Business Centre Connaught Place",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹23,999",
      "period": "/ Month",
      "priceFormatted": "₹23,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/fa2da69b6d449a.webp",
        "/images/delhi/2344af3269890d.webp",
        "/images/delhi/90290fcdc619b2.webp",
        "/images/delhi/d87c86160c6bcc.webp",
        "/images/delhi/36f8e2cc74cf4d.webp"
      ]
    },
    // 8. AltF Connaught Place - Connaught Place
    {
      "id": 96,
      "name": "AltF Connaught Place",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹13,999",
      "period": "/ Month",
      "priceFormatted": "₹13,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/a22700ef65e4fa.webp",
        "/images/delhi/e927dfb6b88a7f.webp",
        "/images/delhi/b5a3a8bd434663.webp",
        "/images/delhi/e01c48796f873c.webp",
        "/images/delhi/e6a0f31296118c.webp"
      ]
    },
    // 9. Office On Connaught Place - Connaught Place
    {
      "id": 103,
      "name": "Office On Connaught Place",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/101ead48b4b744.webp",
        "/images/delhi/c2144906396ef7.webp",
        "/images/delhi/91222418440477.webp",
        "/images/delhi/c6a9ce716b0b8f.webp",
        "/images/delhi/0fd8a3a68e33b0.webp"
      ]
    },
    // 10. Start CoWorks Connaught Place - Connaught Place
    {
      "id": 110,
      "name": "Start CoWorks Connaught Place",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ce93ccd5dd8b0c.webp",
        "/images/delhi/82d55f987920b5.webp",
        "/images/delhi/9550ea3e5242b7.webp",
        "/images/delhi/a6d92ebc803da9.webp",
        "/images/delhi/ddc4936c6d470c.webp"
      ]
    },
    // 11. Workingdom Connaught Place - Connaught Place
    {
      "id": 182,
      "name": "Workingdom Connaught Place",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹13,999",
      "period": "/ Month",
      "priceFormatted": "₹13,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/f5b6d414844828.webp",
        "/images/delhi/e67781e4a10e52.webp",
        "/images/delhi/88654cebc36302.webp",
        "/images/delhi/b913d62104d538.webp",
        "/images/delhi/386117102fe77b.webp"
      ]
    },
    // 12. Cube 8 Connaught Place - Connaught Place
    {
      "id": 183,
      "name": "Cube 8 Connaught Place",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹12,999",
      "period": "/ Month",
      "priceFormatted": "₹12,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/3a18a402e041ea.webp",
        "/images/delhi/d3118c7971a2b0.webp",
        "/images/delhi/96b07269eec3b2.webp",
        "/images/delhi/6cc3f3a6abaa9e.webp",
        "/images/delhi/26978f07ec1d57.webp"
      ]
    },
    // 13. Skootr Connaught Place - Connaught Place
    {
      "id": 184,
      "name": "Skootr Connaught Place",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹26,999",
      "period": "/ Month",
      "priceFormatted": "₹26,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/948cf688174503.webp",
        "/images/delhi/eef9223919854b.webp",
        "/images/delhi/0f3ce14fd8be2f.webp",
        "/images/delhi/9add6fffe63491.webp",
        "/images/delhi/930324323e1b83.webp"
      ]
    },
    // 14. Innov8 B Connaught Place - Connaught Place
    {
      "id": 185,
      "name": "Innov8 B Connaught Place",
      "badge": "Verified",
      "rating": null,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹13,499",
      "period": "/ Month",
      "priceFormatted": "₹13,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/8d73bdb1651d7c.webp",
        "/images/delhi/0e8079d6706864.webp",
        "/images/delhi/49a6df8e77fa08.webp",
        "/images/delhi/223cb765aff379.webp",
        "/images/delhi/13d3c3c2c9055e.webp"
      ]
    },
    // 15. Pinnacle Spaces Connaught Place - Connaught Place
    {
      "id": 186,
      "name": "Pinnacle Spaces Connaught Place",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹16,999",
      "period": "/ Month",
      "priceFormatted": "₹16,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/96bd40f8cf571d.webp",
        "/images/delhi/453190d9429aec.webp",
        "/images/delhi/0fe43d0ce0c084.webp",
        "/images/delhi/5269654888fc40.webp"
      ]
    },
    // 16. ConnectHQ Connaught Place - Connaught Place
    {
      "id": 187,
      "name": "ConnectHQ Connaught Place",
      "badge": "Popular",
      "rating": 4,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/a1263c99dbafc9.webp",
        "/images/delhi/98a2fb353b5863.webp",
        "/images/delhi/5dcea754f19890.webp",
        "/images/delhi/40c0900d784f2a.webp",
        "/images/delhi/890867c333bf4d.webp"
      ]
    },
    // 17. Onward Workspaces Connaught Place - Connaught Place
    {
      "id": 188,
      "name": "Onward Workspaces Connaught Place",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹42,999",
      "period": "/ Month",
      "priceFormatted": "₹42,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/556345b02784c3.webp",
        "/images/delhi/c0b84938f091cb.webp",
        "/images/delhi/cb9ba14ac67b82.webp",
        "/images/delhi/5abe81e8dbe17c.webp",
        "/images/delhi/a79316774c573f.webp"
      ]
    },
    // 18. Nukleus Shivaji Stadium Connaught Place - Connaught Place
    {
      "id": 189,
      "name": "Nukleus Shivaji Stadium Connaught Place",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Connaught Place",
      "location": "Connaught Place, Delhi",
      "price": "₹21,999",
      "period": "/ Month",
      "priceFormatted": "₹21,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/478f7d041d93ce.webp",
        "/images/delhi/13073ab084737b.webp",
        "/images/delhi/747254bc75d80e.webp",
        "/images/delhi/31a65ddbb0a0c6.webp",
        "/images/delhi/c354b1bf1d2311.webp"
      ]
    }
  ],
  // Extra cards for the "Malviya Nagar" filter
  "Malviya Nagar": [
    // 19. Brain on Rent Malviya Nagar - Malviya Nagar
    {
      "id": 2,
      "name": "Brain on Rent Malviya Nagar",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Malviya Nagar",
      "location": "Malviya Nagar, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/30a8ed82c234d4.webp",
        "/images/delhi/3ef10e28469b48.webp",
        "/images/delhi/a0311284f86f41.webp",
        "/images/delhi/0010a34a1a70c4.webp",
        "/images/delhi/803a423d6ff17b.webp"
      ]
    },
    // 20. ZO Accelerator Space Malviya Nagar - Malviya Nagar
    {
      "id": 26,
      "name": "ZO Accelerator Space Malviya Nagar",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Malviya Nagar",
      "location": "Malviya Nagar, Delhi",
      "price": "₹26,999",
      "period": "/ Month",
      "priceFormatted": "₹26,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/465ba1a57435f1.webp",
        "/images/delhi/d7860dd921f848.webp",
        "/images/delhi/325b7a539277cd.webp",
        "/images/delhi/346849ad488171.webp",
        "/images/delhi/b0412cac0c281f.webp"
      ]
    },
    // 21. Brain on Rent Malviya Nagar - Malviya Nagar
    {
      "id": 2,
      "name": "Brain on Rent Malviya Nagar",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Malviya Nagar",
      "location": "Malviya Nagar, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/30a8ed82c234d4.webp",
        "/images/delhi/3ef10e28469b48.webp",
        "/images/delhi/a0311284f86f41.webp",
        "/images/delhi/0010a34a1a70c4.webp",
        "/images/delhi/803a423d6ff17b.webp"
      ]
    },
    // 22. ZO Accelerator Space Malviya Nagar - Malviya Nagar
    {
      "id": 26,
      "name": "ZO Accelerator Space Malviya Nagar",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Malviya Nagar",
      "location": "Malviya Nagar, Delhi",
      "price": "₹26,999",
      "period": "/ Month",
      "priceFormatted": "₹26,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/465ba1a57435f1.webp",
        "/images/delhi/d7860dd921f848.webp",
        "/images/delhi/325b7a539277cd.webp",
        "/images/delhi/346849ad488171.webp",
        "/images/delhi/b0412cac0c281f.webp"
      ]
    },
    // 23. Innov8 F Saket - Saket
    {
      "id": 71,
      "name": "Innov8 F Saket",
      "badge": "Premium",
      "rating": 5,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹14,999",
      "period": "/ Month",
      "priceFormatted": "₹14,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/06c275f4c18940.webp",
        "/images/delhi/13016dc56557b5.webp",
        "/images/delhi/f4eadf1e1a6c9f.webp",
        "/images/delhi/c82aca1bba9253.webp",
        "/images/delhi/d1a89eea459f96.webp"
      ]
    },
    // 24. Nukleus Saket - Saket
    {
      "id": 29,
      "name": "Nukleus Saket",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹14,999",
      "period": "/ Month",
      "priceFormatted": "₹14,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/71660a223317bd.webp",
        "/images/delhi/0e56e08398eed6.webp",
        "/images/delhi/6114ce7112c7e8.webp",
        "/images/delhi/c80249bad9f83d.webp",
        "/images/delhi/ca454ffa120095.webp"
      ]
    },
    // 25. 91Springboard Prius Platinum Saket - Saket
    {
      "id": 143,
      "name": "91Springboard Prius Platinum Saket",
      "badge": "Verified",
      "rating": 4.6,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹22,999",
      "period": "/ Month",
      "priceFormatted": "₹22,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/247fd07072aa64.webp",
        "/images/delhi/14c996e2ab3031.webp",
        "/images/delhi/1ee256df8f6756.webp",
        "/images/delhi/2b5ffb48c4fce9.webp",
        "/images/delhi/03756bc625c7d7.webp"
      ]
    },
    // 26. Avanta Business Centre Saket - Saket
    {
      "id": 47,
      "name": "Avanta Business Centre Saket",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹23,999",
      "period": "/ Month",
      "priceFormatted": "₹23,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/30f225efb050e5.webp",
        "/images/delhi/322a34dcaa643a.webp",
        "/images/delhi/b89cc6e1565032.webp",
        "/images/delhi/43cf71bacb975d.webp",
        "/images/delhi/2fa654ec9970dc.webp"
      ]
    },
    // 27. Innov8 Saket - Saket
    {
      "id": 5,
      "name": "Innov8 Saket",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/c93d3f45fe38af.webp",
        "/images/delhi/54d260e5e69264.webp",
        "/images/delhi/d58f33c8c40e77.webp",
        "/images/delhi/52a6794809d0c1.webp",
        "/images/delhi/4a34669ab04eb2.webp"
      ]
    },
    // 28. ThinkValley Saket - Saket
    {
      "id": 146,
      "name": "ThinkValley Saket",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹16,999",
      "period": "/ Month",
      "priceFormatted": "₹16,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/42b7ab8917e57d.webp",
        "/images/delhi/f045f52268a1ae.webp",
        "/images/delhi/3645b3dc3e7b81.webp",
        "/images/delhi/77656d3edb8960.webp",
        "/images/delhi/f495d849cae292.webp"
      ]
    },
    // 29. Spacetime Saket - Saket
    {
      "id": 190,
      "name": "Spacetime Saket",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹12,499",
      "period": "/ Month",
      "priceFormatted": "₹12,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/d0b5662084f11d.webp",
        "/images/delhi/49dba2b65c3a1e.webp",
        "/images/delhi/0a322f299cac02.webp",
        "/images/delhi/c50d348877348d.webp",
        "/images/delhi/d7031f1102986b.webp"
      ]
    }
  ],
  // Extra cards for the "Aerocity" filter
  "Aerocity": [
    // 30. Innov8 Aerocity - Aerocity
    {
      "id": 3,
      "name": "Innov8 Aerocity",
      "badge": "Premium",
      "rating": 5,
      "area": "Aerocity",
      "location": "Aerocity, Delhi",
      "price": "₹22,999",
      "period": "/ Month",
      "priceFormatted": "₹22,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/126b008d3c5133.webp",
        "/images/delhi/adf6ed9aa2cad5.webp",
        "/images/delhi/e0f6bc63250c5f.webp",
        "/images/delhi/f5916f4294d79f.webp",
        "/images/delhi/37e893f9096063.webp"
      ]
    },
    // 31. Cowrks Aerocity - Aerocity
    {
      "id": 27,
      "name": "Cowrks Aerocity",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Aerocity",
      "location": "Aerocity, Delhi",
      "price": "₹24,999",
      "period": "/ Month",
      "priceFormatted": "₹24,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/115dfd99741bb8.webp",
        "/images/delhi/a860e78ffc5a12.webp",
        "/images/delhi/712bafb04d8b48.webp",
        "/images/delhi/a6b17019762907.webp",
        "/images/delhi/d4ec8ad00b6e03.webp"
      ]
    },
    // 32. Atelier ( Cowrks ) Aerocity - Aerocity
    {
      "id": 45,
      "name": "Atelier ( Cowrks ) Aerocity",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Aerocity",
      "location": "Aerocity, Delhi",
      "price": "₹39,999",
      "period": "/ Month",
      "priceFormatted": "₹39,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/3188189c139d08.webp",
        "/images/delhi/906b96f995502e.webp",
        "/images/delhi/633074353d1670.webp",
        "/images/delhi/add14e0622950d.webp",
        "/images/delhi/477d72c7bf6d54.webp"
      ]
    },
    // 33. Wework Aerocity - Aerocity
    {
      "id": 59,
      "name": "Wework Aerocity",
      "badge": "Premium",
      "rating": 5,
      "area": "Aerocity",
      "location": "Aerocity, Delhi",
      "price": "₹34,999",
      "period": "/ Month",
      "priceFormatted": "₹34,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/91b04b4079e783.webp",
        "/images/delhi/cd549147bec5c0.webp",
        "/images/delhi/21478c9c9592dc.webp",
        "/images/delhi/4710e68dc6a1b1.webp",
        "/images/delhi/6894be09ac7cfc.webp"
      ]
    },
    // 34. The Executive Centre Aerocity - Aerocity
    {
      "id": 69,
      "name": "The Executive Centre Aerocity",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Aerocity",
      "location": "Aerocity, Delhi",
      "price": "₹41,999",
      "period": "/ Month",
      "priceFormatted": "₹41,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/91bec13c6ae7e9.webp",
        "/images/delhi/81b31f2a6dea29.webp",
        "/images/delhi/116e838fe7fb7a.webp",
        "/images/delhi/2089aac5853e98.webp",
        "/images/delhi/acf47e5ebcc578.webp"
      ]
    },
    // 35. Synq.work Aerocity - Aerocity
    {
      "id": 79,
      "name": "Synq.work Aerocity",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Aerocity",
      "location": "Aerocity, Delhi",
      "price": "₹31,999",
      "period": "/ Month",
      "priceFormatted": "₹31,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/239399a57efdd7.webp",
        "/images/delhi/1989291da541dc.webp",
        "/images/delhi/8cead01fb426c1.webp",
        "/images/delhi/6ebbe3c5c4edc7.webp",
        "/images/delhi/bd1396b6654a2d.webp"
      ]
    },
    // 36. Table Space Worldmark Aerocity - Aerocity
    {
      "id": 88,
      "name": "Table Space Worldmark Aerocity",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Aerocity",
      "location": "Aerocity, Delhi",
      "price": "₹49,999",
      "period": "/ Month",
      "priceFormatted": "₹49,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/5dea8550e2c1a5.webp",
        "/images/delhi/baee4af9961f27.webp",
        "/images/delhi/f46964ab707e1f.webp",
        "/images/delhi/13034bb370db69.webp",
        "/images/delhi/0a15d1db37dd5b.webp"
      ]
    },
    // 37. Innov8 Aerocity - Aerocity
    {
      "id": 3,
      "name": "Innov8 Aerocity",
      "badge": "Premium",
      "rating": 5,
      "area": "Aerocity",
      "location": "Aerocity, Delhi",
      "price": "₹22,999",
      "period": "/ Month",
      "priceFormatted": "₹22,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/126b008d3c5133.webp",
        "/images/delhi/adf6ed9aa2cad5.webp",
        "/images/delhi/e0f6bc63250c5f.webp",
        "/images/delhi/f5916f4294d79f.webp",
        "/images/delhi/37e893f9096063.webp"
      ]
    },
    // 38. The Executive Centre Aerocity - Aerocity
    {
      "id": 69,
      "name": "The Executive Centre Aerocity",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Aerocity",
      "location": "Aerocity, Delhi",
      "price": "₹41,999",
      "period": "/ Month",
      "priceFormatted": "₹41,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/91bec13c6ae7e9.webp",
        "/images/delhi/81b31f2a6dea29.webp",
        "/images/delhi/116e838fe7fb7a.webp",
        "/images/delhi/2089aac5853e98.webp",
        "/images/delhi/acf47e5ebcc578.webp"
      ]
    },
    // 39. Cowrks Aerocity - Aerocity
    {
      "id": 27,
      "name": "Cowrks Aerocity",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Aerocity",
      "location": "Aerocity, Delhi",
      "price": "₹24,999",
      "period": "/ Month",
      "priceFormatted": "₹24,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/115dfd99741bb8.webp",
        "/images/delhi/a860e78ffc5a12.webp",
        "/images/delhi/712bafb04d8b48.webp",
        "/images/delhi/a6b17019762907.webp",
        "/images/delhi/d4ec8ad00b6e03.webp"
      ]
    },
    // 40. Awfis Ambience Mall Cyber City - Cyber City
    {
      "id": 191,
      "name": "Awfis Ambience Mall Cyber City",
      "badge": "Popular",
      "rating": 4.1,
      "area": "Cyber City",
      "location": "Cyber City, Delhi",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/edde5d5ddf0276.webp",
        "/images/delhi/7c2d874cd9aeb5.webp",
        "/images/delhi/3c28307aebad60.webp",
        "/images/delhi/f14b9a43dc3ee1.webp",
        "/images/delhi/cdb39aa48d0626.webp"
      ]
    },
    // 41. IREP Workspaces Iconic Quattro Udyog Vihar - Udyog Vihar
    {
      "id": 192,
      "name": "IREP Workspaces Iconic Quattro Udyog Vihar",
      "badge": "Verified",
      "rating": 4,
      "area": "Udyog Vihar",
      "location": "Udyog Vihar, Delhi",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b4968803deb69b.webp",
        "/images/delhi/281f27e4540a11.webp",
        "/images/delhi/f2915eea206379.webp",
        "/images/delhi/cbcd523a952057.webp",
        "/images/delhi/3e2c7fbbd75cd7.webp"
      ]
    },
    // 42. The Executive Center DLF Downtown DLF Cyber City - DLF Cyber City
    {
      "id": 193,
      "name": "The Executive Center DLF Downtown DLF Cyber City",
      "badge": "Premium",
      "rating": 5,
      "area": "DLF Cyber City",
      "location": "DLF Cyber City, Delhi",
      "price": "₹59,999",
      "period": "/ Month",
      "priceFormatted": "₹59,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/da9426d8417111.webp",
        "/images/delhi/d8b19c745ed35a.webp",
        "/images/delhi/ce33d3e1921d14.webp",
        "/images/delhi/8d68d0c94fcf73.webp",
        "/images/delhi/f5a4c58f716c20.webp"
      ]
    },
    // 43. Mooz Coworking Sector 24 - Sector 24
    {
      "id": 194,
      "name": "Mooz Coworking Sector 24",
      "badge": "Premium",
      "rating": 4.3,
      "area": "Sector 24",
      "location": "Sector 24, Delhi",
      "price": "₹13,999",
      "period": "/ Month",
      "priceFormatted": "₹13,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b1e673e98862d5.webp",
        "/images/delhi/d4f6c4a7b33ecd.webp",
        "/images/delhi/37edfb0d196ddf.webp",
        "/images/delhi/d9f0f7e52be26f.webp",
        "/images/delhi/fa452face78964.webp"
      ]
    }
  ],
  // Extra cards for the "Mohan Cooperative" filter
  "Mohan Cooperative": [
    // 44. 91Springboard Mohan Cooperative - Mohan Cooperative
    {
      "id": 4,
      "name": "91Springboard Mohan Cooperative",
      "badge": "Popular",
      "rating": 4.4,
      "area": "Mohan Cooperative",
      "location": "Mohan Cooperative, Delhi",
      "price": "₹9,499",
      "period": "/ Month",
      "priceFormatted": "₹9,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/7e7a45ee343c1f.webp",
        "/images/delhi/65f2073b0b6d6a.webp",
        "/images/delhi/d7d2426cf3514d.webp",
        "/images/delhi/a4374313966638.webp",
        "/images/delhi/fca1021719a54c.webp"
      ]
    },
    // 45. AltF Mohan Cooperative - Mohan Cooperative
    {
      "id": 28,
      "name": "AltF Mohan Cooperative",
      "badge": "Popular",
      "rating": 4.2,
      "area": "Mohan Cooperative",
      "location": "Mohan Cooperative, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ba86ae0e09b788.webp",
        "/images/delhi/6149f5fd8b4cf7.webp",
        "/images/delhi/0788fba204125b.webp",
        "/images/delhi/3602f9adfc5bda.webp",
        "/images/delhi/0403e3a2ee2c28.webp"
      ]
    },
    // 46. Awfis Mohan Cooperative - Mohan Cooperative
    {
      "id": 46,
      "name": "Awfis Mohan Cooperative",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Mohan Cooperative",
      "location": "Mohan Cooperative, Delhi",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/80f6eff92e4236.webp",
        "/images/delhi/9ed001faa0db42.webp",
        "/images/delhi/5cf6e156e407b3.webp",
        "/images/delhi/8de5e699617a96.webp",
        "/images/delhi/372aaaa51c0a62.webp"
      ]
    },
    // 47. The Office Pass Mohan Cooperative - Mohan Cooperative
    {
      "id": 60,
      "name": "The Office Pass Mohan Cooperative",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Mohan Cooperative",
      "location": "Mohan Cooperative, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/2e53892890a898.webp",
        "/images/delhi/5172af20e4e46d.webp",
        "/images/delhi/17eed43dfc7e9f.webp",
        "/images/delhi/46516ced5c85da.webp",
        "/images/delhi/c27178ddca228e.webp"
      ]
    },
    // 48. Onward Workspaces Mohan Cooperative - Mohan Cooperative
    {
      "id": 70,
      "name": "Onward Workspaces Mohan Cooperative",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Mohan Cooperative",
      "location": "Mohan Cooperative, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/edf08dbe657675.webp",
        "/images/delhi/b0bfd5e5ac923a.webp",
        "/images/delhi/f854cdb9df962c.webp",
        "/images/delhi/1addba21231c5f.webp",
        "/images/delhi/9dbf646d5d1d0a.webp"
      ]
    },
    // 49. Awfis B Mohan Cooperative - Mohan Cooperative
    {
      "id": 80,
      "name": "Awfis B Mohan Cooperative",
      "badge": "Popular",
      "rating": 4,
      "area": "Mohan Cooperative",
      "location": "Mohan Cooperative, Delhi",
      "price": "₹7,799",
      "period": "/ Month",
      "priceFormatted": "₹7,799 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/6dfc6eb8996318.webp",
        "/images/delhi/ed624eb4a85512.webp",
        "/images/delhi/230fcd83751eeb.webp",
        "/images/delhi/9e59fb8f4db689.webp",
        "/images/delhi/8346b3c4e1df9c.webp"
      ]
    },
    // 50. Spacetime Mohan Cooperative - Mohan Cooperative
    {
      "id": 89,
      "name": "Spacetime Mohan Cooperative",
      "badge": "Popular",
      "rating": 4,
      "area": "Mohan Cooperative",
      "location": "Mohan Cooperative, Delhi",
      "price": "₹11,499",
      "period": "/ Month",
      "priceFormatted": "₹11,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/d55dee5c76c394.webp",
        "/images/delhi/f72b9f57144883.webp",
        "/images/delhi/202232b2d1b68c.webp",
        "/images/delhi/763df9a458fef0.webp",
        "/images/delhi/d164101941d6ae.webp"
      ]
    },
    // 51. Hub Hive 11 Mohan Cooperative - Mohan Cooperative
    {
      "id": 97,
      "name": "Hub Hive 11 Mohan Cooperative",
      "badge": "Popular",
      "rating": 4.1,
      "area": "Mohan Cooperative",
      "location": "Mohan Cooperative, Delhi",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/4f7f99d598498d.webp",
        "/images/delhi/a460d44d5c8951.webp",
        "/images/delhi/ad5488f235e2d5.webp",
        "/images/delhi/7a5c66fffd70c6.webp",
        "/images/delhi/85ba5c6c343644.webp"
      ]
    },
    // 52. Cycowork Mohan Cooperative - Mohan Cooperative
    {
      "id": 104,
      "name": "Cycowork Mohan Cooperative",
      "badge": "Special Offer",
      "rating": 4.3,
      "area": "Mohan Cooperative",
      "location": "Mohan Cooperative, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/54da58bab5ab1a.webp",
        "/images/delhi/af60f95a7f2d8b.webp",
        "/images/delhi/8316749e5a2a10.webp",
        "/images/delhi/63d372c60604da.webp",
        "/images/delhi/909065789a1018.webp"
      ]
    },
    // 53. Hashtag Co-working Mohan Cooperative - Mohan Cooperative
    {
      "id": 111,
      "name": "Hashtag Co-working Mohan Cooperative",
      "badge": "Special Offer",
      "rating": 4.5,
      "area": "Mohan Cooperative",
      "location": "Mohan Cooperative, Delhi",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/2b3edde21d3b46.webp",
        "/images/delhi/41b25fee39a56c.webp",
        "/images/delhi/690daf48053f28.webp",
        "/images/delhi/8c757ca7de1435.webp",
        "/images/delhi/99ed6a8863a18f.webp"
      ]
    },
    // 54. Kiteworx Mathura Road - Mathura Road
    {
      "id": 195,
      "name": "Kiteworx Mathura Road",
      "badge": "Popular",
      "rating": 4,
      "area": "Mathura Road",
      "location": "Mathura Road, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/91184b5c9d0eab.webp",
        "/images/delhi/a281430e0bd28c.webp",
        "/images/delhi/88b9356e139ea0.webp",
        "/images/delhi/9e193e21518f65.webp",
        "/images/delhi/a0ca6d696418a5.webp"
      ]
    }
  ],
  // Extra cards for the "Saket" filter
  "Saket": [
    // 55. Innov8 Saket - Saket
    {
      "id": 5,
      "name": "Innov8 Saket",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/c93d3f45fe38af.webp",
        "/images/delhi/54d260e5e69264.webp",
        "/images/delhi/d58f33c8c40e77.webp",
        "/images/delhi/52a6794809d0c1.webp",
        "/images/delhi/4a34669ab04eb2.webp"
      ]
    },
    // 56. Nukleus Saket - Saket
    {
      "id": 29,
      "name": "Nukleus Saket",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹14,999",
      "period": "/ Month",
      "priceFormatted": "₹14,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/71660a223317bd.webp",
        "/images/delhi/0e56e08398eed6.webp",
        "/images/delhi/6114ce7112c7e8.webp",
        "/images/delhi/c80249bad9f83d.webp",
        "/images/delhi/ca454ffa120095.webp"
      ]
    },
    // 57. Avanta Business Centre Saket - Saket
    {
      "id": 47,
      "name": "Avanta Business Centre Saket",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹23,999",
      "period": "/ Month",
      "priceFormatted": "₹23,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/30f225efb050e5.webp",
        "/images/delhi/322a34dcaa643a.webp",
        "/images/delhi/b89cc6e1565032.webp",
        "/images/delhi/43cf71bacb975d.webp",
        "/images/delhi/2fa654ec9970dc.webp"
      ]
    },
    // 58. Collative Saket - Saket
    {
      "id": 61,
      "name": "Collative Saket",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹26,999",
      "period": "/ Month",
      "priceFormatted": "₹26,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/37a9f7fe967d23.webp",
        "/images/delhi/4353658c06af17.webp",
        "/images/delhi/8a8ccd849ba7fb.webp",
        "/images/delhi/5c181b278a02e0.webp",
        "/images/delhi/2fb149206d1168.webp"
      ]
    },
    // 59. Innov8 F Saket - Saket
    {
      "id": 71,
      "name": "Innov8 F Saket",
      "badge": "Premium",
      "rating": 5,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹14,999",
      "period": "/ Month",
      "priceFormatted": "₹14,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/06c275f4c18940.webp",
        "/images/delhi/13016dc56557b5.webp",
        "/images/delhi/f4eadf1e1a6c9f.webp",
        "/images/delhi/c82aca1bba9253.webp",
        "/images/delhi/d1a89eea459f96.webp"
      ]
    },
    // 60. Buzz by Spacetime Saket - Saket
    {
      "id": 81,
      "name": "Buzz by Spacetime Saket",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/76d3eb73fb2b41.webp",
        "/images/delhi/f884b26a27be84.webp",
        "/images/delhi/c297f5243f1567.webp",
        "/images/delhi/bd1d40787593b7.webp",
        "/images/delhi/2d76979c23f8b9.webp"
      ]
    },
    // 61. Flexihub Saket - Saket
    {
      "id": 90,
      "name": "Flexihub Saket",
      "badge": "Special Offer",
      "rating": 4.4,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b8fae35c28cafa.webp",
        "/images/delhi/817459140039db.webp",
        "/images/delhi/080bca80c9f93f.webp",
        "/images/delhi/12b170085a3c48.webp",
        "/images/delhi/b787c2932f8445.webp"
      ]
    },
    // 62. ZO Space 274 Saket - Saket
    {
      "id": 98,
      "name": "ZO Space 274 Saket",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/700dc115b51970.webp",
        "/images/delhi/267178a2e4f7ff.webp",
        "/images/delhi/18ad3d2615c402.webp",
        "/images/delhi/b4acb4922466e0.webp",
        "/images/delhi/3f10de30cce51d.webp"
      ]
    },
    // 63. The Executive Centre Saket - Saket
    {
      "id": 105,
      "name": "The Executive Centre Saket",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹59,999",
      "period": "/ Month",
      "priceFormatted": "₹59,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b7edbbb9734c78.webp",
        "/images/delhi/da87f18acc150d.webp",
        "/images/delhi/0b387debcf6795.webp",
        "/images/delhi/3c6e15d5e36d7e.webp",
        "/images/delhi/fcf5522cf919d4.webp"
      ]
    },
    // 64. Spacetime Saket - Saket
    {
      "id": 112,
      "name": "Spacetime Saket",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹12,999",
      "period": "/ Month",
      "priceFormatted": "₹12,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/fdac6018f48473.webp",
        "/images/delhi/e4a74c6bc76b63.webp",
        "/images/delhi/d128552c8500e2.webp",
        "/images/delhi/5e0235a0a6f34d.webp",
        "/images/delhi/e8aca90d04ddf8.webp"
      ]
    }
  ],
  // Extra cards for the "Okhla" filter
  "Okhla": [
    // 65. Innov8 Okhla - Okhla
    {
      "id": 6,
      "name": "Innov8 Okhla",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Okhla",
      "location": "Okhla, Delhi",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/144a8b4d5a729c.webp",
        "/images/delhi/0f95255fe87e25.webp",
        "/images/delhi/9374ca14e630c1.webp",
        "/images/delhi/1d332f844e5afb.webp",
        "/images/delhi/5adc57ba3644b8.webp"
      ]
    },
    // 66. AltF Okhla - Okhla
    {
      "id": 30,
      "name": "AltF Okhla",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Okhla",
      "location": "Okhla, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/11ec592c4a2225.webp",
        "/images/delhi/ed8271e0a3c3f2.webp",
        "/images/delhi/56826c14802851.webp",
        "/images/delhi/02497b555d5982.webp",
        "/images/delhi/7fd96a2b5d47f4.webp"
      ]
    },
    // 67. Hub And Oak Okhla - Okhla
    {
      "id": 48,
      "name": "Hub And Oak Okhla",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Okhla",
      "location": "Okhla, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b9d8a98b17a396.webp",
        "/images/delhi/d21cb927df9161.webp",
        "/images/delhi/5a0fe025f3b663.webp",
        "/images/delhi/96b83ea7eca2ac.webp",
        "/images/delhi/be15186b485b0a.webp"
      ]
    },
    // 68. Onward Workspaces ||| Okhla - Okhla
    {
      "id": 62,
      "name": "Onward Workspaces ||| Okhla",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Okhla",
      "location": "Okhla, Delhi",
      "price": "₹11,999",
      "period": "/ Month",
      "priceFormatted": "₹11,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b3f157e5f6b3e0.webp",
        "/images/delhi/38baf9d48eb77d.webp",
        "/images/delhi/a8b469e2c4f562.webp",
        "/images/delhi/541642f2d26697.webp",
        "/images/delhi/9b52068fe2073a.webp"
      ]
    },
    // 69. Desker CoWorking Okhla - Okhla
    {
      "id": 72,
      "name": "Desker CoWorking Okhla",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Okhla",
      "location": "Okhla, Delhi",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/3da8861e6e026d.webp",
        "/images/delhi/03eebc30da855e.webp",
        "/images/delhi/d91a51f3771a41.webp",
        "/images/delhi/6e49c521cf05fd.webp",
        "/images/delhi/95d150773b10ff.webp"
      ]
    },
    // 70. Onward Workspaces Okhla - Okhla
    {
      "id": 82,
      "name": "Onward Workspaces Okhla",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Okhla",
      "location": "Okhla, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/8327fb652f1cf9.webp",
        "/images/delhi/a078d8a057332a.webp",
        "/images/delhi/ceb8fbda5e9b2b.webp",
        "/images/delhi/c5919dc36dd16a.webp",
        "/images/delhi/9c6a122e836d7a.webp"
      ]
    },
    // 71. The Social Stays (formerly ArtBuzz) Okhla - Okhla
    {
      "id": 91,
      "name": "The Social Stays (formerly ArtBuzz) Okhla",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Okhla",
      "location": "Okhla, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/0e8af3cfc1a49f.webp",
        "/images/delhi/f7d959e1c31b0b.webp",
        "/images/delhi/85193db2f31274.webp",
        "/images/delhi/40dc4233aa74cb.webp",
        "/images/delhi/8ccdbeb0bdbbb4.webp"
      ]
    },
    // 72. ABL Workspace Okhla - Okhla
    {
      "id": 99,
      "name": "ABL Workspace Okhla",
      "badge": "Popular",
      "rating": 4.1,
      "area": "Okhla",
      "location": "Okhla, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ad74abf594d778.webp",
        "/images/delhi/974660db8c2972.webp",
        "/images/delhi/dddcd5e5d21f34.webp",
        "/images/delhi/e391eb99758e7f.webp",
        "/images/delhi/2a88a4f8f69ac3.webp"
      ]
    },
    // 73. Workroom Coworking Okhla - Okhla
    {
      "id": 106,
      "name": "Workroom Coworking Okhla",
      "badge": "Special Offer",
      "rating": 4.7,
      "area": "Okhla",
      "location": "Okhla, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/2dac6735455095.webp",
        "/images/delhi/86638099725d08.webp",
        "/images/delhi/ea07c67e6d7e98.webp",
        "/images/delhi/eb5e37f42b8d01.webp",
        "/images/delhi/324b4a701706cc.webp"
      ]
    },
    // 74. UrbanWrk Okhla - Okhla
    {
      "id": 113,
      "name": "UrbanWrk Okhla",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Okhla",
      "location": "Okhla, Delhi",
      "price": "₹24,499",
      "period": "/ Month",
      "priceFormatted": "₹24,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/0d58ec28818d17.webp",
        "/images/delhi/8c8bf4ed678265.webp",
        "/images/delhi/b2d46a633a31d9.webp",
        "/images/delhi/30a30b28c6dc99.webp",
        "/images/delhi/ae2e7bee01fbbe.webp"
      ]
    },
    // 75. Wizworks KS Corporate Tower Sector 16 - Sector 16
    {
      "id": 196,
      "name": "Wizworks KS Corporate Tower Sector 16",
      "badge": "Popular",
      "rating": 4.2,
      "area": "Sector 16",
      "location": "Sector 16, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/4d3b03166bee75.webp",
        "/images/delhi/fb34381c7119f5.webp",
        "/images/delhi/2ca82fea0b1e24.webp",
        "/images/delhi/8c2ff36aa3a9e5.webp",
        "/images/delhi/b3b1920a9afdb3.webp"
      ]
    }
  ],
  // Extra cards for the "Netaji Subhash Place" filter
  "Netaji Subhash Place": [
    // 76. Co-Offiz Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 7,
      "name": "Co-Offiz Netaji Subhash Place",
      "badge": "Popular",
      "rating": 4.3,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/c7cc1bcaf20085.webp",
        "/images/delhi/521427fd720611.webp",
        "/images/delhi/83dbd95c105ba8.webp",
        "/images/delhi/609d7bd708177c.webp",
        "/images/delhi/8c3a7a2ffb6912.webp"
      ]
    },
    // 77. Fume Coworking 2.0 Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 31,
      "name": "Fume Coworking 2.0 Netaji Subhash Place",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/1d7eada36c910e.webp",
        "/images/delhi/d07d54a790a1d7.webp",
        "/images/delhi/c96d518d6b79f8.webp",
        "/images/delhi/5b4e4c2c2e06ef.webp",
        "/images/delhi/181565ce53fd62.webp"
      ]
    },
    // 78. Work Exchange Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 49,
      "name": "Work Exchange Netaji Subhash Place",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/739b238f2284d8.webp",
        "/images/delhi/9c248007e9892f.webp",
        "/images/delhi/a6d0728ce26a7f.webp",
        "/images/delhi/bae1b0682bae64.webp",
        "/images/delhi/20691288c7aafe.webp"
      ]
    },
    // 79. Fume Coworking 1.0 Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 63,
      "name": "Fume Coworking 1.0 Netaji Subhash Place",
      "badge": "Popular",
      "rating": 4.4,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹9,499",
      "period": "/ Month",
      "priceFormatted": "₹9,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/328496f19c85d1.webp",
        "/images/delhi/3d7923e6a936f1.webp",
        "/images/delhi/adae9c16e57d34.webp",
        "/images/delhi/d6a3999e7895d5.webp",
        "/images/delhi/eff35d4ef90fbe.webp"
      ]
    },
    // 80. Supreme Cowork Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 73,
      "name": "Supreme Cowork Netaji Subhash Place",
      "badge": "Popular",
      "rating": 4.4,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/21426566ecd19f.webp",
        "/images/delhi/caea34c5cff8a4.webp",
        "/images/delhi/97075d57649829.webp",
        "/images/delhi/1136cb87aabccd.webp",
        "/images/delhi/751b855698328a.webp"
      ]
    },
    // 81. Oahfeo Business Center Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 83,
      "name": "Oahfeo Business Center Netaji Subhash Place",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/046c508f59a7ca.webp",
        "/images/delhi/e31d911355a58c.webp",
        "/images/delhi/05fdd5e3c0c13c.webp",
        "/images/delhi/d4c8c469bc1409.webp",
        "/images/delhi/730f9832f6df66.webp"
      ]
    },
    // 82. Cosphere Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 92,
      "name": "Cosphere Netaji Subhash Place",
      "badge": "Popular",
      "rating": 5,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/1206b48c24a577.webp",
        "/images/delhi/46f9f04189889b.webp",
        "/images/delhi/92f76cdd9e4e22.webp",
        "/images/delhi/54bb98317f4dfe.webp",
        "/images/delhi/b113a31900a41f.webp"
      ]
    },
    // 83. ASC CO-WORK Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 100,
      "name": "ASC CO-WORK Netaji Subhash Place",
      "badge": "Verified",
      "rating": null,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/4c255063ba4e4f.webp",
        "/images/delhi/89828f57efeff4.webp",
        "/images/delhi/1d46e4463d9677.webp",
        "/images/delhi/c9b5bde89ac5c0.webp"
      ]
    },
    // 84. Galaxy Cowork Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 107,
      "name": "Galaxy Cowork Netaji Subhash Place",
      "badge": "Popular",
      "rating": null,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/115fceff1ea8f3.webp",
        "/images/delhi/dbbd2cdfc5d248.webp",
        "/images/delhi/b284f47b9a0520.webp",
        "/images/delhi/1ef7dd0dda9e41.webp",
        "/images/delhi/7ab82877600b2e.webp"
      ]
    },
    // 85. Fume Coworking 3.0 Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 114,
      "name": "Fume Coworking 3.0 Netaji Subhash Place",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹14,999",
      "period": "/ Month",
      "priceFormatted": "₹14,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/6f1dd2d376a740.webp",
        "/images/delhi/4d8bd8e2a99b52.webp",
        "/images/delhi/7afd9b579aa3aa.webp",
        "/images/delhi/0cf8690f639564.webp",
        "/images/delhi/7966e240834fbe.webp"
      ]
    },
    // 86. Oahfeo DeVibe Ashok Vihar - Ashok Vihar
    {
      "id": 197,
      "name": "Oahfeo DeVibe Ashok Vihar",
      "badge": "Premium",
      "rating": 4.4,
      "area": "Ashok Vihar",
      "location": "Ashok Vihar, Delhi",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ac4e9f7bad63e3.webp",
        "/images/delhi/2cdbcaa88d108c.webp",
        "/images/delhi/27f730685652d4.webp",
        "/images/delhi/2428b787a0d500.webp",
        "/images/delhi/7c3c56c4ae77fe.webp"
      ]
    },
    // 87. Oahfeo Node Ashok Vihar - Ashok Vihar
    {
      "id": 198,
      "name": "Oahfeo Node Ashok Vihar",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Ashok Vihar",
      "location": "Ashok Vihar, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/e97c2ae71a9f59.webp",
        "/images/delhi/e93d7e27a8cb77.webp"
      ]
    }
  ],
  // Extra cards for the "Nehru Place" filter
  "Nehru Place": [
    // 88. 91Springboard Nehru Place - Nehru Place
    {
      "id": 8,
      "name": "91Springboard Nehru Place",
      "badge": "Premium",
      "rating": 4.4,
      "area": "Nehru Place",
      "location": "Nehru Place, Delhi",
      "price": "₹12,999",
      "period": "/ Month",
      "priceFormatted": "₹12,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/4f47695a74fb24.webp",
        "/images/delhi/680914fef49391.webp",
        "/images/delhi/8d5ba36b5bbbc2.webp",
        "/images/delhi/16d39a04101843.webp",
        "/images/delhi/5cecade05fb3ce.webp"
      ]
    },
    // 89. Wolk B Nehru Place - Nehru Place
    {
      "id": 32,
      "name": "Wolk B Nehru Place",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Nehru Place",
      "location": "Nehru Place, Delhi",
      "price": "₹12,499",
      "period": "/ Month",
      "priceFormatted": "₹12,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/0911ae770da519.webp",
        "/images/delhi/26476c66ef7596.webp",
        "/images/delhi/583f3de69d775a.webp",
        "/images/delhi/60a17780db6447.webp",
        "/images/delhi/956184a94812b8.webp"
      ]
    },
    // 90. Avanta Business Centre Nehru Place - Nehru Place
    {
      "id": 50,
      "name": "Avanta Business Centre Nehru Place",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Nehru Place",
      "location": "Nehru Place, Delhi",
      "price": "₹27,999",
      "period": "/ Month",
      "priceFormatted": "₹27,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/4b40012d7ca034.webp",
        "/images/delhi/db29d1a5bdc48b.webp",
        "/images/delhi/eeaef5e1c1efc7.webp",
        "/images/delhi/59b734c6fe5456.webp",
        "/images/delhi/126a6f40c8f895.webp"
      ]
    },
    // 91. Rworkspaces B Nehru Place - Nehru Place
    {
      "id": 64,
      "name": "Rworkspaces B Nehru Place",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Nehru Place",
      "location": "Nehru Place, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/4ddeaeb89bffca.webp",
        "/images/delhi/25cef694d0778d.webp",
        "/images/delhi/8fccd5299e2ea0.webp",
        "/images/delhi/2813b4d49f81e8.webp",
        "/images/delhi/525db17d1fdedd.webp"
      ]
    },
    // 92. Smartworks Nehru Place - Nehru Place
    {
      "id": 74,
      "name": "Smartworks Nehru Place",
      "badge": "Popular",
      "rating": 4.1,
      "area": "Nehru Place",
      "location": "Nehru Place, Delhi",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b2018ace86ba57.webp",
        "/images/delhi/611b575ed3f431.webp",
        "/images/delhi/2670f37f5705fe.webp",
        "/images/delhi/4e059ebda6d8f0.webp",
        "/images/delhi/5aa46474577039.webp"
      ]
    },
    // 93. Workly Nehru Place - Nehru Place
    {
      "id": 84,
      "name": "Workly Nehru Place",
      "badge": "Popular",
      "rating": 4.3,
      "area": "Nehru Place",
      "location": "Nehru Place, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/6bf16c176c32cc.webp",
        "/images/delhi/6a4d8720e49985.webp",
        "/images/delhi/f4d1a62a5134df.webp",
        "/images/delhi/f4872e3c3afd78.webp",
        "/images/delhi/92703db3da2d78.webp"
      ]
    },
    // 94. Wolk Nehru Place - Nehru Place
    {
      "id": 93,
      "name": "Wolk Nehru Place",
      "badge": "Popular",
      "rating": 5,
      "area": "Nehru Place",
      "location": "Nehru Place, Delhi",
      "price": "₹12,499",
      "period": "/ Month",
      "priceFormatted": "₹12,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/f32856ed5f223b.webp",
        "/images/delhi/9bb03cce111065.webp",
        "/images/delhi/415f83e54a5077.webp",
        "/images/delhi/a3703825e44872.webp",
        "/images/delhi/6f927b9d03e26a.webp"
      ]
    },
    // 95. Rworkspaces Nehru Place - Nehru Place
    {
      "id": 101,
      "name": "Rworkspaces Nehru Place",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Nehru Place",
      "location": "Nehru Place, Delhi",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/c9076a36a57165.webp",
        "/images/delhi/48f5f498febc00.webp",
        "/images/delhi/1b6a94e2c2799f.webp",
        "/images/delhi/d2786f9b254ee0.webp",
        "/images/delhi/0727335b59012d.webp"
      ]
    },
    // 96. Classic Converge Nehru Place - Nehru Place
    {
      "id": 108,
      "name": "Classic Converge Nehru Place",
      "badge": "Popular",
      "rating": 5,
      "area": "Nehru Place",
      "location": "Nehru Place, Delhi",
      "price": "₹12,499",
      "period": "/ Month",
      "priceFormatted": "₹12,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/6e862d40c88549.webp",
        "/images/delhi/ef6d59c84e6b04.webp",
        "/images/delhi/3c82ec5c39ca25.webp",
        "/images/delhi/f72fd5b6b4f2f7.webp",
        "/images/delhi/c876bc504859f3.webp"
      ]
    },
    // 97. Cubeecle Business Centre Nehru Place - Nehru Place
    {
      "id": 115,
      "name": "Cubeecle Business Centre Nehru Place",
      "badge": "Verified",
      "rating": null,
      "area": "Nehru Place",
      "location": "Nehru Place, Delhi",
      "price": "₹12,999",
      "period": "/ Month",
      "priceFormatted": "₹12,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/4ba64583c4f0ae.webp",
        "/images/delhi/b70e2cce766a9d.webp",
        "/images/delhi/00910c884ad3b7.webp",
        "/images/delhi/cf549618cfa384.webp",
        "/images/delhi/c79577963cd51a.webp"
      ]
    }
  ],
  // Extra cards for the "Janakpuri" filter
  "Janakpuri": [
    // 98. Spring House SHDL001 Janakpuri - Janakpuri
    {
      "id": 9,
      "name": "Spring House SHDL001 Janakpuri",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/36f698beebeb12.webp",
        "/images/delhi/ba62bcd810d5ad.webp",
        "/images/delhi/73555bae3889ef.webp",
        "/images/delhi/b90a97d6f9a4c5.webp",
        "/images/delhi/1594376d4fc150.webp"
      ]
    },
    // 99. Co-Offiz Janakpuri - Janakpuri
    {
      "id": 33,
      "name": "Co-Offiz Janakpuri",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ab6350fbf9d2b9.webp",
        "/images/delhi/c073636e70c988.webp",
        "/images/delhi/01864a070b4e6e.webp",
        "/images/delhi/bd6e3a36250347.webp",
        "/images/delhi/08ec288dceae68.webp"
      ]
    },
    // 100. Spring House SHDL002 Janakpuri - Janakpuri
    {
      "id": 51,
      "name": "Spring House SHDL002 Janakpuri",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/715c2e722f814b.webp",
        "/images/delhi/59ffce1c0decab.webp",
        "/images/delhi/1cecdcac00ec40.webp",
        "/images/delhi/fe8e21a5a991a3.webp",
        "/images/delhi/eaef7ec3f8290b.webp"
      ]
    },
    // 101. The Club Co Janakpuri - Janakpuri
    {
      "id": 65,
      "name": "The Club Co Janakpuri",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/644839e33d59b9.webp",
        "/images/delhi/ba2d23a57a4aa0.webp",
        "/images/delhi/bc0d3d158ebe7c.webp",
        "/images/delhi/37dfd33c67a3ba.webp",
        "/images/delhi/2786bf387f9351.webp"
      ]
    },
    // 102. Spring House SHDL003 Janakpuri - Janakpuri
    {
      "id": 75,
      "name": "Spring House SHDL003 Janakpuri",
      "badge": "Premium",
      "rating": 5,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ce0ffde86eae91.webp",
        "/images/delhi/3f3bf79202b8f2.webp",
        "/images/delhi/19049291b4c897.webp",
        "/images/delhi/bfc1067012e796.webp",
        "/images/delhi/f3d20766fd319e.webp"
      ]
    },
    // 103. Purple Co-working Janakpuri - Janakpuri
    {
      "id": 85,
      "name": "Purple Co-working Janakpuri",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/344c83ce5102be.webp",
        "/images/delhi/a0a955ca0cfca2.webp",
        "/images/delhi/3633d314ef8999.webp",
        "/images/delhi/15a26f54c0a279.webp",
        "/images/delhi/814c1b6ca92ffd.webp"
      ]
    },
    // 104. Spring House SHDL006 Janakpuri - Janakpuri
    {
      "id": 94,
      "name": "Spring House SHDL006 Janakpuri",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/8a3a36c42ff04b.webp",
        "/images/delhi/a8718e49195b84.webp",
        "/images/delhi/58c7fb1a6b3109.webp",
        "/images/delhi/f7c3a6a799c439.webp",
        "/images/delhi/2cfe6c722bf1e0.webp"
      ]
    },
    // 105. The Club Co Janakpuri - Janakpuri
    {
      "id": 65,
      "name": "The Club Co Janakpuri",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/644839e33d59b9.webp",
        "/images/delhi/ba2d23a57a4aa0.webp",
        "/images/delhi/bc0d3d158ebe7c.webp",
        "/images/delhi/37dfd33c67a3ba.webp",
        "/images/delhi/2786bf387f9351.webp"
      ]
    },
    // 106. Co-Offiz Janakpuri - Janakpuri
    {
      "id": 33,
      "name": "Co-Offiz Janakpuri",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ab6350fbf9d2b9.webp",
        "/images/delhi/c073636e70c988.webp",
        "/images/delhi/01864a070b4e6e.webp",
        "/images/delhi/bd6e3a36250347.webp",
        "/images/delhi/08ec288dceae68.webp"
      ]
    },
    // 107. Purple Co-working Janakpuri - Janakpuri
    {
      "id": 85,
      "name": "Purple Co-working Janakpuri",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/344c83ce5102be.webp",
        "/images/delhi/a0a955ca0cfca2.webp",
        "/images/delhi/3633d314ef8999.webp",
        "/images/delhi/15a26f54c0a279.webp",
        "/images/delhi/814c1b6ca92ffd.webp"
      ]
    },
    // 108. Work & Thrive Dwarka - Dwarka
    {
      "id": 199,
      "name": "Work & Thrive Dwarka",
      "badge": "Premium",
      "rating": 4.6,
      "area": "Dwarka",
      "location": "Dwarka, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/21b5710cb9735f.webp",
        "/images/delhi/284388bbe0ea4b.webp",
        "/images/delhi/120539fed2adae.webp",
        "/images/delhi/c528ddff5db2b1.webp",
        "/images/delhi/c945e034a02c7c.webp"
      ]
    },
    // 109. U.S.Coworking Dwarka - Dwarka
    {
      "id": 200,
      "name": "U.S.Coworking Dwarka",
      "badge": "Popular",
      "rating": 4.1,
      "area": "Dwarka",
      "location": "Dwarka, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/8530b18a7b904a.webp",
        "/images/delhi/6d47f18d080c72.webp",
        "/images/delhi/82efdcba2d8f78.webp",
        "/images/delhi/f1394f8f48ad63.webp",
        "/images/delhi/f1a4d2058176c6.webp"
      ]
    },
    // 110. Cozywork Tilak Nagar - Tilak Nagar
    {
      "id": 235,
      "name": "Cozywork Tilak Nagar",
      "badge": "Verified",
      "rating": null,
      "area": "Tilak Nagar",
      "location": "Tilak Nagar, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/8561e63639fcb7.webp",
        "/images/delhi/55984f9081cc36.webp",
        "/images/delhi/a74ea198a677e5.webp",
        "/images/delhi/5c57b62f4e19c1.webp",
        "/images/delhi/fdb5e4dbb20e9b.webp"
      ]
    }
  ],
  // Extra cards for the "South Delhi" filter
  "South Delhi": [
    // 111. IKSANA Workspaces by Pannal South Delhi - South Delhi
    {
      "id": 10,
      "name": "IKSANA Workspaces by Pannal South Delhi",
      "badge": "Popular",
      "rating": 4.8,
      "area": "South Delhi",
      "location": "South Delhi, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/19ba25dfe67564.webp",
        "/images/delhi/65fa044472188c.webp",
        "/images/delhi/b52d8248df64a6.webp",
        "/images/delhi/be97523d0efc1c.webp",
        "/images/delhi/a8ab138c9dda7c.webp"
      ]
    },
    // 112. Zing Space 381 South Delhi - South Delhi
    {
      "id": 34,
      "name": "Zing Space 381 South Delhi",
      "badge": "Popular",
      "rating": 4.9,
      "area": "South Delhi",
      "location": "South Delhi, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/10c2eab5e44e4c.webp",
        "/images/delhi/8f21aec84849d5.webp",
        "/images/delhi/bf716f56439ec8.webp",
        "/images/delhi/1935de845e41ac.webp",
        "/images/delhi/ea49dd1961c839.webp"
      ]
    },
    // 113. CorporatEdge South Delhi - South Delhi
    {
      "id": 52,
      "name": "CorporatEdge South Delhi",
      "badge": "Verified",
      "rating": null,
      "area": "South Delhi",
      "location": "South Delhi, Delhi",
      "price": "₹44,999",
      "period": "/ Month",
      "priceFormatted": "₹44,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/8c8a638a5aaac9.webp",
        "/images/delhi/54041b31da1fba.webp",
        "/images/delhi/6ca6f0f307a468.webp",
        "/images/delhi/f44d0a00470c98.webp",
        "/images/delhi/e4263ac0d5cd6d.webp"
      ]
    },
    // 114. IKSANA Workspaces by Pannal South Delhi - South Delhi
    {
      "id": 10,
      "name": "IKSANA Workspaces by Pannal South Delhi",
      "badge": "Popular",
      "rating": 4.8,
      "area": "South Delhi",
      "location": "South Delhi, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/19ba25dfe67564.webp",
        "/images/delhi/65fa044472188c.webp",
        "/images/delhi/b52d8248df64a6.webp",
        "/images/delhi/be97523d0efc1c.webp",
        "/images/delhi/a8ab138c9dda7c.webp"
      ]
    },
    // 115. Flexihub Saket - Saket
    {
      "id": 90,
      "name": "Flexihub Saket",
      "badge": "Special Offer",
      "rating": 4.4,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b8fae35c28cafa.webp",
        "/images/delhi/817459140039db.webp",
        "/images/delhi/080bca80c9f93f.webp",
        "/images/delhi/12b170085a3c48.webp",
        "/images/delhi/b787c2932f8445.webp"
      ]
    },
    // 116. MIO Coworks Saket - Saket
    {
      "id": 139,
      "name": "MIO Coworks Saket",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹12,999",
      "period": "/ Month",
      "priceFormatted": "₹12,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/09432a32146be7.webp",
        "/images/delhi/4afe7a7e787f03.webp",
        "/images/delhi/f93acce530d2a2.webp",
        "/images/delhi/0036fc6990d441.webp",
        "/images/delhi/60bfd1d3584dab.webp"
      ]
    },
    // 117. ZO Space 274 Saket - Saket
    {
      "id": 98,
      "name": "ZO Space 274 Saket",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/700dc115b51970.webp",
        "/images/delhi/267178a2e4f7ff.webp",
        "/images/delhi/18ad3d2615c402.webp",
        "/images/delhi/b4acb4922466e0.webp",
        "/images/delhi/3f10de30cce51d.webp"
      ]
    },
    // 118. Buzz by Spacetime Saket - Saket
    {
      "id": 81,
      "name": "Buzz by Spacetime Saket",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/76d3eb73fb2b41.webp",
        "/images/delhi/f884b26a27be84.webp",
        "/images/delhi/c297f5243f1567.webp",
        "/images/delhi/bd1d40787593b7.webp",
        "/images/delhi/2d76979c23f8b9.webp"
      ]
    },
    // 119. SupremeWork Chattarpur - Chattarpur
    {
      "id": 147,
      "name": "SupremeWork Chattarpur",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Chattarpur",
      "location": "Chattarpur, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/0decd08bb9875b.webp",
        "/images/delhi/064858e7a2ca52.webp",
        "/images/delhi/2231515cc4ee01.webp",
        "/images/delhi/3c75886769a72a.webp",
        "/images/delhi/0aa76087093312.webp"
      ]
    },
    // 120. ThinkHaus Saket - Saket
    {
      "id": 148,
      "name": "ThinkHaus Saket",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹11,999",
      "period": "/ Month",
      "priceFormatted": "₹11,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b0241860a738b1.webp",
        "/images/delhi/44b1228ac7c6f0.webp",
        "/images/delhi/5f553c5270855d.webp",
        "/images/delhi/448dd85b2aa2df.webp",
        "/images/delhi/7f226f3baf13f2.webp"
      ]
    }
  ],
  // Extra cards for the "Dwarka Delhi" filter
  "Dwarka Delhi": [
    // 121. Workingdom Dwarka Delhi - Dwarka Delhi
    {
      "id": 11,
      "name": "Workingdom Dwarka Delhi",
      "badge": "Popular",
      "rating": 4.4,
      "area": "Dwarka Delhi",
      "location": "Dwarka Delhi, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ddc4ffd6e7f0f4.webp",
        "/images/delhi/d69758ff08def1.webp",
        "/images/delhi/3a1317de0564fb.webp",
        "/images/delhi/ace3822406a202.webp",
        "/images/delhi/d24d25e3b69d94.webp"
      ]
    },
    // 122. YC Coworking Dwarka Delhi - Dwarka Delhi
    {
      "id": 35,
      "name": "YC Coworking Dwarka Delhi",
      "badge": "Popular",
      "rating": 4.1,
      "area": "Dwarka Delhi",
      "location": "Dwarka Delhi, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/2b822dc770f66e.webp",
        "/images/delhi/c0bc97afd6a0cc.webp",
        "/images/delhi/be380085d5c395.webp",
        "/images/delhi/602e0d9281097c.webp",
        "/images/delhi/b69ae39afd2962.webp"
      ]
    },
    // 123. Invento Workspaces 12A Dwarka Delhi - Dwarka Delhi
    {
      "id": 53,
      "name": "Invento Workspaces 12A Dwarka Delhi",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Dwarka Delhi",
      "location": "Dwarka Delhi, Delhi",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/440cc036ab8994.webp",
        "/images/delhi/b56ee7e69e2c20.webp",
        "/images/delhi/ffd055bf5a80ae.webp",
        "/images/delhi/a57c1f7928697b.webp",
        "/images/delhi/94936ef4192daf.webp"
      ]
    },
    // 124. Spacify Dwarka Delhi - Dwarka Delhi
    {
      "id": 66,
      "name": "Spacify Dwarka Delhi",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Dwarka Delhi",
      "location": "Dwarka Delhi, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/61ddfd7bf4f366.webp",
        "/images/delhi/c4f62011e42929.webp",
        "/images/delhi/276e1adebfd519.webp",
        "/images/delhi/47c7f5a8f507fb.webp",
        "/images/delhi/6a4825daecbcb4.webp"
      ]
    },
    // 125. Peer 2 Desk Dwarka Delhi - Dwarka Delhi
    {
      "id": 76,
      "name": "Peer 2 Desk Dwarka Delhi",
      "badge": "Popular",
      "rating": 5,
      "area": "Dwarka Delhi",
      "location": "Dwarka Delhi, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/f1a04d57669725.webp",
        "/images/delhi/ff1149ed31b7f1.webp",
        "/images/delhi/7570c29e0dbe3a.webp",
        "/images/delhi/6d28396ec49253.webp",
        "/images/delhi/0739cced9a6b6d.webp"
      ]
    },
    // 126. Work and Beyond Dwarka Delhi - Dwarka Delhi
    {
      "id": 86,
      "name": "Work and Beyond Dwarka Delhi",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Dwarka Delhi",
      "location": "Dwarka Delhi, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/f7108daf2d4ca8.webp",
        "/images/delhi/5951b2bd610503.webp",
        "/images/delhi/07df800caf1bb1.webp",
        "/images/delhi/dc792527dfc18e.webp",
        "/images/delhi/797d02ec5cce43.webp"
      ]
    },
    // 127. TCW Unity Work Space Dwarka Delhi - Dwarka Delhi
    {
      "id": 95,
      "name": "TCW Unity Work Space Dwarka Delhi",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Dwarka Delhi",
      "location": "Dwarka Delhi, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/94e694916c2c4e.webp",
        "/images/delhi/d63438218d7d7b.webp",
        "/images/delhi/cf490b9157e06b.webp",
        "/images/delhi/4f76446916011d.webp",
        "/images/delhi/8bd6d6861f9f3e.webp"
      ]
    },
    // 128. Work Exchange Dwarka Delhi - Dwarka Delhi
    {
      "id": 102,
      "name": "Work Exchange Dwarka Delhi",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Dwarka Delhi",
      "location": "Dwarka Delhi, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/d4c23db6086703.webp",
        "/images/delhi/ac3670a65c5c0f.webp",
        "/images/delhi/ba3865aec4b2f7.webp",
        "/images/delhi/e5cfbc51dad3fa.webp",
        "/images/delhi/1a5e94213bf9c2.webp"
      ]
    },
    // 129. Creativity Cove Dwarka Delhi - Dwarka Delhi
    {
      "id": 109,
      "name": "Creativity Cove Dwarka Delhi",
      "badge": "Special Offer",
      "rating": 4.3,
      "area": "Dwarka Delhi",
      "location": "Dwarka Delhi, Delhi",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/a6ca6475c16b8e.webp",
        "/images/delhi/d85d9da2a96a35.webp",
        "/images/delhi/89fd8d30835e02.webp",
        "/images/delhi/74b20024471fe1.webp",
        "/images/delhi/97c229788a314c.webp"
      ]
    },
    // 130. TCW Unity Work Space B Dwarka Delhi - Dwarka Delhi
    {
      "id": 116,
      "name": "TCW Unity Work Space B Dwarka Delhi",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Dwarka Delhi",
      "location": "Dwarka Delhi, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/a5839b95c0907d.webp",
        "/images/delhi/24211e9a44e852.webp",
        "/images/delhi/177f3f6083688c.webp",
        "/images/delhi/f32d4ed5b7f0c4.webp",
        "/images/delhi/5d5ef39d8e39cc.webp"
      ]
    },
    // 131. Master Space Najafgarh - Najafgarh
    {
      "id": 201,
      "name": "Master Space Najafgarh",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Najafgarh",
      "location": "Najafgarh, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/dbbda1cb3ba8d5.webp",
        "/images/delhi/801945fde95049.webp",
        "/images/delhi/a68ce08aa1a426.webp",
        "/images/delhi/f7255908323563.webp",
        "/images/delhi/c6296b4e4865c8.webp"
      ]
    },
    // 132. Cowynd Sector 19 Dwarka - Sector 19 Dwarka
    {
      "id": 227,
      "name": "Cowynd Sector 19 Dwarka",
      "badge": "Popular",
      "rating": null,
      "area": "Sector 19 Dwarka",
      "location": "Sector 19 Dwarka, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/fb19a44f395c54.webp",
        "/images/delhi/5ce56500b4fd55.webp",
        "/images/delhi/04cd8b95a0eec0.webp",
        "/images/delhi/ba5b6099212ba9.webp",
        "/images/delhi/5250eec58b0512.webp"
      ]
    }
  ],
  // Extra cards for the "Rohini" filter
  "Rohini": [
    // 133. Team Station Rohini - Rohini
    {
      "id": 12,
      "name": "Team Station Rohini",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Rohini",
      "location": "Rohini, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/08e43567ae45c5.webp",
        "/images/delhi/3fedddf1454010.webp",
        "/images/delhi/8ded29b15dc8ef.webp",
        "/images/delhi/56e4683b036bac.webp",
        "/images/delhi/7ee8b01d952601.webp"
      ]
    },
    // 134. Linkup Coworking Space Rohini - Rohini
    {
      "id": 36,
      "name": "Linkup Coworking Space Rohini",
      "badge": "Verified",
      "rating": null,
      "area": "Rohini",
      "location": "Rohini, Delhi",
      "price": "₹4,000",
      "period": "/ Month",
      "priceFormatted": "₹4,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/3295c74a0d535a.webp",
        "/images/delhi/31fe8139a6756a.webp",
        "/images/delhi/7353c5507ea2dd.webp",
        "/images/delhi/166db7c8b4db05.webp",
        "/images/delhi/27bc3ad513dd6b.webp"
      ]
    },
    // 135. Brainy Colony Rohini - Rohini
    {
      "id": 54,
      "name": "Brainy Colony Rohini",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Rohini",
      "location": "Rohini, Delhi",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/9c46c8f9d89b75.webp",
        "/images/delhi/66c543de3e1167.webp",
        "/images/delhi/f955091be77a51.webp",
        "/images/delhi/0a277e2a167248.webp"
      ]
    },
    // 136. Martini Rohini - Rohini
    {
      "id": 67,
      "name": "Martini Rohini",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Rohini",
      "location": "Rohini, Delhi",
      "price": "₹8,500",
      "period": "/ Month",
      "priceFormatted": "₹8,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b3d0ed1ab8e910.webp",
        "/images/delhi/3110004e1ca8be.webp",
        "/images/delhi/d6ba73095fc622.webp",
        "/images/delhi/14136fe7370d36.webp",
        "/images/delhi/b76ec348316879.webp"
      ]
    },
    // 137. Sab Co-working Rohini - Rohini
    {
      "id": 77,
      "name": "Sab Co-working Rohini",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Rohini",
      "location": "Rohini, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b4ef2eb39e224c.webp",
        "/images/delhi/9305e2027b116f.webp",
        "/images/delhi/45f6ef78d73bb0.webp",
        "/images/delhi/9c7e24f2456200.webp"
      ]
    },
    // 138. Linkup Coworking Space Rohini - Rohini
    {
      "id": 36,
      "name": "Linkup Coworking Space Rohini",
      "badge": "Verified",
      "rating": null,
      "area": "Rohini",
      "location": "Rohini, Delhi",
      "price": "₹4,000",
      "period": "/ Month",
      "priceFormatted": "₹4,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/3295c74a0d535a.webp",
        "/images/delhi/31fe8139a6756a.webp",
        "/images/delhi/7353c5507ea2dd.webp",
        "/images/delhi/166db7c8b4db05.webp",
        "/images/delhi/27bc3ad513dd6b.webp"
      ]
    },
    // 139. Team Station Rohini - Rohini
    {
      "id": 12,
      "name": "Team Station Rohini",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Rohini",
      "location": "Rohini, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/08e43567ae45c5.webp",
        "/images/delhi/3fedddf1454010.webp",
        "/images/delhi/8ded29b15dc8ef.webp",
        "/images/delhi/56e4683b036bac.webp",
        "/images/delhi/7ee8b01d952601.webp"
      ]
    },
    // 140. Sab Co-working Rohini - Rohini
    {
      "id": 77,
      "name": "Sab Co-working Rohini",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Rohini",
      "location": "Rohini, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b4ef2eb39e224c.webp",
        "/images/delhi/9305e2027b116f.webp",
        "/images/delhi/45f6ef78d73bb0.webp",
        "/images/delhi/9c7e24f2456200.webp"
      ]
    },
    // 141. Brainy Colony Rohini - Rohini
    {
      "id": 54,
      "name": "Brainy Colony Rohini",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Rohini",
      "location": "Rohini, Delhi",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/9c46c8f9d89b75.webp",
        "/images/delhi/66c543de3e1167.webp",
        "/images/delhi/f955091be77a51.webp",
        "/images/delhi/0a277e2a167248.webp"
      ]
    },
    // 142. Martini Rohini - Rohini
    {
      "id": 67,
      "name": "Martini Rohini",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Rohini",
      "location": "Rohini, Delhi",
      "price": "₹8,500",
      "period": "/ Month",
      "priceFormatted": "₹8,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b3d0ed1ab8e910.webp",
        "/images/delhi/3110004e1ca8be.webp",
        "/images/delhi/d6ba73095fc622.webp",
        "/images/delhi/14136fe7370d36.webp",
        "/images/delhi/b76ec348316879.webp"
      ]
    },
    // 143. Folk us Paschim Vihar - Paschim Vihar
    {
      "id": 202,
      "name": "Folk us Paschim Vihar",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Paschim Vihar",
      "location": "Paschim Vihar, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/60dcbc9fbd485e.webp",
        "/images/delhi/29d8cf14940ac2.webp",
        "/images/delhi/85356626f8cdc2.webp",
        "/images/delhi/c5cb208dac0045.webp",
        "/images/delhi/a9b4b3e57732f7.webp"
      ]
    },
    // 144. Office Cabin Paschim Vihar - Paschim Vihar
    {
      "id": 203,
      "name": "Office Cabin Paschim Vihar",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Paschim Vihar",
      "location": "Paschim Vihar, Delhi",
      "price": "₹10,999",
      "period": "/ Month",
      "priceFormatted": "₹10,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/e2a44bdae9929d.webp",
        "/images/delhi/7881166eecd05d.webp",
        "/images/delhi/96c2910f932525.webp",
        "/images/delhi/95d781dbc0c410.webp",
        "/images/delhi/0116569484cebf.webp"
      ]
    },
    // 145. Vistara Co Work Space Rohini Sector 22 - Rohini Sector 22
    {
      "id": 225,
      "name": "Vistara Co Work Space Rohini Sector 22",
      "badge": "Verified",
      "rating": null,
      "area": "Rohini Sector 22",
      "location": "Rohini Sector 22, Delhi",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/a3a1723e626b7c.webp",
        "/images/delhi/24f816c410c5ce.webp",
        "/images/delhi/cfc5d42ec3721f.webp",
        "/images/delhi/aaa5745faea14b.webp",
        "/images/delhi/c2775fb5f0061b.webp"
      ]
    }
  ],
  // Extra cards for the "Pitampura" filter
  "Pitampura": [
    // 146. Team Station Rohini - Rohini
    {
      "id": 12,
      "name": "Team Station Rohini",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Rohini",
      "location": "Rohini, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/08e43567ae45c5.webp",
        "/images/delhi/3fedddf1454010.webp",
        "/images/delhi/8ded29b15dc8ef.webp",
        "/images/delhi/56e4683b036bac.webp",
        "/images/delhi/7ee8b01d952601.webp"
      ]
    },
    // 147. Linkup Coworking Space Rohini - Rohini
    {
      "id": 36,
      "name": "Linkup Coworking Space Rohini",
      "badge": "Verified",
      "rating": null,
      "area": "Rohini",
      "location": "Rohini, Delhi",
      "price": "₹4,000",
      "period": "/ Month",
      "priceFormatted": "₹4,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/3295c74a0d535a.webp",
        "/images/delhi/31fe8139a6756a.webp",
        "/images/delhi/7353c5507ea2dd.webp",
        "/images/delhi/166db7c8b4db05.webp",
        "/images/delhi/27bc3ad513dd6b.webp"
      ]
    },
    // 148. Work Exchange Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 49,
      "name": "Work Exchange Netaji Subhash Place",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/739b238f2284d8.webp",
        "/images/delhi/9c248007e9892f.webp",
        "/images/delhi/a6d0728ce26a7f.webp",
        "/images/delhi/bae1b0682bae64.webp",
        "/images/delhi/20691288c7aafe.webp"
      ]
    },
    // 149. Fume Coworking 2.0 Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 31,
      "name": "Fume Coworking 2.0 Netaji Subhash Place",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/1d7eada36c910e.webp",
        "/images/delhi/d07d54a790a1d7.webp",
        "/images/delhi/c96d518d6b79f8.webp",
        "/images/delhi/5b4e4c2c2e06ef.webp",
        "/images/delhi/181565ce53fd62.webp"
      ]
    },
    // 150. Co-Offiz Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 7,
      "name": "Co-Offiz Netaji Subhash Place",
      "badge": "Popular",
      "rating": 4.3,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/c7cc1bcaf20085.webp",
        "/images/delhi/521427fd720611.webp",
        "/images/delhi/83dbd95c105ba8.webp",
        "/images/delhi/609d7bd708177c.webp",
        "/images/delhi/8c3a7a2ffb6912.webp"
      ]
    },
    // 151. Fume Coworking 3.0 Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 114,
      "name": "Fume Coworking 3.0 Netaji Subhash Place",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹14,999",
      "period": "/ Month",
      "priceFormatted": "₹14,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/6f1dd2d376a740.webp",
        "/images/delhi/4d8bd8e2a99b52.webp",
        "/images/delhi/7afd9b579aa3aa.webp",
        "/images/delhi/0cf8690f639564.webp",
        "/images/delhi/7966e240834fbe.webp"
      ]
    },
    // 152. Fume Coworking 1.0 Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 63,
      "name": "Fume Coworking 1.0 Netaji Subhash Place",
      "badge": "Popular",
      "rating": 4.4,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹9,499",
      "period": "/ Month",
      "priceFormatted": "₹9,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/328496f19c85d1.webp",
        "/images/delhi/3d7923e6a936f1.webp",
        "/images/delhi/adae9c16e57d34.webp",
        "/images/delhi/d6a3999e7895d5.webp",
        "/images/delhi/eff35d4ef90fbe.webp"
      ]
    },
    // 153. Galaxy Cowork Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 107,
      "name": "Galaxy Cowork Netaji Subhash Place",
      "badge": "Popular",
      "rating": null,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/115fceff1ea8f3.webp",
        "/images/delhi/dbbd2cdfc5d248.webp",
        "/images/delhi/b284f47b9a0520.webp",
        "/images/delhi/1ef7dd0dda9e41.webp",
        "/images/delhi/7ab82877600b2e.webp"
      ]
    },
    // 154. Brainy Colony Rohini - Rohini
    {
      "id": 54,
      "name": "Brainy Colony Rohini",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Rohini",
      "location": "Rohini, Delhi",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/9c46c8f9d89b75.webp",
        "/images/delhi/66c543de3e1167.webp",
        "/images/delhi/f955091be77a51.webp",
        "/images/delhi/0a277e2a167248.webp"
      ]
    },
    // 155. Supreme Cowork Netaji Subhash Place - Netaji Subhash Place
    {
      "id": 73,
      "name": "Supreme Cowork Netaji Subhash Place",
      "badge": "Popular",
      "rating": 4.4,
      "area": "Netaji Subhash Place",
      "location": "Netaji Subhash Place, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/21426566ecd19f.webp",
        "/images/delhi/caea34c5cff8a4.webp",
        "/images/delhi/97075d57649829.webp",
        "/images/delhi/1136cb87aabccd.webp",
        "/images/delhi/751b855698328a.webp"
      ]
    },
    // 156. Nyro Workclub Moti Nagar - Moti Nagar
    {
      "id": 204,
      "name": "Nyro Workclub Moti Nagar",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Moti Nagar",
      "location": "Moti Nagar, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/fb3fa54bf37c50.webp",
        "/images/delhi/c46ed9ac4702c3.webp",
        "/images/delhi/b93037556beef9.webp",
        "/images/delhi/4af31058cd5e29.webp",
        "/images/delhi/b0baa64e4f0a46.webp"
      ]
    },
    // 157. Daftar Cowork 1.0 North Delhi - North Delhi
    {
      "id": 218,
      "name": "Daftar Cowork 1.0 North Delhi",
      "badge": "Popular",
      "rating": 4.7,
      "area": "North Delhi",
      "location": "North Delhi, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ea73156545ed90.webp",
        "/images/delhi/42ff6658820475.webp",
        "/images/delhi/3ff84f0a0410d0.webp",
        "/images/delhi/7b6f0bcec3839e.webp",
        "/images/delhi/843ac49a93c67b.webp"
      ]
    },
    // 158. Daftar Cowork (2.0 Elevate) North Delhi - North Delhi
    {
      "id": 232,
      "name": "Daftar Cowork (2.0 Elevate) North Delhi",
      "badge": "Premium",
      "rating": 4.7,
      "area": "North Delhi",
      "location": "North Delhi, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/a949968f20a0a5.webp",
        "/images/delhi/501e5b6393d124.webp",
        "/images/delhi/99d9149b04d334.webp",
        "/images/delhi/91ecdfaadf0a01.webp",
        "/images/delhi/0e2d0983cdbce2.webp"
      ]
    }
  ],
  // Extra cards for the "Rajouri Garden" filter
  "Rajouri Garden": [
    // 159. Corporate Blu A Rajouri Garden - Rajouri Garden
    {
      "id": 13,
      "name": "Corporate Blu A Rajouri Garden",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Rajouri Garden",
      "location": "Rajouri Garden, Delhi",
      "price": "₹4,499",
      "period": "/ Month",
      "priceFormatted": "₹4,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/97cea9fa2c6679.webp",
        "/images/delhi/5c09bbacf3ae26.webp",
        "/images/delhi/9bdf6d598a45c2.webp",
        "/images/delhi/534a3e5dc690d6.webp"
      ]
    },
    // 160. Corporate Blu A Rajouri Garden - Rajouri Garden
    {
      "id": 13,
      "name": "Corporate Blu A Rajouri Garden",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Rajouri Garden",
      "location": "Rajouri Garden, Delhi",
      "price": "₹4,499",
      "period": "/ Month",
      "priceFormatted": "₹4,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/97cea9fa2c6679.webp",
        "/images/delhi/5c09bbacf3ae26.webp",
        "/images/delhi/9bdf6d598a45c2.webp",
        "/images/delhi/534a3e5dc690d6.webp"
      ]
    },
    // 161. Workaholics Spaces Bali Nagar - Bali Nagar
    {
      "id": 149,
      "name": "Workaholics Spaces Bali Nagar",
      "badge": "Verified",
      "rating": 4.9,
      "area": "Bali Nagar",
      "location": "Bali Nagar, Delhi",
      "price": "₹9,499",
      "period": "/ Month",
      "priceFormatted": "₹9,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/5aedee2395c8f5.webp",
        "/images/delhi/9691d4fcaf0d24.webp",
        "/images/delhi/eef4d799d6ea0a.webp",
        "/images/delhi/10d72723204275.webp",
        "/images/delhi/5e459aa283fd65.webp"
      ]
    },
    // 162. Work Alley Punjabi Bagh - Punjabi Bagh
    {
      "id": 150,
      "name": "Work Alley Punjabi Bagh",
      "badge": "Special Offer",
      "rating": 5,
      "area": "Punjabi Bagh",
      "location": "Punjabi Bagh, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/19e91f823964fb.webp",
        "/images/delhi/a10e9098dd7b0b.webp",
        "/images/delhi/86ab9ad503d48b.webp",
        "/images/delhi/4e01420d80fe76.webp",
        "/images/delhi/67584e865f1813.webp"
      ]
    },
    // 163. Deal4ask Co-Working Tilak Nagar - Tilak Nagar
    {
      "id": 151,
      "name": "Deal4ask Co-Working Tilak Nagar",
      "badge": "Special Offer",
      "rating": 4.5,
      "area": "Tilak Nagar",
      "location": "Tilak Nagar, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/550ec906b57833.webp",
        "/images/delhi/6cf3355268e878.webp",
        "/images/delhi/786b4194e0f59c.webp",
        "/images/delhi/b1f57878927e32.webp",
        "/images/delhi/fd33d8bcc6d4be.webp"
      ]
    },
    // 164. 4U Coworks Subhash Nagar - Subhash Nagar
    {
      "id": 152,
      "name": "4U Coworks Subhash Nagar",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Subhash Nagar",
      "location": "Subhash Nagar, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/f8d2576fa45d6f.webp",
        "/images/delhi/dfcda06483eaa7.webp",
        "/images/delhi/80d3c91fe6dcce.webp",
        "/images/delhi/46234c8571eaf6.webp",
        "/images/delhi/c53104090619d2.webp"
      ]
    },
    // 165. Spring House Naraina - Naraina
    {
      "id": 153,
      "name": "Spring House Naraina",
      "badge": "Premium",
      "rating": 4.4,
      "area": "Naraina",
      "location": "Naraina, Delhi",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/e86e4616c722c7.webp",
        "/images/delhi/54393da81e83c6.webp",
        "/images/delhi/9f8c4d8eac9b78.webp",
        "/images/delhi/65d6c5ddef6046.webp",
        "/images/delhi/82c54086b056dd.webp"
      ]
    },
    // 166. Spacio Co-Working Moti Nagar - Moti Nagar
    {
      "id": 154,
      "name": "Spacio Co-Working Moti Nagar",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Moti Nagar",
      "location": "Moti Nagar, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/17b6c7c65bf730.webp",
        "/images/delhi/e374f7212f7c3a.webp",
        "/images/delhi/44826aec6ee029.webp",
        "/images/delhi/73a9f15f5e3d1e.webp",
        "/images/delhi/61d7d07c11e621.webp"
      ]
    },
    // 167. Spot Space Moti Nagar - Moti Nagar
    {
      "id": 155,
      "name": "Spot Space Moti Nagar",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Moti Nagar",
      "location": "Moti Nagar, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/5c8d43df19001b.webp",
        "/images/delhi/1c3ecd7b5e992d.webp",
        "/images/delhi/cb5d173d0c0adc.webp",
        "/images/delhi/74b7a02cfc765d.webp",
        "/images/delhi/407025ea92c19a.webp"
      ]
    },
    // 168. Spring House SHDL003 Janakpuri - Janakpuri
    {
      "id": 75,
      "name": "Spring House SHDL003 Janakpuri",
      "badge": "Premium",
      "rating": 5,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ce0ffde86eae91.webp",
        "/images/delhi/3f3bf79202b8f2.webp",
        "/images/delhi/19049291b4c897.webp",
        "/images/delhi/bfc1067012e796.webp",
        "/images/delhi/f3d20766fd319e.webp"
      ]
    },
    // 169. Covork Paschim Vihar - Paschim Vihar
    {
      "id": 205,
      "name": "Covork Paschim Vihar",
      "badge": "Verified",
      "rating": null,
      "area": "Paschim Vihar",
      "location": "Paschim Vihar, Delhi",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/4d935f4270ee38.webp",
        "/images/delhi/988d3d771c8a1d.webp",
        "/images/delhi/9a7773825409a1.webp",
        "/images/delhi/9708e7e56bb203.webp",
        "/images/delhi/a549a6f85e16b1.webp"
      ]
    },
    // 170. G Connect Spaces Mayapuri - Mayapuri
    {
      "id": 219,
      "name": "G Connect Spaces Mayapuri",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Mayapuri",
      "location": "Mayapuri, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/e6506cd2e3e3e7.webp",
        "/images/delhi/1a7ff5ce61e902.webp",
        "/images/delhi/addb92c8b5510c.webp",
        "/images/delhi/4b0a878d07e55a.webp",
        "/images/delhi/1e0fe5aaaea720.webp"
      ]
    }
  ],
  // Extra cards for the "Vasant Kunj" filter
  "Vasant Kunj": [
    // 171. Peer Share Vasant Kunj - Vasant Kunj
    {
      "id": 14,
      "name": "Peer Share Vasant Kunj",
      "badge": "Popular",
      "rating": 4.2,
      "area": "Vasant Kunj",
      "location": "Vasant Kunj, Delhi",
      "price": "₹11,999",
      "period": "/ Month",
      "priceFormatted": "₹11,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/2488d5c9b9b195.webp",
        "/images/delhi/0a3d822a8b1189.webp",
        "/images/delhi/2d5baeefc1acd5.webp",
        "/images/delhi/9430a632582fde.webp",
        "/images/delhi/57f764bd1598ef.webp"
      ]
    },
    // 172. Nearby Desk Vasant Kunj - Vasant Kunj
    {
      "id": 37,
      "name": "Nearby Desk Vasant Kunj",
      "badge": "Premium",
      "rating": null,
      "area": "Vasant Kunj",
      "location": "Vasant Kunj, Delhi",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ce5797653b3999.webp",
        "/images/delhi/ec392325d698d8.webp",
        "/images/delhi/ec3259510c40cb.webp",
        "/images/delhi/54bfcf522f52ed.webp",
        "/images/delhi/aab490c4485537.webp"
      ]
    },
    // 173. Nearby Desk Vasant Kunj - Vasant Kunj
    {
      "id": 37,
      "name": "Nearby Desk Vasant Kunj",
      "badge": "Premium",
      "rating": null,
      "area": "Vasant Kunj",
      "location": "Vasant Kunj, Delhi",
      "price": "₹7,499",
      "period": "/ Month",
      "priceFormatted": "₹7,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ce5797653b3999.webp",
        "/images/delhi/ec392325d698d8.webp",
        "/images/delhi/ec3259510c40cb.webp",
        "/images/delhi/54bfcf522f52ed.webp",
        "/images/delhi/aab490c4485537.webp"
      ]
    },
    // 174. Peer Share Vasant Kunj - Vasant Kunj
    {
      "id": 14,
      "name": "Peer Share Vasant Kunj",
      "badge": "Popular",
      "rating": 4.2,
      "area": "Vasant Kunj",
      "location": "Vasant Kunj, Delhi",
      "price": "₹11,999",
      "period": "/ Month",
      "priceFormatted": "₹11,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/2488d5c9b9b195.webp",
        "/images/delhi/0a3d822a8b1189.webp",
        "/images/delhi/2d5baeefc1acd5.webp",
        "/images/delhi/9430a632582fde.webp",
        "/images/delhi/57f764bd1598ef.webp"
      ]
    },
    // 175. Synq.Work Sector 29 - Sector 29
    {
      "id": 156,
      "name": "Synq.Work Sector 29",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Sector 29",
      "location": "Sector 29, Delhi",
      "price": "₹13,499",
      "period": "/ Month",
      "priceFormatted": "₹13,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/02d731d0a6612b.webp",
        "/images/delhi/c56f3016f6c39e.webp",
        "/images/delhi/0a3332d7dbb516.webp",
        "/images/delhi/ffe875da07205b.webp"
      ]
    },
    // 176. Elegant Workspaces Sultanpur - Sultanpur
    {
      "id": 157,
      "name": "Elegant Workspaces Sultanpur",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Sultanpur",
      "location": "Sultanpur, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/70574b2ff47aee.webp",
        "/images/delhi/2abc0a639d70c2.webp",
        "/images/delhi/7d9d3270694e19.webp",
        "/images/delhi/7dbb02d74f86f8.webp",
        "/images/delhi/bb9f6e6fd36d2f.webp"
      ]
    },
    // 177. SupremeWork Chattarpur - Chattarpur
    {
      "id": 147,
      "name": "SupremeWork Chattarpur",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Chattarpur",
      "location": "Chattarpur, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/0decd08bb9875b.webp",
        "/images/delhi/064858e7a2ca52.webp",
        "/images/delhi/2231515cc4ee01.webp",
        "/images/delhi/3c75886769a72a.webp",
        "/images/delhi/0aa76087093312.webp"
      ]
    },
    // 178. The Executive Centre Saket - Saket
    {
      "id": 105,
      "name": "The Executive Centre Saket",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Saket",
      "location": "Saket, Delhi",
      "price": "₹59,999",
      "period": "/ Month",
      "priceFormatted": "₹59,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b7edbbb9734c78.webp",
        "/images/delhi/da87f18acc150d.webp",
        "/images/delhi/0b387debcf6795.webp",
        "/images/delhi/3c6e15d5e36d7e.webp",
        "/images/delhi/fcf5522cf919d4.webp"
      ]
    },
    // 179. Peer Share Sultanpur - Sultanpur
    {
      "id": 158,
      "name": "Peer Share Sultanpur",
      "badge": "Popular",
      "rating": 5,
      "area": "Sultanpur",
      "location": "Sultanpur, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/474dd45de9c846.webp",
        "/images/delhi/5132d2ebe81794.webp",
        "/images/delhi/adcd7aa4b663a8.webp",
        "/images/delhi/58d11069625812.webp",
        "/images/delhi/df0ce914022f05.webp"
      ]
    },
    // 180. The Executive Centre Aerocity - Aerocity
    {
      "id": 69,
      "name": "The Executive Centre Aerocity",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Aerocity",
      "location": "Aerocity, Delhi",
      "price": "₹41,999",
      "period": "/ Month",
      "priceFormatted": "₹41,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/91bec13c6ae7e9.webp",
        "/images/delhi/81b31f2a6dea29.webp",
        "/images/delhi/116e838fe7fb7a.webp",
        "/images/delhi/2089aac5853e98.webp",
        "/images/delhi/acf47e5ebcc578.webp"
      ]
    },
    // 181. Livance Coworking Ghitorni - Ghitorni
    {
      "id": 206,
      "name": "Livance Coworking Ghitorni",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Ghitorni",
      "location": "Ghitorni, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/bb4d90cfb720fe.webp",
        "/images/delhi/259a9a23c62d70.webp",
        "/images/delhi/ae040dd5163dcc.webp",
        "/images/delhi/73948427fa3ce6.webp",
        "/images/delhi/11234cb442139f.webp"
      ]
    },
    // 182. Peer Share Vasant Vihar - Vasant Vihar
    {
      "id": 221,
      "name": "Peer Share Vasant Vihar",
      "badge": "Verified",
      "rating": 4.7,
      "area": "Vasant Vihar",
      "location": "Vasant Vihar, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/bbf1e686d127d2.webp",
        "/images/delhi/e3a37559826b17.webp",
        "/images/delhi/f6d818b2c6a40f.webp",
        "/images/delhi/4cb6a6bd021469.webp",
        "/images/delhi/1fc03ae27ffd51.webp"
      ]
    },
    // 183. Zing Space 401 Ghitorni - Ghitorni
    {
      "id": 229,
      "name": "Zing Space 401 Ghitorni",
      "badge": "Special Offer",
      "rating": 4.6,
      "area": "Ghitorni",
      "location": "Ghitorni, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/5fad309a5e5763.webp",
        "/images/delhi/de8dc9b3ad9ec5.webp",
        "/images/delhi/e24d091a80e967.webp",
        "/images/delhi/8e2f42ce524407.webp",
        "/images/delhi/ac11f327883289.webp"
      ]
    }
  ],
  // Extra cards for the "Laxmi Nagar" filter
  "Laxmi Nagar": [
    // 184. Office On Laxmi Nagar - Laxmi Nagar
    {
      "id": 15,
      "name": "Office On Laxmi Nagar",
      "badge": "Special Offer",
      "rating": 4.5,
      "area": "Laxmi Nagar",
      "location": "Laxmi Nagar, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/d71aea3ed86c93.webp",
        "/images/delhi/9478cd859bd746.webp",
        "/images/delhi/e215dfe80af446.webp",
        "/images/delhi/ceb4f363f5b16e.webp",
        "/images/delhi/079831ab9e92bb.webp"
      ]
    },
    // 185. Wbb Office Laxmi Nagar - Laxmi Nagar
    {
      "id": 38,
      "name": "Wbb Office Laxmi Nagar",
      "badge": "Special Offer",
      "rating": 4.3,
      "area": "Laxmi Nagar",
      "location": "Laxmi Nagar, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/8eacdffdb851b4.webp",
        "/images/delhi/2ad05ec484700f.webp",
        "/images/delhi/7aa6e1ce3119b3.webp",
        "/images/delhi/e187da4a5270fb.webp",
        "/images/delhi/fcb9448a62c9cf.webp"
      ]
    },
    // 186. Office On Laxmi Nagar - Laxmi Nagar
    {
      "id": 15,
      "name": "Office On Laxmi Nagar",
      "badge": "Special Offer",
      "rating": 4.5,
      "area": "Laxmi Nagar",
      "location": "Laxmi Nagar, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/d71aea3ed86c93.webp",
        "/images/delhi/9478cd859bd746.webp",
        "/images/delhi/e215dfe80af446.webp",
        "/images/delhi/ceb4f363f5b16e.webp",
        "/images/delhi/079831ab9e92bb.webp"
      ]
    },
    // 187. Wbb Office Laxmi Nagar - Laxmi Nagar
    {
      "id": 38,
      "name": "Wbb Office Laxmi Nagar",
      "badge": "Special Offer",
      "rating": 4.3,
      "area": "Laxmi Nagar",
      "location": "Laxmi Nagar, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/8eacdffdb851b4.webp",
        "/images/delhi/2ad05ec484700f.webp",
        "/images/delhi/7aa6e1ce3119b3.webp",
        "/images/delhi/e187da4a5270fb.webp",
        "/images/delhi/fcb9448a62c9cf.webp"
      ]
    },
    // 188. Thrive Coworking Nirman Vihar - Nirman Vihar
    {
      "id": 159,
      "name": "Thrive Coworking Nirman Vihar",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Nirman Vihar",
      "location": "Nirman Vihar, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/c7b1e1692f3e44.webp",
        "/images/delhi/110debf4d7d5f0.webp",
        "/images/delhi/e57e799e506442.webp",
        "/images/delhi/93f0e6d9cd0eab.webp",
        "/images/delhi/b233fe1c471add.webp"
      ]
    },
    // 189. CloudSpace Preet Vihar - Preet Vihar
    {
      "id": 160,
      "name": "CloudSpace Preet Vihar",
      "badge": "Verified",
      "rating": null,
      "area": "Preet Vihar",
      "location": "Preet Vihar, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/f49c2ee2a9597e.webp",
        "/images/delhi/b71839e084966f.webp",
        "/images/delhi/bed4a42f0aaa24.webp",
        "/images/delhi/4f214806bfda3e.webp",
        "/images/delhi/e034c5c218d8fd.webp"
      ]
    },
    // 190. Co-offiz Preet Vihar - Preet Vihar
    {
      "id": 161,
      "name": "Co-offiz Preet Vihar",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Preet Vihar",
      "location": "Preet Vihar, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/db572895d56a39.webp",
        "/images/delhi/553e3f3ba6c3b9.webp",
        "/images/delhi/b68da3a82cec26.webp",
        "/images/delhi/29720cd8ee0bb7.webp",
        "/images/delhi/b0140a73330b69.webp"
      ]
    },
    // 191. T Wrks KarKardooma - KarKardooma
    {
      "id": 162,
      "name": "T Wrks KarKardooma",
      "badge": "Popular",
      "rating": 4.9,
      "area": "KarKardooma",
      "location": "KarKardooma, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/5ece3c7b01940f.webp",
        "/images/delhi/75d2fff8b948bf.webp",
        "/images/delhi/fb40c065e00a09.webp",
        "/images/delhi/10b75f82f1cf7e.webp",
        "/images/delhi/a0a3da0fae13a0.webp"
      ]
    },
    // 192. The Third Space Mayur Vihar - Mayur Vihar
    {
      "id": 163,
      "name": "The Third Space Mayur Vihar",
      "badge": "Special Offer",
      "rating": 4.9,
      "area": "Mayur Vihar",
      "location": "Mayur Vihar, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/d60e4c075253b1.webp",
        "/images/delhi/3118f1e8879f5a.webp",
        "/images/delhi/3981fcda90d68b.webp",
        "/images/delhi/de5c645679d10c.webp",
        "/images/delhi/30254aea941c3b.webp"
      ]
    },
    // 193. eTribe Coworking Mayur Vihar - Mayur Vihar
    {
      "id": 164,
      "name": "eTribe Coworking Mayur Vihar",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Mayur Vihar",
      "location": "Mayur Vihar, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/7e5b06c998f8fb.webp",
        "/images/delhi/df4976978f91f3.webp",
        "/images/delhi/f158eea9115ee4.webp",
        "/images/delhi/4b0fe3cc772bb7.webp",
        "/images/delhi/0d9e2afbab8169.webp"
      ]
    },
    // 194. Cowork Mayur Vihar - Mayur Vihar
    {
      "id": 207,
      "name": "Cowork Mayur Vihar",
      "badge": "Popular",
      "rating": 4.4,
      "area": "Mayur Vihar",
      "location": "Mayur Vihar, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/d9907e35aab503.webp",
        "/images/delhi/eaa7fcd4a13109.webp",
        "/images/delhi/ef86930903e9c0.webp",
        "/images/delhi/66477ab663b1fe.webp",
        "/images/delhi/6a5e0b4ae4d2cf.webp"
      ]
    },
    // 195. Abhiwan Coworking Sector 62 - Sector 62
    {
      "id": 208,
      "name": "Abhiwan Coworking Sector 62",
      "badge": "Verified",
      "rating": null,
      "area": "Sector 62",
      "location": "Sector 62, Delhi",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/4b130b657ce8ff.webp",
        "/images/delhi/e8c9916df6e05b.webp",
        "/images/delhi/1e5e89af5357ff.webp",
        "/images/delhi/e67fa97cbaa789.webp",
        "/images/delhi/191ac686722975.webp"
      ]
    },
    // 196. Cocoweave Preet Vihar - Preet Vihar
    {
      "id": 209,
      "name": "Cocoweave Preet Vihar",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Preet Vihar",
      "location": "Preet Vihar, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/82d153f2580658.webp",
        "/images/delhi/d0cd7dd262dda1.webp",
        "/images/delhi/6a96ef539aad52.webp",
        "/images/delhi/ee8b37e92d58fb.webp",
        "/images/delhi/244b1a6e80ab71.webp"
      ]
    },
    // 197. Cobox iThum Tower Sector 62 - Sector 62
    {
      "id": 210,
      "name": "Cobox iThum Tower Sector 62",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Sector 62",
      "location": "Sector 62, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ccc7f98238f2e3.webp",
        "/images/delhi/c7efd36c4ec5fd.webp",
        "/images/delhi/37a1d3e317d5c6.webp",
        "/images/delhi/e1e2cb4e77cf11.webp",
        "/images/delhi/640104338f3d76.webp"
      ]
    },
    // 198. Regus District Center Mayur Vihar - Mayur Vihar
    {
      "id": 211,
      "name": "Regus District Center Mayur Vihar",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Mayur Vihar",
      "location": "Mayur Vihar, Delhi",
      "price": "₹15,999",
      "period": "/ Month",
      "priceFormatted": "₹15,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/05c6dd064d8b06.webp",
        "/images/delhi/b748ce7109e432.webp",
        "/images/delhi/19ae888ec8c01b.webp",
        "/images/delhi/63a274cbb798cd.webp",
        "/images/delhi/bb7505cff08a62.webp"
      ]
    },
    // 199. Workhive Mayur Vihar - Mayur Vihar
    {
      "id": 212,
      "name": "Workhive Mayur Vihar",
      "badge": "Popular",
      "rating": 4.3,
      "area": "Mayur Vihar",
      "location": "Mayur Vihar, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/60c2603bcb46e7.webp",
        "/images/delhi/5a434b25615403.webp",
        "/images/delhi/77463aaab8c8c5.webp",
        "/images/delhi/2da8c3bdec62f8.webp",
        "/images/delhi/e8a915e77deb2d.webp"
      ]
    },
    // 200. Bollco Co-working East Delhi - East Delhi
    {
      "id": 224,
      "name": "Bollco Co-working East Delhi",
      "badge": "Premium",
      "rating": 4.7,
      "area": "East Delhi",
      "location": "East Delhi, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b3ecfa9131b62d.webp",
        "/images/delhi/b48a22f556526d.webp",
        "/images/delhi/96267ffc39f67b.webp",
        "/images/delhi/70537b02b8955a.webp",
        "/images/delhi/4ff4b5bccfe764.webp"
      ]
    },
    // 201. Bollco Anand Vihar - Anand Vihar
    {
      "id": 226,
      "name": "Bollco Anand Vihar",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Anand Vihar",
      "location": "Anand Vihar, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/425b4f961b7c1e.webp",
        "/images/delhi/88cd5d8eb1bb0c.webp",
        "/images/delhi/30881de9c62ba3.webp",
        "/images/delhi/b9ef9fbb867547.webp",
        "/images/delhi/ca96692b9bfeec.webp"
      ]
    },
    // 202. The Bright Vibes Dayanand Vihar - Dayanand Vihar
    {
      "id": 234,
      "name": "The Bright Vibes Dayanand Vihar",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Dayanand Vihar",
      "location": "Dayanand Vihar, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/32664a2c01b272.webp",
        "/images/delhi/d9b60629be19c3.webp",
        "/images/delhi/bc31623650fb0e.webp",
        "/images/delhi/72b184c7e6106b.webp",
        "/images/delhi/81bad2a968eb73.webp"
      ]
    }
  ],
  // Extra cards for the "Hauz Khas" filter
  "Hauz Khas": [
    // 203. Delhi Co. Hauz Khas - Hauz Khas
    {
      "id": 16,
      "name": "Delhi Co. Hauz Khas",
      "badge": "Special Offer",
      "rating": 4.1,
      "area": "Hauz Khas",
      "location": "Hauz Khas, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/75842f1f809a57.webp",
        "/images/delhi/8c08fa817c1197.webp",
        "/images/delhi/5c1fba55275327.webp",
        "/images/delhi/d915d64982bd8e.webp",
        "/images/delhi/e9064f926c711a.webp"
      ]
    },
    // 204. Spaced Out Hauz Khas - Hauz Khas
    {
      "id": 39,
      "name": "Spaced Out Hauz Khas",
      "badge": "Special Offer",
      "rating": 4.1,
      "area": "Hauz Khas",
      "location": "Hauz Khas, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/a177e7f75ecd69.webp",
        "/images/delhi/cb7cb456f5c6b7.webp",
        "/images/delhi/29f5544226cec4.webp",
        "/images/delhi/7dd334d080f662.webp",
        "/images/delhi/89762c24464d1d.webp"
      ]
    },
    // 205. Cowork Pad Hauz Khas - Hauz Khas
    {
      "id": 55,
      "name": "Cowork Pad Hauz Khas",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Hauz Khas",
      "location": "Hauz Khas, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/bfe8bb2c7ae5bc.webp",
        "/images/delhi/c1e3076202526d.webp",
        "/images/delhi/a62cdb1c318450.webp",
        "/images/delhi/700eab22a1098e.webp",
        "/images/delhi/69743a9871dbc9.webp"
      ]
    },
    // 206. Cowork Pad Hauz Khas - Hauz Khas
    {
      "id": 55,
      "name": "Cowork Pad Hauz Khas",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Hauz Khas",
      "location": "Hauz Khas, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/bfe8bb2c7ae5bc.webp",
        "/images/delhi/c1e3076202526d.webp",
        "/images/delhi/a62cdb1c318450.webp",
        "/images/delhi/700eab22a1098e.webp",
        "/images/delhi/69743a9871dbc9.webp"
      ]
    },
    // 207. Spaced Out Hauz Khas - Hauz Khas
    {
      "id": 39,
      "name": "Spaced Out Hauz Khas",
      "badge": "Special Offer",
      "rating": 4.1,
      "area": "Hauz Khas",
      "location": "Hauz Khas, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/a177e7f75ecd69.webp",
        "/images/delhi/cb7cb456f5c6b7.webp",
        "/images/delhi/29f5544226cec4.webp",
        "/images/delhi/7dd334d080f662.webp",
        "/images/delhi/89762c24464d1d.webp"
      ]
    },
    // 208. Delhi Co. Hauz Khas - Hauz Khas
    {
      "id": 16,
      "name": "Delhi Co. Hauz Khas",
      "badge": "Special Offer",
      "rating": 4.1,
      "area": "Hauz Khas",
      "location": "Hauz Khas, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/75842f1f809a57.webp",
        "/images/delhi/8c08fa817c1197.webp",
        "/images/delhi/5c1fba55275327.webp",
        "/images/delhi/d915d64982bd8e.webp",
        "/images/delhi/e9064f926c711a.webp"
      ]
    },
    // 209. ABL Workspace Green Park - Green Park
    {
      "id": 40,
      "name": "ABL Workspace Green Park",
      "badge": "Popular",
      "rating": 4.2,
      "area": "Green Park",
      "location": "Green Park, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/0c059d8643a892.webp",
        "/images/delhi/bce7e05cd16e34.webp",
        "/images/delhi/85ce0e75ce49bb.webp",
        "/images/delhi/fbfddf82a26720.webp",
        "/images/delhi/774ac8f67f09c4.webp"
      ]
    },
    // 210. HUBIN Malviya Nagar - Malviya Nagar
    {
      "id": 165,
      "name": "HUBIN Malviya Nagar",
      "badge": "Verified",
      "rating": null,
      "area": "Malviya Nagar",
      "location": "Malviya Nagar, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/c2f38f0b2a0b5a.webp",
        "/images/delhi/8e607030be20a0.webp",
        "/images/delhi/63eee6d1f5609e.webp",
        "/images/delhi/33fffe8e9ce270.webp"
      ]
    },
    // 211. Green Coworking Space Green Park - Green Park
    {
      "id": 56,
      "name": "Green Coworking Space Green Park",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Green Park",
      "location": "Green Park, Delhi",
      "price": "₹9,499",
      "period": "/ Month",
      "priceFormatted": "₹9,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/35b9c6fda80b31.webp",
        "/images/delhi/370953b376b04a.webp",
        "/images/delhi/a7515d164e813c.webp",
        "/images/delhi/a981346303490d.webp",
        "/images/delhi/dc8270210fe252.webp"
      ]
    },
    // 212. Get Set Office Yusuf Sarai - Yusuf Sarai
    {
      "id": 166,
      "name": "Get Set Office Yusuf Sarai",
      "badge": "Popular",
      "rating": null,
      "area": "Yusuf Sarai",
      "location": "Yusuf Sarai, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/7c8581ff3d4755.webp",
        "/images/delhi/ebb1d3a8bac5b0.webp",
        "/images/delhi/40e52c435534f7.webp",
        "/images/delhi/5f5a685c5b43c3.webp"
      ]
    },
    // 213. SupremeWork Bhikaji Cama Place - Bhikaji Cama Place
    {
      "id": 213,
      "name": "SupremeWork Bhikaji Cama Place",
      "badge": "Near Metro",
      "rating": 2.8,
      "area": "Bhikaji Cama Place",
      "location": "Bhikaji Cama Place, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/5f5d4d256f6f36.webp",
        "/images/delhi/710130206eb358.webp",
        "/images/delhi/9095f5a12f3103.webp",
        "/images/delhi/764eea114710dc.webp",
        "/images/delhi/df1ed7b81b1521.webp"
      ]
    }
  ],
  // Extra cards for the "Green Park" filter
  "Green Park": [
    // 214. DesqWorx Green Park - Green Park
    {
      "id": 17,
      "name": "DesqWorx Green Park",
      "badge": "Special Offer",
      "rating": 4.6,
      "area": "Green Park",
      "location": "Green Park, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/645c5bf573343c.webp",
        "/images/delhi/c80528f416aece.webp",
        "/images/delhi/c52c665d498903.webp",
        "/images/delhi/76ceb2d8771687.webp",
        "/images/delhi/6290b40764d496.webp"
      ]
    },
    // 215. ABL Workspace Green Park - Green Park
    {
      "id": 40,
      "name": "ABL Workspace Green Park",
      "badge": "Popular",
      "rating": 4.2,
      "area": "Green Park",
      "location": "Green Park, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/0c059d8643a892.webp",
        "/images/delhi/bce7e05cd16e34.webp",
        "/images/delhi/85ce0e75ce49bb.webp",
        "/images/delhi/fbfddf82a26720.webp",
        "/images/delhi/774ac8f67f09c4.webp"
      ]
    },
    // 216. Green Coworking Space Green Park - Green Park
    {
      "id": 56,
      "name": "Green Coworking Space Green Park",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Green Park",
      "location": "Green Park, Delhi",
      "price": "₹9,499",
      "period": "/ Month",
      "priceFormatted": "₹9,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/35b9c6fda80b31.webp",
        "/images/delhi/370953b376b04a.webp",
        "/images/delhi/a7515d164e813c.webp",
        "/images/delhi/a981346303490d.webp",
        "/images/delhi/dc8270210fe252.webp"
      ]
    },
    // 217. Green Coworking Space Green Park - Green Park
    {
      "id": 56,
      "name": "Green Coworking Space Green Park",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Green Park",
      "location": "Green Park, Delhi",
      "price": "₹9,499",
      "period": "/ Month",
      "priceFormatted": "₹9,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/35b9c6fda80b31.webp",
        "/images/delhi/370953b376b04a.webp",
        "/images/delhi/a7515d164e813c.webp",
        "/images/delhi/a981346303490d.webp",
        "/images/delhi/dc8270210fe252.webp"
      ]
    },
    // 218. DesqWorx Green Park - Green Park
    {
      "id": 17,
      "name": "DesqWorx Green Park",
      "badge": "Special Offer",
      "rating": 4.6,
      "area": "Green Park",
      "location": "Green Park, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/645c5bf573343c.webp",
        "/images/delhi/c80528f416aece.webp",
        "/images/delhi/c52c665d498903.webp",
        "/images/delhi/76ceb2d8771687.webp",
        "/images/delhi/6290b40764d496.webp"
      ]
    },
    // 219. ABL Workspace Green Park - Green Park
    {
      "id": 40,
      "name": "ABL Workspace Green Park",
      "badge": "Popular",
      "rating": 4.2,
      "area": "Green Park",
      "location": "Green Park, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/0c059d8643a892.webp",
        "/images/delhi/bce7e05cd16e34.webp",
        "/images/delhi/85ce0e75ce49bb.webp",
        "/images/delhi/fbfddf82a26720.webp",
        "/images/delhi/774ac8f67f09c4.webp"
      ]
    },
    // 220. Get Set Office Yusuf Sarai - Yusuf Sarai
    {
      "id": 166,
      "name": "Get Set Office Yusuf Sarai",
      "badge": "Popular",
      "rating": null,
      "area": "Yusuf Sarai",
      "location": "Yusuf Sarai, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/7c8581ff3d4755.webp",
        "/images/delhi/ebb1d3a8bac5b0.webp",
        "/images/delhi/40e52c435534f7.webp",
        "/images/delhi/5f5a685c5b43c3.webp"
      ]
    },
    // 221. Cowork Pad Hauz Khas - Hauz Khas
    {
      "id": 55,
      "name": "Cowork Pad Hauz Khas",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Hauz Khas",
      "location": "Hauz Khas, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/bfe8bb2c7ae5bc.webp",
        "/images/delhi/c1e3076202526d.webp",
        "/images/delhi/a62cdb1c318450.webp",
        "/images/delhi/700eab22a1098e.webp",
        "/images/delhi/69743a9871dbc9.webp"
      ]
    },
    // 222. Spaced Out Hauz Khas - Hauz Khas
    {
      "id": 39,
      "name": "Spaced Out Hauz Khas",
      "badge": "Special Offer",
      "rating": 4.1,
      "area": "Hauz Khas",
      "location": "Hauz Khas, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/a177e7f75ecd69.webp",
        "/images/delhi/cb7cb456f5c6b7.webp",
        "/images/delhi/29f5544226cec4.webp",
        "/images/delhi/7dd334d080f662.webp",
        "/images/delhi/89762c24464d1d.webp"
      ]
    },
    // 223. Delhi Co. Hauz Khas - Hauz Khas
    {
      "id": 16,
      "name": "Delhi Co. Hauz Khas",
      "badge": "Special Offer",
      "rating": 4.1,
      "area": "Hauz Khas",
      "location": "Hauz Khas, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/75842f1f809a57.webp",
        "/images/delhi/8c08fa817c1197.webp",
        "/images/delhi/5c1fba55275327.webp",
        "/images/delhi/d915d64982bd8e.webp",
        "/images/delhi/e9064f926c711a.webp"
      ]
    }
  ],
  // Extra cards for the "Pusa Road" filter
  "Pusa Road": [
    // 224. Urban Cabin Cowork Pusa Road - Pusa Road
    {
      "id": 18,
      "name": "Urban Cabin Cowork Pusa Road",
      "badge": "Popular",
      "rating": 5,
      "area": "Pusa Road",
      "location": "Pusa Road, Delhi",
      "price": "₹12,999",
      "period": "/ Month",
      "priceFormatted": "₹12,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/861f0b70493922.webp",
        "/images/delhi/8e967555a4098a.webp",
        "/images/delhi/7fccc15f43b294.webp",
        "/images/delhi/089ff9465d1caf.webp",
        "/images/delhi/154164a87645e2.webp"
      ]
    },
    // 225. Urban Cabin Cowork Pusa Road - Pusa Road
    {
      "id": 18,
      "name": "Urban Cabin Cowork Pusa Road",
      "badge": "Popular",
      "rating": 5,
      "area": "Pusa Road",
      "location": "Pusa Road, Delhi",
      "price": "₹12,999",
      "period": "/ Month",
      "priceFormatted": "₹12,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/861f0b70493922.webp",
        "/images/delhi/8e967555a4098a.webp",
        "/images/delhi/7fccc15f43b294.webp",
        "/images/delhi/089ff9465d1caf.webp",
        "/images/delhi/154164a87645e2.webp"
      ]
    },
    // 226. Dynamic Desk Karol Bagh - Karol Bagh
    {
      "id": 42,
      "name": "Dynamic Desk Karol Bagh",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Karol Bagh",
      "location": "Karol Bagh, Delhi",
      "price": "₹13,999",
      "period": "/ Month",
      "priceFormatted": "₹13,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/09550b9e5d437d.webp",
        "/images/delhi/813ea3848dfb98.webp",
        "/images/delhi/a0ad30eaeb3d9f.webp",
        "/images/delhi/de4148a2d0dab5.webp",
        "/images/delhi/494df9ed106b09.webp"
      ]
    },
    // 227. Solace Karol Bagh - Karol Bagh
    {
      "id": 57,
      "name": "Solace Karol Bagh",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Karol Bagh",
      "location": "Karol Bagh, Delhi",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/9242fa352c4c91.webp",
        "/images/delhi/87d62e2fc956ae.webp",
        "/images/delhi/652e851502436c.webp",
        "/images/delhi/f3b3d5ec0097a6.webp",
        "/images/delhi/68b259ebd5a6d9.webp"
      ]
    },
    // 228. Nukleus Rajinder Nagar - Rajinder Nagar
    {
      "id": 167,
      "name": "Nukleus Rajinder Nagar",
      "badge": "Near Metro",
      "rating": 3.9,
      "area": "Rajinder Nagar",
      "location": "Rajinder Nagar, Delhi",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/71d03f2973558a.webp",
        "/images/delhi/040adf27b814e9.webp",
        "/images/delhi/a69739ef48f9f8.webp",
        "/images/delhi/d160185dcbdda6.webp",
        "/images/delhi/e135f4e9034f17.webp"
      ]
    },
    // 229. Berry Coworks Jhandewalan - Jhandewalan
    {
      "id": 168,
      "name": "Berry Coworks Jhandewalan",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Jhandewalan",
      "location": "Jhandewalan, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/d85836961fa4f2.webp",
        "/images/delhi/f89c7a39d37e2e.webp",
        "/images/delhi/ccd38f896f4c07.webp",
        "/images/delhi/e2ad286b97eb7e.webp",
        "/images/delhi/b20e0b466962e8.webp"
      ]
    },
    // 230. Solace Coworks Karol Bagh - Karol Bagh
    {
      "id": 20,
      "name": "Solace Coworks Karol Bagh",
      "badge": "Popular",
      "rating": 5,
      "area": "Karol Bagh",
      "location": "Karol Bagh, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/801a6d92b37d43.webp",
        "/images/delhi/29551a01437613.webp",
        "/images/delhi/0b6e4fd3dc8e8b.webp",
        "/images/delhi/497c5c214a63db.webp",
        "/images/delhi/c39bd7e7a302d1.webp"
      ]
    },
    // 231. AtWork A Jhandewalan - Jhandewalan
    {
      "id": 169,
      "name": "AtWork A Jhandewalan",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Jhandewalan",
      "location": "Jhandewalan, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/3e9ed588c61ad3.webp",
        "/images/delhi/45e9029bbbe3e0.webp",
        "/images/delhi/3be7613444c8bd.webp",
        "/images/delhi/2437951c4c890d.webp",
        "/images/delhi/54b885a695fa02.webp"
      ]
    },
    // 232. Daftar Cowork 3.0 Jhandewalan - Jhandewalan
    {
      "id": 170,
      "name": "Daftar Cowork 3.0 Jhandewalan",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Jhandewalan",
      "location": "Jhandewalan, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/8e6d45c5749505.webp",
        "/images/delhi/1ef230ace223cf.webp",
        "/images/delhi/d73c1c4ec0ca10.webp",
        "/images/delhi/ed6dfa6ad9a6d1.webp",
        "/images/delhi/5463062a9b764e.webp"
      ]
    },
    // 233. Atwork B Jhandewalan - Jhandewalan
    {
      "id": 171,
      "name": "Atwork B Jhandewalan",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Jhandewalan",
      "location": "Jhandewalan, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/8e1d4f0905d8b7.webp"
      ]
    }
  ],
  // Extra cards for the "Jasola" filter
  "Jasola": [
    // 234. The Circle.Work Jasola - Jasola
    {
      "id": 19,
      "name": "The Circle.Work Jasola",
      "badge": "Popular",
      "rating": 4,
      "area": "Jasola",
      "location": "Jasola, Delhi",
      "price": "₹17,999",
      "period": "/ Month",
      "priceFormatted": "₹17,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/dcedca3939f981.webp",
        "/images/delhi/2f55631c0f3336.webp",
        "/images/delhi/45f51840badcff.webp",
        "/images/delhi/786801633a7c91.webp",
        "/images/delhi/a1586f5761b108.webp"
      ]
    },
    // 235. Flexihub space Jasola - Jasola
    {
      "id": 41,
      "name": "Flexihub space Jasola",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Jasola",
      "location": "Jasola, Delhi",
      "price": "₹9,499",
      "period": "/ Month",
      "priceFormatted": "₹9,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/a221c531690a22.webp",
        "/images/delhi/9ae4ab53870cf9.webp",
        "/images/delhi/0c30363aa94607.webp",
        "/images/delhi/a87ea415633c21.webp",
        "/images/delhi/71242f491097cc.webp"
      ]
    },
    // 236. The Circle.Work Jasola - Jasola
    {
      "id": 19,
      "name": "The Circle.Work Jasola",
      "badge": "Popular",
      "rating": 4,
      "area": "Jasola",
      "location": "Jasola, Delhi",
      "price": "₹17,999",
      "period": "/ Month",
      "priceFormatted": "₹17,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/dcedca3939f981.webp",
        "/images/delhi/2f55631c0f3336.webp",
        "/images/delhi/45f51840badcff.webp",
        "/images/delhi/786801633a7c91.webp",
        "/images/delhi/a1586f5761b108.webp"
      ]
    },
    // 237. Flexihub space Jasola - Jasola
    {
      "id": 41,
      "name": "Flexihub space Jasola",
      "badge": "Verified",
      "rating": 4.5,
      "area": "Jasola",
      "location": "Jasola, Delhi",
      "price": "₹9,499",
      "period": "/ Month",
      "priceFormatted": "₹9,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/a221c531690a22.webp",
        "/images/delhi/9ae4ab53870cf9.webp",
        "/images/delhi/0c30363aa94607.webp",
        "/images/delhi/a87ea415633c21.webp",
        "/images/delhi/71242f491097cc.webp"
      ]
    },
    // 238. Hub & Oak 11 East Delhi - East Delhi
    {
      "id": 172,
      "name": "Hub & Oak 11 East Delhi",
      "badge": "Premium",
      "rating": 4.8,
      "area": "East Delhi",
      "location": "East Delhi, Delhi",
      "price": "₹24,999",
      "period": "/ Month",
      "priceFormatted": "₹24,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/59c62a498199f5.webp",
        "/images/delhi/97c0e035bcbdc4.webp",
        "/images/delhi/12ade81bc9f8d3.webp",
        "/images/delhi/b7856411e00bf7.webp",
        "/images/delhi/6962f19df159e2.webp"
      ]
    },
    // 239. Spacetime Mohan Cooperative - Mohan Cooperative
    {
      "id": 89,
      "name": "Spacetime Mohan Cooperative",
      "badge": "Popular",
      "rating": 4,
      "area": "Mohan Cooperative",
      "location": "Mohan Cooperative, Delhi",
      "price": "₹11,499",
      "period": "/ Month",
      "priceFormatted": "₹11,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/d55dee5c76c394.webp",
        "/images/delhi/f72b9f57144883.webp",
        "/images/delhi/202232b2d1b68c.webp",
        "/images/delhi/763df9a458fef0.webp",
        "/images/delhi/d164101941d6ae.webp"
      ]
    },
    // 240. Awfis Mohan Cooperative - Mohan Cooperative
    {
      "id": 46,
      "name": "Awfis Mohan Cooperative",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Mohan Cooperative",
      "location": "Mohan Cooperative, Delhi",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/80f6eff92e4236.webp",
        "/images/delhi/9ed001faa0db42.webp",
        "/images/delhi/5cf6e156e407b3.webp",
        "/images/delhi/8de5e699617a96.webp",
        "/images/delhi/372aaaa51c0a62.webp"
      ]
    },
    // 241. Awfis B Mohan Cooperative - Mohan Cooperative
    {
      "id": 80,
      "name": "Awfis B Mohan Cooperative",
      "badge": "Popular",
      "rating": 4,
      "area": "Mohan Cooperative",
      "location": "Mohan Cooperative, Delhi",
      "price": "₹7,799",
      "period": "/ Month",
      "priceFormatted": "₹7,799 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/6dfc6eb8996318.webp",
        "/images/delhi/ed624eb4a85512.webp",
        "/images/delhi/230fcd83751eeb.webp",
        "/images/delhi/9e59fb8f4db689.webp",
        "/images/delhi/8346b3c4e1df9c.webp"
      ]
    },
    // 242. AltF Okhla - Okhla
    {
      "id": 30,
      "name": "AltF Okhla",
      "badge": "Premium",
      "rating": 4.9,
      "area": "Okhla",
      "location": "Okhla, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/11ec592c4a2225.webp",
        "/images/delhi/ed8271e0a3c3f2.webp",
        "/images/delhi/56826c14802851.webp",
        "/images/delhi/02497b555d5982.webp",
        "/images/delhi/7fd96a2b5d47f4.webp"
      ]
    },
    // 243. AltF Mohan Cooperative - Mohan Cooperative
    {
      "id": 28,
      "name": "AltF Mohan Cooperative",
      "badge": "Popular",
      "rating": 4.2,
      "area": "Mohan Cooperative",
      "location": "Mohan Cooperative, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ba86ae0e09b788.webp",
        "/images/delhi/6149f5fd8b4cf7.webp",
        "/images/delhi/0788fba204125b.webp",
        "/images/delhi/3602f9adfc5bda.webp",
        "/images/delhi/0403e3a2ee2c28.webp"
      ]
    }
  ],
  // Extra cards for the "Karol Bagh" filter
  "Karol Bagh": [
    // 244. Solace Coworks Karol Bagh - Karol Bagh
    {
      "id": 20,
      "name": "Solace Coworks Karol Bagh",
      "badge": "Popular",
      "rating": 5,
      "area": "Karol Bagh",
      "location": "Karol Bagh, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/801a6d92b37d43.webp",
        "/images/delhi/29551a01437613.webp",
        "/images/delhi/0b6e4fd3dc8e8b.webp",
        "/images/delhi/497c5c214a63db.webp",
        "/images/delhi/c39bd7e7a302d1.webp"
      ]
    },
    // 245. Dynamic Desk Karol Bagh - Karol Bagh
    {
      "id": 42,
      "name": "Dynamic Desk Karol Bagh",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Karol Bagh",
      "location": "Karol Bagh, Delhi",
      "price": "₹13,999",
      "period": "/ Month",
      "priceFormatted": "₹13,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/09550b9e5d437d.webp",
        "/images/delhi/813ea3848dfb98.webp",
        "/images/delhi/a0ad30eaeb3d9f.webp",
        "/images/delhi/de4148a2d0dab5.webp",
        "/images/delhi/494df9ed106b09.webp"
      ]
    },
    // 246. Solace Karol Bagh - Karol Bagh
    {
      "id": 57,
      "name": "Solace Karol Bagh",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Karol Bagh",
      "location": "Karol Bagh, Delhi",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/9242fa352c4c91.webp",
        "/images/delhi/87d62e2fc956ae.webp",
        "/images/delhi/652e851502436c.webp",
        "/images/delhi/f3b3d5ec0097a6.webp",
        "/images/delhi/68b259ebd5a6d9.webp"
      ]
    },
    // 247. Solace Karol Bagh - Karol Bagh
    {
      "id": 57,
      "name": "Solace Karol Bagh",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Karol Bagh",
      "location": "Karol Bagh, Delhi",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/9242fa352c4c91.webp",
        "/images/delhi/87d62e2fc956ae.webp",
        "/images/delhi/652e851502436c.webp",
        "/images/delhi/f3b3d5ec0097a6.webp",
        "/images/delhi/68b259ebd5a6d9.webp"
      ]
    },
    // 248. Dynamic Desk Karol Bagh - Karol Bagh
    {
      "id": 42,
      "name": "Dynamic Desk Karol Bagh",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Karol Bagh",
      "location": "Karol Bagh, Delhi",
      "price": "₹13,999",
      "period": "/ Month",
      "priceFormatted": "₹13,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/09550b9e5d437d.webp",
        "/images/delhi/813ea3848dfb98.webp",
        "/images/delhi/a0ad30eaeb3d9f.webp",
        "/images/delhi/de4148a2d0dab5.webp",
        "/images/delhi/494df9ed106b09.webp"
      ]
    },
    // 249. Solace Coworks Karol Bagh - Karol Bagh
    {
      "id": 20,
      "name": "Solace Coworks Karol Bagh",
      "badge": "Popular",
      "rating": 5,
      "area": "Karol Bagh",
      "location": "Karol Bagh, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/801a6d92b37d43.webp",
        "/images/delhi/29551a01437613.webp",
        "/images/delhi/0b6e4fd3dc8e8b.webp",
        "/images/delhi/497c5c214a63db.webp",
        "/images/delhi/c39bd7e7a302d1.webp"
      ]
    },
    // 250. Berry Coworks Jhandewalan - Jhandewalan
    {
      "id": 168,
      "name": "Berry Coworks Jhandewalan",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Jhandewalan",
      "location": "Jhandewalan, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/d85836961fa4f2.webp",
        "/images/delhi/f89c7a39d37e2e.webp",
        "/images/delhi/ccd38f896f4c07.webp",
        "/images/delhi/e2ad286b97eb7e.webp",
        "/images/delhi/b20e0b466962e8.webp"
      ]
    },
    // 251. Atwork B Jhandewalan - Jhandewalan
    {
      "id": 171,
      "name": "Atwork B Jhandewalan",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Jhandewalan",
      "location": "Jhandewalan, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/8e1d4f0905d8b7.webp"
      ]
    },
    // 252. Urban Cabin Cowork Pusa Road - Pusa Road
    {
      "id": 18,
      "name": "Urban Cabin Cowork Pusa Road",
      "badge": "Popular",
      "rating": 5,
      "area": "Pusa Road",
      "location": "Pusa Road, Delhi",
      "price": "₹12,999",
      "period": "/ Month",
      "priceFormatted": "₹12,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/861f0b70493922.webp",
        "/images/delhi/8e967555a4098a.webp",
        "/images/delhi/7fccc15f43b294.webp",
        "/images/delhi/089ff9465d1caf.webp",
        "/images/delhi/154164a87645e2.webp"
      ]
    },
    // 253. Daftar Cowork Momentum 5.0 Jhandewalan - Jhandewalan
    {
      "id": 173,
      "name": "Daftar Cowork Momentum 5.0 Jhandewalan",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Jhandewalan",
      "location": "Jhandewalan, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/9e4531dffbfd4f.webp",
        "/images/delhi/d7175618158dce.webp",
        "/images/delhi/cb03ca34183fb9.webp",
        "/images/delhi/43d850c535004e.webp"
      ]
    },
    // 254. 91Springboard Jhandewalan - Jhandewalan
    {
      "id": 216,
      "name": "91Springboard Jhandewalan",
      "badge": "Premium",
      "rating": 4.3,
      "area": "Jhandewalan",
      "location": "Jhandewalan, Delhi",
      "price": "₹12,999",
      "period": "/ Month",
      "priceFormatted": "₹12,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/e201189c13d71a.webp",
        "/images/delhi/e3174072d8360e.webp",
        "/images/delhi/2c537000202604.webp",
        "/images/delhi/e5fb9f962a5810.webp",
        "/images/delhi/7340156c368edd.webp"
      ]
    }
  ],
  // Extra cards for the "West Delhi" filter
  "West Delhi": [
    // 255. Spring House SHDL006 Janakpuri - Janakpuri
    {
      "id": 94,
      "name": "Spring House SHDL006 Janakpuri",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/8a3a36c42ff04b.webp",
        "/images/delhi/a8718e49195b84.webp",
        "/images/delhi/58c7fb1a6b3109.webp",
        "/images/delhi/f7c3a6a799c439.webp",
        "/images/delhi/2cfe6c722bf1e0.webp"
      ]
    },
    // 256. Chanson Coworking Paschim Vihar - Paschim Vihar
    {
      "id": 174,
      "name": "Chanson Coworking Paschim Vihar",
      "badge": "Special Offer",
      "rating": 4.4,
      "area": "Paschim Vihar",
      "location": "Paschim Vihar, Delhi",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/aef36e3abb83b8.webp",
        "/images/delhi/d9f09895eebc79.webp",
        "/images/delhi/1939d5ffcfbe22.webp",
        "/images/delhi/66802848d5c023.webp",
        "/images/delhi/9e6b653551aaff.webp"
      ]
    },
    // 257. Spring House SHDL003 Janakpuri - Janakpuri
    {
      "id": 75,
      "name": "Spring House SHDL003 Janakpuri",
      "badge": "Premium",
      "rating": 5,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ce0ffde86eae91.webp",
        "/images/delhi/3f3bf79202b8f2.webp",
        "/images/delhi/19049291b4c897.webp",
        "/images/delhi/bfc1067012e796.webp",
        "/images/delhi/f3d20766fd319e.webp"
      ]
    },
    // 258. Spring House SHDL001 Janakpuri - Janakpuri
    {
      "id": 9,
      "name": "Spring House SHDL001 Janakpuri",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/36f698beebeb12.webp",
        "/images/delhi/ba62bcd810d5ad.webp",
        "/images/delhi/73555bae3889ef.webp",
        "/images/delhi/b90a97d6f9a4c5.webp",
        "/images/delhi/1594376d4fc150.webp"
      ]
    },
    // 259. Spring House SHDL002 Janakpuri - Janakpuri
    {
      "id": 51,
      "name": "Spring House SHDL002 Janakpuri",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/715c2e722f814b.webp",
        "/images/delhi/59ffce1c0decab.webp",
        "/images/delhi/1cecdcac00ec40.webp",
        "/images/delhi/fe8e21a5a991a3.webp",
        "/images/delhi/eaef7ec3f8290b.webp"
      ]
    },
    // 260. Co-Offiz Janakpuri - Janakpuri
    {
      "id": 33,
      "name": "Co-Offiz Janakpuri",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ab6350fbf9d2b9.webp",
        "/images/delhi/c073636e70c988.webp",
        "/images/delhi/01864a070b4e6e.webp",
        "/images/delhi/bd6e3a36250347.webp",
        "/images/delhi/08ec288dceae68.webp"
      ]
    },
    // 261. Purple Co-working Janakpuri - Janakpuri
    {
      "id": 85,
      "name": "Purple Co-working Janakpuri",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/344c83ce5102be.webp",
        "/images/delhi/a0a955ca0cfca2.webp",
        "/images/delhi/3633d314ef8999.webp",
        "/images/delhi/15a26f54c0a279.webp",
        "/images/delhi/814c1b6ca92ffd.webp"
      ]
    },
    // 262. 4U Coworks Paschim Vihar - Paschim Vihar
    {
      "id": 175,
      "name": "4U Coworks Paschim Vihar",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Paschim Vihar",
      "location": "Paschim Vihar, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/17cc520847b683.webp",
        "/images/delhi/600dcfd254273e.webp",
        "/images/delhi/abc6cdaeaa04a0.webp",
        "/images/delhi/46e5a724639067.webp",
        "/images/delhi/82b536c539edc6.webp"
      ]
    },
    // 263. Deal4ask Co-Working Tilak Nagar - Tilak Nagar
    {
      "id": 151,
      "name": "Deal4ask Co-Working Tilak Nagar",
      "badge": "Special Offer",
      "rating": 4.5,
      "area": "Tilak Nagar",
      "location": "Tilak Nagar, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/550ec906b57833.webp",
        "/images/delhi/6cf3355268e878.webp",
        "/images/delhi/786b4194e0f59c.webp",
        "/images/delhi/b1f57878927e32.webp",
        "/images/delhi/fd33d8bcc6d4be.webp"
      ]
    },
    // 264. 4U Coworks Subhash Nagar - Subhash Nagar
    {
      "id": 152,
      "name": "4U Coworks Subhash Nagar",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Subhash Nagar",
      "location": "Subhash Nagar, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/f8d2576fa45d6f.webp",
        "/images/delhi/dfcda06483eaa7.webp",
        "/images/delhi/80d3c91fe6dcce.webp",
        "/images/delhi/46234c8571eaf6.webp",
        "/images/delhi/c53104090619d2.webp"
      ]
    }
  ],
  // Extra cards for the "Defence Colony" filter
  "Defence Colony": [
    // 265. Hub And Oak Defence Colony - Defence Colony
    {
      "id": 21,
      "name": "Hub And Oak Defence Colony",
      "badge": "Popular",
      "rating": 4.4,
      "area": "Defence Colony",
      "location": "Defence Colony, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/2109d13a8251d1.webp",
        "/images/delhi/a9ad227d7f52c0.webp",
        "/images/delhi/3d0511d6c52c0e.webp",
        "/images/delhi/4d6e7d1299c9fe.webp",
        "/images/delhi/bce43019e523ec.webp"
      ]
    },
    // 266. Hub And Oak Defence Colony - Defence Colony
    {
      "id": 21,
      "name": "Hub And Oak Defence Colony",
      "badge": "Popular",
      "rating": 4.4,
      "area": "Defence Colony",
      "location": "Defence Colony, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/2109d13a8251d1.webp",
        "/images/delhi/a9ad227d7f52c0.webp",
        "/images/delhi/3d0511d6c52c0e.webp",
        "/images/delhi/4d6e7d1299c9fe.webp",
        "/images/delhi/bce43019e523ec.webp"
      ]
    },
    // 267. The Quantum Hub Lajpat Nagar III - Lajpat Nagar III
    {
      "id": 176,
      "name": "The Quantum Hub Lajpat Nagar III",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Lajpat Nagar III",
      "location": "Lajpat Nagar III, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/491000293d51e7.webp",
        "/images/delhi/0f62879de971b4.webp",
        "/images/delhi/4b5cb9c74cb553.webp",
        "/images/delhi/b72e4ffd9b13e6.webp",
        "/images/delhi/4553ebd7d69251.webp"
      ]
    },
    // 268. 9 to 5 Cowork Lajpat Nagar - Lajpat Nagar
    {
      "id": 23,
      "name": "9 to 5 Cowork Lajpat Nagar",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Lajpat Nagar",
      "location": "Lajpat Nagar, Delhi",
      "price": "₹14,999",
      "period": "/ Month",
      "priceFormatted": "₹14,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/6f3e599208cc51.webp",
        "/images/delhi/4dd0af7ab1c9c1.webp",
        "/images/delhi/40f97441af88ed.webp",
        "/images/delhi/cef5ac9abb2317.webp",
        "/images/delhi/b432c819be7ad0.webp"
      ]
    },
    // 269. FlexPod South Extension - South Extension
    {
      "id": 177,
      "name": "FlexPod South Extension",
      "badge": "Premium",
      "rating": 4.6,
      "area": "South Extension",
      "location": "South Extension, Delhi",
      "price": "₹12,499",
      "period": "/ Month",
      "priceFormatted": "₹12,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/4ec2bf7f7f203c.webp",
        "/images/delhi/da140d72464dd2.webp",
        "/images/delhi/a7dc8bca3f5f28.webp",
        "/images/delhi/c45ebe9ceaa2a3.webp",
        "/images/delhi/b25b31d36322de.webp"
      ]
    },
    // 270. Central Business Center Lajpat Nagar I - Lajpat Nagar I
    {
      "id": 178,
      "name": "Central Business Center Lajpat Nagar I",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Lajpat Nagar I",
      "location": "Lajpat Nagar I, Delhi",
      "price": "₹13,999",
      "period": "/ Month",
      "priceFormatted": "₹13,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/cfb2d7c5536064.webp",
        "/images/delhi/c62d2fb20db86e.webp",
        "/images/delhi/03e83f4067a01a.webp",
        "/images/delhi/779571ae3706a9.webp",
        "/images/delhi/3ba0576f411b2f.webp"
      ]
    },
    // 271. Workly B Nehru Place - Nehru Place
    {
      "id": 129,
      "name": "Workly B Nehru Place",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Nehru Place",
      "location": "Nehru Place, Delhi",
      "price": "₹12,999",
      "period": "/ Month",
      "priceFormatted": "₹12,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/f21e82e8121452.webp",
        "/images/delhi/a3cf73c9b75e00.webp",
        "/images/delhi/7aa06622fb584b.webp",
        "/images/delhi/b19cb61d5dc2b8.webp",
        "/images/delhi/58dbd9f2fedef8.webp"
      ]
    },
    // 272. 1share Office East of Kailash - East of Kailash
    {
      "id": 179,
      "name": "1share Office East of Kailash",
      "badge": "Popular",
      "rating": 4.6,
      "area": "East of Kailash",
      "location": "East of Kailash, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/fa1643ef3913c0.webp",
        "/images/delhi/ca99d29caf9f55.webp",
        "/images/delhi/6e57c229dd5e36.webp",
        "/images/delhi/3ece02cdec6157.webp",
        "/images/delhi/9ed9d10690e273.webp"
      ]
    },
    // 273. Zen business center Nehru Place - Nehru Place
    {
      "id": 121,
      "name": "Zen business center Nehru Place",
      "badge": "Premium",
      "rating": null,
      "area": "Nehru Place",
      "location": "Nehru Place, Delhi",
      "price": "₹24,999",
      "period": "/ Month",
      "priceFormatted": "₹24,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/55326225a931cf.webp",
        "/images/delhi/890b99220d0deb.webp",
        "/images/delhi/339eea0bb752db.webp",
        "/images/delhi/37fe878df9b171.webp",
        "/images/delhi/6c7883b8d53470.webp"
      ]
    },
    // 274. DesqWorx Green Park - Green Park
    {
      "id": 17,
      "name": "DesqWorx Green Park",
      "badge": "Special Offer",
      "rating": 4.6,
      "area": "Green Park",
      "location": "Green Park, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/645c5bf573343c.webp",
        "/images/delhi/c80528f416aece.webp",
        "/images/delhi/c52c665d498903.webp",
        "/images/delhi/76ceb2d8771687.webp",
        "/images/delhi/6290b40764d496.webp"
      ]
    }
  ],
  // Extra cards for the "Patel Nagar" filter
  "Patel Nagar": [
    // 275. Ojas Co-working Patel Nagar - Patel Nagar
    {
      "id": 22,
      "name": "Ojas Co-working Patel Nagar",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Patel Nagar",
      "location": "Patel Nagar, Delhi",
      "price": "₹4,499",
      "period": "/ Month",
      "priceFormatted": "₹4,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ebe2fc88f7e1e9.webp",
        "/images/delhi/95521593ec30e7.webp",
        "/images/delhi/78e3e9fa610fda.webp",
        "/images/delhi/4f2fc00f4d59dd.webp",
        "/images/delhi/52c3a7eb2121d3.webp"
      ]
    },
    // 276. Ojas Co-working Patel Nagar - Patel Nagar
    {
      "id": 22,
      "name": "Ojas Co-working Patel Nagar",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Patel Nagar",
      "location": "Patel Nagar, Delhi",
      "price": "₹4,499",
      "period": "/ Month",
      "priceFormatted": "₹4,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ebe2fc88f7e1e9.webp",
        "/images/delhi/95521593ec30e7.webp",
        "/images/delhi/78e3e9fa610fda.webp",
        "/images/delhi/4f2fc00f4d59dd.webp",
        "/images/delhi/52c3a7eb2121d3.webp"
      ]
    },
    // 277. Nukleus Rajinder Nagar - Rajinder Nagar
    {
      "id": 167,
      "name": "Nukleus Rajinder Nagar",
      "badge": "Near Metro",
      "rating": 3.9,
      "area": "Rajinder Nagar",
      "location": "Rajinder Nagar, Delhi",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/71d03f2973558a.webp",
        "/images/delhi/040adf27b814e9.webp",
        "/images/delhi/a69739ef48f9f8.webp",
        "/images/delhi/d160185dcbdda6.webp",
        "/images/delhi/e135f4e9034f17.webp"
      ]
    },
    // 278. Urban Cabin Cowork Pusa Road - Pusa Road
    {
      "id": 18,
      "name": "Urban Cabin Cowork Pusa Road",
      "badge": "Popular",
      "rating": 5,
      "area": "Pusa Road",
      "location": "Pusa Road, Delhi",
      "price": "₹12,999",
      "period": "/ Month",
      "priceFormatted": "₹12,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/861f0b70493922.webp",
        "/images/delhi/8e967555a4098a.webp",
        "/images/delhi/7fccc15f43b294.webp",
        "/images/delhi/089ff9465d1caf.webp",
        "/images/delhi/154164a87645e2.webp"
      ]
    },
    // 279. Dynamic Desk Karol Bagh - Karol Bagh
    {
      "id": 42,
      "name": "Dynamic Desk Karol Bagh",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Karol Bagh",
      "location": "Karol Bagh, Delhi",
      "price": "₹13,999",
      "period": "/ Month",
      "priceFormatted": "₹13,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/09550b9e5d437d.webp",
        "/images/delhi/813ea3848dfb98.webp",
        "/images/delhi/a0ad30eaeb3d9f.webp",
        "/images/delhi/de4148a2d0dab5.webp",
        "/images/delhi/494df9ed106b09.webp"
      ]
    },
    // 280. Solace Karol Bagh - Karol Bagh
    {
      "id": 57,
      "name": "Solace Karol Bagh",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Karol Bagh",
      "location": "Karol Bagh, Delhi",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/9242fa352c4c91.webp",
        "/images/delhi/87d62e2fc956ae.webp",
        "/images/delhi/652e851502436c.webp",
        "/images/delhi/f3b3d5ec0097a6.webp",
        "/images/delhi/68b259ebd5a6d9.webp"
      ]
    },
    // 281. Berry Coworks Jhandewalan - Jhandewalan
    {
      "id": 168,
      "name": "Berry Coworks Jhandewalan",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Jhandewalan",
      "location": "Jhandewalan, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/d85836961fa4f2.webp",
        "/images/delhi/f89c7a39d37e2e.webp",
        "/images/delhi/ccd38f896f4c07.webp",
        "/images/delhi/e2ad286b97eb7e.webp",
        "/images/delhi/b20e0b466962e8.webp"
      ]
    },
    // 282. Spacio Co-Working Moti Nagar - Moti Nagar
    {
      "id": 154,
      "name": "Spacio Co-Working Moti Nagar",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Moti Nagar",
      "location": "Moti Nagar, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/17b6c7c65bf730.webp",
        "/images/delhi/e374f7212f7c3a.webp",
        "/images/delhi/44826aec6ee029.webp",
        "/images/delhi/73a9f15f5e3d1e.webp",
        "/images/delhi/61d7d07c11e621.webp"
      ]
    },
    // 283. Solace Coworks Karol Bagh - Karol Bagh
    {
      "id": 20,
      "name": "Solace Coworks Karol Bagh",
      "badge": "Popular",
      "rating": 5,
      "area": "Karol Bagh",
      "location": "Karol Bagh, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/801a6d92b37d43.webp",
        "/images/delhi/29551a01437613.webp",
        "/images/delhi/0b6e4fd3dc8e8b.webp",
        "/images/delhi/497c5c214a63db.webp",
        "/images/delhi/c39bd7e7a302d1.webp"
      ]
    },
    // 284. Kuresu Kirti Nagar - Kirti Nagar
    {
      "id": 180,
      "name": "Kuresu Kirti Nagar",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Kirti Nagar",
      "location": "Kirti Nagar, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/808b141e3b9ae1.webp",
        "/images/delhi/7676c99210d49c.webp",
        "/images/delhi/6d98df02f2b635.webp",
        "/images/delhi/d9ba100ffeec19.webp",
        "/images/delhi/1cb863b808f83c.webp"
      ]
    },
    // 285. Kovark Moti Nagar - Moti Nagar
    {
      "id": 217,
      "name": "Kovark Moti Nagar",
      "badge": "Verified",
      "rating": null,
      "area": "Moti Nagar",
      "location": "Moti Nagar, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ae7fb3df90ef80.webp",
        "/images/delhi/e3b08153c9367b.webp",
        "/images/delhi/e4ec6d5d9be6ed.webp",
        "/images/delhi/a7d63cffea0f79.webp",
        "/images/delhi/a16497e22ebff5.webp"
      ]
    },
    // 286. Incospaces Kirti Nagar - Kirti Nagar
    {
      "id": 230,
      "name": "Incospaces Kirti Nagar",
      "badge": "Verified",
      "rating": null,
      "area": "Kirti Nagar",
      "location": "Kirti Nagar, Delhi",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ce3754311b74f3.webp",
        "/images/delhi/bb06a904f512b6.webp",
        "/images/delhi/72b6aa384f765b.webp",
        "/images/delhi/c343536fe0b06a.webp",
        "/images/delhi/1d8088987983fa.webp"
      ]
    }
  ],
  // Extra cards for the "Lajpat Nagar" filter
  "Lajpat Nagar": [
    // 287. 9 to 5 Cowork Lajpat Nagar - Lajpat Nagar
    {
      "id": 23,
      "name": "9 to 5 Cowork Lajpat Nagar",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Lajpat Nagar",
      "location": "Lajpat Nagar, Delhi",
      "price": "₹14,999",
      "period": "/ Month",
      "priceFormatted": "₹14,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/6f3e599208cc51.webp",
        "/images/delhi/4dd0af7ab1c9c1.webp",
        "/images/delhi/40f97441af88ed.webp",
        "/images/delhi/cef5ac9abb2317.webp",
        "/images/delhi/b432c819be7ad0.webp"
      ]
    },
    // 288. Cospaces Lajpat Nagar - Lajpat Nagar
    {
      "id": 43,
      "name": "Cospaces Lajpat Nagar",
      "badge": "Special Offer",
      "rating": 4.6,
      "area": "Lajpat Nagar",
      "location": "Lajpat Nagar, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ae5008ba79bdb1.webp",
        "/images/delhi/59a28f804d06ff.webp",
        "/images/delhi/69bf1740e2fdc9.webp",
        "/images/delhi/d4304145eb1355.webp",
        "/images/delhi/1dde68b0ab4c8f.webp"
      ]
    },
    // 289. 9 to 5 Cowork Lajpat Nagar - Lajpat Nagar
    {
      "id": 23,
      "name": "9 to 5 Cowork Lajpat Nagar",
      "badge": "Popular",
      "rating": 4.9,
      "area": "Lajpat Nagar",
      "location": "Lajpat Nagar, Delhi",
      "price": "₹14,999",
      "period": "/ Month",
      "priceFormatted": "₹14,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/6f3e599208cc51.webp",
        "/images/delhi/4dd0af7ab1c9c1.webp",
        "/images/delhi/40f97441af88ed.webp",
        "/images/delhi/cef5ac9abb2317.webp",
        "/images/delhi/b432c819be7ad0.webp"
      ]
    },
    // 290. Central Business Center Lajpat Nagar I - Lajpat Nagar I
    {
      "id": 178,
      "name": "Central Business Center Lajpat Nagar I",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Lajpat Nagar I",
      "location": "Lajpat Nagar I, Delhi",
      "price": "₹13,999",
      "period": "/ Month",
      "priceFormatted": "₹13,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/cfb2d7c5536064.webp",
        "/images/delhi/c62d2fb20db86e.webp",
        "/images/delhi/03e83f4067a01a.webp",
        "/images/delhi/779571ae3706a9.webp",
        "/images/delhi/3ba0576f411b2f.webp"
      ]
    },
    // 291. The Quantum Hub Lajpat Nagar III - Lajpat Nagar III
    {
      "id": 176,
      "name": "The Quantum Hub Lajpat Nagar III",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Lajpat Nagar III",
      "location": "Lajpat Nagar III, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/491000293d51e7.webp",
        "/images/delhi/0f62879de971b4.webp",
        "/images/delhi/4b5cb9c74cb553.webp",
        "/images/delhi/b72e4ffd9b13e6.webp",
        "/images/delhi/4553ebd7d69251.webp"
      ]
    },
    // 292. Workly B Nehru Place - Nehru Place
    {
      "id": 129,
      "name": "Workly B Nehru Place",
      "badge": "Premium",
      "rating": 4.5,
      "area": "Nehru Place",
      "location": "Nehru Place, Delhi",
      "price": "₹12,999",
      "period": "/ Month",
      "priceFormatted": "₹12,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/f21e82e8121452.webp",
        "/images/delhi/a3cf73c9b75e00.webp",
        "/images/delhi/7aa06622fb584b.webp",
        "/images/delhi/b19cb61d5dc2b8.webp",
        "/images/delhi/58dbd9f2fedef8.webp"
      ]
    },
    // 293. 1share Office East of Kailash - East of Kailash
    {
      "id": 179,
      "name": "1share Office East of Kailash",
      "badge": "Popular",
      "rating": 4.6,
      "area": "East of Kailash",
      "location": "East of Kailash, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/fa1643ef3913c0.webp",
        "/images/delhi/ca99d29caf9f55.webp",
        "/images/delhi/6e57c229dd5e36.webp",
        "/images/delhi/3ece02cdec6157.webp",
        "/images/delhi/9ed9d10690e273.webp"
      ]
    },
    // 294. Hub And Oak Defence Colony - Defence Colony
    {
      "id": 21,
      "name": "Hub And Oak Defence Colony",
      "badge": "Popular",
      "rating": 4.4,
      "area": "Defence Colony",
      "location": "Defence Colony, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/2109d13a8251d1.webp",
        "/images/delhi/a9ad227d7f52c0.webp",
        "/images/delhi/3d0511d6c52c0e.webp",
        "/images/delhi/4d6e7d1299c9fe.webp",
        "/images/delhi/bce43019e523ec.webp"
      ]
    },
    // 295. Zen business center Nehru Place - Nehru Place
    {
      "id": 121,
      "name": "Zen business center Nehru Place",
      "badge": "Premium",
      "rating": null,
      "area": "Nehru Place",
      "location": "Nehru Place, Delhi",
      "price": "₹24,999",
      "period": "/ Month",
      "priceFormatted": "₹24,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/55326225a931cf.webp",
        "/images/delhi/890b99220d0deb.webp",
        "/images/delhi/339eea0bb752db.webp",
        "/images/delhi/37fe878df9b171.webp",
        "/images/delhi/6c7883b8d53470.webp"
      ]
    },
    // 296. FlexPod South Extension - South Extension
    {
      "id": 177,
      "name": "FlexPod South Extension",
      "badge": "Premium",
      "rating": 4.6,
      "area": "South Extension",
      "location": "South Extension, Delhi",
      "price": "₹12,499",
      "period": "/ Month",
      "priceFormatted": "₹12,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/4ec2bf7f7f203c.webp",
        "/images/delhi/da140d72464dd2.webp",
        "/images/delhi/a7dc8bca3f5f28.webp",
        "/images/delhi/c45ebe9ceaa2a3.webp",
        "/images/delhi/b25b31d36322de.webp"
      ]
    },
    // 297. Spacetime Savitri Premises Greater Kailash II - Greater Kailash II
    {
      "id": 220,
      "name": "Spacetime Savitri Premises Greater Kailash II",
      "badge": "Premium",
      "rating": 4.4,
      "area": "Greater Kailash II",
      "location": "Greater Kailash II, Delhi",
      "price": "₹15,999",
      "period": "/ Month",
      "priceFormatted": "₹15,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/490808e24a0189.webp",
        "/images/delhi/b62514f774d29b.webp",
        "/images/delhi/1a71be19826e31.webp",
        "/images/delhi/b7821bd84befd4.webp",
        "/images/delhi/6768894e7caaff.webp"
      ]
    },
    // 298. Spacetime Deizen House Greater Kailash - Greater Kailash
    {
      "id": 222,
      "name": "Spacetime Deizen House Greater Kailash",
      "badge": "Premium",
      "rating": 4.4,
      "area": "Greater Kailash",
      "location": "Greater Kailash, Delhi",
      "price": "₹15,999",
      "period": "/ Month",
      "priceFormatted": "₹15,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/df1ebd93c6e1ef.webp",
        "/images/delhi/ec7018f513d35d.webp",
        "/images/delhi/6c07bc6e5fd6c1.webp",
        "/images/delhi/1ea7e353364399.webp",
        "/images/delhi/fb09e078b060ca.webp"
      ]
    },
    // 299. Gemba Coworks Greater Kailash II - Greater Kailash II
    {
      "id": 223,
      "name": "Gemba Coworks Greater Kailash II",
      "badge": "Popular",
      "rating": 5,
      "area": "Greater Kailash II",
      "location": "Greater Kailash II, Delhi",
      "price": "₹11,999",
      "period": "/ Month",
      "priceFormatted": "₹11,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b9ce95c407f03b.webp",
        "/images/delhi/9b927175221d27.webp",
        "/images/delhi/297431257d7082.webp",
        "/images/delhi/b8e12e647a642e.webp",
        "/images/delhi/d12835ae3824b0.webp"
      ]
    },
    // 300. Third Place Greater Kailash - Greater Kailash
    {
      "id": 231,
      "name": "Third Place Greater Kailash",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Greater Kailash",
      "location": "Greater Kailash, Delhi",
      "price": "₹17,999",
      "period": "/ Month",
      "priceFormatted": "₹17,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/b4d49e028bec72.webp",
        "/images/delhi/ee814bd3d2e5aa.webp",
        "/images/delhi/f9a85370cab82a.webp",
        "/images/delhi/73a78a8e8861e2.webp",
        "/images/delhi/d303873d1d5297.webp"
      ]
    },
    // 301. Megamind Lajpat Nagar Iii - Lajpat Nagar Iii
    {
      "id": 233,
      "name": "Megamind Lajpat Nagar Iii",
      "badge": "Premium",
      "rating": 4.8,
      "area": "Lajpat Nagar Iii",
      "location": "Lajpat Nagar Iii, Delhi",
      "price": "₹13,999",
      "period": "/ Month",
      "priceFormatted": "₹13,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/d4ee0cb756e096.webp",
        "/images/delhi/f3cf4ab5e92541.webp",
        "/images/delhi/0cb59abd7cf374.webp",
        "/images/delhi/e3f4e51c151a75.webp"
      ]
    },
    // 302. Bollco Co-working Greater Kailash II - Greater Kailash II
    {
      "id": 236,
      "name": "Bollco Co-working Greater Kailash II",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Greater Kailash II",
      "location": "Greater Kailash II, Delhi",
      "price": "₹11,999",
      "period": "/ Month",
      "priceFormatted": "₹11,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/f9bba5325d236d.webp",
        "/images/delhi/84196b93f291db.webp",
        "/images/delhi/c84c25ab65c8bd.webp",
        "/images/delhi/a77fc437f02d11.webp",
        "/images/delhi/7b62580cffabdb.webp"
      ]
    }
  ],
  // Extra cards for the "Uttam Nagar" filter
  "Uttam Nagar": [
    // 303. Udyogaa Uttam Nagar - Uttam Nagar
    {
      "id": 24,
      "name": "Udyogaa Uttam Nagar",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Uttam Nagar",
      "location": "Uttam Nagar, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/5a3ade1ef00b88.webp",
        "/images/delhi/77e87fed5e3b90.webp",
        "/images/delhi/2276dd44f8e675.webp",
        "/images/delhi/53314d9bd6c5c1.webp",
        "/images/delhi/d8d7c9d22c3031.webp"
      ]
    },
    // 304. Udyogaa Uttam Nagar - Uttam Nagar
    {
      "id": 24,
      "name": "Udyogaa Uttam Nagar",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Uttam Nagar",
      "location": "Uttam Nagar, Delhi",
      "price": "₹6,999",
      "period": "/ Month",
      "priceFormatted": "₹6,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/5a3ade1ef00b88.webp",
        "/images/delhi/77e87fed5e3b90.webp",
        "/images/delhi/2276dd44f8e675.webp",
        "/images/delhi/53314d9bd6c5c1.webp",
        "/images/delhi/d8d7c9d22c3031.webp"
      ]
    },
    // 305. Purple Co-working Janakpuri - Janakpuri
    {
      "id": 85,
      "name": "Purple Co-working Janakpuri",
      "badge": "Popular",
      "rating": 4.6,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/344c83ce5102be.webp",
        "/images/delhi/a0a955ca0cfca2.webp",
        "/images/delhi/3633d314ef8999.webp",
        "/images/delhi/15a26f54c0a279.webp",
        "/images/delhi/814c1b6ca92ffd.webp"
      ]
    },
    // 306. WorkingRise Dwarka - Dwarka
    {
      "id": 181,
      "name": "WorkingRise Dwarka",
      "badge": "Popular",
      "rating": 5,
      "area": "Dwarka",
      "location": "Dwarka, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/8aac61c3d5f965.webp",
        "/images/delhi/3a43e9af604194.webp",
        "/images/delhi/25e861c91d3fc2.webp",
        "/images/delhi/8d79cd06ab89c8.webp",
        "/images/delhi/cb1d40d62dc9c6.webp"
      ]
    },
    // 307. Co-Offiz Janakpuri - Janakpuri
    {
      "id": 33,
      "name": "Co-Offiz Janakpuri",
      "badge": "Popular",
      "rating": 4.5,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/ab6350fbf9d2b9.webp",
        "/images/delhi/c073636e70c988.webp",
        "/images/delhi/01864a070b4e6e.webp",
        "/images/delhi/bd6e3a36250347.webp",
        "/images/delhi/08ec288dceae68.webp"
      ]
    },
    // 308. Spring House SHDL001 Janakpuri - Janakpuri
    {
      "id": 9,
      "name": "Spring House SHDL001 Janakpuri",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/36f698beebeb12.webp",
        "/images/delhi/ba62bcd810d5ad.webp",
        "/images/delhi/73555bae3889ef.webp",
        "/images/delhi/b90a97d6f9a4c5.webp",
        "/images/delhi/1594376d4fc150.webp"
      ]
    },
    // 309. Spring House SHDL002 Janakpuri - Janakpuri
    {
      "id": 51,
      "name": "Spring House SHDL002 Janakpuri",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹8,499",
      "period": "/ Month",
      "priceFormatted": "₹8,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/715c2e722f814b.webp",
        "/images/delhi/59ffce1c0decab.webp",
        "/images/delhi/1cecdcac00ec40.webp",
        "/images/delhi/fe8e21a5a991a3.webp",
        "/images/delhi/eaef7ec3f8290b.webp"
      ]
    },
    // 310. Peer 2 Desk Dwarka Delhi - Dwarka Delhi
    {
      "id": 76,
      "name": "Peer 2 Desk Dwarka Delhi",
      "badge": "Popular",
      "rating": 5,
      "area": "Dwarka Delhi",
      "location": "Dwarka Delhi, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/f1a04d57669725.webp",
        "/images/delhi/ff1149ed31b7f1.webp",
        "/images/delhi/7570c29e0dbe3a.webp",
        "/images/delhi/6d28396ec49253.webp",
        "/images/delhi/0739cced9a6b6d.webp"
      ]
    },
    // 311. Spring House SHDL006 Janakpuri - Janakpuri
    {
      "id": 94,
      "name": "Spring House SHDL006 Janakpuri",
      "badge": "Premium",
      "rating": 4.7,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/8a3a36c42ff04b.webp",
        "/images/delhi/a8718e49195b84.webp",
        "/images/delhi/58c7fb1a6b3109.webp",
        "/images/delhi/f7c3a6a799c439.webp",
        "/images/delhi/2cfe6c722bf1e0.webp"
      ]
    },
    // 312. The Club Co Janakpuri - Janakpuri
    {
      "id": 65,
      "name": "The Club Co Janakpuri",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Janakpuri",
      "location": "Janakpuri, Delhi",
      "price": "₹8,999",
      "period": "/ Month",
      "priceFormatted": "₹8,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/644839e33d59b9.webp",
        "/images/delhi/ba2d23a57a4aa0.webp",
        "/images/delhi/bc0d3d158ebe7c.webp",
        "/images/delhi/37dfd33c67a3ba.webp",
        "/images/delhi/2786bf387f9351.webp"
      ]
    },
    // 313. Smart Square Dwarka - Dwarka
    {
      "id": 214,
      "name": "Smart Square Dwarka",
      "badge": "Popular",
      "rating": 4.7,
      "area": "Dwarka",
      "location": "Dwarka, Delhi",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/64914be400b5ed.webp",
        "/images/delhi/bd63239279e77b.webp",
        "/images/delhi/a631fab616169e.webp",
        "/images/delhi/500c171df7951b.webp",
        "/images/delhi/2bd259290bcda8.webp"
      ]
    },
    // 314. Worklikeboss Dwarka - Dwarka
    {
      "id": 215,
      "name": "Worklikeboss Dwarka",
      "badge": "Popular",
      "rating": 4.8,
      "area": "Dwarka",
      "location": "Dwarka, Delhi",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/7c3089c7024f12.webp",
        "/images/delhi/ab4ed1f6102153.webp",
        "/images/delhi/596a5adac7df88.webp",
        "/images/delhi/8e8d6ab9ef90ae.webp",
        "/images/delhi/9f45119f245c6d.webp"
      ]
    },
    // 315. Hoblix Space Najafgarh - Najafgarh
    {
      "id": 228,
      "name": "Hoblix Space Najafgarh",
      "badge": "Popular",
      "rating": null,
      "area": "Najafgarh",
      "location": "Najafgarh, Delhi",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/delhi/3ea318621d183c.webp",
        "/images/delhi/3fd4b1be06b201.webp",
        "/images/delhi/48b96a938f7cdf.webp",
        "/images/delhi/8d6dcae0f1148e.webp",
        "/images/delhi/23f20278d2f1d8.webp"
      ]
    }
  ]
};

// ============================================================================
// Page 1 cards - top grid (right under the area filter buttons).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const similarDehliOfficeCards = [
  // 1. Vision Cowork Saket - Saket
  {
    "id": 137,
    "name": "Vision Cowork Saket",
    "badge": "Popular",
    "rating": 5,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹5,999",
    "period": "/ Month",
    "priceFormatted": "₹5,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/0c94f1f10e14d0.webp",
      "/images/delhi/434e45b315fdd1.webp",
      "/images/delhi/74fcfcda0ad857.webp",
      "/images/delhi/d6733487af4393.webp",
      "/images/delhi/3c22b608ab762b.webp"
    ]
  },
  // 2. The Executive Centre Connaught Place - Connaught Place
  {
    "id": 138,
    "name": "The Executive Centre Connaught Place",
    "badge": "Premium",
    "rating": 4.6,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹59,999",
    "period": "/ Month",
    "priceFormatted": "₹59,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/374831d020d554.webp",
      "/images/delhi/e955a9174d7ddb.webp",
      "/images/delhi/4f30a648270901.webp",
      "/images/delhi/6ada2d925f4a40.webp",
      "/images/delhi/b653b8df72ca9d.webp"
    ]
  },
  // 3. MIO Coworks Saket - Saket
  {
    "id": 139,
    "name": "MIO Coworks Saket",
    "badge": "Popular",
    "rating": 4.9,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹12,999",
    "period": "/ Month",
    "priceFormatted": "₹12,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/09432a32146be7.webp",
      "/images/delhi/4afe7a7e787f03.webp",
      "/images/delhi/f93acce530d2a2.webp",
      "/images/delhi/0036fc6990d441.webp",
      "/images/delhi/60bfd1d3584dab.webp"
    ]
  },
  // 4. Vatika Business Centre Thapar House Connaught Place - Connaught Place
  {
    "id": 140,
    "name": "Vatika Business Centre Thapar House Connaught Place",
    "badge": "Popular",
    "rating": 4.3,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹34,999",
    "period": "/ Month",
    "priceFormatted": "₹34,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/c80f0ca47c3cf8.webp",
      "/images/delhi/f5dd82a17af289.webp",
      "/images/delhi/4a507701690dc9.webp",
      "/images/delhi/3ecde558504de9.webp",
      "/images/delhi/6fc2560a974b51.webp"
    ]
  },
  // 5. Miracle Works Saket - Saket
  {
    "id": 141,
    "name": "Miracle Works Saket",
    "badge": "Premium",
    "rating": 5,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹5,999",
    "period": "/ Month",
    "priceFormatted": "₹5,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/a9ad62d3c21670.webp",
      "/images/delhi/4ed0357bdb6c16.webp",
      "/images/delhi/3c8b2a49468a94.webp",
      "/images/delhi/5fe0f5c3e463c0.webp",
      "/images/delhi/2890d51bcd6031.webp"
    ]
  },
  // 6. The Bivouac Connaught Place - Connaught Place
  {
    "id": 142,
    "name": "The Bivouac Connaught Place",
    "badge": "Popular",
    "rating": 4.9,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹18,999",
    "period": "/ Month",
    "priceFormatted": "₹18,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/8f24cf9e00cff6.webp",
      "/images/delhi/564467a51170ee.webp",
      "/images/delhi/02e398f9582e23.webp",
      "/images/delhi/01b6b04aa87828.webp",
      "/images/delhi/25bfb5e7dead2c.webp"
    ]
  },
  // 7. 91Springboard Prius Platinum Saket - Saket
  {
    "id": 143,
    "name": "91Springboard Prius Platinum Saket",
    "badge": "Verified",
    "rating": 4.6,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹22,999",
    "period": "/ Month",
    "priceFormatted": "₹22,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/247fd07072aa64.webp",
      "/images/delhi/14c996e2ab3031.webp",
      "/images/delhi/1ee256df8f6756.webp",
      "/images/delhi/2b5ffb48c4fce9.webp",
      "/images/delhi/03756bc625c7d7.webp"
    ]
  },
  // 8. The Berry Coworks Connaught Place - Connaught Place
  {
    "id": 144,
    "name": "The Berry Coworks Connaught Place",
    "badge": "Popular",
    "rating": 5,
    "area": "Connaught Place",
    "location": "Connaught Place, Delhi",
    "price": "₹13,999",
    "period": "/ Month",
    "priceFormatted": "₹13,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/e15c2ab9d7d744.webp",
      "/images/delhi/ab200e6db31129.webp",
      "/images/delhi/5c343794161095.webp",
      "/images/delhi/d5df198e9fb034.webp",
      "/images/delhi/0e53e6f394d322.webp"
    ]
  },
  // 9. Mytime Cowork Saket - Saket
  {
    "id": 145,
    "name": "Mytime Cowork Saket",
    "badge": "Popular",
    "rating": 4.7,
    "area": "Saket",
    "location": "Saket, Delhi",
    "price": "₹5,999",
    "period": "/ Month",
    "priceFormatted": "₹5,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/delhi/88ceb30613e4b2.webp",
      "/images/delhi/c9e400e89c86f7.webp",
      "/images/delhi/422ff9f5632527.webp",
      "/images/delhi/8409730eb7d5fe.webp",
      "/images/delhi/12bc98783c70f3.webp"
    ]
  }
];
// ============================================================================
// Cards offered in the "Similar Coworking Spaces" slider on the office detail page.
// ============================================================================
export const similarDelhiOfficeCards = similarDehliOfficeCards;

// ============================================================================
// Page 1 cards - top grid (right under the area filter buttons).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const allDehliOfficeCards = [
  ...dehliOfficeCards,
  ...moreDehliOfficeCards,
  ...finalDehliOfficeCards,
  ...featuredDehliOfficeCards,
  ...pageTwoDehliOfficeCards,
  ...pageTwoMoreDehliOfficeCards,
  ...pageTwoFinalDehliOfficeCards,
  ...pageTwoFeaturedDehliOfficeCards,
  ...pageThreeDehliOfficeCards,
  ...pageThreeMoreDehliOfficeCards,
  ...pageThreeFinalDehliOfficeCards,
  ...pageThreeFeaturedDehliOfficeCards,
  ...pageFourDehliOfficeCards,
  ...pageFiveDehliOfficeCards,
  ...pageSixDehliOfficeCards,
  ...pageSevenDehliOfficeCards,
  ...pageEightDehliOfficeCards,
  ...similarDehliOfficeCards,
  ...Object.values(areaExtraOfficeCards).flat()
].filter((card, index, list) => list.findIndex((other) => other.id === card.id) === index);
// ============================================================================
// Every Delhi card in one list (all pages + extras). The detail page uses this list to find a card by its URL slug.
// ============================================================================
export const allDelhiOfficeCards = allDehliOfficeCards;

/**
 * Find a Delhi card from its URL slug (or numeric id). Returns the card or null.
 */
export const getDehliOfficeCardById = (id) => findOfficeBySlug(allDehliOfficeCards, id, "delhi");
/**
 * Build the URL slug / path of a Delhi card (e.g. "/name-area-delhi").
 */
export const getDehliOfficeSlug = (space) => officePath(allDehliOfficeCards, space, "delhi");
/**
 * Find a Delhi card from its URL slug (or numeric id). Returns the card or null.
 */
export const getDelhiOfficeCardById = getDehliOfficeCardById;

// ============================================================================
// "Explore Top Coworking Locations" tiles at the bottom of the page (area name, title, photo). Clicking a tile filters by that area.
// ============================================================================
export const topDehliCoworkingLocations = [
  // 1. Connaught Place
  {
    "id": "loc-connaught-place",
    "name": "Connaught Place",
    "title": "Coworking Space in Connaught Place",
    "image": "/images/bangalore/2ae1f5dc426921.webp",
    "ctaText": "Explore Spaces"
  },
  // 2. Saket
  {
    "id": "loc-saket",
    "name": "Saket",
    "title": "Coworking Space in Saket",
    "image": "/images/bangalore/0b593da45a0ec7.webp",
    "ctaText": "Explore Spaces"
  },
  // 3. Nehru Place
  {
    "id": "loc-nehru-place",
    "name": "Nehru Place",
    "title": "Coworking Space in Nehru Place",
    "image": "/images/bangalore/11ac585336c73d.webp",
    "ctaText": "Explore Spaces"
  },
  // 4. Aerocity
  {
    "id": "loc-aerocity",
    "name": "Aerocity",
    "title": "Coworking Space in Aerocity",
    "image": "/images/bangalore/f94af735ba9cd1.webp",
    "ctaText": "Explore Spaces"
  },
  // 5. Okhla
  {
    "id": "loc-okhla",
    "name": "Okhla",
    "title": "Coworking Space in Okhla",
    "image": "/images/bangalore/5c93620676e961.webp",
    "ctaText": "Explore Spaces"
  },
  // 6. Netaji Subhash Place
  {
    "id": "loc-netaji-subhash-place",
    "name": "Netaji Subhash Place",
    "title": "Coworking Space in Netaji Subhash Place",
    "image": "/images/bangalore/a9f636568db97a.webp",
    "ctaText": "Explore Spaces"
  },
  // 7. Hauz Khas
  {
    "id": "loc-hauz-khas",
    "name": "Hauz Khas",
    "title": "Coworking Space in Hauz Khas",
    "image": "/images/bangalore/6d01593a30e2da.webp",
    "ctaText": "Explore Spaces"
  },
  // 8. Green Park
  {
    "id": "loc-green-park",
    "name": "Green Park",
    "title": "Coworking Space in Green Park",
    "image": "/images/bangalore/873f9ab731b8ab.webp",
    "ctaText": "Explore Spaces"
  },
  // 9. Dwarka Delhi
  {
    "id": "loc-dwarka-delhi",
    "name": "Dwarka Delhi",
    "title": "Coworking Space in Dwarka Delhi",
    "image": "/images/delhi/546c83252e5e1f.webp",
    "ctaText": "Explore Spaces"
  },
  // 10. Karol Bagh
  {
    "id": "loc-karol-bagh",
    "name": "Karol Bagh",
    "title": "Coworking Space in Karol Bagh",
    "image": "/images/delhi/eb8f4e414a44eb.webp",
    "ctaText": "Explore Spaces"
  }
];
// ============================================================================
// "Explore Top Coworking Locations" tiles at the bottom of the page (area name, title, photo). Clicking a tile filters by that area.
// ============================================================================
export const topDelhiCoworkingLocations = topDehliCoworkingLocations;

export const dehliAreas = dehliNeighborhoods;
export const delhiAreas = dehliNeighborhoods;
export const areas = dehliNeighborhoods;

export const dehliSpaces = dehliOfficeCards;
export const delhiSpaces = dehliOfficeCards;
export const spaces = dehliOfficeCards;

// Default export: bundle of the main lists/helpers for modules that import the whole file.
export default {
  dehliNeighborhoods,
  delhiNeighborhoods,
  dehliOfficeCards,
  delhiOfficeCards,
  paginationData,
  allDehliOfficeCards,
  allDelhiOfficeCards,
  getDehliOfficeCardById,
  getDelhiOfficeCardById,
  topDehliCoworkingLocations,
  topDelhiCoworkingLocations
};
