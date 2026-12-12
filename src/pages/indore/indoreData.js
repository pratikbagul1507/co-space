import { findOfficeBySlug, officePath } from "../../common/slug.js";
/**
 * Indore Coworking Spaces Layout Data & Area Filters
 * Sourced from live coworking listings for Indore (cofynd.com public listings API).
 */

export const indoreNeighborhoods = [
  "AB Road",
  "LIC Colony",
  "Ratna Lok Colony",
  "Ravindra Nagar",
  "South Tukoganj",
  "Vijay Nagar",
  "M.G. Road",
  "Jawahar Marg",
  "Bhawarkua",
  "Mahalaxmi Nagar",
  "New Palasia",
  "Scheme 54",
  "Pipliyahana"
];

// ============================================================================
// Page 1 cards - top grid (right under the area filter buttons).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const indoreOfficeCards = [
  // 1. Nextcoworks - Vijay Nagar
  {
    "id": 1,
    "name": "Nextcoworks",
    "badge": "Premium Coworking",
    "rating": 4.8,
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹5,500",
    "period": "/ Month",
    "priceFormatted": "₹5,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/2bd8d02f447588.webp",
      "/images/indore/4032d188761674.webp",
      "/images/indore/80f3883b915695.webp",
      "/images/indore/45ccdadee588a3.webp",
      "/images/indore/54e0b3642febfb.webp",
      "/images/indore/c6c67f5864f63d.webp",
      "/images/indore/36cb81f23eb2d5.webp",
      "/images/indore/35a1fd08a4a66a.webp"
    ]
  },
  // 2. Incuspaze Apollo - Vijay Nagar
  {
    "id": 2,
    "name": "Incuspaze Apollo",
    "rating": 4.5,
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/991f817a2ada49.webp",
      "/images/indore/b0b3052f538a6d.webp",
      "/images/indore/0c619e2446ff24.webp",
      "/images/indore/efea8c3699a159.webp",
      "/images/indore/255b1ef3ecf270.webp",
      "/images/indore/d1a3b85a3b0c07.webp"
    ]
  },
  // 3. Incuspaze Princes Business Skyline - AB Road
  {
    "id": 3,
    "name": "Incuspaze Princes Business Skyline",
    "rating": 4.5,
    "area": "AB Road",
    "location": "AB Road, Indore",
    "price": "₹5,499",
    "period": "/ Month",
    "priceFormatted": "₹5,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/b07f8319cda89a.webp",
      "/images/indore/e8e162401deeed.webp",
      "/images/indore/6e42fa396c186b.webp",
      "/images/indore/03d39a35526df9.webp",
      "/images/indore/4a45a6ca146426.webp"
    ]
  },
  // 4. Incuspaze Brilliant Platina - Vijay Nagar
  {
    "id": 4,
    "name": "Incuspaze Brilliant Platina",
    "rating": 4.5,
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹6,499",
    "period": "/ Month",
    "priceFormatted": "₹6,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/461f32dffb8254.webp",
      "/images/indore/89970b24580d4e.webp",
      "/images/indore/9c5b5c53b5f798.webp",
      "/images/indore/42ef0c3f6e32fd.webp",
      "/images/indore/8e0ea2f9fda179.webp"
    ]
  },
  // 5. Incuspaze Metro Tower - AB Road
  {
    "id": 5,
    "name": "Incuspaze Metro Tower",
    "rating": 4.5,
    "area": "AB Road",
    "location": "AB Road, Indore",
    "price": "₹5,499",
    "period": "/ Month",
    "priceFormatted": "₹5,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/0139fcc20d6cf3.webp",
      "/images/indore/0a9aeb090fb97b.webp",
      "/images/indore/a069041d030e24.webp",
      "/images/indore/d950c45a8f7a42.webp",
      "/images/indore/1b829bc05c2c68.webp"
    ]
  },
  // 6. Adited Coworking 1.0 - AB Road
  {
    "id": 6,
    "name": "Adited Coworking 1.0",
    "area": "AB Road",
    "location": "AB Road, Indore",
    "price": "₹5,999",
    "period": "/ Month",
    "priceFormatted": "₹5,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/af7a3f1f8277b8.webp",
      "/images/indore/5f9bbdfa563386.webp",
      "/images/indore/7e382475016b2e.webp",
      "/images/indore/c02bc52d8f9d63.webp",
      "/images/indore/5dfbcce48912a9.webp"
    ]
  },
  // 7. Work Jar Coworking - Vijay Nagar
  {
    "id": 7,
    "name": "Work Jar Coworking",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/76cdda8de342ee.webp",
      "/images/indore/42938b0f1e5219.webp",
      "/images/indore/f9a099a2fdf71e.webp",
      "/images/indore/623ac5ddbbbbc0.webp",
      "/images/indore/705fbdd8018b45.webp"
    ]
  },
  // 8. Workvistar - Vijay Nagar
  {
    "id": 8,
    "name": "Workvistar",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/2e407ac89332e1.webp",
      "/images/indore/7d32e3e9cb8d39.webp",
      "/images/indore/7a292c6086652a.webp",
      "/images/indore/a3ebad08c0dd17.webp",
      "/images/indore/83579e582c3c71.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const moreIndoreOfficeCards = [
  // 1. YBox.Work - Vijay Nagar
  {
    "id": 9,
    "name": "YBox.Work",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹4,500",
    "period": "/ Month",
    "priceFormatted": "₹4,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/804e9b74c00191.webp",
      "/images/indore/08da379a8c338a.webp",
      "/images/indore/67d09b745509e7.webp",
      "/images/indore/b9dd67eb4daef2.webp",
      "/images/indore/9cd0da2562ca8b.webp"
    ]
  },
  // 2. Virtual Coworks - Vijay Nagar
  {
    "id": 10,
    "name": "Virtual Coworks",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹4,000",
    "period": "/ Month",
    "priceFormatted": "₹4,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/4f036d225ac7c2.webp",
      "/images/indore/bb8ca4fb672ddf.webp",
      "/images/indore/69a75cc6e1de59.webp",
      "/images/indore/c222ce2707289a.webp",
      "/images/indore/e2abc65a53ac7d.webp"
    ]
  },
  // 3. Paskola - Vijay Nagar
  {
    "id": 11,
    "name": "Paskola",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹3,000",
    "period": "/ Month",
    "priceFormatted": "₹3,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/b920680d917fcd.webp",
      "/images/indore/995c1016501888.webp",
      "/images/indore/8b1062692ba9ea.webp",
      "/images/indore/57a39f48c3b35e.webp",
      "/images/indore/d19cf3a37363f8.webp"
    ]
  },
  // 4. Worksthan - AB Road
  {
    "id": 12,
    "name": "Worksthan",
    "area": "AB Road",
    "location": "AB Road, Indore",
    "price": "₹4,500",
    "period": "/ Month",
    "priceFormatted": "₹4,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/4310b85563411b.webp",
      "/images/indore/9235c2f77fc069.webp",
      "/images/indore/847ac977dcff63.webp",
      "/images/indore/43c5ae99a6b871.webp",
      "/images/indore/a437609cf3a766.webp",
      "/images/indore/000c2a010d689f.webp",
      "/images/indore/f932ce0d38c455.webp"
    ]
  },
  // 5. BIZZI.B - Vijay Nagar
  {
    "id": 13,
    "name": "BIZZI.B",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/bcb1900a31bbe1.webp",
      "/images/indore/37cc9489ae468b.webp",
      "/images/indore/c9986eb971a3b9.webp",
      "/images/indore/14a329bbd2d2f5.webp",
      "/images/indore/133f4b7a6458d9.webp"
    ]
  },
  // 6. The Dice - AB Road
  {
    "id": 14,
    "name": "The Dice",
    "area": "AB Road",
    "location": "AB Road, Indore",
    "price": "₹5,999",
    "period": "/ Month",
    "priceFormatted": "₹5,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/d8dfc82d7eab10.webp",
      "/images/indore/daca604389ae49.webp",
      "/images/indore/2c5e9cbacb95f9.webp",
      "/images/indore/b8f9eb246b57f4.webp",
      "/images/indore/ebafc066640bc3.webp",
      "/images/indore/b8958a38992845.webp",
      "/images/indore/815c787ee82e45.webp",
      "/images/indore/637482173c4bc2.webp"
    ]
  },
  // 7. SPADIFY CO-WORK - Vijay Nagar
  {
    "id": 15,
    "name": "SPADIFY CO-WORK",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹3,000",
    "period": "/ Month",
    "priceFormatted": "₹3,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/e56076566bb769.webp",
      "/images/indore/64cb85763861ae.webp",
      "/images/indore/bbfaa0d059e29d.webp",
      "/images/indore/cdfcb9ff810544.webp",
      "/images/indore/7f117a6b6040ba.webp"
    ]
  },
  // 8. Cliffton Corporate - Vijay Nagar
  {
    "id": 16,
    "name": "Cliffton Corporate",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹10,000",
    "period": "/ Month",
    "priceFormatted": "₹10,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/b76043d169ec25.webp",
      "/images/indore/788d761c433592.webp",
      "/images/indore/2ff713771bbdf0.webp",
      "/images/indore/3b08661948a49f.webp",
      "/images/indore/755b83059e180f.webp",
      "/images/indore/76f27671836278.webp",
      "/images/indore/438e800d9eed0a.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const finalIndoreOfficeCards = [
  // 1. Nexus Spaces AB Road - AB Road
  {
    "id": 17,
    "name": "Nexus Spaces AB Road",
    "area": "AB Road",
    "location": "AB Road, Indore",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/bf9b8541afadb0.webp",
      "/images/indore/750adc25368eb6.webp",
      "/images/indore/f8c67c68db3123.webp",
      "/images/indore/1531e6d3698cc5.webp",
      "/images/indore/1204a56923bee0.webp"
    ]
  },
  // 2. Nexus Spaces South Tukoganj - South Tukoganj
  {
    "id": 18,
    "name": "Nexus Spaces South Tukoganj",
    "area": "South Tukoganj",
    "location": "South Tukoganj, Indore",
    "price": "₹7,500",
    "period": "/ Month",
    "priceFormatted": "₹7,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/9f5fc6a21dfb3e.webp",
      "/images/indore/e2e005f58a2a90.webp",
      "/images/indore/63261eb8f9c4f5.webp",
      "/images/indore/3fe5e2e7d1f034.webp",
      "/images/indore/b9d0c20ff89d09.webp"
    ]
  },
  // 3. The Address - Your Destination of Growth Indore - Vijay Nagar
  {
    "id": 19,
    "name": "The Address - Your Destination of Growth Indore",
    "rating": 4.6,
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹7,000",
    "period": "/ Month",
    "priceFormatted": "₹7,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/c0f3965f220df1.webp",
      "/images/indore/9655841142097d.webp",
      "/images/indore/b19513ce1e2007.webp",
      "/images/indore/9ec1d9601a6b72.webp",
      "/images/indore/0e280f19937bc3.webp",
      "/images/indore/58ecb303811f64.webp"
    ]
  },
  // 4. Melange Marketing - Jawahar Marg
  {
    "id": 20,
    "name": "Melange Marketing",
    "area": "Jawahar Marg",
    "location": "Jawahar Marg, Indore",
    "price": "₹9,900",
    "period": "/ Month",
    "priceFormatted": "₹9,900 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/07d6b4ddf15548.webp",
      "/images/indore/eeb944d14e5823.webp",
      "/images/indore/1b835a7251785a.webp",
      "/images/indore/11da2d18373f32.webp"
    ]
  },
  // 5. Zero Gravito - Vijay Nagar
  {
    "id": 21,
    "name": "Zero Gravito",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/dd0310cd81eba4.webp",
      "/images/indore/57014f73c1e894.webp",
      "/images/indore/2e5226663a1980.webp",
      "/images/indore/3fd4c9b9bc0ce2.webp",
      "/images/indore/f120d867354bae.webp"
    ]
  },
  // 6. Karyasthal - Bhawarkua
  {
    "id": 22,
    "name": "Karyasthal",
    "area": "Bhawarkua",
    "location": "Bhawarkua, Indore",
    "price": "₹7,000",
    "period": "/ Month",
    "priceFormatted": "₹7,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/0607f0b53bf5ba.webp",
      "/images/indore/6f048049164436.webp",
      "/images/indore/908eb6e5f3f12e.webp",
      "/images/indore/dcf7840a2dc023.webp",
      "/images/indore/ae7b3df8295679.webp",
      "/images/indore/744664cd83eec5.webp",
      "/images/indore/2110adca7eda14.webp",
      "/images/indore/df212028c99802.webp"
    ]
  },
  // 7. Youth Cowork - M.G. Road
  {
    "id": 23,
    "name": "Youth Cowork",
    "area": "M.G. Road",
    "location": "M.G. Road, Indore",
    "price": "₹3,999",
    "period": "/ Month",
    "priceFormatted": "₹3,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/318c1ed15e5495.webp",
      "/images/indore/df63e50569aa8d.webp",
      "/images/indore/189f615d21276e.webp",
      "/images/indore/48364baf1d37fc.webp",
      "/images/indore/acce813f82d0e5.webp",
      "/images/indore/87f8f79c94c63d.webp"
    ]
  },
  // 8. Workbox - Vijay Nagar
  {
    "id": 24,
    "name": "Workbox",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/c7d923132519e8.webp",
      "/images/indore/ef32dd119d950d.webp",
      "/images/indore/a0109e01a6e38d.webp",
      "/images/indore/8b6a119fe48c07.webp",
      "/images/indore/9a2fd33b15c192.webp",
      "/images/indore/927be56ebbf5da.webp",
      "/images/indore/87400ecf478f12.webp",
      "/images/indore/45e65b2299ae22.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const featuredIndoreOfficeCards = [
  // 1. Stark Spaces - AB Road
  {
    "id": 25,
    "name": "Stark Spaces",
    "area": "AB Road",
    "location": "AB Road, Indore",
    "price": "₹9,999",
    "period": "/ Month",
    "priceFormatted": "₹9,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/55a0ba34bb2685.webp",
      "/images/indore/f5a9d8900c315e.webp",
      "/images/indore/380f5a6c3c3b58.webp",
      "/images/indore/79db7b0f244ffc.webp",
      "/images/indore/0745cc17924093.webp"
    ]
  },
  // 2. Melange Coworks - Jawahar Marg
  {
    "id": 26,
    "name": "Melange Coworks",
    "area": "Jawahar Marg",
    "location": "Jawahar Marg, Indore",
    "price": "₹2,000",
    "period": "/ Month",
    "priceFormatted": "₹2,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/b38c8870dd1119.webp",
      "/images/indore/5ca709b9c126f5.webp",
      "/images/indore/4d81c981787e4b.webp",
      "/images/indore/eb51a7529e77ad.webp"
    ]
  },
  // 3. Incuspaze Apollo Premier - Vijay Nagar
  {
    "id": 27,
    "name": "Incuspaze Apollo Premier",
    "rating": 4.5,
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹7,000",
    "period": "/ Month",
    "priceFormatted": "₹7,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/98e43ee0b81262.webp",
      "/images/indore/f7b9924293cdc2.webp",
      "/images/indore/77db83475bc140.webp",
      "/images/indore/3fd85d1b3b2207.webp",
      "/images/indore/3c58c1337481a3.webp",
      "/images/indore/300b8cc1b416ad.webp",
      "/images/indore/51d92eb638f299.webp",
      "/images/indore/a562f93a85f667.webp"
    ]
  },
  // 4. Incuspaze Princess Business Skyline - Vijay Nagar
  {
    "id": 28,
    "name": "Incuspaze Princess Business Skyline",
    "rating": 4.5,
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/cd5893b5faa9e5.webp",
      "/images/indore/efcee747c74106.webp",
      "/images/indore/572f953c59cbc3.webp",
      "/images/indore/f005d31018ddd2.webp",
      "/images/indore/7f9213e106f240.webp",
      "/images/indore/3dd041451f4d54.webp"
    ]
  },
  // 5. Estancia Pro working space - Vijay Nagar
  {
    "id": 29,
    "name": "Estancia Pro working space",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹4,300",
    "period": "/ Month",
    "priceFormatted": "₹4,300 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/02d3d827c816fa.webp",
      "/images/indore/93c64b4bfe8bc6.webp",
      "/images/indore/ef200eedc96be9.webp",
      "/images/indore/ff64f0ebed81e4.webp",
      "/images/indore/ef74650e11e612.webp"
    ]
  },
  // 6. Awfis Winway World Offices - Vijay Nagar
  {
    "id": 30,
    "name": "Awfis Winway World Offices",
    "rating": 4.8,
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹9,000",
    "period": "/ Month",
    "priceFormatted": "₹9,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/10b88910f81d86.webp",
      "/images/indore/04b113642ba6eb.webp",
      "/images/indore/05f6fe3ed3a87c.webp",
      "/images/indore/1e6581df4f1c6b.webp",
      "/images/indore/b89cd0db586304.webp",
      "/images/indore/1c39b07792a70b.webp"
    ]
  },
  // 7. CO-Workspace - Bhawarkua
  {
    "id": 31,
    "name": "CO-Workspace",
    "area": "Bhawarkua",
    "location": "Bhawarkua, Indore",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/0330d36867a587.webp",
      "/images/indore/70904d642b7389.webp",
      "/images/indore/66bd3b62931949.webp",
      "/images/indore/3432d16e51adac.webp",
      "/images/indore/5336de9ba515d8.webp"
    ]
  },
  // 8. Nextcoworks Office Space - Vijay Nagar
  {
    "id": 32,
    "name": "Nextcoworks Office Space",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹5,500",
    "period": "/ Month",
    "priceFormatted": "₹5,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/051219a4490f56.webp",
      "/images/indore/2a962dcd7fd4d4.webp",
      "/images/indore/e33960f7b51d15.webp",
      "/images/indore/9289c80bc3cd94.webp",
      "/images/indore/311fde281abc1e.webp",
      "/images/indore/6fd7112a3eb331.webp",
      "/images/indore/b3165bfe8d5503.webp"
    ]
  }
];

