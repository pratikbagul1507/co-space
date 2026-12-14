import { findOfficeBySlug, officePath } from "../../common/slug.js";
/**
 * Kochi Coworking Spaces Matrix Layout Data & Neighborhood Filters
 * Sourced from verified active coworking listings in Kochi (cofynd.com, qdesq.com).
 */

export const kochiNeighborhoods = [
  "Kakkanad",
  "MG Road",
  "Edappally",
  "Panampilly Nagar",
  "Infopark",
  "Palarivattom",
  "Kalamassery",
  "Ernakulam",
  "Marine Drive",
  "Padamughal",
  "Thrikkakara",
  "Vytilla",
  "Kadavanthara"
];

// ============================================================================
// Page 1 cards - top grid (right under the area filter buttons).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const kochiOfficeCards = [
  // 1. Dotspace - Edappally
  {
    id: 1,
    name: "Dotspace",
    badge: null,
    rating: null,
    area: "Edappally",
    location: "Edappally, Kochi",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/88da8678703d99.webp",
      "/images/kochi/b0f6fa6e9e2053.webp",
      "/images/kochi/856b66da97be14.webp",
      "/images/kochi/d5f9567c8a2655.webp",
      "/images/kochi/4c8ce7b7c7eae6.webp"
    ]
  },
  // 2. Incuspaze - Oberon Mall - Edappally
  {
    id: 2,
    name: "Incuspaze - Oberon Mall",
    badge: null,
    rating: null,
    area: "Edappally",
    location: "Edappally, Kochi",
    price: "₹7,500",
    period: "/ Month",
    priceFormatted: "₹7,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/7336cf1dd19e75.webp",
      "/images/kochi/8c5ad6c61ec356.webp",
      "/images/kochi/573a616743fffa.webp",
      "/images/kochi/f85c8a104a97f2.webp",
      "/images/kochi/76103e83ba12a5.webp",
      "/images/kochi/a9ae463aaa096b.webp"
    ]
  },
  // 3. Wagmi Workspace - Edappally
  {
    id: 3,
    name: "Wagmi Workspace",
    badge: null,
    rating: null,
    area: "Edappally",
    location: "Edappally, Kochi",
    price: "₹5,999",
    period: "/ Month",
    priceFormatted: "₹5,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/cff1aa277b4673.webp",
      "/images/kochi/fa7c1faab60a62.webp",
      "/images/kochi/2e7e3278ad0072.webp",
      "/images/kochi/c2b8847cead264.webp",
      "/images/kochi/15fc97759e057e.webp"
    ]
  },
  // 4. IndiQube Square - Edappally
  {
    id: 4,
    name: "IndiQube Square",
    badge: null,
    rating: null,
    area: "Edappally",
    location: "Edappally, Kochi",
    price: "₹799",
    period: "/ Month",
    priceFormatted: "₹799 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/57fb7a63cb1df2.webp",
      "/images/kochi/ebb5d6c0e7889b.webp",
      "/images/kochi/1ef3a38d3c6799.webp",
      "/images/kochi/aab0e033d31f89.webp"
    ]
  },
  // 5. MARQ - Edappally
  {
    id: 5,
    name: "MARQ",
    badge: null,
    rating: null,
    area: "Edappally",
    location: "Edappally, Kochi",
    price: "₹6,500",
    period: "/ Month",
    priceFormatted: "₹6,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/32425302c8dc49.webp",
      "/images/kochi/48a284eb7a4256.webp",
      "/images/kochi/80a9603eb32d93.webp",
      "/images/kochi/6fb21431b3143f.webp",
      "/images/kochi/d6ce98c40a3258.webp"
    ]
  },
  // 6. Incuspaze - Ernakulam
  {
    id: 6,
    name: "Incuspaze",
    badge: null,
    rating: null,
    area: "Ernakulam",
    location: "Ernakulam, Kochi",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/d51ce1d8d34f32.webp",
      "/images/kochi/82ba8e25a7da7c.webp",
      "/images/kochi/0632e6c19608a7.webp",
      "/images/kochi/c2556e9ca98461.webp",
      "/images/kochi/c7970ae1e7ab19.webp"
    ]
  },
  // 7. Cowired co-working Space - Palarivattom
  {
    id: 7,
    name: "Cowired co-working Space",
    badge: null,
    rating: null,
    area: "Palarivattom",
    location: "Palarivattom, Kochi",
    price: "₹6,500",
    period: "/ Month",
    priceFormatted: "₹6,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/d777b545d3f4bc.webp",
      "/images/kochi/cc810ea986b70b.webp",
      "/images/kochi/09117ecd103621.webp",
      "/images/kochi/69605030e2723d.webp",
      "/images/kochi/a2984f84ee9815.webp"
    ]
  },
  // 8. Spacelance - Kakkanad
  {
    id: 8,
    name: "Spacelance",
    badge: null,
    rating: null,
    area: "Kakkanad",
    location: "Kakkanad, Kochi",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/b38d6666637664.webp",
      "/images/kochi/3f604d0e994c13.webp",
      "/images/kochi/b9002dbab5627c.webp",
      "/images/kochi/87ba95c086cc37.webp",
      "/images/kochi/e720fb7732f41f.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const moreKochiOfficeCards = [
  // 1. Calm Workspaces - Palarivattom
  {
    id: 9,
    name: "Calm Workspaces",
    badge: null,
    rating: null,
    area: "Palarivattom",
    location: "Palarivattom, Kochi",
    price: "₹7,500",
    period: "/ Month",
    priceFormatted: "₹7,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/184ea0dd1e25d5.webp",
      "/images/kochi/9eae3702c78396.webp",
      "/images/kochi/46c5a3b6e002f7.webp",
      "/images/kochi/8542501d0100d9.webp",
      "/images/kochi/d301aa9117df99.webp",
      "/images/kochi/3769eeabc21536.webp"
    ]
  },
  // 2. Incuspaze Coworking - Infra Futura - Kakkanad
  {
    id: 10,
    name: "Incuspaze Coworking - Infra Futura",
    badge: null,
    rating: null,
    area: "Kakkanad",
    location: "Kakkanad, Kochi",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/6c3996ebab2a27.webp",
      "/images/kochi/5e30a843aefac6.webp",
      "/images/kochi/e852df41eac5d7.webp",
      "/images/kochi/cca2e72e2e62b0.webp",
      "/images/kochi/2661ae5780fe60.webp",
      "/images/kochi/4311a480ae1a8e.webp"
    ]
  },
  // 3. IndiQube Paradise - Palarivattom
  {
    id: 11,
    name: "IndiQube Paradise",
    badge: null,
    rating: null,
    area: "Palarivattom",
    location: "Palarivattom, Kochi",
    price: "₹799",
    period: "/ Month",
    priceFormatted: "₹799 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/80d463b64536f9.webp",
      "/images/kochi/89a1c737cbf398.webp",
      "/images/kochi/0cbc250d3bb30f.webp",
      "/images/kochi/00899837c39fa5.webp",
      "/images/kochi/83c93d0af1a3c7.webp",
      "/images/kochi/b11a9cdc46445f.webp"
    ]
  },
  // 4. CORRAZONE - Kakkanad
  {
    id: 12,
    name: "CORRAZONE",
    badge: null,
    rating: null,
    area: "Kakkanad",
    location: "Kakkanad, Kochi",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/b6f5bdc8459772.webp",
      "/images/kochi/5ce04fc6330eed.webp",
      "/images/kochi/0589b3e1ec9f6b.webp",
      "/images/kochi/450ba21b3c507d.webp",
      "/images/kochi/f79e1fb990d447.webp"
    ]
  },
  // 5. Kssia Technocity - Kalamassery
  {
    id: 13,
    name: "Kssia Technocity",
    badge: null,
    rating: null,
    area: "Kalamassery",
    location: "Kalamassery, Kochi",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/3a71680de0b930.webp",
      "/images/kochi/cc5d4e55c38c3c.webp",
      "/images/kochi/4255b21a4538aa.webp",
      "/images/kochi/5c5d6fede994d8.webp",
      "/images/kochi/0c11c33679da3b.webp"
    ]
  },
  // 6. Innerspace - Ernakulam
  {
    id: 14,
    name: "Innerspace",
    badge: null,
    rating: null,
    area: "Ernakulam",
    location: "Ernakulam, Kochi",
    price: "₹1,669",
    period: "/ Month",
    priceFormatted: "₹1,669 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/55fe20b6322f02.webp",
      "/images/kochi/901c9f0ad7a75a.webp",
      "/images/kochi/1792f9b27e8f1d.webp",
      "/images/kochi/deb563b6fd4b9e.webp",
      "/images/kochi/ed37d0b59051b1.webp",
      "/images/kochi/a52fd4cf010fb9.webp"
    ]
  },
  // 7. Bodhi Infotech - Kakkanad
  {
    id: 15,
    name: "Bodhi Infotech",
    badge: null,
    rating: null,
    area: "Kakkanad",
    location: "Kakkanad, Kochi",
    price: "₹3,500",
    period: "/ Month",
    priceFormatted: "₹3,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/5005bf7e2b5ed3.webp",
      "/images/kochi/0216a9305ed2ec.webp",
      "/images/kochi/bc8d0eac4e87ca.webp",
      "/images/kochi/3778edf791997d.webp",
      "/images/kochi/1eef0eaa28b9a4.webp"
    ]
  },
  // 8. Collective Coworks (CoCo) - Infopark
  {
    id: 16,
    name: "Collective Coworks (CoCo)",
    badge: null,
    rating: null,
    area: "Infopark",
    location: "Infopark, Kochi",
    price: "₹8,499",
    period: "/ Month",
    priceFormatted: "₹8,499 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/a74d1e67a0f252.webp",
      "/images/kochi/9a831af784ec46.webp",
      "/images/kochi/1077b87e512b0b.webp",
      "/images/kochi/b61609c0469463.webp",
      "/images/kochi/a3028f9007a0aa.webp",
      "/images/kochi/abab2801fcff38.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const finalKochiOfficeCards = [
  // 1. Anaarworx - Kakkanad
  {
    id: 17,
    name: "Anaarworx",
    badge: null,
    rating: null,
    area: "Kakkanad",
    location: "Kakkanad, Kochi",
    price: "₹7,499",
    period: "/ Month",
    priceFormatted: "₹7,499 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/abca75d45d35f9.webp",
      "/images/kochi/51947bc2bf5cd4.webp",
      "/images/kochi/0cc656adca2c48.webp",
      "/images/kochi/62c6255b979df1.webp",
      "/images/kochi/a346de66bf9872.webp",
      "/images/kochi/af938e03c9780f.webp"
    ]
  },
  // 2. Worksphere - Kakkanad
  {
    id: 18,
    name: "Worksphere",
    badge: null,
    rating: null,
    area: "Kakkanad",
    location: "Kakkanad, Kochi",
    price: "₹7,499",
    period: "/ Month",
    priceFormatted: "₹7,499 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/fc439dc63fe7b3.webp",
      "/images/kochi/bf9a6b727107ef.webp",
      "/images/kochi/b9316c7eb7ae81.webp",
      "/images/kochi/86541922543d7b.webp"
    ]
  },
  // 3. Factorm - Vytilla
  {
    id: 19,
    name: "Factorm",
    badge: null,
    rating: null,
    area: "Vytilla",
    location: "Vytilla, Kochi",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/b6dacd7fb166fb.webp",
      "/images/kochi/8371aa35aa5d8e.webp",
      "/images/kochi/b43e29e1fbae6d.webp",
      "/images/kochi/e5e00828b474ee.webp",
      "/images/kochi/e8106fe983d3da.webp"
    ]
  },
  // 4. Workzo - Tripunithura
  {
    id: 20,
    name: "Workzo",
    badge: null,
    rating: null,
    area: "Tripunithura",
    location: "Tripunithura, Kochi",
    price: "₹5,999",
    period: "/ Month",
    priceFormatted: "₹5,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/072e3dd72228e8.webp",
      "/images/kochi/46a9d8075610ab.webp",
      "/images/kochi/c145e49eb08107.webp",
      "/images/kochi/5c4ea53b24c875.webp",
      "/images/kochi/dc28f13cc953fa.webp",
      "/images/kochi/6f21b79d73cf67.webp"
    ]
  },
  // 5. Arya Bhangy - Kalamassery
  {
    id: 21,
    name: "Arya Bhangy",
    badge: null,
    rating: null,
    area: "Kalamassery",
    location: "Kalamassery, Kochi",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/8156bf1ca93179.webp",
      "/images/kochi/fe6b68ac7c580c.webp",
      "/images/kochi/68046b56209a12.webp",
      "/images/kochi/d9751cf55a3bd7.webp",
      "/images/kochi/babbc0cd4fc597.webp",
      "/images/kochi/f1e0f372969b88.webp"
    ]
  },
  // 6. Centre A - MG Road
  {
    id: 22,
    name: "Centre A",
    badge: null,
    rating: null,
    area: "MG Road",
    location: "MG Road, Kochi",
    price: "₹3,000",
    period: "/ Month",
    priceFormatted: "₹3,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/a56c5e3aa93a59.webp",
      "/images/kochi/598f9e6d0c9a6d.webp",
      "/images/kochi/317b0a48cb6908.webp",
      "/images/kochi/41b728dbfe6795.webp",
      "/images/kochi/f2a471c54bbdaa.webp",
      "/images/kochi/6c9d950f7e29bb.webp"
    ]
  },
  // 7. Fortune Cowork - Ernakulam
  {
    id: 23,
    name: "Fortune Cowork",
    badge: null,
    rating: null,
    area: "Ernakulam",
    location: "Ernakulam, Kochi",
    price: "₹4,995",
    period: "/ Month",
    priceFormatted: "₹4,995 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/41036f9720bc93.webp",
      "/images/kochi/8ac98707269c05.webp",
      "/images/kochi/48db5572ff476c.webp",
      "/images/kochi/2f741ddce2b429.webp",
      "/images/kochi/f550d7d271fd73.webp"
    ]
  },
  // 8. Awfis - MG Road
  {
    id: 24,
    name: "Awfis",
    badge: null,
    rating: null,
    area: "MG Road",
    location: "MG Road, Kochi",
    price: "₹849",
    period: "/ Month",
    priceFormatted: "₹849 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/64eda84fd45f38.webp",
      "/images/kochi/da1203859d9587.webp",
      "/images/kochi/c7fdf1d0a04b11.webp",
      "/images/kochi/e80f20b7030ff0.webp",
      "/images/kochi/f3605b539667f8.webp",
      "/images/kochi/dc4f458acb0b34.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const featuredKochiOfficeCards = [
  // 1. Keys Select Hotel - Ernakulam
  {
    id: 25,
    name: "Keys Select Hotel",
    badge: null,
    rating: null,
    area: "Ernakulam",
    location: "Ernakulam, Kochi",
    price: "₹17,500",
    period: "/ Month",
    priceFormatted: "₹17,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/9ef1c0cd4ebe73.webp",
      "/images/kochi/6264f1ba060a33.webp",
      "/images/kochi/a5cef1a86395c3.webp",
      "/images/kochi/369673e0890b6d.webp",
      "/images/kochi/72ea9c3542ff9c.webp",
      "/images/kochi/e3017f3adc289d.webp"
    ]
  },
  // 2. GreenNest Business Centre - Ernakulam
  {
    id: 26,
    name: "GreenNest Business Centre",
    badge: null,
    rating: null,
    area: "Ernakulam",
    location: "Ernakulam, Kochi",
    price: "₹1,329",
    period: "/ Month",
    priceFormatted: "₹1,329 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/f29bd581694bfd.webp",
      "/images/kochi/bfd806bc41f123.webp",
      "/images/kochi/774ace7f0ce877.webp",
      "/images/kochi/abe0afdf58db8f.webp",
      "/images/kochi/0c4a8b079e8bf9.webp"
    ]
  },
  // 3. Incuspaze - Edappally
  {
    id: 27,
    name: "Incuspaze",
    badge: null,
    rating: null,
    area: "Edappally",
    location: "Edappally, Kochi",
    price: "₹8,500",
    period: "/ Month",
    priceFormatted: "₹8,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/950d434b942cac.webp",
      "/images/kochi/b77cf5f61486dc.webp",
      "/images/kochi/5604463f6a7e5a.webp",
      "/images/kochi/7571302bcf7220.webp",
      "/images/kochi/9b2f8b56be0431.webp",
      "/images/kochi/44b00ea0cfb25f.webp"
    ]
  },
  // 4. Innerspace Coworking - Edappally
  {
    id: 28,
    name: "Innerspace Coworking",
    badge: null,
    rating: null,
    area: "Edappally",
    location: "Edappally, Kochi",
    price: "₹6,500",
    period: "/ Month",
    priceFormatted: "₹6,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/180f4d07fc2493.webp",
      "/images/kochi/19dade23869cd7.webp",
      "/images/kochi/d497e2bf4be7dd.webp",
      "/images/kochi/9b5a8aaccbe812.webp",
      "/images/kochi/a98ea711fcdb73.webp",
      "/images/kochi/5e54189ac6344b.webp"
    ]
  },
  // 5. Monlash Business Centre - Kalamassery
  {
    id: 29,
    name: "Monlash Business Centre",
    badge: null,
    rating: null,
    area: "Kalamassery",
    location: "Kalamassery, Kochi",
    price: "₹5,500",
    period: "/ Month",
    priceFormatted: "₹5,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/1870ec39137f4a.webp",
      "/images/kochi/67abdebba3b606.webp",
      "/images/kochi/db14d598b0baf6.webp",
      "/images/kochi/534567ed55c9f3.webp",
      "/images/kochi/39fce18b82dd3c.webp",
      "/images/kochi/5c8a883b0ddb14.webp"
    ]
  },
  // 6. Creative Coworking Cube - Edappally
  {
    id: 30,
    name: "Creative Coworking Cube",
    badge: null,
    rating: null,
    area: "Edappally",
    location: "Edappally, Kochi",
    price: "₹4,000",
    period: "/ Month",
    priceFormatted: "₹4,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/66e8fec12cd2d0.webp"
    ]
  },
  // 7. Spacelance - Thrikkakara
  {
    id: 31,
    name: "Spacelance",
    badge: null,
    rating: null,
    area: "Thrikkakara",
    location: "Thrikkakara, Kochi",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/49c9103c1a0205.webp",
      "/images/kochi/cf26fe7c2ea092.webp",
      "/images/kochi/84a21916a8b36b.webp",
      "/images/kochi/b107c2fc42ee14.webp",
      "/images/kochi/14f0b92a2f9a7b.webp",
      "/images/kochi/35fb1910cedd10.webp"
    ]
  },
  // 8. InQ Innovation - Palarivattom
  {
    id: 32,
    name: "InQ Innovation",
    badge: null,
    rating: null,
    area: "Palarivattom",
    location: "Palarivattom, Kochi",
    price: "₹7,500",
    period: "/ Month",
    priceFormatted: "₹7,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/d534feab75ee67.webp",
      "/images/kochi/3803a8cd9c6428.webp",
      "/images/kochi/e3915df4ea43cb.webp",
      "/images/kochi/ba63dfefd9a1c0.webp",
      "/images/kochi/e643d24dc97876.webp",
      "/images/kochi/e9723309dd8b6e.webp"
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
export const kochiAreas = kochiNeighborhoods;
export const kochiSpaces = kochiOfficeCards;
export const areas = kochiNeighborhoods;
export const spaces = kochiOfficeCards;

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
  totalPages: 2,
  initialPage: 1
};

// ============================================================================
// Page 2 cards - top grid (right under the area filter buttons).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoKochiOfficeCards = [
  // 1. Mikro Grafeio Services Private Limited - Vallathol Padi
  {
    id: 33,
    name: "Mikro Grafeio Services Private Limited",
    badge: null,
    rating: null,
    area: "Vallathol Padi",
    location: "Vallathol Padi, Kochi",
    price: "₹6,500",
    period: "/ Month",
    priceFormatted: "₹6,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/3d7ab14d3ca309.webp",
      "/images/kochi/cdf88244ff5941.webp",
      "/images/kochi/c035bcaa6ece4b.webp",
      "/images/kochi/4b392183911dc0.webp",
      "/images/kochi/de350bd30e7398.webp",
      "/images/kochi/5a48ecb90ee2f4.webp"
    ]
  },
  // 2. Incuspaze - Kakkanad
  {
    id: 34,
    name: "Incuspaze",
    badge: null,
    rating: null,
    area: "Kakkanad",
    location: "Kakkanad, Kochi",
    price: "₹8,000",
    period: "/ Month",
    priceFormatted: "₹8,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/640b6e65471559.webp",
      "/images/kochi/09a65fee1741bd.webp",
      "/images/kochi/79ab7d051e5ba1.webp",
      "/images/kochi/e59d1edc538842.webp",
      "/images/kochi/f96a337c0859b2.webp",
      "/images/kochi/6d7a1793393a97.webp"
    ]
  },
  // 3. KUBZ - Padamughal
  {
    id: 35,
    name: "KUBZ",
    badge: null,
    rating: null,
    area: "Padamughal",
    location: "Padamughal, Kochi",
    price: "₹4,500",
    period: "/ Month",
    priceFormatted: "₹4,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/b78c2867f319fe.webp",
      "/images/kochi/c9c7a078f3c2f3.webp",
      "/images/kochi/d104c160cb4297.webp",
      "/images/kochi/36544b8e86f359.webp",
      "/images/kochi/1a8fc2f6cdb81d.webp",
      "/images/kochi/c095dcbb3bea7a.webp"
    ]
  },
  // 4. Mikro Grafeio - Thrikkakara
  {
    id: 36,
    name: "Mikro Grafeio",
    badge: null,
    rating: null,
    area: "Thrikkakara",
    location: "Thrikkakara, Kochi",
    price: "₹6,500",
    period: "/ Month",
    priceFormatted: "₹6,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/6a13055c6b4301.webp",
      "/images/kochi/3073540cdacddd.webp",
      "/images/kochi/bb52b56ed27cad.webp",
      "/images/kochi/e179cfaf31c0e3.webp",
      "/images/kochi/e2826acc8541ae.webp",
      "/images/kochi/00e59ac5ab9a7d.webp"
    ]
  },
  // 5. wowffice coworking LLP - Kakkanad
  {
    id: 37,
    name: "wowffice coworking LLP",
    badge: null,
    rating: null,
    area: "Kakkanad",
    location: "Kakkanad, Kochi",
    price: "₹7,000",
    period: "/ Month",
    priceFormatted: "₹7,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/3bfab169f75b1a.webp",
      "/images/kochi/2968d59e769074.webp",
      "/images/kochi/f8e5bb0791be87.webp",
      "/images/kochi/9669ad1ea4a6dc.webp",
      "/images/kochi/59f881c9e78e30.webp",
      "/images/kochi/91d5f4523da644.webp"
    ]
  },
  // 6. Heiley Spaces - Padamughal
  {
    id: 38,
    name: "Heiley Spaces",
    badge: null,
    rating: null,
    area: "Padamughal",
    location: "Padamughal, Kochi",
    price: "₹6,600",
    period: "/ Month",
    priceFormatted: "₹6,600 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/663c8a4390df62.webp",
      "/images/kochi/7b7d9976da1e42.webp",
      "/images/kochi/e18444a96e81a5.webp",
      "/images/kochi/fa6d72aab915c9.webp",
      "/images/kochi/7cb49695a335cb.webp",
      "/images/kochi/51a176556a0cb8.webp"
    ]
  }
];