// ============================================================================
// Page 2 cards - top grid (right under the area filter buttons).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoIndoreOfficeCards = [
  // 1. Workdesq Coworking - Mahalaxmi Nagar
  {
    "id": 33,
    "name": "Workdesq Coworking",
    "area": "Mahalaxmi Nagar",
    "location": "Mahalaxmi Nagar, Indore",
    "price": "₹4,200",
    "period": "/ Month",
    "priceFormatted": "₹4,200 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/6cb17f327060bb.webp",
      "/images/indore/8135f4b0d3fda3.webp",
      "/images/indore/8c951c1c1be3bc.webp",
      "/images/indore/6ac0377b40992d.webp",
      "/images/indore/9499928561e616.webp",
      "/images/indore/c39a653ccf4af5.webp"
    ]
  },
  // 2. ThinkNTap Coworks - AB Road
  {
    "id": 34,
    "name": "ThinkNTap Coworks",
    "area": "AB Road",
    "location": "AB Road, Indore",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/9b7f69a8c81a97.webp",
      "/images/indore/4e2db29e75fa8f.webp",
      "/images/indore/0f9b4c5ad17511.webp",
      "/images/indore/bcde4e3e7b9008.webp",
      "/images/indore/5ecaba55aa3201.webp"
    ]
  },
  // 3. Flexihub - Bhawarkua
  {
    "id": 35,
    "name": "Flexihub",
    "badge": "Special Offer",
    "rating": 4.9,
    "area": "Bhawarkua",
    "location": "Bhawarkua, Indore",
    "price": "₹6,499",
    "period": "/ Month",
    "priceFormatted": "₹6,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/dcb118d64f94c4.webp",
      "/images/indore/5aec53678fcfea.webp",
      "/images/indore/2364427008a834.webp",
      "/images/indore/fccd95c6e927b2.webp",
      "/images/indore/9d85b6f943105b.webp"
    ]
  },
  // 4. Space X - Vijay Nagar
  {
    "id": 36,
    "name": "Space X",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹6,499",
    "period": "/ Month",
    "priceFormatted": "₹6,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/737f6229ddca20.webp",
      "/images/indore/e581d18b875fe2.webp",
      "/images/indore/d70bc165665319.webp",
      "/images/indore/dac6b9b7664703.webp",
      "/images/indore/e94dfc2dfde3bc.webp",
      "/images/indore/b6a2dc21ec2ddd.webp",
      "/images/indore/4e49d10ab7b125.webp",
      "/images/indore/0c6fd62f724571.webp"
    ]
  },
  // 5. Work Studio Coworking - Ratna Lok Colony
  {
    "id": 37,
    "name": "Work Studio Coworking",
    "rating": 4.6,
    "area": "Ratna Lok Colony",
    "location": "Ratna Lok Colony, Indore",
    "price": "₹4,999",
    "period": "/ Month",
    "priceFormatted": "₹4,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/1263470f28eeb4.webp",
      "/images/indore/679bb93d838ae8.webp",
      "/images/indore/129258f9eb9c73.webp",
      "/images/indore/9384d2c35bed7f.webp",
      "/images/indore/980bc5350cb9c7.webp"
    ]
  },
  // 6. TechWinners InfoSystem CoWorking Space - Ratna Lok Colony
  {
    "id": 38,
    "name": "TechWinners InfoSystem CoWorking Space",
    "area": "Ratna Lok Colony",
    "location": "Ratna Lok Colony, Indore",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/73a557d6c9b0ce.webp",
      "/images/indore/0027e5fd1a53c8.webp",
      "/images/indore/948f2206919593.webp"
    ]
  },
  // 7. Regus Sapna Sangeeta Mall - Ratna Lok Colony
  {
    "id": 39,
    "name": "Regus Sapna Sangeeta Mall",
    "area": "Ratna Lok Colony",
    "location": "Ratna Lok Colony, Indore",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/655a1a87a31dcb.webp",
      "/images/indore/2b47ed20b499da.webp",
      "/images/indore/7dea4b6eec7837.webp",
      "/images/indore/977d34d64c691f.webp",
      "/images/indore/4075f88bbad281.webp",
      "/images/indore/beef025690f3c9.webp",
      "/images/indore/2bb89b34182916.webp"
    ]
  },
  // 8. The Address Ravindra Nagar - Ravindra Nagar
  {
    "id": 40,
    "name": "The Address Ravindra Nagar",
    "rating": 4.9,
    "area": "Ravindra Nagar",
    "location": "Ravindra Nagar, Indore",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/482d1cbd5ec56f.webp",
      "/images/indore/adbfeaa880a613.webp",
      "/images/indore/2beb4560c907f3.webp",
      "/images/indore/eb90988a5d2714.webp",
      "/images/indore/58b8fb26cf817d.webp"
    ]
  }
];

// ============================================================================
// Page 2 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoMoreIndoreOfficeCards = [
  // 1. Adited House - Ravindra Nagar
  {
    "id": 41,
    "name": "Adited House",
    "rating": 4.4,
    "area": "Ravindra Nagar",
    "location": "Ravindra Nagar, Indore",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/0bb71dc946da48.webp",
      "/images/indore/561de2903a25a8.webp",
      "/images/indore/ff63a086bd2a80.webp",
      "/images/indore/f909b4fe1a96c3.webp",
      "/images/indore/9b4b3422474c0e.webp",
      "/images/indore/2053294601e690.webp",
      "/images/indore/c38e433359c41f.webp",
      "/images/indore/e22aa826229c75.webp"
    ]
  },
  // 2. ADITED X - Ravindra Nagar
  {
    "id": 42,
    "name": "ADITED X",
    "rating": 3.6,
    "area": "Ravindra Nagar",
    "location": "Ravindra Nagar, Indore",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/b9a867f6fb7368.webp",
      "/images/indore/2db893e1d609fc.webp",
      "/images/indore/50aae0fcde1f6e.webp",
      "/images/indore/b3cdd07f966c2b.webp",
      "/images/indore/02174117e15caf.webp",
      "/images/indore/503d8ebbe20e63.webp",
      "/images/indore/9615035aa141dd.webp",
      "/images/indore/61eea5b43e2bb1.webp"
    ]
  },
  // 3. United Spaces Ravindra Nagar - Ravindra Nagar
  {
    "id": 43,
    "name": "United Spaces Ravindra Nagar",
    "rating": 5,
    "area": "Ravindra Nagar",
    "location": "Ravindra Nagar, Indore",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/5c3e1650e13c2f.webp",
      "/images/indore/44ff9543937cad.webp",
      "/images/indore/b864103e6f4e87.webp",
      "/images/indore/4d77f142e5e50e.webp",
      "/images/indore/004e96157215bf.webp",
      "/images/indore/dadf2e5702c587.webp"
    ]
  },
  // 4. Smartworks AB Road - AB Road
  {
    "id": 44,
    "name": "Smartworks AB Road",
    "rating": 4.8,
    "area": "AB Road",
    "location": "AB Road, Indore",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/5cb7c29819cad0.webp",
      "/images/indore/62c388c3f0ef5a.webp",
      "/images/indore/eb8474f9084dc8.webp",
      "/images/indore/f90d7d65bb0574.webp",
      "/images/indore/99d56d59da1b02.webp",
      "/images/indore/179f82c572e88e.webp"
    ]
  },
  // 5. Antares Business Centre - AB Road
  {
    "id": 45,
    "name": "Antares Business Centre",
    "rating": 4.7,
    "area": "AB Road",
    "location": "AB Road, Indore",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/33a0a4d200dde8.webp",
      "/images/indore/adaae40667a442.webp",
      "/images/indore/2d0d029407c708.webp",
      "/images/indore/a966411cf20555.webp",
      "/images/indore/cce57081102fbf.webp"
    ]
  },
  // 6. Stark Spaces South Tukoganj - South Tukoganj
  {
    "id": 46,
    "name": "Stark Spaces South Tukoganj",
    "rating": 4.6,
    "area": "South Tukoganj",
    "location": "South Tukoganj, Indore",
    "price": "₹7,999",
    "period": "/ Month",
    "priceFormatted": "₹7,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/48c2510daadaae.webp",
      "/images/indore/f0e9734f0803dd.webp",
      "/images/indore/26cf4b33afe741.webp",
      "/images/indore/bf6d6fba2ca47e.webp"
    ]
  },
  // 7. My Workbox LIG Colony - LIC Colony
  {
    "id": 47,
    "name": "My Workbox LIG Colony",
    "area": "LIC Colony",
    "location": "LIC Colony, Indore",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/38773ad52f43a9.webp",
      "/images/indore/68307a48b7ab18.webp",
      "/images/indore/ff9e3dbb77ac8f.webp",
      "/images/indore/9e33e5ec373a1a.webp",
      "/images/indore/614f43930433cf.webp",
      "/images/indore/d94ce2ca79bc9d.webp"
    ]
  },
  // 8. MyBranch Commerce House - New Palasia
  {
    "id": 48,
    "name": "MyBranch Commerce House",
    "area": "New Palasia",
    "location": "New Palasia, Indore",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/556b475984cf31.webp",
      "/images/indore/d1f5050c205172.webp",
      "/images/indore/a4fcc0a5206b10.webp",
      "/images/indore/d626552d630358.webp",
      "/images/indore/0c048da64ca957.webp",
      "/images/indore/6f6ee9bbcd45ce.webp",
      "/images/indore/bc28871a8d4a9b.webp",
      "/images/indore/e63d2846af28d8.webp"
    ]
  }
];

// ============================================================================
// Page 2 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoFinalIndoreOfficeCards = [
  // 1. Antares Princes Business Skypark - Scheme 54
  {
    "id": 49,
    "name": "Antares Princes Business Skypark",
    "area": "Scheme 54",
    "location": "Scheme 54, Indore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/9ca65384dc8585.webp",
      "/images/indore/8445f5b282be70.webp",
      "/images/indore/8a8c8d97b8f6d2.webp",
      "/images/indore/4b36b4de0ff57e.webp"
    ]
  },
  // 2. Workie C21 Business Park - Scheme No 131
  {
    "id": 50,
    "name": "Workie C21 Business Park",
    "area": "Scheme No 131",
    "location": "Scheme No 131, Indore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/cf33f5a018e238.webp",
      "/images/indore/31e3a4cd1f1a54.webp",
      "/images/indore/3aad39381252ae.webp",
      "/images/indore/0a15891702d0b7.webp",
      "/images/indore/2a320dfd6669fd.webp"
    ]
  },
  // 3. Workie Swastika Urbane - Scheme 54
  {
    "id": 51,
    "name": "Workie Swastika Urbane",
    "area": "Scheme 54",
    "location": "Scheme 54, Indore",
    "price": "₹7,000",
    "period": "/ Month",
    "priceFormatted": "₹7,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/1012c3c5e7d2bc.webp",
      "/images/indore/026dad8fcd5d15.webp",
      "/images/indore/7a4c927b62c234.webp",
      "/images/indore/3e2a585f07a5d7.webp",
      "/images/indore/e91e57ff9219a9.webp"
    ]
  },
  // 4. Worksthan Orbit Mall - Scheme 54
  {
    "id": 52,
    "name": "Worksthan Orbit Mall",
    "area": "Scheme 54",
    "location": "Scheme 54, Indore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/51a68a3e31b19e.webp",
      "/images/indore/56000e93ccbc94.webp",
      "/images/indore/aafcc46cb9a39d.webp",
      "/images/indore/dec6fe38fbbb74.webp",
      "/images/indore/2c34cc27e5008e.webp",
      "/images/indore/6946f504f439f8.webp",
      "/images/indore/392f89fba0e63c.webp",
      "/images/indore/2bd6ae47f60dbb.webp"
    ]
  },
  // 5. Workie Sewani Corporate House - New Palasia
  {
    "id": 53,
    "name": "Workie Sewani Corporate House",
    "area": "New Palasia",
    "location": "New Palasia, Indore",
    "price": "₹6,500",
    "period": "/ Month",
    "priceFormatted": "₹6,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/84e9c5b036630f.webp",
      "/images/indore/5b8cddf2bd1c09.webp",
      "/images/indore/b1fb5ff714529b.webp",
      "/images/indore/7a51abf0635ddb.webp",
      "/images/indore/36db0a9c244247.webp",
      "/images/indore/e915bc97907fa2.webp",
      "/images/indore/1e0c50bfe558e3.webp"
    ]
  },
  // 6. The Address BPK Titanium - Vijay Nagar
  {
    "id": 54,
    "name": "The Address BPK Titanium",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹5,500",
    "period": "/ Month",
    "priceFormatted": "₹5,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/9bc1234ba5364f.webp",
      "/images/indore/4179565dedaed9.webp",
      "/images/indore/7105498ee592eb.webp",
      "/images/indore/d2b80dec6fd947.webp"
    ]
  },
  // 7. BCM Zodiac Co-Working - Mahalaxmi Nagar
  {
    "id": 55,
    "name": "BCM Zodiac Co-Working",
    "area": "Mahalaxmi Nagar",
    "location": "Mahalaxmi Nagar, Indore",
    "price": "₹10,000",
    "period": "/ Month",
    "priceFormatted": "₹10,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/6afb25902c416f.webp",
      "/images/indore/668517d3e36914.webp",
      "/images/indore/5f2a674343180a.webp",
      "/images/indore/561e9b458f1748.webp",
      "/images/indore/3c2b57df3d7f56.webp",
      "/images/indore/eef1c8bf9ff10e.webp",
      "/images/indore/c8b70bf6c937cb.webp",
      "/images/indore/d43859b4ef3042.webp"
    ]
  },
  // 8. United Spaces Virendra Heights - New Palasia
  {
    "id": 56,
    "name": "United Spaces Virendra Heights",
    "area": "New Palasia",
    "location": "New Palasia, Indore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/b9c113a5371e64.webp",
      "/images/indore/3596040a33b3ca.webp",
      "/images/indore/fc41c13c504c65.webp",
      "/images/indore/5a7be2494e52bd.webp",
      "/images/indore/7bf54b59757c8e.webp",
      "/images/indore/f8327827af9a16.webp",
      "/images/indore/ce91de3289d22d.webp",
      "/images/indore/6ddf9699a3f0f7.webp"
    ]
  }
];

// ============================================================================
// Page 2 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoFeaturedIndoreOfficeCards = [
  // 1. ThinkNTap Shekhar Central - Manorama Ganj
  {
    "id": 57,
    "name": "ThinkNTap Shekhar Central",
    "area": "Manorama Ganj",
    "location": "Manorama Ganj, Indore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/ac8142997d6b50.webp",
      "/images/indore/45c79059c731c4.webp",
      "/images/indore/7d4037598349ac.webp",
      "/images/indore/0b04e4fcf43259.webp",
      "/images/indore/6f3989afeabf33.webp",
      "/images/indore/3e5a8559aee4e2.webp",
      "/images/indore/c7fa19d218047a.webp",
      "/images/indore/5dd83aaa139695.webp"
    ]
  },
  // 2. Workviaa Corporate House - South Tukoganj
  {
    "id": 58,
    "name": "Workviaa Corporate House",
    "area": "South Tukoganj",
    "location": "South Tukoganj, Indore",
    "price": "₹6,500",
    "period": "/ Month",
    "priceFormatted": "₹6,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/e0e9a0ef65da6d.webp",
      "/images/indore/08e9b41ee22ed5.webp",
      "/images/indore/e877bdf3b80906.webp",
      "/images/indore/671cfe263384ef.webp",
      "/images/indore/72350291cbe715.webp",
      "/images/indore/4583e77ce93091.webp",
      "/images/indore/85d5759f80343f.webp"
    ]
  },
  // 3. Fusion Co-Space Classic Gold - Vijay Nagar
  {
    "id": 59,
    "name": "Fusion Co-Space Classic Gold",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/bc9c0608adaaef.webp",
      "/images/indore/cf448b0be37fb1.webp",
      "/images/indore/c2c70182dc61ec.webp",
      "/images/indore/b47c1e4c7c6e34.webp"
    ]
  },
  // 4. Flexi Business Hub Atulya IT Park - Pipliyahana
  {
    "id": 60,
    "name": "Flexi Business Hub Atulya IT Park",
    "area": "Pipliyahana",
    "location": "Pipliyahana, Indore",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/fa90fee3c13b38.webp",
      "/images/indore/38064d564b8190.webp",
      "/images/indore/2028c54d567482.webp",
      "/images/indore/f92bab565a6f0d.webp"
    ]
  },
  // 5. SCI Co Works The Collab - Pipliyahana
  {
    "id": 61,
    "name": "SCI Co Works The Collab",
    "area": "Pipliyahana",
    "location": "Pipliyahana, Indore",
    "price": "₹8,500",
    "period": "/ Month",
    "priceFormatted": "₹8,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/365bfdf919f235.webp",
      "/images/indore/c971af32d18f7e.webp",
      "/images/indore/247016916b1010.webp",
      "/images/indore/8798cf3567558d.webp"
    ]
  },
  // 6. S.PACE Co Working - Vijay Nagar
  {
    "id": 62,
    "name": "S.PACE Co Working",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/70b44b4fc66841.webp",
      "/images/indore/516450f4b838b7.webp",
      "/images/indore/8ed6b57dc18cb5.webp",
      "/images/indore/943c0118999808.webp",
      "/images/indore/9d10bae58dcbb1.webp"
    ]
  },
  // 7. My Stay Spaces Vishal Cube - Vijay Nagar
  {
    "id": 63,
    "name": "My Stay Spaces Vishal Cube",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/2d4994bb612571.webp",
      "/images/indore/40f91921fb6b94.webp",
      "/images/indore/1964ae1c62ff6c.webp",
      "/images/indore/bd85fc93998b5c.webp",
      "/images/indore/12ae2d6bda160d.webp",
      "/images/indore/6530f64489b13d.webp",
      "/images/indore/0df838f53e83bc.webp",
      "/images/indore/6227d498bc14c5.webp"
    ]
  },
  // 8. The Dice Skye Corporate Park - Vijay Nagar
  {
    "id": 64,
    "name": "The Dice Skye Corporate Park",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/9d68423e5165f4.webp",
      "/images/indore/67da3980725253.webp",
      "/images/indore/123f59c3b6cce0.webp",
      "/images/indore/17a66b57784c25.webp",
      "/images/indore/eb3bbb6f4e71b6.webp",
      "/images/indore/6d7991f8432b19.webp",
      "/images/indore/9d5f40be8ccdac.webp",
      "/images/indore/9bceec000d664c.webp"
    ]
  }
];