// ============================================================================
// Page 2 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoMoreKochiOfficeCards = [
  // 1. L.R. Towers - Palarivattom
  {
    id: 39,
    name: "L.R. Towers",
    badge: null,
    rating: null,
    area: "Palarivattom",
    location: "Palarivattom, Kochi",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/5723aa9627160e.webp",
      "/images/kochi/b2d3b9078e4a9e.webp",
      "/images/kochi/3f7512f294706a.webp",
      "/images/kochi/d24731d330b8f2.webp"
    ]
  },
  // 2. Spaze One - Kakkanad
  {
    id: 40,
    name: "Spaze One",
    badge: null,
    rating: null,
    area: "Kakkanad",
    location: "Kakkanad, Kochi",
    price: "₹7,250",
    period: "/ Month",
    priceFormatted: "₹7,250 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/5a81396767a0ea.webp",
      "/images/kochi/6bcf33cd1101a9.webp",
      "/images/kochi/97cb385a6e4e19.webp",
      "/images/kochi/b8f56bc93b1172.webp",
      "/images/kochi/1bd958e645328e.webp",
      "/images/kochi/7bbffd70f38668.webp"
    ]
  },
  // 3. Mikro Grafeio - Kacheripady
  {
    id: 41,
    name: "Mikro Grafeio",
    badge: null,
    rating: null,
    area: "Kacheripady",
    location: "Kacheripady, Kochi",
    price: "₹5,500",
    period: "/ Month",
    priceFormatted: "₹5,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/2a4c920baeb978.webp",
      "/images/kochi/de14f85a110859.webp",
      "/images/kochi/d898332a4db0a0.webp",
      "/images/kochi/78aa4879f5ac5e.webp",
      "/images/kochi/4b7013430c190c.webp",
      "/images/kochi/c4ed362b236492.webp"
    ]
  },
  // 4. BuzzWorks - Kakkanad
  {
    id: 42,
    name: "BuzzWorks",
    badge: null,
    rating: null,
    area: "Kakkanad",
    location: "Kakkanad, Kochi",
    price: "₹15,000",
    period: "/ Month",
    priceFormatted: "₹15,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/b7dd575b8c02cf.webp",
      "/images/kochi/39b4bd36f44d0a.webp",
      "/images/kochi/b9a97fe52d37a2.webp",
      "/images/kochi/6198b4590999ae.webp",
      "/images/kochi/7d9fe5369aedb8.webp",
      "/images/kochi/9667f92ebe5b85.webp"
    ]
  },
  // 5. Center A - MG Road
  {
    id: 43,
    name: "Center A",
    badge: null,
    rating: null,
    area: "MG Road",
    location: "MG Road, Kochi",
    price: "₹11,000",
    period: "/ Month",
    priceFormatted: "₹11,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/c72aab238031fd.webp",
      "/images/kochi/3ecc70fdefb361.webp",
      "/images/kochi/4fcd7b42ab13e2.webp",
      "/images/kochi/179a1ea785ff16.webp",
      "/images/kochi/ab823594e9fe09.webp"
    ]
  },
  // 6. Workshaala - Kakkanad
  {
    id: 44,
    name: "Workshaala",
    badge: null,
    rating: null,
    area: "Kakkanad",
    location: "Kakkanad, Kochi",
    price: "₹6,500",
    period: "/ Month",
    priceFormatted: "₹6,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/bf4e2eb5cbb80f.webp",
      "/images/kochi/17cfa977c9b73d.webp",
      "/images/kochi/c4a3fa54a6969f.webp",
      "/images/kochi/d61c2b8360f07c.webp",
      "/images/kochi/d079bdd0a8a09e.webp",
      "/images/kochi/c851047f6a8290.webp"
    ]
  }
];

// ============================================================================
// Page 2 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoFinalKochiOfficeCards = [
  // 1. Collective Coworks - Kakkanad
  {
    id: 45,
    name: "Collective Coworks",
    badge: null,
    rating: null,
    area: "Kakkanad",
    location: "Kakkanad, Kochi",
    price: "₹7,500",
    period: "/ Month",
    priceFormatted: "₹7,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/43c8144aa00e67.webp",
      "/images/kochi/2482f6823388a5.webp",
      "/images/kochi/f882aba901fdd7.webp",
      "/images/kochi/948d002438be6c.webp",
      "/images/kochi/e3e78181f5a351.webp",
      "/images/kochi/8ac955252fa9bc.webp"
    ]
  },
  // 2. Workiplex - MG Road
  {
    id: 46,
    name: "Workiplex",
    badge: null,
    rating: null,
    area: "MG Road",
    location: "MG Road, Kochi",
    price: "₹6,050",
    period: "/ Month",
    priceFormatted: "₹6,050 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/d2a49e8dd204b0.webp",
      "/images/kochi/70575a423b7950.webp",
      "/images/kochi/595a2088998871.webp",
      "/images/kochi/ca64f5d231c5a4.webp",
      "/images/kochi/7b8e83c16f5f53.webp",
      "/images/kochi/1ab9d27f2ac274.webp"
    ]
  },
  // 3. Spaze One - Marine Drive
  {
    id: 47,
    name: "Spaze One",
    badge: null,
    rating: null,
    area: "Marine Drive",
    location: "Marine Drive, Kochi",
    price: "₹10,000",
    period: "/ Month",
    priceFormatted: "₹10,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/1d7f9ae36295a0.webp",
      "/images/kochi/32e32d23484741.webp",
      "/images/kochi/95472788ddf250.webp",
      "/images/kochi/f27f4ff0f1eff9.webp",
      "/images/kochi/3548f107c66f4d.webp",
      "/images/kochi/b7880614ff5167.webp"
    ]
  },
  // 4. Spaze One - Shanmugham Road
  {
    id: 48,
    name: "Spaze One",
    badge: null,
    rating: null,
    area: "Shanmugham Road",
    location: "Shanmugham Road, Kochi",
    price: "₹10,000",
    period: "/ Month",
    priceFormatted: "₹10,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/9b4c674cb27371.webp",
      "/images/kochi/fb3c44d763699e.webp",
      "/images/kochi/58b305d4712c09.webp",
      "/images/kochi/c20f7a6ba20d23.webp",
      "/images/kochi/ccfc2483514002.webp",
      "/images/kochi/59d0da97832820.webp"
    ]
  },
  // 5. Jigsaw Co-Working Space - KPCC Junction
  {
    id: 49,
    name: "Jigsaw Co-Working Space",
    badge: null,
    rating: null,
    area: "KPCC Junction",
    location: "KPCC Junction, Kochi",
    price: "₹5,500",
    period: "/ Month",
    priceFormatted: "₹5,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/d40973c52a3a3e.webp",
      "/images/kochi/c4319f7402e1c8.webp",
      "/images/kochi/05d812b2582534.webp",
      "/images/kochi/cf68220b2d6628.webp",
      "/images/kochi/b436e4b07607da.webp",
      "/images/kochi/aab5e3c8694cde.webp"
    ]
  },
  // 6. Blogtec Co Working Space Kochi - Ernakulam
  {
    id: 50,
    name: "Blogtec Co Working Space Kochi",
    badge: null,
    rating: null,
    area: "Ernakulam",
    location: "Ernakulam, Kochi",
    price: "₹3,800",
    period: "/ Month",
    priceFormatted: "₹3,800 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/e6f7fc3483b330.webp",
      "/images/kochi/506c8c41cd0e53.webp",
      "/images/kochi/8cc4a4652c8eab.webp",
      "/images/kochi/0cb8636a7d63df.webp",
      "/images/kochi/cd003fff128087.webp",
      "/images/kochi/6fe0b1e75e9214.webp"
    ]
  }
];