// ============================================================================
// Page 3 cards - top grid (right under the area filter buttons).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeIndoreOfficeCards = [
  // 1. The Dice Apollo premier - Vijay Nagar
  {
    "id": 65,
    "name": "The Dice Apollo premier",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹12,800",
    "period": "/ Month",
    "priceFormatted": "₹12,800 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/aaaa66da375eab.webp",
      "/images/indore/4b858024211552.webp",
      "/images/indore/5af1f0e2df7846.webp",
      "/images/indore/0ec44025340c2d.webp",
      "/images/indore/3a919b89fa2601.webp",
      "/images/indore/d6d9154ce5bba0.webp",
      "/images/indore/47e3d1c5022132.webp"
    ]
  },
  // 2. Sky Space PU4 - Vijay Nagar
  {
    "id": 66,
    "name": "Sky Space PU4",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/56512b5203b9fc.webp",
      "/images/indore/9e6b6ae5ef0c4e.webp",
      "/images/indore/81c982530e2a7b.webp",
      "/images/indore/d43d256b2b50f7.webp",
      "/images/indore/b862ee8f801548.webp"
    ]
  },
  // 3. Sky Space Premium - Vijay Nagar
  {
    "id": 67,
    "name": "Sky Space Premium",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹7,500",
    "period": "/ Month",
    "priceFormatted": "₹7,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/a0e70dba087f2b.webp",
      "/images/indore/ff4bea42acb44d.webp",
      "/images/indore/51bf3797b1a78b.webp",
      "/images/indore/ebc0c65cfcc3f7.webp",
      "/images/indore/727c39836caca6.webp",
      "/images/indore/fcda627d52fd0e.webp"
    ]
  },
  // 4. Sky Space Brilliant Platina - Vijay Nagar
  {
    "id": 68,
    "name": "Sky Space Brilliant Platina",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹6,500",
    "period": "/ Month",
    "priceFormatted": "₹6,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/893708f1de43a1.webp",
      "/images/indore/e3afc1ac37d04c.webp",
      "/images/indore/c0a4c3ae4a25bc.webp",
      "/images/indore/3527490abedce5.webp",
      "/images/indore/96e05e5f371adc.webp",
      "/images/indore/6edd037a2af547.webp"
    ]
  },
  // 5. Coworking Krishna Business Centre - Vijay Nagar
  {
    "id": 69,
    "name": "Coworking Krishna Business Centre",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹7,000",
    "period": "/ Month",
    "priceFormatted": "₹7,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/98e23c768e69d6.webp",
      "/images/indore/e7a891a8c98d30.webp",
      "/images/indore/a365e5e9b7913b.webp",
      "/images/indore/d8987b31af5bb2.webp",
      "/images/indore/446bd0c3cf1584.webp",
      "/images/indore/338a5dcef6b29c.webp",
      "/images/indore/41a728a055e44d.webp"
    ]
  },
  // 6. Workie Apollo Premier - Vijay Nagar
  {
    "id": 70,
    "name": "Workie Apollo Premier",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/905276592fffa1.webp",
      "/images/indore/d780a4000b8ca7.webp",
      "/images/indore/9289a0feb676b9.webp",
      "/images/indore/d436ba9d82d3f5.webp",
      "/images/indore/2322c8e0e634d1.webp",
      "/images/indore/83dde0588a111c.webp",
      "/images/indore/659c8a6d5d9041.webp",
      "/images/indore/aacf0dbd7c327a.webp"
    ]
  },
  // 7. Spacetime The Hub - Vijay Nagar
  {
    "id": 71,
    "name": "Spacetime The Hub",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/f83c33f6b49412.webp",
      "/images/indore/4a5395ba4c92b2.webp",
      "/images/indore/09721ccbf04df5.webp",
      "/images/indore/9b5a9644fd2cb7.webp",
      "/images/indore/04428f22400880.webp",
      "/images/indore/f3f1037253474a.webp"
    ]
  },
  // 8. Workie Tower SP 365 Building - Vijay Nagar
  {
    "id": 72,
    "name": "Workie Tower SP 365 Building",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/bd054f04cba913.webp",
      "/images/indore/a72ffc64f9bdf3.webp",
      "/images/indore/aa760fd04ef621.webp",
      "/images/indore/d40e87c18d181a.webp",
      "/images/indore/eb3f3879dfb153.webp",
      "/images/indore/aadfb4c297c223.webp",
      "/images/indore/5d1eb353189d92.webp",
      "/images/indore/ea51f718f3bb11.webp"
    ]
  }
];

// ============================================================================
// Page 3 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeMoreIndoreOfficeCards = [
  // 1. Regus Unity One - Sarvanad Nagar
  {
    "id": 73,
    "name": "Regus Unity One",
    "area": "Sarvanad Nagar",
    "location": "Sarvanad Nagar, Indore",
    "price": "₹7,790",
    "period": "/ Month",
    "priceFormatted": "₹7,790 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/3ee9921000dbb6.webp",
      "/images/indore/26b102d11268b6.webp",
      "/images/indore/c2565f4ffb5790.webp",
      "/images/indore/8517de09fd6a5b.webp",
      "/images/indore/fc0c393d7cbfa3.webp",
      "/images/indore/90ebbbf868b20d.webp",
      "/images/indore/d8d96131c65735.webp",
      "/images/indore/8d8760f9f1ea5b.webp"
    ]
  },
  // 2. Regus DNR 90 - South Tukoganj
  {
    "id": 74,
    "name": "Regus DNR 90",
    "area": "South Tukoganj",
    "location": "South Tukoganj, Indore",
    "price": "₹10,100",
    "period": "/ Month",
    "priceFormatted": "₹10,100 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/1f98599921eebe.webp",
      "/images/indore/9555a7a4d44a7a.webp",
      "/images/indore/1523ab94dd9c63.webp",
      "/images/indore/b9c83e29c7ce4d.webp",
      "/images/indore/6c61073a945e34.webp",
      "/images/indore/4a912e5a85c602.webp",
      "/images/indore/3332c024c2d3b9.webp",
      "/images/indore/52e71ed43ff189.webp"
    ]
  },
  // 3. Regus Honda BigWing - Vijay Nagar
  {
    "id": 75,
    "name": "Regus Honda BigWing",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹8,590",
    "period": "/ Month",
    "priceFormatted": "₹8,590 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/9db1c028f31039.webp",
      "/images/indore/8568e44464382c.webp",
      "/images/indore/175fbc36186e43.webp",
      "/images/indore/6084436634e55e.webp",
      "/images/indore/1269eb0083d78c.webp",
      "/images/indore/9c8bd58cf897e4.webp",
      "/images/indore/e1cca190d7a899.webp"
    ]
  },
  // 4. Regus Maloo 1 - Vijay Nagar
  {
    "id": 76,
    "name": "Regus Maloo 1",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹9,200",
    "period": "/ Month",
    "priceFormatted": "₹9,200 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/ce435a14549d6e.webp",
      "/images/indore/fac30fc17e0f86.webp",
      "/images/indore/a7ac3c3b6ee616.webp",
      "/images/indore/e2c35461c586ab.webp",
      "/images/indore/c495a11ad6dcce.webp",
      "/images/indore/600ea8d42dfdf5.webp"
    ]
  },
  // 5. Nexus Manas Mayfair - South Tukoganj
  {
    "id": 77,
    "name": "Nexus Manas Mayfair",
    "area": "South Tukoganj",
    "location": "South Tukoganj, Indore",
    "price": "₹12,000",
    "period": "/ Month",
    "priceFormatted": "₹12,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/a58e32fad01bbd.webp",
      "/images/indore/2b404ffe93f104.webp",
      "/images/indore/c0ebf1ed3cc8ca.webp",
      "/images/indore/0cc4292e086af9.webp",
      "/images/indore/f766df696f0cb9.webp",
      "/images/indore/44552729b5e1d2.webp",
      "/images/indore/a776fd61ae9058.webp",
      "/images/indore/dac2e4f106783a.webp"
    ]
  },
  // 6. Ardor Edge Shagun Arcade - Vijay Nagar
  {
    "id": 78,
    "name": "Ardor Edge Shagun Arcade",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹8,000",
    "period": "/ Month",
    "priceFormatted": "₹8,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/8a9236d5f5098f.webp",
      "/images/indore/695884363fd63d.webp",
      "/images/indore/6492b86ab5c22e.webp",
      "/images/indore/adfb0160f3d60d.webp",
      "/images/indore/a52dd444bbbb25.webp"
    ]
  },
  // 7. Smartwork Brilliant Centre - New Palasia
  {
    "id": 79,
    "name": "Smartwork Brilliant Centre",
    "area": "New Palasia",
    "location": "New Palasia, Indore",
    "price": "₹6,000",
    "period": "/ Month",
    "priceFormatted": "₹6,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/2718dced5984d6.webp",
      "/images/indore/4dfe77bbc030f8.webp",
      "/images/indore/5166540790b945.webp",
      "/images/indore/129047816e1672.webp",
      "/images/indore/305e8ec6157fe8.webp",
      "/images/indore/57b5e190def06a.webp",
      "/images/indore/8ab66b4fdfe9ff.webp",
      "/images/indore/987c1364c6c3e1.webp"
    ]
  },
  // 8. Awfis Brilliant Sapphire 2 - Vijay Nagar
  {
    "id": 80,
    "name": "Awfis Brilliant Sapphire 2",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹12,500",
    "period": "/ Month",
    "priceFormatted": "₹12,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/10a6f6e5f60317.webp",
      "/images/indore/d2153f2e42bf4f.webp",
      "/images/indore/b7bce199c39c41.webp",
      "/images/indore/49e8e5ec9ce6b5.webp",
      "/images/indore/7ce46a37c25461.webp"
    ]
  }
];

// ============================================================================
// Page 3 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeFinalIndoreOfficeCards = [];

// ============================================================================
// Page 3 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeFeaturedIndoreOfficeCards = [];

// ============================================================================
// Page 4 cards - top grid (right under the area filter buttons).
// Shown when pagination button 4 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageFourIndoreOfficeCards = [];

// ============================================================================
// Page 4 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 4 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageFourMoreIndoreOfficeCards = [];

// ============================================================================
// Page 4 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 4 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageFourFinalIndoreOfficeCards = [];

// ============================================================================
// Page 4 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 4 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageFourFeaturedIndoreOfficeCards = [];

// Content of the "Discover your perfect workspace" banner (title, subtitle, button text, background photo).
export const perfectWorkspaceBanner = {
  "title": "Discover your perfect workspace with Mycoworking",
  "subtitle": "Explore Flexible Coworking Solutions, Premium Amenities, and Prime Locations Across India",
  "ctaText": "Enquire Now",
  "bgImage": "/images/agartala/cd75d854faa96b.webp"
};