// ============================================================================
// Page 2 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoFeaturedKochiOfficeCards = [
  // 1. Spaze One - Ernakulam
  {
    id: 51,
    name: "Spaze One",
    badge: null,
    rating: null,
    area: "Ernakulam",
    location: "Ernakulam, Kochi",
    price: "₹8,000",
    period: "/ Month",
    priceFormatted: "₹8,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/805b652e1e538d.webp",
      "/images/kochi/c435a80d5ef6ba.webp",
      "/images/kochi/7646b74f5fa083.webp",
      "/images/kochi/0ec94274369f1b.webp",
      "/images/kochi/78ce825ac979b5.webp",
      "/images/kochi/6094f4c39c58ef.webp"
    ]
  },
  // 2. KUBZ - MG Road
  {
    id: 52,
    name: "KUBZ",
    badge: null,
    rating: null,
    area: "MG Road",
    location: "MG Road, Kochi",
    price: "₹4,500",
    period: "/ Month",
    priceFormatted: "₹4,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/4b75ee4ec215e5.webp",
      "/images/kochi/efed465760333e.webp",
      "/images/kochi/366a5ff72646f0.webp",
      "/images/kochi/a09f61c1a76872.webp",
      "/images/kochi/08f8032c417a8e.webp",
      "/images/kochi/600ca6f70f49d8.webp"
    ]
  },
  // 3. Beyond Co-working - Kadavanthara
  {
    id: 53,
    name: "Beyond Co-working",
    badge: null,
    rating: null,
    area: "Kadavanthara",
    location: "Kadavanthara, Kochi",
    price: "₹4,500",
    period: "/ Month",
    priceFormatted: "₹4,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/29a88441ffdbff.webp",
      "/images/kochi/838b60bc6901a4.webp",
      "/images/kochi/88a930fc2a2180.webp",
      "/images/kochi/8d16ed815affcf.webp",
      "/images/kochi/dfc33419827c9b.webp",
      "/images/kochi/34de77a0625fac.webp"
    ]
  },
  // 4. Dotspace - Panampilly Nagar
  {
    id: 54,
    name: "Dotspace",
    badge: null,
    rating: null,
    area: "Panampilly Nagar",
    location: "Panampilly Nagar, Kochi",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/c10155ed39b598.webp",
      "/images/kochi/b98f0b993ebef5.webp",
      "/images/kochi/85d0183306cdd1.webp",
      "/images/kochi/f96ff47a3eec41.webp",
      "/images/kochi/8f4f0efb80796a.webp",
      "/images/kochi/f74ffbe0334b75.webp"
    ]
  },
  // 5. Dotspace - KV Nagar
  {
    id: 55,
    name: "Dotspace",
    badge: null,
    rating: null,
    area: "KV Nagar",
    location: "KV Nagar, Kochi",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/52d7204c62ae17.webp",
      "/images/kochi/2b049f0a5fd3f8.webp",
      "/images/kochi/d4a39d9ce1629e.webp",
      "/images/kochi/30188011700338.webp",
      "/images/kochi/0e28862ff0118d.webp",
      "/images/kochi/50bdc8ad0c302e.webp"
    ]
  },
  // 6. Wbb office - Panampilly Nagar
  {
    id: 56,
    name: "Wbb office",
    badge: null,
    rating: null,
    area: "Panampilly Nagar",
    location: "Panampilly Nagar, Kochi",
    price: "₹3,500",
    period: "/ Month",
    priceFormatted: "₹3,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/fb1f70b7e87952.webp",
      "/images/kochi/3dcf4018f40ee3.webp",
      "/images/kochi/93444ab4f647c5.webp",
      "/images/kochi/dd3c2b53b9730b.webp",
      "/images/kochi/8382bf1391b41f.webp",
      "/images/kochi/22ef85bd6e6c0b.webp"
    ]
  }
];