// Content of the "Customized office solutions for your team" banner (title, feature list, button, background photo).
export const customizedOfficeBanner = {
  "title": "Customized office solutions for your team",
  "features": [
    { "id": 1, "text": "Customized Office Spaces" },
    { "id": 2, "text": "Prime Locations" },
    { "id": 3, "text": "Free Guided Tours" },
    { "id": 4, "text": "Perfect for 50+ Team Size" }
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
  "totalPages": 3,
  "initialPage": 1
};

// All spaces listed under each area (used by the area filter pills)
export const areaExtraOfficeCards = {
  // Extra cards for the "AB Road" filter
  "AB Road": [
    // 1. Incuspaze Princes Business Skyline - AB Road
    {
      "id": 3,
      "name": "Incuspaze Princes Business Skyline",
      "rating": 4.5,
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b07f8319cda89a.webp",
        "/images/indore/e8e162401deeed.webp",
        "/images/indore/6e42fa396c186b.webp",
        "/images/indore/03d39a35526df9.webp",
        "/images/indore/4a45a6ca146426.webp"
      ]
    },
    // 2. Incuspaze Metro Tower - AB Road
    {
      "id": 5,
      "name": "Incuspaze Metro Tower",
      "rating": 4.5,
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/0139fcc20d6cf3.webp",
        "/images/indore/0a9aeb090fb97b.webp",
        "/images/indore/a069041d030e24.webp",
        "/images/indore/d950c45a8f7a42.webp",
        "/images/indore/1b829bc05c2c68.webp"
      ]
    },
    // 3. Adited Coworking 1.0 - AB Road
    {
      "id": 6,
      "name": "Adited Coworking 1.0",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/af7a3f1f8277b8.webp",
        "/images/indore/5f9bbdfa563386.webp",
        "/images/indore/7e382475016b2e.webp",
        "/images/indore/c02bc52d8f9d63.webp",
        "/images/indore/5dfbcce48912a9.webp"
      ]
    },
    // 4. Worksthan - AB Road
    {
      "id": 12,
      "name": "Worksthan",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹4,500",
      "period": "/ Month",
      "priceFormatted": "₹4,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/4310b85563411b.webp",
        "/images/indore/9235c2f77fc069.webp",
        "/images/indore/847ac977dcff63.webp",
        "/images/indore/43c5ae99a6b871.webp",
        "/images/indore/a437609cf3a766.webp",
        "/images/indore/000c2a010d689f.webp",
        "/images/indore/f932ce0d38c455.webp"
      ]
    },
    // 5. The Dice - AB Road
    {
      "id": 14,
      "name": "The Dice",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/d8dfc82d7eab10.webp",
        "/images/indore/daca604389ae49.webp",
        "/images/indore/2c5e9cbacb95f9.webp",
        "/images/indore/b8f9eb246b57f4.webp",
        "/images/indore/ebafc066640bc3.webp",
        "/images/indore/b8958a38992845.webp",
        "/images/indore/815c787ee82e45.webp",
        "/images/indore/637482173c4bc2.webp"
      ]
    },
    // 6. Nexus Spaces AB Road - AB Road
    {
      "id": 17,
      "name": "Nexus Spaces AB Road",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/bf9b8541afadb0.webp",
        "/images/indore/750adc25368eb6.webp",
        "/images/indore/f8c67c68db3123.webp",
        "/images/indore/1531e6d3698cc5.webp",
        "/images/indore/1204a56923bee0.webp"
      ]
    },
    // 7. Stark Spaces - AB Road
    {
      "id": 25,
      "name": "Stark Spaces",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/55a0ba34bb2685.webp",
        "/images/indore/f5a9d8900c315e.webp",
        "/images/indore/380f5a6c3c3b58.webp",
        "/images/indore/79db7b0f244ffc.webp",
        "/images/indore/0745cc17924093.webp"
      ]
    },
    // 8. ThinkNTap Coworks - AB Road
    {
      "id": 34,
      "name": "ThinkNTap Coworks",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/9b7f69a8c81a97.webp",
        "/images/indore/4e2db29e75fa8f.webp",
        "/images/indore/0f9b4c5ad17511.webp",
        "/images/indore/bcde4e3e7b9008.webp",
        "/images/indore/5ecaba55aa3201.webp"
      ]
    },
    // 9. Smartworks AB Road - AB Road
    {
      "id": 44,
      "name": "Smartworks AB Road",
      "rating": 4.8,
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/5cb7c29819cad0.webp",
        "/images/indore/62c388c3f0ef5a.webp",
        "/images/indore/eb8474f9084dc8.webp",
        "/images/indore/f90d7d65bb0574.webp",
        "/images/indore/99d56d59da1b02.webp",
        "/images/indore/179f82c572e88e.webp"
      ]
    },
    // 10. Antares Business Centre - AB Road
    {
      "id": 45,
      "name": "Antares Business Centre",
      "rating": 4.7,
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/33a0a4d200dde8.webp",
        "/images/indore/adaae40667a442.webp",
        "/images/indore/2d0d029407c708.webp",
        "/images/indore/a966411cf20555.webp",
        "/images/indore/cce57081102fbf.webp"
      ]
    },
    // 11. Nextcoworks - Vijay Nagar
    {
      "id": 1,
      "name": "Nextcoworks",
      "badge": "Premium Coworking",
      "rating": 4.8,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/2bd8d02f447588.webp",
        "/images/indore/4032d188761674.webp",
        "/images/indore/80f3883b915695.webp",
        "/images/indore/45ccdadee588a3.webp",
        "/images/indore/54e0b3642febfb.webp",
        "/images/indore/c6c67f5864f63d.webp",
        "/images/indore/36cb81f23eb2d5.webp",
        "/images/indore/35a1fd08a4a66a.webp"
      ]
    },
    // 12. Incuspaze Apollo - Vijay Nagar
    {
      "id": 2,
      "name": "Incuspaze Apollo",
      "rating": 4.5,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "On Request",
      "period": "",
      "priceFormatted": "On Request",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/991f817a2ada49.webp",
        "/images/indore/b0b3052f538a6d.webp",
        "/images/indore/0c619e2446ff24.webp",
        "/images/indore/efea8c3699a159.webp",
        "/images/indore/255b1ef3ecf270.webp",
        "/images/indore/d1a3b85a3b0c07.webp"
      ]
    }
  ],
  // Extra cards for the "LIC Colony" filter
  "LIC Colony": [
    // 13. My Workbox LIG Colony - LIC Colony
    {
      "id": 47,
      "name": "My Workbox LIG Colony",
      "area": "LIC Colony",
      "location": "LIC Colony, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/38773ad52f43a9.webp",
        "/images/indore/68307a48b7ab18.webp",
        "/images/indore/ff9e3dbb77ac8f.webp",
        "/images/indore/9e33e5ec373a1a.webp",
        "/images/indore/614f43930433cf.webp",
        "/images/indore/d94ce2ca79bc9d.webp"
      ]
    },
    // 14. Nextcoworks - Vijay Nagar
    {
      "id": 1,
      "name": "Nextcoworks",
      "badge": "Premium Coworking",
      "rating": 4.8,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/2bd8d02f447588.webp",
        "/images/indore/4032d188761674.webp",
        "/images/indore/80f3883b915695.webp",
        "/images/indore/45ccdadee588a3.webp",
        "/images/indore/54e0b3642febfb.webp",
        "/images/indore/c6c67f5864f63d.webp",
        "/images/indore/36cb81f23eb2d5.webp",
        "/images/indore/35a1fd08a4a66a.webp"
      ]
    },
    // 15. Incuspaze Apollo - Vijay Nagar
    {
      "id": 2,
      "name": "Incuspaze Apollo",
      "rating": 4.5,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "On Request",
      "period": "",
      "priceFormatted": "On Request",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/991f817a2ada49.webp",
        "/images/indore/b0b3052f538a6d.webp",
        "/images/indore/0c619e2446ff24.webp",
        "/images/indore/efea8c3699a159.webp",
        "/images/indore/255b1ef3ecf270.webp",
        "/images/indore/d1a3b85a3b0c07.webp"
      ]
    },
    // 16. Incuspaze Brilliant Platina - Vijay Nagar
    {
      "id": 4,
      "name": "Incuspaze Brilliant Platina",
      "rating": 4.5,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/461f32dffb8254.webp",
        "/images/indore/89970b24580d4e.webp",
        "/images/indore/9c5b5c53b5f798.webp",
        "/images/indore/42ef0c3f6e32fd.webp",
        "/images/indore/8e0ea2f9fda179.webp"
      ]
    },
    // 17. Work Jar Coworking - Vijay Nagar
    {
      "id": 7,
      "name": "Work Jar Coworking",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/76cdda8de342ee.webp",
        "/images/indore/42938b0f1e5219.webp",
        "/images/indore/f9a099a2fdf71e.webp",
        "/images/indore/623ac5ddbbbbc0.webp",
        "/images/indore/705fbdd8018b45.webp"
      ]
    },
    // 18. Workvistar - Vijay Nagar
    {
      "id": 8,
      "name": "Workvistar",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/2e407ac89332e1.webp",
        "/images/indore/7d32e3e9cb8d39.webp",
        "/images/indore/7a292c6086652a.webp",
        "/images/indore/a3ebad08c0dd17.webp",
        "/images/indore/83579e582c3c71.webp"
      ]
    },
    // 19. YBox.Work - Vijay Nagar
    {
      "id": 9,
      "name": "YBox.Work",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹4,500",
      "period": "/ Month",
      "priceFormatted": "₹4,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/804e9b74c00191.webp",
        "/images/indore/08da379a8c338a.webp",
        "/images/indore/67d09b745509e7.webp",
        "/images/indore/b9dd67eb4daef2.webp",
        "/images/indore/9cd0da2562ca8b.webp"
      ]
    },
    // 20. Virtual Coworks - Vijay Nagar
    {
      "id": 10,
      "name": "Virtual Coworks",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹4,000",
      "period": "/ Month",
      "priceFormatted": "₹4,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/4f036d225ac7c2.webp",
        "/images/indore/bb8ca4fb672ddf.webp",
        "/images/indore/69a75cc6e1de59.webp",
        "/images/indore/c222ce2707289a.webp",
        "/images/indore/e2abc65a53ac7d.webp"
      ]
    },
    // 21. Paskola - Vijay Nagar
    {
      "id": 11,
      "name": "Paskola",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹3,000",
      "period": "/ Month",
      "priceFormatted": "₹3,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b920680d917fcd.webp",
        "/images/indore/995c1016501888.webp",
        "/images/indore/8b1062692ba9ea.webp",
        "/images/indore/57a39f48c3b35e.webp",
        "/images/indore/d19cf3a37363f8.webp"
      ]
    },
    // 22. BIZZI.B - Vijay Nagar
    {
      "id": 13,
      "name": "BIZZI.B",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/bcb1900a31bbe1.webp",
        "/images/indore/37cc9489ae468b.webp",
        "/images/indore/c9986eb971a3b9.webp",
        "/images/indore/14a329bbd2d2f5.webp",
        "/images/indore/133f4b7a6458d9.webp"
      ]
    },
    // 23. SPADIFY CO-WORK - Vijay Nagar
    {
      "id": 15,
      "name": "SPADIFY CO-WORK",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹3,000",
      "period": "/ Month",
      "priceFormatted": "₹3,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/e56076566bb769.webp",
        "/images/indore/64cb85763861ae.webp",
        "/images/indore/bbfaa0d059e29d.webp",
        "/images/indore/cdfcb9ff810544.webp",
        "/images/indore/7f117a6b6040ba.webp"
      ]
    },
    // 24. Cliffton Corporate - Vijay Nagar
    {
      "id": 16,
      "name": "Cliffton Corporate",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹10,000",
      "period": "/ Month",
      "priceFormatted": "₹10,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b76043d169ec25.webp",
        "/images/indore/788d761c433592.webp",
        "/images/indore/2ff713771bbdf0.webp",
        "/images/indore/3b08661948a49f.webp",
        "/images/indore/755b83059e180f.webp",
        "/images/indore/76f27671836278.webp",
        "/images/indore/438e800d9eed0a.webp"
      ]
    }
  ],
  // Extra cards for the "Ratna Lok Colony" filter
  "Ratna Lok Colony": [
    // 25. Work Studio Coworking - Ratna Lok Colony
    {
      "id": 37,
      "name": "Work Studio Coworking",
      "rating": 4.6,
      "area": "Ratna Lok Colony",
      "location": "Ratna Lok Colony, Indore",
      "price": "₹4,999",
      "period": "/ Month",
      "priceFormatted": "₹4,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/1263470f28eeb4.webp",
        "/images/indore/679bb93d838ae8.webp",
        "/images/indore/129258f9eb9c73.webp",
        "/images/indore/9384d2c35bed7f.webp",
        "/images/indore/980bc5350cb9c7.webp"
      ]
    },
    // 26. TechWinners InfoSystem CoWorking Space - Ratna Lok Colony
    {
      "id": 38,
      "name": "TechWinners InfoSystem CoWorking Space",
      "area": "Ratna Lok Colony",
      "location": "Ratna Lok Colony, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/73a557d6c9b0ce.webp",
        "/images/indore/0027e5fd1a53c8.webp",
        "/images/indore/948f2206919593.webp"
      ]
    },
    // 27. Regus Sapna Sangeeta Mall - Ratna Lok Colony
    {
      "id": 39,
      "name": "Regus Sapna Sangeeta Mall",
      "area": "Ratna Lok Colony",
      "location": "Ratna Lok Colony, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/655a1a87a31dcb.webp",
        "/images/indore/2b47ed20b499da.webp",
        "/images/indore/7dea4b6eec7837.webp",
        "/images/indore/977d34d64c691f.webp",
        "/images/indore/4075f88bbad281.webp",
        "/images/indore/beef025690f3c9.webp",
        "/images/indore/2bb89b34182916.webp"
      ]
    },
    // 28. Nextcoworks - Vijay Nagar
    {
      "id": 1,
      "name": "Nextcoworks",
      "badge": "Premium Coworking",
      "rating": 4.8,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/2bd8d02f447588.webp",
        "/images/indore/4032d188761674.webp",
        "/images/indore/80f3883b915695.webp",
        "/images/indore/45ccdadee588a3.webp",
        "/images/indore/54e0b3642febfb.webp",
        "/images/indore/c6c67f5864f63d.webp",
        "/images/indore/36cb81f23eb2d5.webp",
        "/images/indore/35a1fd08a4a66a.webp"
      ]
    },
    // 29. Incuspaze Apollo - Vijay Nagar
    {
      "id": 2,
      "name": "Incuspaze Apollo",
      "rating": 4.5,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "On Request",
      "period": "",
      "priceFormatted": "On Request",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/991f817a2ada49.webp",
        "/images/indore/b0b3052f538a6d.webp",
        "/images/indore/0c619e2446ff24.webp",
        "/images/indore/efea8c3699a159.webp",
        "/images/indore/255b1ef3ecf270.webp",
        "/images/indore/d1a3b85a3b0c07.webp"
      ]
    },
    // 30. Incuspaze Brilliant Platina - Vijay Nagar
    {
      "id": 4,
      "name": "Incuspaze Brilliant Platina",
      "rating": 4.5,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/461f32dffb8254.webp",
        "/images/indore/89970b24580d4e.webp",
        "/images/indore/9c5b5c53b5f798.webp",
        "/images/indore/42ef0c3f6e32fd.webp",
        "/images/indore/8e0ea2f9fda179.webp"
      ]
    },
    // 31. Work Jar Coworking - Vijay Nagar
    {
      "id": 7,
      "name": "Work Jar Coworking",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/76cdda8de342ee.webp",
        "/images/indore/42938b0f1e5219.webp",
        "/images/indore/f9a099a2fdf71e.webp",
        "/images/indore/623ac5ddbbbbc0.webp",
        "/images/indore/705fbdd8018b45.webp"
      ]
    },
    // 32. Workvistar - Vijay Nagar
    {
      "id": 8,
      "name": "Workvistar",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/2e407ac89332e1.webp",
        "/images/indore/7d32e3e9cb8d39.webp",
        "/images/indore/7a292c6086652a.webp",
        "/images/indore/a3ebad08c0dd17.webp",
        "/images/indore/83579e582c3c71.webp"
      ]
    },
    // 33. YBox.Work - Vijay Nagar
    {
      "id": 9,
      "name": "YBox.Work",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹4,500",
      "period": "/ Month",
      "priceFormatted": "₹4,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/804e9b74c00191.webp",
        "/images/indore/08da379a8c338a.webp",
        "/images/indore/67d09b745509e7.webp",
        "/images/indore/b9dd67eb4daef2.webp",
        "/images/indore/9cd0da2562ca8b.webp"
      ]
    },
    // 34. Virtual Coworks - Vijay Nagar
    {
      "id": 10,
      "name": "Virtual Coworks",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹4,000",
      "period": "/ Month",
      "priceFormatted": "₹4,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/4f036d225ac7c2.webp",
        "/images/indore/bb8ca4fb672ddf.webp",
        "/images/indore/69a75cc6e1de59.webp",
        "/images/indore/c222ce2707289a.webp",
        "/images/indore/e2abc65a53ac7d.webp"
      ]
    },
    // 35. Paskola - Vijay Nagar
    {
      "id": 11,
      "name": "Paskola",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹3,000",
      "period": "/ Month",
      "priceFormatted": "₹3,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b920680d917fcd.webp",
        "/images/indore/995c1016501888.webp",
        "/images/indore/8b1062692ba9ea.webp",
        "/images/indore/57a39f48c3b35e.webp",
        "/images/indore/d19cf3a37363f8.webp"
      ]
    },
    // 36. BIZZI.B - Vijay Nagar
    {
      "id": 13,
      "name": "BIZZI.B",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/bcb1900a31bbe1.webp",
        "/images/indore/37cc9489ae468b.webp",
        "/images/indore/c9986eb971a3b9.webp",
        "/images/indore/14a329bbd2d2f5.webp",
        "/images/indore/133f4b7a6458d9.webp"
      ]
    }
  ],
  // Extra cards for the "Ravindra Nagar" filter
  "Ravindra Nagar": [
    // 37. The Address Ravindra Nagar - Ravindra Nagar
    {
      "id": 40,
      "name": "The Address Ravindra Nagar",
      "rating": 4.9,
      "area": "Ravindra Nagar",
      "location": "Ravindra Nagar, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/482d1cbd5ec56f.webp",
        "/images/indore/adbfeaa880a613.webp",
        "/images/indore/2beb4560c907f3.webp",
        "/images/indore/eb90988a5d2714.webp",
        "/images/indore/58b8fb26cf817d.webp"
      ]
    },
    // 38. Adited House - Ravindra Nagar
    {
      "id": 41,
      "name": "Adited House",
      "rating": 4.4,
      "area": "Ravindra Nagar",
      "location": "Ravindra Nagar, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/0bb71dc946da48.webp",
        "/images/indore/561de2903a25a8.webp",
        "/images/indore/ff63a086bd2a80.webp",
        "/images/indore/f909b4fe1a96c3.webp",
        "/images/indore/9b4b3422474c0e.webp",
        "/images/indore/2053294601e690.webp",
        "/images/indore/c38e433359c41f.webp",
        "/images/indore/e22aa826229c75.webp"
      ]
    },
    // 39. ADITED X - Ravindra Nagar
    {
      "id": 42,
      "name": "ADITED X",
      "rating": 3.6,
      "area": "Ravindra Nagar",
      "location": "Ravindra Nagar, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b9a867f6fb7368.webp",
        "/images/indore/2db893e1d609fc.webp",
        "/images/indore/50aae0fcde1f6e.webp",
        "/images/indore/b3cdd07f966c2b.webp",
        "/images/indore/02174117e15caf.webp",
        "/images/indore/503d8ebbe20e63.webp",
        "/images/indore/9615035aa141dd.webp",
        "/images/indore/61eea5b43e2bb1.webp"
      ]
    },
    // 40. United Spaces Ravindra Nagar - Ravindra Nagar
    {
      "id": 43,
      "name": "United Spaces Ravindra Nagar",
      "rating": 5,
      "area": "Ravindra Nagar",
      "location": "Ravindra Nagar, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/5c3e1650e13c2f.webp",
        "/images/indore/44ff9543937cad.webp",
        "/images/indore/b864103e6f4e87.webp",
        "/images/indore/4d77f142e5e50e.webp",
        "/images/indore/004e96157215bf.webp",
        "/images/indore/dadf2e5702c587.webp"
      ]
    },
    // 41. Nexus Spaces South Tukoganj - South Tukoganj
    {
      "id": 18,
      "name": "Nexus Spaces South Tukoganj",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹7,500",
      "period": "/ Month",
      "priceFormatted": "₹7,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/9f5fc6a21dfb3e.webp",
        "/images/indore/e2e005f58a2a90.webp",
        "/images/indore/63261eb8f9c4f5.webp",
        "/images/indore/3fe5e2e7d1f034.webp",
        "/images/indore/b9d0c20ff89d09.webp"
      ]
    },
    // 42. Stark Spaces South Tukoganj - South Tukoganj
    {
      "id": 46,
      "name": "Stark Spaces South Tukoganj",
      "rating": 4.6,
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/48c2510daadaae.webp",
        "/images/indore/f0e9734f0803dd.webp",
        "/images/indore/26cf4b33afe741.webp",
        "/images/indore/bf6d6fba2ca47e.webp"
      ]
    },
    // 43. Workviaa Corporate House - South Tukoganj
    {
      "id": 58,
      "name": "Workviaa Corporate House",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/e0e9a0ef65da6d.webp",
        "/images/indore/08e9b41ee22ed5.webp",
        "/images/indore/e877bdf3b80906.webp",
        "/images/indore/671cfe263384ef.webp",
        "/images/indore/72350291cbe715.webp",
        "/images/indore/4583e77ce93091.webp",
        "/images/indore/85d5759f80343f.webp"
      ]
    },
    // 44. Regus DNR 90 - South Tukoganj
    {
      "id": 74,
      "name": "Regus DNR 90",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹10,100",
      "period": "/ Month",
      "priceFormatted": "₹10,100 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/1f98599921eebe.webp",
        "/images/indore/9555a7a4d44a7a.webp",
        "/images/indore/1523ab94dd9c63.webp",
        "/images/indore/b9c83e29c7ce4d.webp",
        "/images/indore/6c61073a945e34.webp",
        "/images/indore/4a912e5a85c602.webp",
        "/images/indore/3332c024c2d3b9.webp",
        "/images/indore/52e71ed43ff189.webp"
      ]
    },
    // 45. Nexus Manas Mayfair - South Tukoganj
    {
      "id": 77,
      "name": "Nexus Manas Mayfair",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹12,000",
      "period": "/ Month",
      "priceFormatted": "₹12,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/a58e32fad01bbd.webp",
        "/images/indore/2b404ffe93f104.webp",
        "/images/indore/c0ebf1ed3cc8ca.webp",
        "/images/indore/0cc4292e086af9.webp",
        "/images/indore/f766df696f0cb9.webp",
        "/images/indore/44552729b5e1d2.webp",
        "/images/indore/a776fd61ae9058.webp",
        "/images/indore/dac2e4f106783a.webp"
      ]
    },
    // 46. MyBranch Commerce House - New Palasia
    {
      "id": 48,
      "name": "MyBranch Commerce House",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/556b475984cf31.webp",
        "/images/indore/d1f5050c205172.webp",
        "/images/indore/a4fcc0a5206b10.webp",
        "/images/indore/d626552d630358.webp",
        "/images/indore/0c048da64ca957.webp",
        "/images/indore/6f6ee9bbcd45ce.webp",
        "/images/indore/bc28871a8d4a9b.webp",
        "/images/indore/e63d2846af28d8.webp"
      ]
    },
    // 47. Workie Sewani Corporate House - New Palasia
    {
      "id": 53,
      "name": "Workie Sewani Corporate House",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/84e9c5b036630f.webp",
        "/images/indore/5b8cddf2bd1c09.webp",
        "/images/indore/b1fb5ff714529b.webp",
        "/images/indore/7a51abf0635ddb.webp",
        "/images/indore/36db0a9c244247.webp",
        "/images/indore/e915bc97907fa2.webp",
        "/images/indore/1e0c50bfe558e3.webp"
      ]
    },
    // 48. United Spaces Virendra Heights - New Palasia
    {
      "id": 56,
      "name": "United Spaces Virendra Heights",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b9c113a5371e64.webp",
        "/images/indore/3596040a33b3ca.webp",
        "/images/indore/fc41c13c504c65.webp",
        "/images/indore/5a7be2494e52bd.webp",
        "/images/indore/7bf54b59757c8e.webp",
        "/images/indore/f8327827af9a16.webp",
        "/images/indore/ce91de3289d22d.webp",
        "/images/indore/6ddf9699a3f0f7.webp"
      ]
    }
  ],
  // Extra cards for the "South Tukoganj" filter
  "South Tukoganj": [
    // 49. Nexus Spaces South Tukoganj - South Tukoganj
    {
      "id": 18,
      "name": "Nexus Spaces South Tukoganj",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹7,500",
      "period": "/ Month",
      "priceFormatted": "₹7,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/9f5fc6a21dfb3e.webp",
        "/images/indore/e2e005f58a2a90.webp",
        "/images/indore/63261eb8f9c4f5.webp",
        "/images/indore/3fe5e2e7d1f034.webp",
        "/images/indore/b9d0c20ff89d09.webp"
      ]
    },
    // 50. Stark Spaces South Tukoganj - South Tukoganj
    {
      "id": 46,
      "name": "Stark Spaces South Tukoganj",
      "rating": 4.6,
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/48c2510daadaae.webp",
        "/images/indore/f0e9734f0803dd.webp",
        "/images/indore/26cf4b33afe741.webp",
        "/images/indore/bf6d6fba2ca47e.webp"
      ]
    },
    // 51. Workviaa Corporate House - South Tukoganj
    {
      "id": 58,
      "name": "Workviaa Corporate House",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/e0e9a0ef65da6d.webp",
        "/images/indore/08e9b41ee22ed5.webp",
        "/images/indore/e877bdf3b80906.webp",
        "/images/indore/671cfe263384ef.webp",
        "/images/indore/72350291cbe715.webp",
        "/images/indore/4583e77ce93091.webp",
        "/images/indore/85d5759f80343f.webp"
      ]
    },
    // 52. Regus DNR 90 - South Tukoganj
    {
      "id": 74,
      "name": "Regus DNR 90",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹10,100",
      "period": "/ Month",
      "priceFormatted": "₹10,100 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/1f98599921eebe.webp",
        "/images/indore/9555a7a4d44a7a.webp",
        "/images/indore/1523ab94dd9c63.webp",
        "/images/indore/b9c83e29c7ce4d.webp",
        "/images/indore/6c61073a945e34.webp",
        "/images/indore/4a912e5a85c602.webp",
        "/images/indore/3332c024c2d3b9.webp",
        "/images/indore/52e71ed43ff189.webp"
      ]
    },
    // 53. Nexus Manas Mayfair - South Tukoganj
    {
      "id": 77,
      "name": "Nexus Manas Mayfair",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹12,000",
      "period": "/ Month",
      "priceFormatted": "₹12,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/a58e32fad01bbd.webp",
        "/images/indore/2b404ffe93f104.webp",
        "/images/indore/c0ebf1ed3cc8ca.webp",
        "/images/indore/0cc4292e086af9.webp",
        "/images/indore/f766df696f0cb9.webp",
        "/images/indore/44552729b5e1d2.webp",
        "/images/indore/a776fd61ae9058.webp",
        "/images/indore/dac2e4f106783a.webp"
      ]
    },
    // 54. Youth Cowork - M.G. Road
    {
      "id": 23,
      "name": "Youth Cowork",
      "area": "M.G. Road",
      "location": "M.G. Road, Indore",
      "price": "₹3,999",
      "period": "/ Month",
      "priceFormatted": "₹3,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/318c1ed15e5495.webp",
        "/images/indore/df63e50569aa8d.webp",
        "/images/indore/189f615d21276e.webp",
        "/images/indore/48364baf1d37fc.webp",
        "/images/indore/acce813f82d0e5.webp",
        "/images/indore/87f8f79c94c63d.webp"
      ]
    },
    // 55. MyBranch Commerce House - New Palasia
    {
      "id": 48,
      "name": "MyBranch Commerce House",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/556b475984cf31.webp",
        "/images/indore/d1f5050c205172.webp",
        "/images/indore/a4fcc0a5206b10.webp",
        "/images/indore/d626552d630358.webp",
        "/images/indore/0c048da64ca957.webp",
        "/images/indore/6f6ee9bbcd45ce.webp",
        "/images/indore/bc28871a8d4a9b.webp",
        "/images/indore/e63d2846af28d8.webp"
      ]
    },
    // 56. Workie Sewani Corporate House - New Palasia
    {
      "id": 53,
      "name": "Workie Sewani Corporate House",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/84e9c5b036630f.webp",
        "/images/indore/5b8cddf2bd1c09.webp",
        "/images/indore/b1fb5ff714529b.webp",
        "/images/indore/7a51abf0635ddb.webp",
        "/images/indore/36db0a9c244247.webp",
        "/images/indore/e915bc97907fa2.webp",
        "/images/indore/1e0c50bfe558e3.webp"
      ]
    },
    // 57. United Spaces Virendra Heights - New Palasia
    {
      "id": 56,
      "name": "United Spaces Virendra Heights",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b9c113a5371e64.webp",
        "/images/indore/3596040a33b3ca.webp",
        "/images/indore/fc41c13c504c65.webp",
        "/images/indore/5a7be2494e52bd.webp",
        "/images/indore/7bf54b59757c8e.webp",
        "/images/indore/f8327827af9a16.webp",
        "/images/indore/ce91de3289d22d.webp",
        "/images/indore/6ddf9699a3f0f7.webp"
      ]
    },
    // 58. Smartwork Brilliant Centre - New Palasia
    {
      "id": 79,
      "name": "Smartwork Brilliant Centre",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/2718dced5984d6.webp",
        "/images/indore/4dfe77bbc030f8.webp",
        "/images/indore/5166540790b945.webp",
        "/images/indore/129047816e1672.webp",
        "/images/indore/305e8ec6157fe8.webp",
        "/images/indore/57b5e190def06a.webp",
        "/images/indore/8ab66b4fdfe9ff.webp",
        "/images/indore/987c1364c6c3e1.webp"
      ]
    },
    // 59. Melange Marketing - Jawahar Marg
    {
      "id": 20,
      "name": "Melange Marketing",
      "area": "Jawahar Marg",
      "location": "Jawahar Marg, Indore",
      "price": "₹9,900",
      "period": "/ Month",
      "priceFormatted": "₹9,900 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/07d6b4ddf15548.webp",
        "/images/indore/eeb944d14e5823.webp",
        "/images/indore/1b835a7251785a.webp",
        "/images/indore/11da2d18373f32.webp"
      ]
    },
    // 60. Melange Coworks - Jawahar Marg
    {
      "id": 26,
      "name": "Melange Coworks",
      "area": "Jawahar Marg",
      "location": "Jawahar Marg, Indore",
      "price": "₹2,000",
      "period": "/ Month",
      "priceFormatted": "₹2,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b38c8870dd1119.webp",
        "/images/indore/5ca709b9c126f5.webp",
        "/images/indore/4d81c981787e4b.webp",
        "/images/indore/eb51a7529e77ad.webp"
      ]
    }
  ],
  // Extra cards for the "Vijay Nagar" filter
  "Vijay Nagar": [
    // 61. Nextcoworks - Vijay Nagar
    {
      "id": 1,
      "name": "Nextcoworks",
      "badge": "Premium Coworking",
      "rating": 4.8,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/2bd8d02f447588.webp",
        "/images/indore/4032d188761674.webp",
        "/images/indore/80f3883b915695.webp",
        "/images/indore/45ccdadee588a3.webp",
        "/images/indore/54e0b3642febfb.webp",
        "/images/indore/c6c67f5864f63d.webp",
        "/images/indore/36cb81f23eb2d5.webp",
        "/images/indore/35a1fd08a4a66a.webp"
      ]
    },
    // 62. Incuspaze Apollo - Vijay Nagar
    {
      "id": 2,
      "name": "Incuspaze Apollo",
      "rating": 4.5,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "On Request",
      "period": "",
      "priceFormatted": "On Request",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/991f817a2ada49.webp",
        "/images/indore/b0b3052f538a6d.webp",
        "/images/indore/0c619e2446ff24.webp",
        "/images/indore/efea8c3699a159.webp",
        "/images/indore/255b1ef3ecf270.webp",
        "/images/indore/d1a3b85a3b0c07.webp"
      ]
    },
    // 63. Incuspaze Brilliant Platina - Vijay Nagar
    {
      "id": 4,
      "name": "Incuspaze Brilliant Platina",
      "rating": 4.5,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/461f32dffb8254.webp",
        "/images/indore/89970b24580d4e.webp",
        "/images/indore/9c5b5c53b5f798.webp",
        "/images/indore/42ef0c3f6e32fd.webp",
        "/images/indore/8e0ea2f9fda179.webp"
      ]
    },
    // 64. Work Jar Coworking - Vijay Nagar
    {
      "id": 7,
      "name": "Work Jar Coworking",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/76cdda8de342ee.webp",
        "/images/indore/42938b0f1e5219.webp",
        "/images/indore/f9a099a2fdf71e.webp",
        "/images/indore/623ac5ddbbbbc0.webp",
        "/images/indore/705fbdd8018b45.webp"
      ]
    },
    // 65. Workvistar - Vijay Nagar
    {
      "id": 8,
      "name": "Workvistar",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/2e407ac89332e1.webp",
        "/images/indore/7d32e3e9cb8d39.webp",
        "/images/indore/7a292c6086652a.webp",
        "/images/indore/a3ebad08c0dd17.webp",
        "/images/indore/83579e582c3c71.webp"
      ]
    },
    // 66. YBox.Work - Vijay Nagar
    {
      "id": 9,
      "name": "YBox.Work",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹4,500",
      "period": "/ Month",
      "priceFormatted": "₹4,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/804e9b74c00191.webp",
        "/images/indore/08da379a8c338a.webp",
        "/images/indore/67d09b745509e7.webp",
        "/images/indore/b9dd67eb4daef2.webp",
        "/images/indore/9cd0da2562ca8b.webp"
      ]
    },
    // 67. Virtual Coworks - Vijay Nagar
    {
      "id": 10,
      "name": "Virtual Coworks",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹4,000",
      "period": "/ Month",
      "priceFormatted": "₹4,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/4f036d225ac7c2.webp",
        "/images/indore/bb8ca4fb672ddf.webp",
        "/images/indore/69a75cc6e1de59.webp",
        "/images/indore/c222ce2707289a.webp",
        "/images/indore/e2abc65a53ac7d.webp"
      ]
    },
    // 68. Paskola - Vijay Nagar
    {
      "id": 11,
      "name": "Paskola",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹3,000",
      "period": "/ Month",
      "priceFormatted": "₹3,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b920680d917fcd.webp",
        "/images/indore/995c1016501888.webp",
        "/images/indore/8b1062692ba9ea.webp",
        "/images/indore/57a39f48c3b35e.webp",
        "/images/indore/d19cf3a37363f8.webp"
      ]
    },
    // 69. BIZZI.B - Vijay Nagar
    {
      "id": 13,
      "name": "BIZZI.B",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/bcb1900a31bbe1.webp",
        "/images/indore/37cc9489ae468b.webp",
        "/images/indore/c9986eb971a3b9.webp",
        "/images/indore/14a329bbd2d2f5.webp",
        "/images/indore/133f4b7a6458d9.webp"
      ]
    },
    // 70. SPADIFY CO-WORK - Vijay Nagar
    {
      "id": 15,
      "name": "SPADIFY CO-WORK",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹3,000",
      "period": "/ Month",
      "priceFormatted": "₹3,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/e56076566bb769.webp",
        "/images/indore/64cb85763861ae.webp",
        "/images/indore/bbfaa0d059e29d.webp",
        "/images/indore/cdfcb9ff810544.webp",
        "/images/indore/7f117a6b6040ba.webp"
      ]
    },
    // 71. Cliffton Corporate - Vijay Nagar
    {
      "id": 16,
      "name": "Cliffton Corporate",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹10,000",
      "period": "/ Month",
      "priceFormatted": "₹10,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b76043d169ec25.webp",
        "/images/indore/788d761c433592.webp",
        "/images/indore/2ff713771bbdf0.webp",
        "/images/indore/3b08661948a49f.webp",
        "/images/indore/755b83059e180f.webp",
        "/images/indore/76f27671836278.webp",
        "/images/indore/438e800d9eed0a.webp"
      ]
    },
    // 72. The Address - Your Destination of Growth Indore - Vijay Nagar
    {
      "id": 19,
      "name": "The Address - Your Destination of Growth Indore",
      "rating": 4.6,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹7,000",
      "period": "/ Month",
      "priceFormatted": "₹7,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/c0f3965f220df1.webp",
        "/images/indore/9655841142097d.webp",
        "/images/indore/b19513ce1e2007.webp",
        "/images/indore/9ec1d9601a6b72.webp",
        "/images/indore/0e280f19937bc3.webp",
        "/images/indore/58ecb303811f64.webp"
      ]
    },
    // 73. Zero Gravito - Vijay Nagar
    {
      "id": 21,
      "name": "Zero Gravito",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/dd0310cd81eba4.webp",
        "/images/indore/57014f73c1e894.webp",
        "/images/indore/2e5226663a1980.webp",
        "/images/indore/3fd4c9b9bc0ce2.webp",
        "/images/indore/f120d867354bae.webp"
      ]
    },
    // 74. Workbox - Vijay Nagar
    {
      "id": 24,
      "name": "Workbox",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/c7d923132519e8.webp",
        "/images/indore/ef32dd119d950d.webp",
        "/images/indore/a0109e01a6e38d.webp",
        "/images/indore/8b6a119fe48c07.webp",
        "/images/indore/9a2fd33b15c192.webp",
        "/images/indore/927be56ebbf5da.webp",
        "/images/indore/87400ecf478f12.webp",
        "/images/indore/45e65b2299ae22.webp"
      ]
    },
    // 75. Incuspaze Apollo Premier - Vijay Nagar
    {
      "id": 27,
      "name": "Incuspaze Apollo Premier",
      "rating": 4.5,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹7,000",
      "period": "/ Month",
      "priceFormatted": "₹7,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/98e43ee0b81262.webp",
        "/images/indore/f7b9924293cdc2.webp",
        "/images/indore/77db83475bc140.webp",
        "/images/indore/3fd85d1b3b2207.webp",
        "/images/indore/3c58c1337481a3.webp",
        "/images/indore/300b8cc1b416ad.webp",
        "/images/indore/51d92eb638f299.webp",
        "/images/indore/a562f93a85f667.webp"
      ]
    },
    // 76. Incuspaze Princess Business Skyline - Vijay Nagar
    {
      "id": 28,
      "name": "Incuspaze Princess Business Skyline",
      "rating": 4.5,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/cd5893b5faa9e5.webp",
        "/images/indore/efcee747c74106.webp",
        "/images/indore/572f953c59cbc3.webp",
        "/images/indore/f005d31018ddd2.webp",
        "/images/indore/7f9213e106f240.webp",
        "/images/indore/3dd041451f4d54.webp"
      ]
    },
    // 77. Estancia Pro working space - Vijay Nagar
    {
      "id": 29,
      "name": "Estancia Pro working space",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹4,300",
      "period": "/ Month",
      "priceFormatted": "₹4,300 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/02d3d827c816fa.webp",
        "/images/indore/93c64b4bfe8bc6.webp",
        "/images/indore/ef200eedc96be9.webp",
        "/images/indore/ff64f0ebed81e4.webp",
        "/images/indore/ef74650e11e612.webp"
      ]
    },
    // 78. Awfis Winway World Offices - Vijay Nagar
    {
      "id": 30,
      "name": "Awfis Winway World Offices",
      "rating": 4.8,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹9,000",
      "period": "/ Month",
      "priceFormatted": "₹9,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/10b88910f81d86.webp",
        "/images/indore/04b113642ba6eb.webp",
        "/images/indore/05f6fe3ed3a87c.webp",
        "/images/indore/1e6581df4f1c6b.webp",
        "/images/indore/b89cd0db586304.webp",
        "/images/indore/1c39b07792a70b.webp"
      ]
    },
    // 79. Nextcoworks Office Space - Vijay Nagar
    {
      "id": 32,
      "name": "Nextcoworks Office Space",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/051219a4490f56.webp",
        "/images/indore/2a962dcd7fd4d4.webp",
        "/images/indore/e33960f7b51d15.webp",
        "/images/indore/9289c80bc3cd94.webp",
        "/images/indore/311fde281abc1e.webp",
        "/images/indore/6fd7112a3eb331.webp",
        "/images/indore/b3165bfe8d5503.webp"
      ]
    },
    // 80. Space X - Vijay Nagar
    {
      "id": 36,
      "name": "Space X",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/737f6229ddca20.webp",
        "/images/indore/e581d18b875fe2.webp",
        "/images/indore/d70bc165665319.webp",
        "/images/indore/dac6b9b7664703.webp",
        "/images/indore/e94dfc2dfde3bc.webp",
        "/images/indore/b6a2dc21ec2ddd.webp",
        "/images/indore/4e49d10ab7b125.webp",
        "/images/indore/0c6fd62f724571.webp"
      ]
    },
    // 81. The Address BPK Titanium - Vijay Nagar
    {
      "id": 54,
      "name": "The Address BPK Titanium",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/9bc1234ba5364f.webp",
        "/images/indore/4179565dedaed9.webp",
        "/images/indore/7105498ee592eb.webp",
        "/images/indore/d2b80dec6fd947.webp"
      ]
    },
    // 82. Fusion Co-Space Classic Gold - Vijay Nagar
    {
      "id": 59,
      "name": "Fusion Co-Space Classic Gold",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/bc9c0608adaaef.webp",
        "/images/indore/cf448b0be37fb1.webp",
        "/images/indore/c2c70182dc61ec.webp",
        "/images/indore/b47c1e4c7c6e34.webp"
      ]
    },
    // 83. S.PACE Co Working - Vijay Nagar
    {
      "id": 62,
      "name": "S.PACE Co Working",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/70b44b4fc66841.webp",
        "/images/indore/516450f4b838b7.webp",
        "/images/indore/8ed6b57dc18cb5.webp",
        "/images/indore/943c0118999808.webp",
        "/images/indore/9d10bae58dcbb1.webp"
      ]
    },
    // 84. My Stay Spaces Vishal Cube - Vijay Nagar
    {
      "id": 63,
      "name": "My Stay Spaces Vishal Cube",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/2d4994bb612571.webp",
        "/images/indore/40f91921fb6b94.webp",
        "/images/indore/1964ae1c62ff6c.webp",
        "/images/indore/bd85fc93998b5c.webp",
        "/images/indore/12ae2d6bda160d.webp",
        "/images/indore/6530f64489b13d.webp",
        "/images/indore/0df838f53e83bc.webp",
        "/images/indore/6227d498bc14c5.webp"
      ]
    },
    // 85. The Dice Skye Corporate Park - Vijay Nagar
    {
      "id": 64,
      "name": "The Dice Skye Corporate Park",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/9d68423e5165f4.webp",
        "/images/indore/67da3980725253.webp",
        "/images/indore/123f59c3b6cce0.webp",
        "/images/indore/17a66b57784c25.webp",
        "/images/indore/eb3bbb6f4e71b6.webp",
        "/images/indore/6d7991f8432b19.webp",
        "/images/indore/9d5f40be8ccdac.webp",
        "/images/indore/9bceec000d664c.webp"
      ]
    },
    // 86. The Dice Apollo premier - Vijay Nagar
    {
      "id": 65,
      "name": "The Dice Apollo premier",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹12,800",
      "period": "/ Month",
      "priceFormatted": "₹12,800 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/aaaa66da375eab.webp",
        "/images/indore/4b858024211552.webp",
        "/images/indore/5af1f0e2df7846.webp",
        "/images/indore/0ec44025340c2d.webp",
        "/images/indore/3a919b89fa2601.webp",
        "/images/indore/d6d9154ce5bba0.webp",
        "/images/indore/47e3d1c5022132.webp"
      ]
    },
    // 87. Sky Space PU4 - Vijay Nagar
    {
      "id": 66,
      "name": "Sky Space PU4",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/56512b5203b9fc.webp",
        "/images/indore/9e6b6ae5ef0c4e.webp",
        "/images/indore/81c982530e2a7b.webp",
        "/images/indore/d43d256b2b50f7.webp",
        "/images/indore/b862ee8f801548.webp"
      ]
    },
    // 88. Sky Space Premium - Vijay Nagar
    {
      "id": 67,
      "name": "Sky Space Premium",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹7,500",
      "period": "/ Month",
      "priceFormatted": "₹7,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/a0e70dba087f2b.webp",
        "/images/indore/ff4bea42acb44d.webp",
        "/images/indore/51bf3797b1a78b.webp",
        "/images/indore/ebc0c65cfcc3f7.webp",
        "/images/indore/727c39836caca6.webp",
        "/images/indore/fcda627d52fd0e.webp"
      ]
    },
    // 89. Sky Space Brilliant Platina - Vijay Nagar
    {
      "id": 68,
      "name": "Sky Space Brilliant Platina",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/893708f1de43a1.webp",
        "/images/indore/e3afc1ac37d04c.webp",
        "/images/indore/c0a4c3ae4a25bc.webp",
        "/images/indore/3527490abedce5.webp",
        "/images/indore/96e05e5f371adc.webp",
        "/images/indore/6edd037a2af547.webp"
      ]
    },
    // 90. Coworking Krishna Business Centre - Vijay Nagar
    {
      "id": 69,
      "name": "Coworking Krishna Business Centre",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹7,000",
      "period": "/ Month",
      "priceFormatted": "₹7,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/98e23c768e69d6.webp",
        "/images/indore/e7a891a8c98d30.webp",
        "/images/indore/a365e5e9b7913b.webp",
        "/images/indore/d8987b31af5bb2.webp",
        "/images/indore/446bd0c3cf1584.webp",
        "/images/indore/338a5dcef6b29c.webp",
        "/images/indore/41a728a055e44d.webp"
      ]
    },
    // 91. Workie Apollo Premier - Vijay Nagar
    {
      "id": 70,
      "name": "Workie Apollo Premier",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/905276592fffa1.webp",
        "/images/indore/d780a4000b8ca7.webp",
        "/images/indore/9289a0feb676b9.webp",
        "/images/indore/d436ba9d82d3f5.webp",
        "/images/indore/2322c8e0e634d1.webp",
        "/images/indore/83dde0588a111c.webp",
        "/images/indore/659c8a6d5d9041.webp",
        "/images/indore/aacf0dbd7c327a.webp"
      ]
    },
    // 92. Spacetime The Hub - Vijay Nagar
    {
      "id": 71,
      "name": "Spacetime The Hub",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/f83c33f6b49412.webp",
        "/images/indore/4a5395ba4c92b2.webp",
        "/images/indore/09721ccbf04df5.webp",
        "/images/indore/9b5a9644fd2cb7.webp",
        "/images/indore/04428f22400880.webp",
        "/images/indore/f3f1037253474a.webp"
      ]
    },
    // 93. Workie Tower SP 365 Building - Vijay Nagar
    {
      "id": 72,
      "name": "Workie Tower SP 365 Building",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/bd054f04cba913.webp",
        "/images/indore/a72ffc64f9bdf3.webp",
        "/images/indore/aa760fd04ef621.webp",
        "/images/indore/d40e87c18d181a.webp",
        "/images/indore/eb3f3879dfb153.webp",
        "/images/indore/aadfb4c297c223.webp",
        "/images/indore/5d1eb353189d92.webp",
        "/images/indore/ea51f718f3bb11.webp"
      ]
    },
    // 94. Regus Honda BigWing - Vijay Nagar
    {
      "id": 75,
      "name": "Regus Honda BigWing",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹8,590",
      "period": "/ Month",
      "priceFormatted": "₹8,590 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/9db1c028f31039.webp",
        "/images/indore/8568e44464382c.webp",
        "/images/indore/175fbc36186e43.webp",
        "/images/indore/6084436634e55e.webp",
        "/images/indore/1269eb0083d78c.webp",
        "/images/indore/9c8bd58cf897e4.webp",
        "/images/indore/e1cca190d7a899.webp"
      ]
    },
    // 95. Regus Maloo 1 - Vijay Nagar
    {
      "id": 76,
      "name": "Regus Maloo 1",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹9,200",
      "period": "/ Month",
      "priceFormatted": "₹9,200 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/ce435a14549d6e.webp",
        "/images/indore/fac30fc17e0f86.webp",
        "/images/indore/a7ac3c3b6ee616.webp",
        "/images/indore/e2c35461c586ab.webp",
        "/images/indore/c495a11ad6dcce.webp",
        "/images/indore/600ea8d42dfdf5.webp"
      ]
    },
    // 96. Ardor Edge Shagun Arcade - Vijay Nagar
    {
      "id": 78,
      "name": "Ardor Edge Shagun Arcade",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/8a9236d5f5098f.webp",
        "/images/indore/695884363fd63d.webp",
        "/images/indore/6492b86ab5c22e.webp",
        "/images/indore/adfb0160f3d60d.webp",
        "/images/indore/a52dd444bbbb25.webp"
      ]
    },
    // 97. Awfis Brilliant Sapphire 2 - Vijay Nagar
    {
      "id": 80,
      "name": "Awfis Brilliant Sapphire 2",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹12,500",
      "period": "/ Month",
      "priceFormatted": "₹12,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/10a6f6e5f60317.webp",
        "/images/indore/d2153f2e42bf4f.webp",
        "/images/indore/b7bce199c39c41.webp",
        "/images/indore/49e8e5ec9ce6b5.webp",
        "/images/indore/7ce46a37c25461.webp"
      ]
    }
  ],
  // Extra cards for the "M.G. Road" filter
  "M.G. Road": [
    // 98. Youth Cowork - M.G. Road
    {
      "id": 23,
      "name": "Youth Cowork",
      "area": "M.G. Road",
      "location": "M.G. Road, Indore",
      "price": "₹3,999",
      "period": "/ Month",
      "priceFormatted": "₹3,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/318c1ed15e5495.webp",
        "/images/indore/df63e50569aa8d.webp",
        "/images/indore/189f615d21276e.webp",
        "/images/indore/48364baf1d37fc.webp",
        "/images/indore/acce813f82d0e5.webp",
        "/images/indore/87f8f79c94c63d.webp"
      ]
    },
    // 99. Nexus Spaces South Tukoganj - South Tukoganj
    {
      "id": 18,
      "name": "Nexus Spaces South Tukoganj",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹7,500",
      "period": "/ Month",
      "priceFormatted": "₹7,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/9f5fc6a21dfb3e.webp",
        "/images/indore/e2e005f58a2a90.webp",
        "/images/indore/63261eb8f9c4f5.webp",
        "/images/indore/3fe5e2e7d1f034.webp",
        "/images/indore/b9d0c20ff89d09.webp"
      ]
    },
    // 100. Stark Spaces South Tukoganj - South Tukoganj
    {
      "id": 46,
      "name": "Stark Spaces South Tukoganj",
      "rating": 4.6,
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/48c2510daadaae.webp",
        "/images/indore/f0e9734f0803dd.webp",
        "/images/indore/26cf4b33afe741.webp",
        "/images/indore/bf6d6fba2ca47e.webp"
      ]
    },
    // 101. Workviaa Corporate House - South Tukoganj
    {
      "id": 58,
      "name": "Workviaa Corporate House",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/e0e9a0ef65da6d.webp",
        "/images/indore/08e9b41ee22ed5.webp",
        "/images/indore/e877bdf3b80906.webp",
        "/images/indore/671cfe263384ef.webp",
        "/images/indore/72350291cbe715.webp",
        "/images/indore/4583e77ce93091.webp",
        "/images/indore/85d5759f80343f.webp"
      ]
    },
    // 102. Regus DNR 90 - South Tukoganj
    {
      "id": 74,
      "name": "Regus DNR 90",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹10,100",
      "period": "/ Month",
      "priceFormatted": "₹10,100 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/1f98599921eebe.webp",
        "/images/indore/9555a7a4d44a7a.webp",
        "/images/indore/1523ab94dd9c63.webp",
        "/images/indore/b9c83e29c7ce4d.webp",
        "/images/indore/6c61073a945e34.webp",
        "/images/indore/4a912e5a85c602.webp",
        "/images/indore/3332c024c2d3b9.webp",
        "/images/indore/52e71ed43ff189.webp"
      ]
    },
    // 103. Nexus Manas Mayfair - South Tukoganj
    {
      "id": 77,
      "name": "Nexus Manas Mayfair",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹12,000",
      "period": "/ Month",
      "priceFormatted": "₹12,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/a58e32fad01bbd.webp",
        "/images/indore/2b404ffe93f104.webp",
        "/images/indore/c0ebf1ed3cc8ca.webp",
        "/images/indore/0cc4292e086af9.webp",
        "/images/indore/f766df696f0cb9.webp",
        "/images/indore/44552729b5e1d2.webp",
        "/images/indore/a776fd61ae9058.webp",
        "/images/indore/dac2e4f106783a.webp"
      ]
    },
    // 104. Melange Marketing - Jawahar Marg
    {
      "id": 20,
      "name": "Melange Marketing",
      "area": "Jawahar Marg",
      "location": "Jawahar Marg, Indore",
      "price": "₹9,900",
      "period": "/ Month",
      "priceFormatted": "₹9,900 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/07d6b4ddf15548.webp",
        "/images/indore/eeb944d14e5823.webp",
        "/images/indore/1b835a7251785a.webp",
        "/images/indore/11da2d18373f32.webp"
      ]
    },
    // 105. Melange Coworks - Jawahar Marg
    {
      "id": 26,
      "name": "Melange Coworks",
      "area": "Jawahar Marg",
      "location": "Jawahar Marg, Indore",
      "price": "₹2,000",
      "period": "/ Month",
      "priceFormatted": "₹2,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b38c8870dd1119.webp",
        "/images/indore/5ca709b9c126f5.webp",
        "/images/indore/4d81c981787e4b.webp",
        "/images/indore/eb51a7529e77ad.webp"
      ]
    },
    // 106. MyBranch Commerce House - New Palasia
    {
      "id": 48,
      "name": "MyBranch Commerce House",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/556b475984cf31.webp",
        "/images/indore/d1f5050c205172.webp",
        "/images/indore/a4fcc0a5206b10.webp",
        "/images/indore/d626552d630358.webp",
        "/images/indore/0c048da64ca957.webp",
        "/images/indore/6f6ee9bbcd45ce.webp",
        "/images/indore/bc28871a8d4a9b.webp",
        "/images/indore/e63d2846af28d8.webp"
      ]
    },
    // 107. Workie Sewani Corporate House - New Palasia
    {
      "id": 53,
      "name": "Workie Sewani Corporate House",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/84e9c5b036630f.webp",
        "/images/indore/5b8cddf2bd1c09.webp",
        "/images/indore/b1fb5ff714529b.webp",
        "/images/indore/7a51abf0635ddb.webp",
        "/images/indore/36db0a9c244247.webp",
        "/images/indore/e915bc97907fa2.webp",
        "/images/indore/1e0c50bfe558e3.webp"
      ]
    },
    // 108. United Spaces Virendra Heights - New Palasia
    {
      "id": 56,
      "name": "United Spaces Virendra Heights",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b9c113a5371e64.webp",
        "/images/indore/3596040a33b3ca.webp",
        "/images/indore/fc41c13c504c65.webp",
        "/images/indore/5a7be2494e52bd.webp",
        "/images/indore/7bf54b59757c8e.webp",
        "/images/indore/f8327827af9a16.webp",
        "/images/indore/ce91de3289d22d.webp",
        "/images/indore/6ddf9699a3f0f7.webp"
      ]
    },
    // 109. Smartwork Brilliant Centre - New Palasia
    {
      "id": 79,
      "name": "Smartwork Brilliant Centre",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/2718dced5984d6.webp",
        "/images/indore/4dfe77bbc030f8.webp",
        "/images/indore/5166540790b945.webp",
        "/images/indore/129047816e1672.webp",
        "/images/indore/305e8ec6157fe8.webp",
        "/images/indore/57b5e190def06a.webp",
        "/images/indore/8ab66b4fdfe9ff.webp",
        "/images/indore/987c1364c6c3e1.webp"
      ]
    }
  ],
  // Extra cards for the "Jawahar Marg" filter
  "Jawahar Marg": [
    // 110. Melange Marketing - Jawahar Marg
    {
      "id": 20,
      "name": "Melange Marketing",
      "area": "Jawahar Marg",
      "location": "Jawahar Marg, Indore",
      "price": "₹9,900",
      "period": "/ Month",
      "priceFormatted": "₹9,900 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/07d6b4ddf15548.webp",
        "/images/indore/eeb944d14e5823.webp",
        "/images/indore/1b835a7251785a.webp",
        "/images/indore/11da2d18373f32.webp"
      ]
    },
    // 111. Melange Coworks - Jawahar Marg
    {
      "id": 26,
      "name": "Melange Coworks",
      "area": "Jawahar Marg",
      "location": "Jawahar Marg, Indore",
      "price": "₹2,000",
      "period": "/ Month",
      "priceFormatted": "₹2,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b38c8870dd1119.webp",
        "/images/indore/5ca709b9c126f5.webp",
        "/images/indore/4d81c981787e4b.webp",
        "/images/indore/eb51a7529e77ad.webp"
      ]
    },
    // 112. Youth Cowork - M.G. Road
    {
      "id": 23,
      "name": "Youth Cowork",
      "area": "M.G. Road",
      "location": "M.G. Road, Indore",
      "price": "₹3,999",
      "period": "/ Month",
      "priceFormatted": "₹3,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/318c1ed15e5495.webp",
        "/images/indore/df63e50569aa8d.webp",
        "/images/indore/189f615d21276e.webp",
        "/images/indore/48364baf1d37fc.webp",
        "/images/indore/acce813f82d0e5.webp",
        "/images/indore/87f8f79c94c63d.webp"
      ]
    },
    // 113. Nexus Spaces South Tukoganj - South Tukoganj
    {
      "id": 18,
      "name": "Nexus Spaces South Tukoganj",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹7,500",
      "period": "/ Month",
      "priceFormatted": "₹7,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/9f5fc6a21dfb3e.webp",
        "/images/indore/e2e005f58a2a90.webp",
        "/images/indore/63261eb8f9c4f5.webp",
        "/images/indore/3fe5e2e7d1f034.webp",
        "/images/indore/b9d0c20ff89d09.webp"
      ]
    },
    // 114. Stark Spaces South Tukoganj - South Tukoganj
    {
      "id": 46,
      "name": "Stark Spaces South Tukoganj",
      "rating": 4.6,
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/48c2510daadaae.webp",
        "/images/indore/f0e9734f0803dd.webp",
        "/images/indore/26cf4b33afe741.webp",
        "/images/indore/bf6d6fba2ca47e.webp"
      ]
    },
    // 115. Workviaa Corporate House - South Tukoganj
    {
      "id": 58,
      "name": "Workviaa Corporate House",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/e0e9a0ef65da6d.webp",
        "/images/indore/08e9b41ee22ed5.webp",
        "/images/indore/e877bdf3b80906.webp",
        "/images/indore/671cfe263384ef.webp",
        "/images/indore/72350291cbe715.webp",
        "/images/indore/4583e77ce93091.webp",
        "/images/indore/85d5759f80343f.webp"
      ]
    },
    // 116. Regus DNR 90 - South Tukoganj
    {
      "id": 74,
      "name": "Regus DNR 90",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹10,100",
      "period": "/ Month",
      "priceFormatted": "₹10,100 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/1f98599921eebe.webp",
        "/images/indore/9555a7a4d44a7a.webp",
        "/images/indore/1523ab94dd9c63.webp",
        "/images/indore/b9c83e29c7ce4d.webp",
        "/images/indore/6c61073a945e34.webp",
        "/images/indore/4a912e5a85c602.webp",
        "/images/indore/3332c024c2d3b9.webp",
        "/images/indore/52e71ed43ff189.webp"
      ]
    },
    // 117. Nexus Manas Mayfair - South Tukoganj
    {
      "id": 77,
      "name": "Nexus Manas Mayfair",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹12,000",
      "period": "/ Month",
      "priceFormatted": "₹12,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/a58e32fad01bbd.webp",
        "/images/indore/2b404ffe93f104.webp",
        "/images/indore/c0ebf1ed3cc8ca.webp",
        "/images/indore/0cc4292e086af9.webp",
        "/images/indore/f766df696f0cb9.webp",
        "/images/indore/44552729b5e1d2.webp",
        "/images/indore/a776fd61ae9058.webp",
        "/images/indore/dac2e4f106783a.webp"
      ]
    },
    // 118. MyBranch Commerce House - New Palasia
    {
      "id": 48,
      "name": "MyBranch Commerce House",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/556b475984cf31.webp",
        "/images/indore/d1f5050c205172.webp",
        "/images/indore/a4fcc0a5206b10.webp",
        "/images/indore/d626552d630358.webp",
        "/images/indore/0c048da64ca957.webp",
        "/images/indore/6f6ee9bbcd45ce.webp",
        "/images/indore/bc28871a8d4a9b.webp",
        "/images/indore/e63d2846af28d8.webp"
      ]
    },
    // 119. Workie Sewani Corporate House - New Palasia
    {
      "id": 53,
      "name": "Workie Sewani Corporate House",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/84e9c5b036630f.webp",
        "/images/indore/5b8cddf2bd1c09.webp",
        "/images/indore/b1fb5ff714529b.webp",
        "/images/indore/7a51abf0635ddb.webp",
        "/images/indore/36db0a9c244247.webp",
        "/images/indore/e915bc97907fa2.webp",
        "/images/indore/1e0c50bfe558e3.webp"
      ]
    },
    // 120. United Spaces Virendra Heights - New Palasia
    {
      "id": 56,
      "name": "United Spaces Virendra Heights",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b9c113a5371e64.webp",
        "/images/indore/3596040a33b3ca.webp",
        "/images/indore/fc41c13c504c65.webp",
        "/images/indore/5a7be2494e52bd.webp",
        "/images/indore/7bf54b59757c8e.webp",
        "/images/indore/f8327827af9a16.webp",
        "/images/indore/ce91de3289d22d.webp",
        "/images/indore/6ddf9699a3f0f7.webp"
      ]
    },
    // 121. Smartwork Brilliant Centre - New Palasia
    {
      "id": 79,
      "name": "Smartwork Brilliant Centre",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/2718dced5984d6.webp",
        "/images/indore/4dfe77bbc030f8.webp",
        "/images/indore/5166540790b945.webp",
        "/images/indore/129047816e1672.webp",
        "/images/indore/305e8ec6157fe8.webp",
        "/images/indore/57b5e190def06a.webp",
        "/images/indore/8ab66b4fdfe9ff.webp",
        "/images/indore/987c1364c6c3e1.webp"
      ]
    }
  ],
  // Extra cards for the "Bhawarkua" filter
  "Bhawarkua": [
    // 122. Karyasthal - Bhawarkua
    {
      "id": 22,
      "name": "Karyasthal",
      "area": "Bhawarkua",
      "location": "Bhawarkua, Indore",
      "price": "₹7,000",
      "period": "/ Month",
      "priceFormatted": "₹7,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/0607f0b53bf5ba.webp",
        "/images/indore/6f048049164436.webp",
        "/images/indore/908eb6e5f3f12e.webp",
        "/images/indore/dcf7840a2dc023.webp",
        "/images/indore/ae7b3df8295679.webp",
        "/images/indore/744664cd83eec5.webp",
        "/images/indore/2110adca7eda14.webp",
        "/images/indore/df212028c99802.webp"
      ]
    },
    // 123. CO-Workspace - Bhawarkua
    {
      "id": 31,
      "name": "CO-Workspace",
      "area": "Bhawarkua",
      "location": "Bhawarkua, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/0330d36867a587.webp",
        "/images/indore/70904d642b7389.webp",
        "/images/indore/66bd3b62931949.webp",
        "/images/indore/3432d16e51adac.webp",
        "/images/indore/5336de9ba515d8.webp"
      ]
    },
    // 124. Flexihub - Bhawarkua
    {
      "id": 35,
      "name": "Flexihub",
      "badge": "Special Offer",
      "rating": 4.9,
      "area": "Bhawarkua",
      "location": "Bhawarkua, Indore",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/dcb118d64f94c4.webp",
        "/images/indore/5aec53678fcfea.webp",
        "/images/indore/2364427008a834.webp",
        "/images/indore/fccd95c6e927b2.webp",
        "/images/indore/9d85b6f943105b.webp"
      ]
    },
    // 125. Incuspaze Princes Business Skyline - AB Road
    {
      "id": 3,
      "name": "Incuspaze Princes Business Skyline",
      "rating": 4.5,
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b07f8319cda89a.webp",
        "/images/indore/e8e162401deeed.webp",
        "/images/indore/6e42fa396c186b.webp",
        "/images/indore/03d39a35526df9.webp",
        "/images/indore/4a45a6ca146426.webp"
      ]
    },
    // 126. Incuspaze Metro Tower - AB Road
    {
      "id": 5,
      "name": "Incuspaze Metro Tower",
      "rating": 4.5,
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/0139fcc20d6cf3.webp",
        "/images/indore/0a9aeb090fb97b.webp",
        "/images/indore/a069041d030e24.webp",
        "/images/indore/d950c45a8f7a42.webp",
        "/images/indore/1b829bc05c2c68.webp"
      ]
    },
    // 127. Adited Coworking 1.0 - AB Road
    {
      "id": 6,
      "name": "Adited Coworking 1.0",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/af7a3f1f8277b8.webp",
        "/images/indore/5f9bbdfa563386.webp",
        "/images/indore/7e382475016b2e.webp",
        "/images/indore/c02bc52d8f9d63.webp",
        "/images/indore/5dfbcce48912a9.webp"
      ]
    },
    // 128. Worksthan - AB Road
    {
      "id": 12,
      "name": "Worksthan",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹4,500",
      "period": "/ Month",
      "priceFormatted": "₹4,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/4310b85563411b.webp",
        "/images/indore/9235c2f77fc069.webp",
        "/images/indore/847ac977dcff63.webp",
        "/images/indore/43c5ae99a6b871.webp",
        "/images/indore/a437609cf3a766.webp",
        "/images/indore/000c2a010d689f.webp",
        "/images/indore/f932ce0d38c455.webp"
      ]
    },
    // 129. The Dice - AB Road
    {
      "id": 14,
      "name": "The Dice",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/d8dfc82d7eab10.webp",
        "/images/indore/daca604389ae49.webp",
        "/images/indore/2c5e9cbacb95f9.webp",
        "/images/indore/b8f9eb246b57f4.webp",
        "/images/indore/ebafc066640bc3.webp",
        "/images/indore/b8958a38992845.webp",
        "/images/indore/815c787ee82e45.webp",
        "/images/indore/637482173c4bc2.webp"
      ]
    },
    // 130. Nexus Spaces AB Road - AB Road
    {
      "id": 17,
      "name": "Nexus Spaces AB Road",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/bf9b8541afadb0.webp",
        "/images/indore/750adc25368eb6.webp",
        "/images/indore/f8c67c68db3123.webp",
        "/images/indore/1531e6d3698cc5.webp",
        "/images/indore/1204a56923bee0.webp"
      ]
    },
    // 131. Stark Spaces - AB Road
    {
      "id": 25,
      "name": "Stark Spaces",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/55a0ba34bb2685.webp",
        "/images/indore/f5a9d8900c315e.webp",
        "/images/indore/380f5a6c3c3b58.webp",
        "/images/indore/79db7b0f244ffc.webp",
        "/images/indore/0745cc17924093.webp"
      ]
    },
    // 132. ThinkNTap Coworks - AB Road
    {
      "id": 34,
      "name": "ThinkNTap Coworks",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/9b7f69a8c81a97.webp",
        "/images/indore/4e2db29e75fa8f.webp",
        "/images/indore/0f9b4c5ad17511.webp",
        "/images/indore/bcde4e3e7b9008.webp",
        "/images/indore/5ecaba55aa3201.webp"
      ]
    },
    // 133. Smartworks AB Road - AB Road
    {
      "id": 44,
      "name": "Smartworks AB Road",
      "rating": 4.8,
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/5cb7c29819cad0.webp",
        "/images/indore/62c388c3f0ef5a.webp",
        "/images/indore/eb8474f9084dc8.webp",
        "/images/indore/f90d7d65bb0574.webp",
        "/images/indore/99d56d59da1b02.webp",
        "/images/indore/179f82c572e88e.webp"
      ]
    }
  ],
  // Extra cards for the "Mahalaxmi Nagar" filter
  "Mahalaxmi Nagar": [
    // 134. Workdesq Coworking - Mahalaxmi Nagar
    {
      "id": 33,
      "name": "Workdesq Coworking",
      "area": "Mahalaxmi Nagar",
      "location": "Mahalaxmi Nagar, Indore",
      "price": "₹4,200",
      "period": "/ Month",
      "priceFormatted": "₹4,200 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/6cb17f327060bb.webp",
        "/images/indore/8135f4b0d3fda3.webp",
        "/images/indore/8c951c1c1be3bc.webp",
        "/images/indore/6ac0377b40992d.webp",
        "/images/indore/9499928561e616.webp",
        "/images/indore/c39a653ccf4af5.webp"
      ]
    },
    // 135. BCM Zodiac Co-Working - Mahalaxmi Nagar
    {
      "id": 55,
      "name": "BCM Zodiac Co-Working",
      "area": "Mahalaxmi Nagar",
      "location": "Mahalaxmi Nagar, Indore",
      "price": "₹10,000",
      "period": "/ Month",
      "priceFormatted": "₹10,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/6afb25902c416f.webp",
        "/images/indore/668517d3e36914.webp",
        "/images/indore/5f2a674343180a.webp",
        "/images/indore/561e9b458f1748.webp",
        "/images/indore/3c2b57df3d7f56.webp",
        "/images/indore/eef1c8bf9ff10e.webp",
        "/images/indore/c8b70bf6c937cb.webp",
        "/images/indore/d43859b4ef3042.webp"
      ]
    },
    // 136. Incuspaze Princes Business Skyline - AB Road
    {
      "id": 3,
      "name": "Incuspaze Princes Business Skyline",
      "rating": 4.5,
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b07f8319cda89a.webp",
        "/images/indore/e8e162401deeed.webp",
        "/images/indore/6e42fa396c186b.webp",
        "/images/indore/03d39a35526df9.webp",
        "/images/indore/4a45a6ca146426.webp"
      ]
    },
    // 137. Incuspaze Metro Tower - AB Road
    {
      "id": 5,
      "name": "Incuspaze Metro Tower",
      "rating": 4.5,
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹5,499",
      "period": "/ Month",
      "priceFormatted": "₹5,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/0139fcc20d6cf3.webp",
        "/images/indore/0a9aeb090fb97b.webp",
        "/images/indore/a069041d030e24.webp",
        "/images/indore/d950c45a8f7a42.webp",
        "/images/indore/1b829bc05c2c68.webp"
      ]
    },
    // 138. Adited Coworking 1.0 - AB Road
    {
      "id": 6,
      "name": "Adited Coworking 1.0",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/af7a3f1f8277b8.webp",
        "/images/indore/5f9bbdfa563386.webp",
        "/images/indore/7e382475016b2e.webp",
        "/images/indore/c02bc52d8f9d63.webp",
        "/images/indore/5dfbcce48912a9.webp"
      ]
    },
    // 139. Worksthan - AB Road
    {
      "id": 12,
      "name": "Worksthan",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹4,500",
      "period": "/ Month",
      "priceFormatted": "₹4,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/4310b85563411b.webp",
        "/images/indore/9235c2f77fc069.webp",
        "/images/indore/847ac977dcff63.webp",
        "/images/indore/43c5ae99a6b871.webp",
        "/images/indore/a437609cf3a766.webp",
        "/images/indore/000c2a010d689f.webp",
        "/images/indore/f932ce0d38c455.webp"
      ]
    },
    // 140. The Dice - AB Road
    {
      "id": 14,
      "name": "The Dice",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹5,999",
      "period": "/ Month",
      "priceFormatted": "₹5,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/d8dfc82d7eab10.webp",
        "/images/indore/daca604389ae49.webp",
        "/images/indore/2c5e9cbacb95f9.webp",
        "/images/indore/b8f9eb246b57f4.webp",
        "/images/indore/ebafc066640bc3.webp",
        "/images/indore/b8958a38992845.webp",
        "/images/indore/815c787ee82e45.webp",
        "/images/indore/637482173c4bc2.webp"
      ]
    },
    // 141. Nexus Spaces AB Road - AB Road
    {
      "id": 17,
      "name": "Nexus Spaces AB Road",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/bf9b8541afadb0.webp",
        "/images/indore/750adc25368eb6.webp",
        "/images/indore/f8c67c68db3123.webp",
        "/images/indore/1531e6d3698cc5.webp",
        "/images/indore/1204a56923bee0.webp"
      ]
    },
    // 142. Stark Spaces - AB Road
    {
      "id": 25,
      "name": "Stark Spaces",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹9,999",
      "period": "/ Month",
      "priceFormatted": "₹9,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/55a0ba34bb2685.webp",
        "/images/indore/f5a9d8900c315e.webp",
        "/images/indore/380f5a6c3c3b58.webp",
        "/images/indore/79db7b0f244ffc.webp",
        "/images/indore/0745cc17924093.webp"
      ]
    },
    // 143. ThinkNTap Coworks - AB Road
    {
      "id": 34,
      "name": "ThinkNTap Coworks",
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/9b7f69a8c81a97.webp",
        "/images/indore/4e2db29e75fa8f.webp",
        "/images/indore/0f9b4c5ad17511.webp",
        "/images/indore/bcde4e3e7b9008.webp",
        "/images/indore/5ecaba55aa3201.webp"
      ]
    },
    // 144. Smartworks AB Road - AB Road
    {
      "id": 44,
      "name": "Smartworks AB Road",
      "rating": 4.8,
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/5cb7c29819cad0.webp",
        "/images/indore/62c388c3f0ef5a.webp",
        "/images/indore/eb8474f9084dc8.webp",
        "/images/indore/f90d7d65bb0574.webp",
        "/images/indore/99d56d59da1b02.webp",
        "/images/indore/179f82c572e88e.webp"
      ]
    },
    // 145. Antares Business Centre - AB Road
    {
      "id": 45,
      "name": "Antares Business Centre",
      "rating": 4.7,
      "area": "AB Road",
      "location": "AB Road, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/33a0a4d200dde8.webp",
        "/images/indore/adaae40667a442.webp",
        "/images/indore/2d0d029407c708.webp",
        "/images/indore/a966411cf20555.webp",
        "/images/indore/cce57081102fbf.webp"
      ]
    }
  ],
  // Extra cards for the "New Palasia" filter
  "New Palasia": [
    // 146. MyBranch Commerce House - New Palasia
    {
      "id": 48,
      "name": "MyBranch Commerce House",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/556b475984cf31.webp",
        "/images/indore/d1f5050c205172.webp",
        "/images/indore/a4fcc0a5206b10.webp",
        "/images/indore/d626552d630358.webp",
        "/images/indore/0c048da64ca957.webp",
        "/images/indore/6f6ee9bbcd45ce.webp",
        "/images/indore/bc28871a8d4a9b.webp",
        "/images/indore/e63d2846af28d8.webp"
      ]
    },
    // 147. Workie Sewani Corporate House - New Palasia
    {
      "id": 53,
      "name": "Workie Sewani Corporate House",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/84e9c5b036630f.webp",
        "/images/indore/5b8cddf2bd1c09.webp",
        "/images/indore/b1fb5ff714529b.webp",
        "/images/indore/7a51abf0635ddb.webp",
        "/images/indore/36db0a9c244247.webp",
        "/images/indore/e915bc97907fa2.webp",
        "/images/indore/1e0c50bfe558e3.webp"
      ]
    },
    // 148. United Spaces Virendra Heights - New Palasia
    {
      "id": 56,
      "name": "United Spaces Virendra Heights",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b9c113a5371e64.webp",
        "/images/indore/3596040a33b3ca.webp",
        "/images/indore/fc41c13c504c65.webp",
        "/images/indore/5a7be2494e52bd.webp",
        "/images/indore/7bf54b59757c8e.webp",
        "/images/indore/f8327827af9a16.webp",
        "/images/indore/ce91de3289d22d.webp",
        "/images/indore/6ddf9699a3f0f7.webp"
      ]
    },
    // 149. Smartwork Brilliant Centre - New Palasia
    {
      "id": 79,
      "name": "Smartwork Brilliant Centre",
      "area": "New Palasia",
      "location": "New Palasia, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/2718dced5984d6.webp",
        "/images/indore/4dfe77bbc030f8.webp",
        "/images/indore/5166540790b945.webp",
        "/images/indore/129047816e1672.webp",
        "/images/indore/305e8ec6157fe8.webp",
        "/images/indore/57b5e190def06a.webp",
        "/images/indore/8ab66b4fdfe9ff.webp",
        "/images/indore/987c1364c6c3e1.webp"
      ]
    },
    // 150. Nexus Spaces South Tukoganj - South Tukoganj
    {
      "id": 18,
      "name": "Nexus Spaces South Tukoganj",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹7,500",
      "period": "/ Month",
      "priceFormatted": "₹7,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/9f5fc6a21dfb3e.webp",
        "/images/indore/e2e005f58a2a90.webp",
        "/images/indore/63261eb8f9c4f5.webp",
        "/images/indore/3fe5e2e7d1f034.webp",
        "/images/indore/b9d0c20ff89d09.webp"
      ]
    },
    // 151. Stark Spaces South Tukoganj - South Tukoganj
    {
      "id": 46,
      "name": "Stark Spaces South Tukoganj",
      "rating": 4.6,
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/48c2510daadaae.webp",
        "/images/indore/f0e9734f0803dd.webp",
        "/images/indore/26cf4b33afe741.webp",
        "/images/indore/bf6d6fba2ca47e.webp"
      ]
    },
    // 152. Workviaa Corporate House - South Tukoganj
    {
      "id": 58,
      "name": "Workviaa Corporate House",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/e0e9a0ef65da6d.webp",
        "/images/indore/08e9b41ee22ed5.webp",
        "/images/indore/e877bdf3b80906.webp",
        "/images/indore/671cfe263384ef.webp",
        "/images/indore/72350291cbe715.webp",
        "/images/indore/4583e77ce93091.webp",
        "/images/indore/85d5759f80343f.webp"
      ]
    },
    // 153. Regus DNR 90 - South Tukoganj
    {
      "id": 74,
      "name": "Regus DNR 90",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹10,100",
      "period": "/ Month",
      "priceFormatted": "₹10,100 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/1f98599921eebe.webp",
        "/images/indore/9555a7a4d44a7a.webp",
        "/images/indore/1523ab94dd9c63.webp",
        "/images/indore/b9c83e29c7ce4d.webp",
        "/images/indore/6c61073a945e34.webp",
        "/images/indore/4a912e5a85c602.webp",
        "/images/indore/3332c024c2d3b9.webp",
        "/images/indore/52e71ed43ff189.webp"
      ]
    },
    // 154. Nexus Manas Mayfair - South Tukoganj
    {
      "id": 77,
      "name": "Nexus Manas Mayfair",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹12,000",
      "period": "/ Month",
      "priceFormatted": "₹12,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/a58e32fad01bbd.webp",
        "/images/indore/2b404ffe93f104.webp",
        "/images/indore/c0ebf1ed3cc8ca.webp",
        "/images/indore/0cc4292e086af9.webp",
        "/images/indore/f766df696f0cb9.webp",
        "/images/indore/44552729b5e1d2.webp",
        "/images/indore/a776fd61ae9058.webp",
        "/images/indore/dac2e4f106783a.webp"
      ]
    },
    // 155. The Address Ravindra Nagar - Ravindra Nagar
    {
      "id": 40,
      "name": "The Address Ravindra Nagar",
      "rating": 4.9,
      "area": "Ravindra Nagar",
      "location": "Ravindra Nagar, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/482d1cbd5ec56f.webp",
        "/images/indore/adbfeaa880a613.webp",
        "/images/indore/2beb4560c907f3.webp",
        "/images/indore/eb90988a5d2714.webp",
        "/images/indore/58b8fb26cf817d.webp"
      ]
    },
    // 156. Adited House - Ravindra Nagar
    {
      "id": 41,
      "name": "Adited House",
      "rating": 4.4,
      "area": "Ravindra Nagar",
      "location": "Ravindra Nagar, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/0bb71dc946da48.webp",
        "/images/indore/561de2903a25a8.webp",
        "/images/indore/ff63a086bd2a80.webp",
        "/images/indore/f909b4fe1a96c3.webp",
        "/images/indore/9b4b3422474c0e.webp",
        "/images/indore/2053294601e690.webp",
        "/images/indore/c38e433359c41f.webp",
        "/images/indore/e22aa826229c75.webp"
      ]
    },
    // 157. ADITED X - Ravindra Nagar
    {
      "id": 42,
      "name": "ADITED X",
      "rating": 3.6,
      "area": "Ravindra Nagar",
      "location": "Ravindra Nagar, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b9a867f6fb7368.webp",
        "/images/indore/2db893e1d609fc.webp",
        "/images/indore/50aae0fcde1f6e.webp",
        "/images/indore/b3cdd07f966c2b.webp",
        "/images/indore/02174117e15caf.webp",
        "/images/indore/503d8ebbe20e63.webp",
        "/images/indore/9615035aa141dd.webp",
        "/images/indore/61eea5b43e2bb1.webp"
      ]
    }
  ],
  // Extra cards for the "Scheme 54" filter
  "Scheme 54": [
    // 158. Antares Princes Business Skypark - Scheme 54
    {
      "id": 49,
      "name": "Antares Princes Business Skypark",
      "area": "Scheme 54",
      "location": "Scheme 54, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/9ca65384dc8585.webp",
        "/images/indore/8445f5b282be70.webp",
        "/images/indore/8a8c8d97b8f6d2.webp",
        "/images/indore/4b36b4de0ff57e.webp"
      ]
    },
    // 159. Workie Swastika Urbane - Scheme 54
    {
      "id": 51,
      "name": "Workie Swastika Urbane",
      "area": "Scheme 54",
      "location": "Scheme 54, Indore",
      "price": "₹7,000",
      "period": "/ Month",
      "priceFormatted": "₹7,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/1012c3c5e7d2bc.webp",
        "/images/indore/026dad8fcd5d15.webp",
        "/images/indore/7a4c927b62c234.webp",
        "/images/indore/3e2a585f07a5d7.webp",
        "/images/indore/e91e57ff9219a9.webp"
      ]
    },
    // 160. Worksthan Orbit Mall - Scheme 54
    {
      "id": 52,
      "name": "Worksthan Orbit Mall",
      "area": "Scheme 54",
      "location": "Scheme 54, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/51a68a3e31b19e.webp",
        "/images/indore/56000e93ccbc94.webp",
        "/images/indore/aafcc46cb9a39d.webp",
        "/images/indore/dec6fe38fbbb74.webp",
        "/images/indore/2c34cc27e5008e.webp",
        "/images/indore/6946f504f439f8.webp",
        "/images/indore/392f89fba0e63c.webp",
        "/images/indore/2bd6ae47f60dbb.webp"
      ]
    },
    // 161. Nextcoworks - Vijay Nagar
    {
      "id": 1,
      "name": "Nextcoworks",
      "badge": "Premium Coworking",
      "rating": 4.8,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,500",
      "period": "/ Month",
      "priceFormatted": "₹5,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/2bd8d02f447588.webp",
        "/images/indore/4032d188761674.webp",
        "/images/indore/80f3883b915695.webp",
        "/images/indore/45ccdadee588a3.webp",
        "/images/indore/54e0b3642febfb.webp",
        "/images/indore/c6c67f5864f63d.webp",
        "/images/indore/36cb81f23eb2d5.webp",
        "/images/indore/35a1fd08a4a66a.webp"
      ]
    },
    // 162. Incuspaze Apollo - Vijay Nagar
    {
      "id": 2,
      "name": "Incuspaze Apollo",
      "rating": 4.5,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "On Request",
      "period": "",
      "priceFormatted": "On Request",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/991f817a2ada49.webp",
        "/images/indore/b0b3052f538a6d.webp",
        "/images/indore/0c619e2446ff24.webp",
        "/images/indore/efea8c3699a159.webp",
        "/images/indore/255b1ef3ecf270.webp",
        "/images/indore/d1a3b85a3b0c07.webp"
      ]
    },
    // 163. Incuspaze Brilliant Platina - Vijay Nagar
    {
      "id": 4,
      "name": "Incuspaze Brilliant Platina",
      "rating": 4.5,
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹6,499",
      "period": "/ Month",
      "priceFormatted": "₹6,499 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/461f32dffb8254.webp",
        "/images/indore/89970b24580d4e.webp",
        "/images/indore/9c5b5c53b5f798.webp",
        "/images/indore/42ef0c3f6e32fd.webp",
        "/images/indore/8e0ea2f9fda179.webp"
      ]
    },
    // 164. Work Jar Coworking - Vijay Nagar
    {
      "id": 7,
      "name": "Work Jar Coworking",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/76cdda8de342ee.webp",
        "/images/indore/42938b0f1e5219.webp",
        "/images/indore/f9a099a2fdf71e.webp",
        "/images/indore/623ac5ddbbbbc0.webp",
        "/images/indore/705fbdd8018b45.webp"
      ]
    },
    // 165. Workvistar - Vijay Nagar
    {
      "id": 8,
      "name": "Workvistar",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹5,000",
      "period": "/ Month",
      "priceFormatted": "₹5,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/2e407ac89332e1.webp",
        "/images/indore/7d32e3e9cb8d39.webp",
        "/images/indore/7a292c6086652a.webp",
        "/images/indore/a3ebad08c0dd17.webp",
        "/images/indore/83579e582c3c71.webp"
      ]
    },
    // 166. YBox.Work - Vijay Nagar
    {
      "id": 9,
      "name": "YBox.Work",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹4,500",
      "period": "/ Month",
      "priceFormatted": "₹4,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/804e9b74c00191.webp",
        "/images/indore/08da379a8c338a.webp",
        "/images/indore/67d09b745509e7.webp",
        "/images/indore/b9dd67eb4daef2.webp",
        "/images/indore/9cd0da2562ca8b.webp"
      ]
    },
    // 167. Virtual Coworks - Vijay Nagar
    {
      "id": 10,
      "name": "Virtual Coworks",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹4,000",
      "period": "/ Month",
      "priceFormatted": "₹4,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/4f036d225ac7c2.webp",
        "/images/indore/bb8ca4fb672ddf.webp",
        "/images/indore/69a75cc6e1de59.webp",
        "/images/indore/c222ce2707289a.webp",
        "/images/indore/e2abc65a53ac7d.webp"
      ]
    },
    // 168. Paskola - Vijay Nagar
    {
      "id": 11,
      "name": "Paskola",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹3,000",
      "period": "/ Month",
      "priceFormatted": "₹3,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b920680d917fcd.webp",
        "/images/indore/995c1016501888.webp",
        "/images/indore/8b1062692ba9ea.webp",
        "/images/indore/57a39f48c3b35e.webp",
        "/images/indore/d19cf3a37363f8.webp"
      ]
    },
    // 169. BIZZI.B - Vijay Nagar
    {
      "id": 13,
      "name": "BIZZI.B",
      "area": "Vijay Nagar",
      "location": "Vijay Nagar, Indore",
      "price": "₹8,000",
      "period": "/ Month",
      "priceFormatted": "₹8,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/bcb1900a31bbe1.webp",
        "/images/indore/37cc9489ae468b.webp",
        "/images/indore/c9986eb971a3b9.webp",
        "/images/indore/14a329bbd2d2f5.webp",
        "/images/indore/133f4b7a6458d9.webp"
      ]
    }
  ],
  // Extra cards for the "Pipliyahana" filter
  "Pipliyahana": [
    // 170. Flexi Business Hub Atulya IT Park - Pipliyahana
    {
      "id": 60,
      "name": "Flexi Business Hub Atulya IT Park",
      "area": "Pipliyahana",
      "location": "Pipliyahana, Indore",
      "price": "₹6,000",
      "period": "/ Month",
      "priceFormatted": "₹6,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/fa90fee3c13b38.webp",
        "/images/indore/38064d564b8190.webp",
        "/images/indore/2028c54d567482.webp",
        "/images/indore/f92bab565a6f0d.webp"
      ]
    },
    // 171. SCI Co Works The Collab - Pipliyahana
    {
      "id": 61,
      "name": "SCI Co Works The Collab",
      "area": "Pipliyahana",
      "location": "Pipliyahana, Indore",
      "price": "₹8,500",
      "period": "/ Month",
      "priceFormatted": "₹8,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/365bfdf919f235.webp",
        "/images/indore/c971af32d18f7e.webp",
        "/images/indore/247016916b1010.webp",
        "/images/indore/8798cf3567558d.webp"
      ]
    },
    // 172. Nexus Spaces South Tukoganj - South Tukoganj
    {
      "id": 18,
      "name": "Nexus Spaces South Tukoganj",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹7,500",
      "period": "/ Month",
      "priceFormatted": "₹7,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/9f5fc6a21dfb3e.webp",
        "/images/indore/e2e005f58a2a90.webp",
        "/images/indore/63261eb8f9c4f5.webp",
        "/images/indore/3fe5e2e7d1f034.webp",
        "/images/indore/b9d0c20ff89d09.webp"
      ]
    },
    // 173. Stark Spaces South Tukoganj - South Tukoganj
    {
      "id": 46,
      "name": "Stark Spaces South Tukoganj",
      "rating": 4.6,
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/48c2510daadaae.webp",
        "/images/indore/f0e9734f0803dd.webp",
        "/images/indore/26cf4b33afe741.webp",
        "/images/indore/bf6d6fba2ca47e.webp"
      ]
    },
    // 174. Workviaa Corporate House - South Tukoganj
    {
      "id": 58,
      "name": "Workviaa Corporate House",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹6,500",
      "period": "/ Month",
      "priceFormatted": "₹6,500 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/e0e9a0ef65da6d.webp",
        "/images/indore/08e9b41ee22ed5.webp",
        "/images/indore/e877bdf3b80906.webp",
        "/images/indore/671cfe263384ef.webp",
        "/images/indore/72350291cbe715.webp",
        "/images/indore/4583e77ce93091.webp",
        "/images/indore/85d5759f80343f.webp"
      ]
    },
    // 175. Regus DNR 90 - South Tukoganj
    {
      "id": 74,
      "name": "Regus DNR 90",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹10,100",
      "period": "/ Month",
      "priceFormatted": "₹10,100 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/1f98599921eebe.webp",
        "/images/indore/9555a7a4d44a7a.webp",
        "/images/indore/1523ab94dd9c63.webp",
        "/images/indore/b9c83e29c7ce4d.webp",
        "/images/indore/6c61073a945e34.webp",
        "/images/indore/4a912e5a85c602.webp",
        "/images/indore/3332c024c2d3b9.webp",
        "/images/indore/52e71ed43ff189.webp"
      ]
    },
    // 176. Nexus Manas Mayfair - South Tukoganj
    {
      "id": 77,
      "name": "Nexus Manas Mayfair",
      "area": "South Tukoganj",
      "location": "South Tukoganj, Indore",
      "price": "₹12,000",
      "period": "/ Month",
      "priceFormatted": "₹12,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/a58e32fad01bbd.webp",
        "/images/indore/2b404ffe93f104.webp",
        "/images/indore/c0ebf1ed3cc8ca.webp",
        "/images/indore/0cc4292e086af9.webp",
        "/images/indore/f766df696f0cb9.webp",
        "/images/indore/44552729b5e1d2.webp",
        "/images/indore/a776fd61ae9058.webp",
        "/images/indore/dac2e4f106783a.webp"
      ]
    },
    // 177. The Address Ravindra Nagar - Ravindra Nagar
    {
      "id": 40,
      "name": "The Address Ravindra Nagar",
      "rating": 4.9,
      "area": "Ravindra Nagar",
      "location": "Ravindra Nagar, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/482d1cbd5ec56f.webp",
        "/images/indore/adbfeaa880a613.webp",
        "/images/indore/2beb4560c907f3.webp",
        "/images/indore/eb90988a5d2714.webp",
        "/images/indore/58b8fb26cf817d.webp"
      ]
    },
    // 178. Adited House - Ravindra Nagar
    {
      "id": 41,
      "name": "Adited House",
      "rating": 4.4,
      "area": "Ravindra Nagar",
      "location": "Ravindra Nagar, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/0bb71dc946da48.webp",
        "/images/indore/561de2903a25a8.webp",
        "/images/indore/ff63a086bd2a80.webp",
        "/images/indore/f909b4fe1a96c3.webp",
        "/images/indore/9b4b3422474c0e.webp",
        "/images/indore/2053294601e690.webp",
        "/images/indore/c38e433359c41f.webp",
        "/images/indore/e22aa826229c75.webp"
      ]
    },
    // 179. ADITED X - Ravindra Nagar
    {
      "id": 42,
      "name": "ADITED X",
      "rating": 3.6,
      "area": "Ravindra Nagar",
      "location": "Ravindra Nagar, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/b9a867f6fb7368.webp",
        "/images/indore/2db893e1d609fc.webp",
        "/images/indore/50aae0fcde1f6e.webp",
        "/images/indore/b3cdd07f966c2b.webp",
        "/images/indore/02174117e15caf.webp",
        "/images/indore/503d8ebbe20e63.webp",
        "/images/indore/9615035aa141dd.webp",
        "/images/indore/61eea5b43e2bb1.webp"
      ]
    },
    // 180. United Spaces Ravindra Nagar - Ravindra Nagar
    {
      "id": 43,
      "name": "United Spaces Ravindra Nagar",
      "rating": 5,
      "area": "Ravindra Nagar",
      "location": "Ravindra Nagar, Indore",
      "price": "₹7,999",
      "period": "/ Month",
      "priceFormatted": "₹7,999 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/5c3e1650e13c2f.webp",
        "/images/indore/44ff9543937cad.webp",
        "/images/indore/b864103e6f4e87.webp",
        "/images/indore/4d77f142e5e50e.webp",
        "/images/indore/004e96157215bf.webp",
        "/images/indore/dadf2e5702c587.webp"
      ]
    },
    // 181. Karyasthal - Bhawarkua
    {
      "id": 22,
      "name": "Karyasthal",
      "area": "Bhawarkua",
      "location": "Bhawarkua, Indore",
      "price": "₹7,000",
      "period": "/ Month",
      "priceFormatted": "₹7,000 / Month",
      "ctaText": "Get Quote",
      "images": [
        "/images/indore/0607f0b53bf5ba.webp",
        "/images/indore/6f048049164436.webp",
        "/images/indore/908eb6e5f3f12e.webp",
        "/images/indore/dcf7840a2dc023.webp",
        "/images/indore/ae7b3df8295679.webp",
        "/images/indore/744664cd83eec5.webp",
        "/images/indore/2110adca7eda14.webp",
        "/images/indore/df212028c99802.webp"
      ]
    }
  ]
};

// Suggested spaces shown at the bottom of a space's detail page
export const similarIndoreOfficeCards = [
  // 1. Nextcoworks - Vijay Nagar
  {
    "id": 1,
    "name": "Nextcoworks",
    "badge": "Premium Coworking",
    "rating": 4.8,
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹5,500",
    "period": "/ Month",
    "priceFormatted": "₹5,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/2bd8d02f447588.webp",
      "/images/indore/4032d188761674.webp",
      "/images/indore/80f3883b915695.webp",
      "/images/indore/45ccdadee588a3.webp",
      "/images/indore/54e0b3642febfb.webp",
      "/images/indore/c6c67f5864f63d.webp",
      "/images/indore/36cb81f23eb2d5.webp",
      "/images/indore/35a1fd08a4a66a.webp"
    ]
  },
  // 2. Incuspaze Apollo - Vijay Nagar
  {
    "id": 2,
    "name": "Incuspaze Apollo",
    "rating": 4.5,
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/991f817a2ada49.webp",
      "/images/indore/b0b3052f538a6d.webp",
      "/images/indore/0c619e2446ff24.webp",
      "/images/indore/efea8c3699a159.webp",
      "/images/indore/255b1ef3ecf270.webp",
      "/images/indore/d1a3b85a3b0c07.webp"
    ]
  },
  // 3. Incuspaze Princes Business Skyline - AB Road
  {
    "id": 3,
    "name": "Incuspaze Princes Business Skyline",
    "rating": 4.5,
    "area": "AB Road",
    "location": "AB Road, Indore",
    "price": "₹5,499",
    "period": "/ Month",
    "priceFormatted": "₹5,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/b07f8319cda89a.webp",
      "/images/indore/e8e162401deeed.webp",
      "/images/indore/6e42fa396c186b.webp",
      "/images/indore/03d39a35526df9.webp",
      "/images/indore/4a45a6ca146426.webp"
    ]
  },
  // 4. Incuspaze Brilliant Platina - Vijay Nagar
  {
    "id": 4,
    "name": "Incuspaze Brilliant Platina",
    "rating": 4.5,
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹6,499",
    "period": "/ Month",
    "priceFormatted": "₹6,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/461f32dffb8254.webp",
      "/images/indore/89970b24580d4e.webp",
      "/images/indore/9c5b5c53b5f798.webp",
      "/images/indore/42ef0c3f6e32fd.webp",
      "/images/indore/8e0ea2f9fda179.webp"
    ]
  },
  // 5. Incuspaze Metro Tower - AB Road
  {
    "id": 5,
    "name": "Incuspaze Metro Tower",
    "rating": 4.5,
    "area": "AB Road",
    "location": "AB Road, Indore",
    "price": "₹5,499",
    "period": "/ Month",
    "priceFormatted": "₹5,499 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/0139fcc20d6cf3.webp",
      "/images/indore/0a9aeb090fb97b.webp",
      "/images/indore/a069041d030e24.webp",
      "/images/indore/d950c45a8f7a42.webp",
      "/images/indore/1b829bc05c2c68.webp"
    ]
  },
  // 6. Adited Coworking 1.0 - AB Road
  {
    "id": 6,
    "name": "Adited Coworking 1.0",
    "area": "AB Road",
    "location": "AB Road, Indore",
    "price": "₹5,999",
    "period": "/ Month",
    "priceFormatted": "₹5,999 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/af7a3f1f8277b8.webp",
      "/images/indore/5f9bbdfa563386.webp",
      "/images/indore/7e382475016b2e.webp",
      "/images/indore/c02bc52d8f9d63.webp",
      "/images/indore/5dfbcce48912a9.webp"
    ]
  },
  // 7. Work Jar Coworking - Vijay Nagar
  {
    "id": 7,
    "name": "Work Jar Coworking",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/76cdda8de342ee.webp",
      "/images/indore/42938b0f1e5219.webp",
      "/images/indore/f9a099a2fdf71e.webp",
      "/images/indore/623ac5ddbbbbc0.webp",
      "/images/indore/705fbdd8018b45.webp"
    ]
  },
  // 8. Workvistar - Vijay Nagar
  {
    "id": 8,
    "name": "Workvistar",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹5,000",
    "period": "/ Month",
    "priceFormatted": "₹5,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/2e407ac89332e1.webp",
      "/images/indore/7d32e3e9cb8d39.webp",
      "/images/indore/7a292c6086652a.webp",
      "/images/indore/a3ebad08c0dd17.webp",
      "/images/indore/83579e582c3c71.webp"
    ]
  },
  // 9. YBox.Work - Vijay Nagar
  {
    "id": 9,
    "name": "YBox.Work",
    "area": "Vijay Nagar",
    "location": "Vijay Nagar, Indore",
    "price": "₹4,500",
    "period": "/ Month",
    "priceFormatted": "₹4,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/indore/804e9b74c00191.webp",
      "/images/indore/08da379a8c338a.webp",
      "/images/indore/67d09b745509e7.webp",
      "/images/indore/b9dd67eb4daef2.webp",
      "/images/indore/9cd0da2562ca8b.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - top grid (right under the area filter buttons).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const allIndoreOfficeCards = [
  ...indoreOfficeCards,
  ...moreIndoreOfficeCards,
  ...finalIndoreOfficeCards,
  ...featuredIndoreOfficeCards,
  ...pageTwoIndoreOfficeCards,
  ...pageTwoMoreIndoreOfficeCards,
  ...pageTwoFinalIndoreOfficeCards,
  ...pageTwoFeaturedIndoreOfficeCards,
  ...pageThreeIndoreOfficeCards,
  ...pageThreeMoreIndoreOfficeCards,
  ...pageThreeFinalIndoreOfficeCards,
  ...pageThreeFeaturedIndoreOfficeCards,
  ...pageFourIndoreOfficeCards,
  ...pageFourMoreIndoreOfficeCards,
  ...pageFourFinalIndoreOfficeCards,
  ...pageFourFeaturedIndoreOfficeCards,
  ...similarIndoreOfficeCards,
  ...Object.values(areaExtraOfficeCards).flat()
].filter((card, index, list) => list.findIndex((other) => other.id === card.id) === index);