// ============================================================================
// Page 3 cards - top grid (right under the area filter buttons).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeKochiOfficeCards = [];

// ============================================================================
// Page 3 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeMoreKochiOfficeCards = [];

// ============================================================================
// Page 3 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeFinalKochiOfficeCards = [];

// ============================================================================
// Page 3 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeFeaturedKochiOfficeCards = [];

// ============================================================================
// Page 4 cards - top grid (right under the area filter buttons).
// Shown when pagination button 4 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageFourKochiOfficeCards = [];

// Area-specific extra cards (only real same-area listings; shown only when that area filter is active).
export const areaExtraOfficeCards = {
  // Extra cards for the "Kakkanad" filter
  "Kakkanad": [],
  // Extra cards for the "MG Road" filter
  "MG Road": [],
  // Extra cards for the "Kaloor" filter
  "Kaloor": [],
  // Extra cards for the "Edappally" filter
  "Edappally": [],
  // Extra cards for the "Panampilly Nagar" filter
  "Panampilly Nagar": [],
  // Extra cards for the "Infopark" filter
  "Infopark": [],
  // Extra cards for the "Palarivattom" filter
  "Palarivattom": [],
  // Extra cards for the "Kalamassery" filter
  "Kalamassery": [],
  // Extra cards for the "Ernakulam" filter
  "Ernakulam": [],
  // Extra cards for the "Marine Drive" filter
  "Marine Drive": [],
  // Extra cards for the "Padamughal" filter
  "Padamughal": [],
  // Extra cards for the "Thrikkakara" filter
  "Thrikkakara": [],
  // Extra cards for the "Vytilla" filter
  "Vytilla": [],
  // Extra cards for the "Kadavanthara" filter
  "Kadavanthara": []
};

// ============================================================================
// Page 1 cards - top grid (right under the area filter buttons).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const similarKochiOfficeCards = [
  // 1. Dotspace - Edappally
  {
    id: 1,
    name: "Dotspace",
    badge: null,
    rating: null,
    area: "Edappally",
    location: "Edappally, Kochi",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/88da8678703d99.webp",
      "/images/kochi/b0f6fa6e9e2053.webp",
      "/images/kochi/856b66da97be14.webp",
      "/images/kochi/d5f9567c8a2655.webp",
      "/images/kochi/4c8ce7b7c7eae6.webp"
    ]
  },
  // 2. Incuspaze - Oberon Mall - Edappally
  {
    id: 2,
    name: "Incuspaze - Oberon Mall",
    badge: null,
    rating: null,
    area: "Edappally",
    location: "Edappally, Kochi",
    price: "₹7,500",
    period: "/ Month",
    priceFormatted: "₹7,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/7336cf1dd19e75.webp",
      "/images/kochi/8c5ad6c61ec356.webp",
      "/images/kochi/573a616743fffa.webp",
      "/images/kochi/f85c8a104a97f2.webp",
      "/images/kochi/76103e83ba12a5.webp",
      "/images/kochi/a9ae463aaa096b.webp"
    ]
  },
  // 3. Wagmi Workspace - Edappally
  {
    id: 3,
    name: "Wagmi Workspace",
    badge: null,
    rating: null,
    area: "Edappally",
    location: "Edappally, Kochi",
    price: "₹5,999",
    period: "/ Month",
    priceFormatted: "₹5,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/cff1aa277b4673.webp",
      "/images/kochi/fa7c1faab60a62.webp",
      "/images/kochi/2e7e3278ad0072.webp",
      "/images/kochi/c2b8847cead264.webp",
      "/images/kochi/15fc97759e057e.webp"
    ]
  },
  // 4. IndiQube Square - Edappally
  {
    id: 4,
    name: "IndiQube Square",
    badge: null,
    rating: null,
    area: "Edappally",
    location: "Edappally, Kochi",
    price: "₹799",
    period: "/ Month",
    priceFormatted: "₹799 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/57fb7a63cb1df2.webp",
      "/images/kochi/ebb5d6c0e7889b.webp",
      "/images/kochi/1ef3a38d3c6799.webp",
      "/images/kochi/aab0e033d31f89.webp"
    ]
  },
  // 5. MARQ - Edappally
  {
    id: 5,
    name: "MARQ",
    badge: null,
    rating: null,
    area: "Edappally",
    location: "Edappally, Kochi",
    price: "₹6,500",
    period: "/ Month",
    priceFormatted: "₹6,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/32425302c8dc49.webp",
      "/images/kochi/48a284eb7a4256.webp",
      "/images/kochi/80a9603eb32d93.webp",
      "/images/kochi/6fb21431b3143f.webp",
      "/images/kochi/d6ce98c40a3258.webp"
    ]
  },
  // 6. Incuspaze - Ernakulam
  {
    id: 6,
    name: "Incuspaze",
    badge: null,
    rating: null,
    area: "Ernakulam",
    location: "Ernakulam, Kochi",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/d51ce1d8d34f32.webp",
      "/images/kochi/82ba8e25a7da7c.webp",
      "/images/kochi/0632e6c19608a7.webp",
      "/images/kochi/c2556e9ca98461.webp",
      "/images/kochi/c7970ae1e7ab19.webp"
    ]
  },
  // 7. Cowired co-working Space - Palarivattom
  {
    id: 7,
    name: "Cowired co-working Space",
    badge: null,
    rating: null,
    area: "Palarivattom",
    location: "Palarivattom, Kochi",
    price: "₹6,500",
    period: "/ Month",
    priceFormatted: "₹6,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/d777b545d3f4bc.webp",
      "/images/kochi/cc810ea986b70b.webp",
      "/images/kochi/09117ecd103621.webp",
      "/images/kochi/69605030e2723d.webp",
      "/images/kochi/a2984f84ee9815.webp"
    ]
  },
  // 8. Spacelance - Kakkanad
  {
    id: 8,
    name: "Spacelance",
    badge: null,
    rating: null,
    area: "Kakkanad",
    location: "Kakkanad, Kochi",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/b38d6666637664.webp",
      "/images/kochi/3f604d0e994c13.webp",
      "/images/kochi/b9002dbab5627c.webp",
      "/images/kochi/87ba95c086cc37.webp",
      "/images/kochi/e720fb7732f41f.webp"
    ]
  },
  // 9. Calm Workspaces - Palarivattom
  {
    id: 9,
    name: "Calm Workspaces",
    badge: null,
    rating: null,
    area: "Palarivattom",
    location: "Palarivattom, Kochi",
    price: "₹7,500",
    period: "/ Month",
    priceFormatted: "₹7,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/kochi/184ea0dd1e25d5.webp",
      "/images/kochi/9eae3702c78396.webp",
      "/images/kochi/46c5a3b6e002f7.webp",
      "/images/kochi/8542501d0100d9.webp",
      "/images/kochi/d301aa9117df99.webp",
      "/images/kochi/3769eeabc21536.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - top grid (right under the area filter buttons).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const allKochiOfficeCards = [
  ...kochiOfficeCards,
  ...moreKochiOfficeCards,
  ...finalKochiOfficeCards,
  ...featuredKochiOfficeCards,
  ...pageTwoKochiOfficeCards,
  ...pageTwoMoreKochiOfficeCards,
  ...pageTwoFinalKochiOfficeCards,
  ...pageTwoFeaturedKochiOfficeCards,
  ...pageThreeKochiOfficeCards,
  ...pageThreeMoreKochiOfficeCards,
  ...pageThreeFinalKochiOfficeCards,
  ...pageThreeFeaturedKochiOfficeCards,
  ...pageFourKochiOfficeCards,
  ...similarKochiOfficeCards,
  ...Object.values(areaExtraOfficeCards).flat()
];