/**
 * Find a Indore card from its URL slug (or numeric id). Returns the card or null.
 */
export const getIndoreOfficeCardById = (id) => findOfficeBySlug(allIndoreOfficeCards, id, "indore");
/**
 * Build the URL slug / path of a Indore card (e.g. "/name-area-indore").
 */
export const getIndoreOfficeSlug = (space) => officePath(allIndoreOfficeCards, space, "indore");

// ============================================================================
// "Explore Top Coworking Locations" tiles at the bottom of the page (area name, title, photo). Clicking a tile filters by that area.
// ============================================================================
export const topIndoreCoworkingLocations = [
  // 1. AB Road
  {
    "id": "loc-ab-road",
    "name": "AB Road",
    "title": "Coworking Space in AB Road",
    "image": "/images/indore/6e93e4087f6005.webp",
    "ctaText": "Explore Spaces"
  },
  // 2. LIC Colony
  {
    "id": "loc-lic-colony",
    "name": "LIC Colony",
    "title": "Coworking Space in LIC Colony",
    "image": "/images/indore/38773ad52f43a9.webp",
    "ctaText": "Explore Spaces"
  },
  // 3. Ratna Lok Colony
  {
    "id": "loc-ratna-lok-colony",
    "name": "Ratna Lok Colony",
    "title": "Coworking Space in Ratna Lok Colony",
    "image": "/images/indore/1263470f28eeb4.webp",
    "ctaText": "Explore Spaces"
  },
  // 4. Ravindra Nagar
  {
    "id": "loc-ravindra-nagar",
    "name": "Ravindra Nagar",
    "title": "Coworking Space in Ravindra Nagar",
    "image": "/images/indore/5d4e1c626cbe22.webp",
    "ctaText": "Explore Spaces"
  },
  // 5. South Tukoganj
  {
    "id": "loc-south-tukoganj",
    "name": "South Tukoganj",
    "title": "Coworking Space in South Tukoganj",
    "image": "/images/indore/9f5fc6a21dfb3e.webp",
    "ctaText": "Explore Spaces"
  },
  // 6. Vijay Nagar
  {
    "id": "loc-vijay-nagar",
    "name": "Vijay Nagar",
    "title": "Coworking Space in Vijay Nagar",
    "image": "/images/indore/2859600cfd360e.webp",
    "ctaText": "Explore Spaces"
  },
  // 7. M.G. Road
  {
    "id": "loc-m-g-road",
    "name": "M.G. Road",
    "title": "Coworking Space in M.G. Road",
    "image": "/images/indore/318c1ed15e5495.webp",
    "ctaText": "Explore Spaces"
  },
  // 8. Jawahar Marg
  {
    "id": "loc-jawahar-marg",
    "name": "Jawahar Marg",
    "title": "Coworking Space in Jawahar Marg",
    "image": "/images/indore/a3143c6b75f01b.webp",
    "ctaText": "Explore Spaces"
  },
  // 9. Bhawarkua
  {
    "id": "loc-bhawarkua",
    "name": "Bhawarkua",
    "title": "Coworking Space in Bhawarkua",
    "image": "/images/indore/0607f0b53bf5ba.webp",
    "ctaText": "Explore Spaces"
  },
  // 10. Mahalaxmi Nagar
  {
    "id": "loc-mahalaxmi-nagar",
    "name": "Mahalaxmi Nagar",
    "title": "Coworking Space in Mahalaxmi Nagar",
    "image": "/images/indore/6cb17f327060bb.webp",
    "ctaText": "Explore Spaces"
  },
  // 11. New Palasia
  {
    "id": "loc-new-palasia",
    "name": "New Palasia",
    "title": "Coworking Space in New Palasia",
    "image": "/images/indore/556b475984cf31.webp",
    "ctaText": "Explore Spaces"
  },
  // 12. Scheme 54
  {
    "id": "loc-scheme-54",
    "name": "Scheme 54",
    "title": "Coworking Space in Scheme 54",
    "image": "/images/indore/9ca65384dc8585.webp",
    "ctaText": "Explore Spaces"
  },
  // 13. Pipliyahana
  {
    "id": "loc-pipliyahana",
    "name": "Pipliyahana",
    "title": "Coworking Space in Pipliyahana",
    "image": "/images/indore/fa90fee3c13b38.webp",
    "ctaText": "Explore Spaces"
  }
];

// Default export: bundle of the main lists/helpers for modules that import the whole file.
export default {
  indoreNeighborhoods,
  indoreOfficeCards,
  paginationData,
  allIndoreOfficeCards,
  getIndoreOfficeCardById,
  topIndoreCoworkingLocations
};