/**
 * Find a Kochi card from its URL slug (or numeric id). Returns the card or null.
 */
export const getKochiOfficeCardById = (id) => findOfficeBySlug(allKochiOfficeCards, id, "kochi");
/**
 * Build the URL slug / path of a Kochi card (e.g. "/name-area-kochi").
 */
export const getKochiOfficeSlug = (space) => officePath(allKochiOfficeCards, space, "kochi");

// ============================================================================
// "Explore Top Coworking Locations" tiles at the bottom of the page (area name, title, photo). Clicking a tile filters by that area.
// ============================================================================
export const topKochiCoworkingLocations = [
  // 1. Kakkanad
  {
    id: "loc-kakkanad",
    name: "Kakkanad",
    title: "Coworking Space in Kakkanad",
    image: "/images/kochi/b38d6666637664.webp",
    ctaText: "Explore Spaces"
  },
  // 2. MG Road
  {
    id: "loc-mg-road",
    name: "MG Road",
    title: "Coworking Space in MG Road",
    image: "/images/kochi/a56c5e3aa93a59.webp",
    ctaText: "Explore Spaces"
  },
  // 3. Kaloor
  // {
    // id: "loc-kaloor",
    // name: "Kaloor",
    // title: "Coworking Space in Kaloor",
    // image: "/images/kochi/88da8678703d99.webp",
    // ctaText: "Explore Spaces"
  // },
  // 4. Edappally
  {
    id: "loc-edappally",
    name: "Edappally",
    title: "Coworking Space in Edappally",
    image: "/images/kochi/88da8678703d99.webp",
    ctaText: "Explore Spaces"
  },
  // 5. Panampilly Nagar
  {
    id: "loc-panampilly-nagar",
    name: "Panampilly Nagar",
    title: "Coworking Space in Panampilly Nagar",
    image: "/images/kochi/c10155ed39b598.webp",
    ctaText: "Explore Spaces"
  },
  // 6. Infopark
  {
    id: "loc-infopark",
    name: "Infopark",
    title: "Coworking Space in Infopark",
    image: "/images/kochi/a74d1e67a0f252.webp",
    ctaText: "Explore Spaces"
  },
  // 7. Palarivattom
  {
    id: "loc-palarivattom",
    name: "Palarivattom",
    title: "Coworking Space in Palarivattom",
    image: "/images/kochi/d777b545d3f4bc.webp",
    ctaText: "Explore Spaces"
  },
  // 8. Kalamassery
  {
    id: "loc-kalamassery",
    name: "Kalamassery",
    title: "Coworking Space in Kalamassery",
    image: "/images/kochi/3a71680de0b930.webp",
    ctaText: "Explore Spaces"
  },
  // 9. Ernakulam
  {
    id: "loc-ernakulam",
    name: "Ernakulam",
    title: "Coworking Space in Ernakulam",
    image: "/images/kochi/d51ce1d8d34f32.webp",
    ctaText: "Explore Spaces"
  },
  // 10. Marine Drive
  {
    id: "loc-marine-drive",
    name: "Marine Drive",
    title: "Coworking Space in Marine Drive",
    image: "/images/kochi/1d7f9ae36295a0.webp",
    ctaText: "Explore Spaces"
  },
  // 11. Padamughal
  {
    id: "loc-padamughal",
    name: "Padamughal",
    title: "Coworking Space in Padamughal",
    image: "/images/kochi/b78c2867f319fe.webp",
    ctaText: "Explore Spaces"
  },
  // 12. Thrikkakara
  {
    id: "loc-thrikkakara",
    name: "Thrikkakara",
    title: "Coworking Space in Thrikkakara",
    image: "/images/kochi/49c9103c1a0205.webp",
    ctaText: "Explore Spaces"
  },
  // 13. Vytilla
  {
    id: "loc-vytilla",
    name: "Vytilla",
    title: "Coworking Space in Vytilla",
    image: "/images/kochi/b6dacd7fb166fb.webp",
    ctaText: "Explore Spaces"
  },
  // 14. Kadavanthara
  {
    id: "loc-kadavanthara",
    name: "Kadavanthara",
    title: "Coworking Space in Kadavanthara",
    image: "/images/kochi/29a88441ffdbff.webp",
    ctaText: "Explore Spaces"
  }
];
