import { findOfficeBySlug, officePath } from "../../common/slug.js";
/**
 * Jaipur Coworking Spaces Matrix Layout Data & Neighborhood Filters
 * Sourced from verified active coworking listings in Jaipur (cofynd.com/coworking/jaipur).
 */

export const jaipurNeighborhoods = [
  "Vaishali Nagar",
  "Mansarovar",
  "Tonk Road",
  "Lalkothi",
  "Pratap Nagar",
  "Nirman Nagar",
  "Shyam Nagar"
];

// ============================================================================
// Page 1 cards - top grid (right under the area filter buttons).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const jaipurOfficeCards = [
  // 1. Prime Coworks - Tonk Road
  {
    id: 1,
    name: "Prime Coworks",
    badge: null,
    rating: null,
    area: "Tonk Road",
    location: "Tonk Road, Jaipur",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/2b63fd31778b43.webp",
      "/images/jaipur/abfb9e7a5f3e5f.webp",
      "/images/jaipur/a8c715efe32e24.webp",
      "/images/jaipur/e5d86c14dd450d.webp",
      "/images/jaipur/f54cfd640f5a5c.webp",
      "/images/jaipur/6d5f2b5c1e9a8c.webp"
    ]
  },
  // 2. Connekt Coworking Signature Elite - Tonk Road
  {
    id: 2,
    name: "Connekt Coworking Signature Elite",
    badge: null,
    rating: null,
    area: "Tonk Road",
    location: "Tonk Road, Jaipur",
    price: "₹749",
    period: "/ Month",
    priceFormatted: "₹749 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/2bbe72c30de31a.webp",
      "/images/jaipur/dbfcdca4efaac5.webp",
      "/images/jaipur/62138f499bb044.webp",
      "/images/jaipur/0162faf0c6a0db.webp",
      "/images/jaipur/185dacdaafc774.webp",
      "/images/jaipur/7a63de9b164aec.webp"
    ]
  },
  // 3. White Collar Coworks - Nirman Nagar
  {
    id: 3,
    name: "White Collar Coworks",
    badge: null,
    rating: null,
    area: "Nirman Nagar",
    location: "Nirman Nagar, Jaipur",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/b40a5bef1029ba.webp",
      "/images/jaipur/88f190c08bf687.webp",
      "/images/jaipur/54251a49f128cd.webp",
      "/images/jaipur/842a4f6c52a0a7.webp",
      "/images/jaipur/b6c702e2dc510d.webp",
      "/images/jaipur/8c4f28ac103ba4.webp"
    ]
  },
  // 4. Kowork Space - Vaishali Nagar
  {
    id: 4,
    name: "Kowork Space",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/2c5cb8a7b92791.webp",
      "/images/jaipur/d91e40ab045e10.webp",
      "/images/jaipur/c57ba4285d45a2.webp",
      "/images/jaipur/77214267c22bd5.webp",
      "/images/jaipur/915b921be2067d.webp",
      "/images/jaipur/ae3c022da14aa6.webp"
    ]
  },
  // 5. RAW Coworking and Office Space - Mansarovar
  {
    id: 5,
    name: "RAW Coworking and Office Space",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/a5d83a56170884.webp",
      "/images/jaipur/6d51b6f504381f.webp",
      "/images/jaipur/841c9860c9537a.webp",
      "/images/jaipur/180f2c961b949e.webp",
      "/images/jaipur/e0ea0e2e5f71d2.webp",
      "/images/jaipur/ca2f0e85a7d6bb.webp"
    ]
  },
  // 6. Wish Cowork Elite - Civil Lines
  {
    id: 6,
    name: "Wish Cowork Elite",
    badge: null,
    rating: null,
    area: "Civil Lines",
    location: "Civil Lines, Jaipur",
    price: "₹6,999",
    period: "/ Month",
    priceFormatted: "₹6,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/f19a28894be566.webp",
      "/images/jaipur/a799ce9b22c88f.webp",
      "/images/jaipur/5710dcf9d707be.webp",
      "/images/jaipur/e36208d33e9be7.webp",
      "/images/jaipur/7bfbdded9d7fed.webp",
      "/images/jaipur/21bd98eab9dd37.webp"
    ]
  },
  // 7. Cowork Iksana - MI Road
  {
    id: 7,
    name: "Cowork Iksana",
    badge: null,
    rating: null,
    area: "MI Road",
    location: "MI Road, Jaipur",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/d4b7df7a9efe5a.webp",
      "/images/jaipur/7d64b093af2499.webp",
      "/images/jaipur/77ab517e59f80d.webp",
      "/images/jaipur/1820a826277765.webp"
    ]
  },
  // 8. Creware - Mansarovar
  {
    id: 8,
    name: "Creware",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/ac93fb3ed88d5a.webp",
      "/images/jaipur/54893ae415353b.webp",
      "/images/jaipur/f19108bc33a31a.webp",
      "/images/jaipur/09222fe0bb11b1.webp",
      "/images/jaipur/948129a9920f45.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const moreJaipurOfficeCards = [
  // 1. Office Culture - Mansarovar
  {
    id: 9,
    name: "Office Culture",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/95604f8a7cf0ba.webp",
      "/images/jaipur/ce52d84fa990e9.webp",
      "/images/jaipur/fed8482a280cb5.webp",
      "/images/jaipur/bf7766cde72037.webp",
      "/images/jaipur/26918b60205ce6.webp",
      "/images/jaipur/bbf6ce12152cf1.webp"
    ]
  },
  // 2. Best Desk Cove - Lalkothi
  {
    id: 10,
    name: "Best Desk Cove",
    badge: null,
    rating: null,
    area: "Lalkothi",
    location: "Lalkothi, Jaipur",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/a7534981dbc61f.webp",
      "/images/jaipur/e3112d450f1f58.webp",
      "/images/jaipur/4ac33a5f820fe3.webp",
      "/images/jaipur/52f9e2ff4a405c.webp",
      "/images/jaipur/c6b16c4ad00481.webp",
      "/images/jaipur/a895a929b7f2ea.webp"
    ]
  },
  // 3. Wish CoWork - Nirman Nagar
  {
    id: 11,
    name: "Wish CoWork",
    badge: null,
    rating: null,
    area: "Nirman Nagar",
    location: "Nirman Nagar, Jaipur",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/f3411afe23eca7.webp",
      "/images/jaipur/2c437af36cbbe8.webp",
      "/images/jaipur/459e467c5a835f.webp",
      "/images/jaipur/1fd2a0ad5a0e9f.webp",
      "/images/jaipur/52a389da3042ba.webp"
    ]
  },
  // 4. 225 West - Ajmer Road
  {
    id: 12,
    name: "225 West",
    badge: null,
    rating: null,
    area: "Ajmer Road",
    location: "Ajmer Road, Jaipur",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/22754a4b2e0a79.webp",
      "/images/jaipur/b396583e525653.webp",
      "/images/jaipur/c7cf2145a43a2f.webp",
      "/images/jaipur/9572b81e95f326.webp",
      "/images/jaipur/45fedc993162b5.webp",
      "/images/jaipur/76f38daa318eda.webp"
    ]
  },
  // 5. Wnikle Coworks - Jaipur
  {
    id: 13,
    name: "Wnikle Coworks",
    badge: null,
    rating: null,
    area: "Jaipur",
    location: "Jaipur, Jaipur",
    price: "₹2,500",
    period: "/ Month",
    priceFormatted: "₹2,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/50343cdbed784f.webp",
      "/images/jaipur/9ff60406d189f4.webp",
      "/images/jaipur/87a4d4333d22a4.webp",
      "/images/jaipur/e1348d8aa88b58.webp",
      "/images/jaipur/171a45656125ff.webp",
      "/images/jaipur/dfe8c81b571622.webp"
    ]
  },
  // 6. Dafftar Coworking - Shastri Nagar
  {
    id: 14,
    name: "Dafftar Coworking",
    badge: null,
    rating: null,
    area: "Shastri Nagar",
    location: "Shastri Nagar, Jaipur",
    price: "₹749",
    period: "/ Month",
    priceFormatted: "₹749 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/462ae3abaefd8a.webp",
      "/images/jaipur/c885e8cc1672fa.webp",
      "/images/jaipur/ae994b6d1e5725.webp",
      "/images/jaipur/090984ecca7579.webp",
      "/images/jaipur/044a025a16ab4e.webp"
    ]
  },
  // 7. Jagatpura Co-working - Jagatpura
  {
    id: 15,
    name: "Jagatpura Co-working",
    badge: null,
    rating: null,
    area: "Jagatpura",
    location: "Jagatpura, Jaipur",
    price: "₹4,000",
    period: "/ Month",
    priceFormatted: "₹4,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/b2065729f435ad.webp",
      "/images/jaipur/e05b0190ee79b1.webp",
      "/images/jaipur/276e4ce1f40a4f.webp",
      "/images/jaipur/2bed62fce3ad52.webp"
    ]
  },
  // 8. The Social Stays (formerly ArtBuzz) - Civil Lines
  {
    id: 16,
    name: "The Social Stays (formerly ArtBuzz)",
    badge: null,
    rating: null,
    area: "Civil Lines",
    location: "Civil Lines, Jaipur",
    price: "₹5,500",
    period: "/ Month",
    priceFormatted: "₹5,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/10e2d6f45a61a7.webp",
      "/images/jaipur/86860140c89cbb.webp",
      "/images/jaipur/7f795659971faa.webp",
      "/images/jaipur/c657ffb01feb8d.webp",
      "/images/jaipur/643e6e83a7275f.webp",
      "/images/jaipur/58b32bcfaee93e.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const finalJaipurOfficeCards = [
  // 1. ACS One Co-work - Vaishali Nagar
  {
    id: 17,
    name: "ACS One Co-work",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/b25726c67f88be.webp",
      "/images/jaipur/7b7a2309751295.webp",
      "/images/jaipur/ca29ce6bcb45fa.webp",
      "/images/jaipur/8cedf38cee03a9.webp",
      "/images/jaipur/b6039b0be9fc09.webp",
      "/images/jaipur/4222f5c9b3f41f.webp"
    ]
  },
  // 2. Dafftar - Shyam Nagar
  {
    id: 18,
    name: "Dafftar",
    badge: null,
    rating: null,
    area: "Shyam Nagar",
    location: "Shyam Nagar, Jaipur",
    price: "₹749",
    period: "/ Month",
    priceFormatted: "₹749 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/497f4ac31fc2ca.webp",
      "/images/jaipur/ccee9497b70be1.webp",
      "/images/jaipur/ac93f4d6039756.webp",
      "/images/jaipur/d4eeef4f886893.webp",
      "/images/jaipur/a70e64a0b5fd31.webp"
    ]
  },
  // 3. Navoarche - Vaishali Nagar
  {
    id: 19,
    name: "Navoarche",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹2,500",
    period: "/ Month",
    priceFormatted: "₹2,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/206edfeb1d2b86.webp",
      "/images/jaipur/df53eaa5741459.webp",
      "/images/jaipur/275eb5574fa384.webp",
      "/images/jaipur/839052c756bcc1.webp",
      "/images/jaipur/4543d25e1cbb8c.webp"
    ]
  },
  // 4. Collabo Corner - Malviya Nagar
  {
    id: 20,
    name: "Collabo Corner",
    badge: null,
    rating: null,
    area: "Malviya Nagar",
    location: "Malviya Nagar, Jaipur",
    price: "₹3,279",
    period: "/ Month",
    priceFormatted: "₹3,279 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/13ad22900de151.webp",
      "/images/jaipur/ea98596a901c51.webp",
      "/images/jaipur/db095d881936fe.webp",
      "/images/jaipur/a7387ea489c272.webp",
      "/images/jaipur/66ce63d4467000.webp",
      "/images/jaipur/abeb66e15358d6.webp"
    ]
  },
  // 5. Launchpad - Nirman Nagar
  {
    id: 21,
    name: "Launchpad",
    badge: null,
    rating: null,
    area: "Nirman Nagar",
    location: "Nirman Nagar, Jaipur",
    price: "₹4,000",
    period: "/ Month",
    priceFormatted: "₹4,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/60e0a19d7e0ccb.webp",
      "/images/jaipur/224e307a049776.webp",
      "/images/jaipur/567816d720c657.webp",
      "/images/jaipur/97e0c0b44ddeb1.webp",
      "/images/jaipur/98666177bc455a.webp",
      "/images/jaipur/3196f51737f0bd.webp"
    ]
  },
  // 6. WaveX Cowork - Tonk Road
  {
    id: 22,
    name: "WaveX Cowork",
    badge: null,
    rating: null,
    area: "Tonk Road",
    location: "Tonk Road, Jaipur",
    price: "₹1,669",
    period: "/ Month",
    priceFormatted: "₹1,669 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/57e338794ee5e4.webp",
      "/images/jaipur/8dbc260c95b526.webp",
      "/images/jaipur/625a5cca88560b.webp",
      "/images/jaipur/6b1b0e05cd6c2a.webp",
      "/images/jaipur/67d594c75ad381.webp"
    ]
  },
  // 7. Hey Writers Coworking - Mansarovar
  {
    id: 23,
    name: "Hey Writers Coworking",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹4,500",
    period: "/ Month",
    priceFormatted: "₹4,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/94db628e77f689.webp",
      "/images/jaipur/bdcc58b719a5a8.webp",
      "/images/jaipur/c146156c529369.webp",
      "/images/jaipur/92a70746a00360.webp"
    ]
  },
  // 8. Pink hive - Malviya Nagar
  {
    id: 24,
    name: "Pink hive",
    badge: null,
    rating: null,
    area: "Malviya Nagar",
    location: "Malviya Nagar, Jaipur",
    price: "₹1,669",
    period: "/ Month",
    priceFormatted: "₹1,669 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/3ea9b2bf8f13cd.webp",
      "/images/jaipur/fd6990a019bbc3.webp",
      "/images/jaipur/d5e5536a05acd5.webp",
      "/images/jaipur/c33714e230f0da.webp",
      "/images/jaipur/9b38b035264460.webp",
      "/images/jaipur/f5aa89f181aff9.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const featuredJaipurOfficeCards = [
  // 1. Red Fox Hotel - Lalkothi
  {
    id: 25,
    name: "Red Fox Hotel",
    badge: null,
    rating: null,
    area: "Lalkothi",
    location: "Lalkothi, Jaipur",
    price: "₹17,500",
    period: "/ Month",
    priceFormatted: "₹17,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/1641b720b4611c.webp",
      "/images/jaipur/b601a7bafde50f.webp",
      "/images/jaipur/b4d999bf34b46c.webp",
      "/images/jaipur/3b407ebee173b3.webp",
      "/images/jaipur/e98ad35ead657b.webp",
      "/images/jaipur/1fed3904377683.webp"
    ]
  },
  // 2. Taapu Cafe & Cowork - Gyan Path
  {
    id: 26,
    name: "Taapu Cafe & Cowork",
    badge: null,
    rating: null,
    area: "Gyan Path",
    location: "Gyan Path, Jaipur",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/8fd96eb7bac8e9.webp",
      "/images/jaipur/056e057b1d63db.webp",
      "/images/jaipur/bad264c38a5c1c.webp",
      "/images/jaipur/27b381c3647dbc.webp",
      "/images/jaipur/97e42246b61726.webp"
    ]
  },
  // 3. Urban Excubator - Tonk Road
  {
    id: 27,
    name: "Urban Excubator",
    badge: null,
    rating: null,
    area: "Tonk Road",
    location: "Tonk Road, Jaipur",
    price: "₹6,999",
    period: "/ Month",
    priceFormatted: "₹6,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/00fa9e68b4c7e2.webp",
      "/images/jaipur/f4307e3eef4b83.webp",
      "/images/jaipur/ced2e04e07ce09.webp",
      "/images/jaipur/d2de1411234e0e.webp",
      "/images/jaipur/1c6939696d1398.webp",
      "/images/jaipur/3b6460452e285f.webp"
    ]
  },
  // 4. Invocob Enterprise - Tagore Nagar
  {
    id: 28,
    name: "Invocob Enterprise",
    badge: null,
    rating: null,
    area: "Tagore Nagar",
    location: "Tagore Nagar, Jaipur",
    price: "₹3,999",
    period: "/ Month",
    priceFormatted: "₹3,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/e1a7ea196676bd.webp",
      "/images/jaipur/bca626b294b97e.webp",
      "/images/jaipur/23afa4e90554a8.webp",
      "/images/jaipur/6e60a4f7ad863d.webp",
      "/images/jaipur/b7f8573b1f7dbf.webp",
      "/images/jaipur/fa4353fed94569.webp"
    ]
  },
  // 5. WurkZone - Vaishali Nagar
  {
    id: 29,
    name: "WurkZone",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹4,750",
    period: "/ Month",
    priceFormatted: "₹4,750 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/7608bfcb28e28f.webp",
      "/images/jaipur/a6f230bc2706ab.webp",
      "/images/jaipur/cc46b75f67ed13.webp",
      "/images/jaipur/f1ab5835a429af.webp",
      "/images/jaipur/a03e13ce71e1a2.webp",
      "/images/jaipur/d837ea3f7c558a.webp"
    ]
  },
  // 6. AARNA COWORKING - Lalkothi
  {
    id: 30,
    name: "AARNA COWORKING",
    badge: null,
    rating: null,
    area: "Lalkothi",
    location: "Lalkothi, Jaipur",
    price: "₹1,499",
    period: "/ Month",
    priceFormatted: "₹1,499 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/0daa57322ab0e1.webp",
      "/images/jaipur/f517b878867626.webp",
      "/images/jaipur/041391d424482c.webp",
      "/images/jaipur/3aa22eeaab27e1.webp",
      "/images/jaipur/12863ffbe55c81.webp",
      "/images/jaipur/11209d1fcf7593.webp"
    ]
  },
  // 7. Silo Coworking - Vaishali Nagar
  {
    id: 31,
    name: "Silo Coworking",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹3,500",
    period: "/ Month",
    priceFormatted: "₹3,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/5aec1933c6c170.webp",
      "/images/jaipur/f5182690d340cf.webp",
      "/images/jaipur/93aec2e90a3b9b.webp",
      "/images/jaipur/03f395c7d79bdd.webp"
    ]
  },
  // 8. 39worklabs - Lalkothi
  {
    id: 32,
    name: "39worklabs",
    badge: null,
    rating: null,
    area: "Lalkothi",
    location: "Lalkothi, Jaipur",
    price: "₹6,500",
    period: "/ Month",
    priceFormatted: "₹6,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/9b63c2e7501cad.webp",
      "/images/jaipur/ea37630dc35afe.webp",
      "/images/jaipur/b688c4e3e569f9.webp",
      "/images/jaipur/3dd3810ee35fdc.webp",
      "/images/jaipur/0aff365d9e8f87.webp",
      "/images/jaipur/0133a3a8293cc9.webp"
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
export const jaipurAreas = jaipurNeighborhoods;
export const jaipurSpaces = jaipurOfficeCards;
export const areas = jaipurNeighborhoods;
export const spaces = jaipurOfficeCards;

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
export const pageTwoJaipurOfficeCards = [
  // 1. PhoebusIn - Mansarovar
  {
    id: 33,
    name: "PhoebusIn",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹749",
    period: "/ Month",
    priceFormatted: "₹749 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/148912541a2a64.webp",
      "/images/jaipur/57ab36ae500899.webp",
      "/images/jaipur/1fff0622816fff.webp",
      "/images/jaipur/facc3416263f03.webp",
      "/images/jaipur/5ed42a7127c6a2.webp"
    ]
  },
  // 2. Qbicle - Nirman Nagar
  {
    id: 34,
    name: "Qbicle",
    badge: null,
    rating: null,
    area: "Nirman Nagar",
    location: "Nirman Nagar, Jaipur",
    price: "₹3,999",
    period: "/ Month",
    priceFormatted: "₹3,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/da484ce4f8a78d.webp",
      "/images/jaipur/a3df73d7579525.webp",
      "/images/jaipur/8ab599c2ef0f2d.webp",
      "/images/jaipur/9d351ec6dd1016.webp",
      "/images/jaipur/f60998c43eee78.webp"
    ]
  },
  // 3. Professional Co-Working - Pratap Nagar
  {
    id: 35,
    name: "Professional Co-Working",
    badge: null,
    rating: null,
    area: "Pratap Nagar",
    location: "Pratap Nagar, Jaipur",
    price: "₹4,000",
    period: "/ Month",
    priceFormatted: "₹4,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/77aa8f9a9151f4.webp",
      "/images/jaipur/80b79af7add32c.webp",
      "/images/jaipur/e5089100fea2db.webp",
      "/images/jaipur/fb6a67a0bbdaeb.webp",
      "/images/jaipur/ee29afc9026b9a.webp"
    ]
  },
  // 4. vera - Tonk Road
  {
    id: 36,
    name: "vera",
    badge: null,
    rating: null,
    area: "Tonk Road",
    location: "Tonk Road, Jaipur",
    price: "₹5,100",
    period: "/ Month",
    priceFormatted: "₹5,100 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/8f2afda8d90892.webp",
      "/images/jaipur/35fa60dce034a5.webp",
      "/images/jaipur/d25aafc288a49e.webp",
      "/images/jaipur/50067b1e4f6b4b.webp",
      "/images/jaipur/60fc7f1176f771.webp",
      "/images/jaipur/b768bea6fef1ed.webp"
    ]
  },
  // 5. HackaHolic Co-Work - Mansarovar
  {
    id: 37,
    name: "HackaHolic Co-Work",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹3,000",
    period: "/ Month",
    priceFormatted: "₹3,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/da787bbd657e9d.webp",
      "/images/jaipur/ed109d33182ea1.webp",
      "/images/jaipur/3089f9f1f93b2f.webp",
      "/images/jaipur/791c854ece1702.webp",
      "/images/jaipur/d3370dc1c8951e.webp",
      "/images/jaipur/080195fd5308c3.webp"
    ]
  },
  // 6. RAW Coworking and Office Space - Vaishali Nagar
  {
    id: 38,
    name: "RAW Coworking and Office Space",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/f9373200fda0ae.webp",
      "/images/jaipur/879188cf13b582.webp",
      "/images/jaipur/1b09b1ab69a4df.webp",
      "/images/jaipur/1b17bbeb18ed7e.webp",
      "/images/jaipur/7dadd72d0b531e.webp",
      "/images/jaipur/2e4efcb2cc2cfe.webp"
    ]
  },
  // 7. Shree Ram Enterprise - Gandhi Path
  {
    id: 39,
    name: "Shree Ram Enterprise",
    badge: null,
    rating: null,
    area: "Gandhi Path",
    location: "Gandhi Path, Jaipur",
    price: "₹2,000",
    period: "/ Month",
    priceFormatted: "₹2,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/e2d385fc4d7ec8.webp",
      "/images/jaipur/bddb697fc35b51.webp",
      "/images/jaipur/a1e2d9eeaa03f8.webp",
      "/images/jaipur/1affcc3977ce97.webp",
      "/images/jaipur/76a14503ac3ed5.webp",
      "/images/jaipur/86e3163bf5f08b.webp"
    ]
  },
  // 8. Finesse - Malviya Nagar
  {
    id: 40,
    name: "Finesse",
    badge: null,
    rating: null,
    area: "Malviya Nagar",
    location: "Malviya Nagar, Jaipur",
    price: "₹7,000",
    period: "/ Month",
    priceFormatted: "₹7,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/314bb7696524d2.webp",
      "/images/jaipur/02702e5e998db3.webp",
      "/images/jaipur/48075709116e31.webp",
      "/images/jaipur/ac12e66fccb67e.webp",
      "/images/jaipur/e2aa0ea0ee82ed.webp",
      "/images/jaipur/735621cecb8b89.webp"
    ]
  }
];

// ============================================================================
// Page 2 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoMoreJaipurOfficeCards = [
  // 1. Workhauz Co-Working Space - Malviya Nagar
  {
    id: 41,
    name: "Workhauz Co-Working Space",
    badge: null,
    rating: null,
    area: "Malviya Nagar",
    location: "Malviya Nagar, Jaipur",
    price: "₹2,499",
    period: "/ Month",
    priceFormatted: "₹2,499 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/14895a9c27c007.webp",
      "/images/jaipur/3e0d952a8da9e8.webp",
      "/images/jaipur/2edb2d4c9fd8e6.webp",
      "/images/jaipur/22f1d092e168a0.webp",
      "/images/jaipur/ee4537d4580b85.webp",
      "/images/jaipur/e28efb7c17d9bf.webp"
    ]
  },
  // 2. Praavi Co Work Spaces - Jagatpura
  {
    id: 42,
    name: "Praavi Co Work Spaces",
    badge: null,
    rating: null,
    area: "Jagatpura",
    location: "Jagatpura, Jaipur",
    price: "₹7,499",
    period: "/ Month",
    priceFormatted: "₹7,499 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/ef41453e9c04a8.webp",
      "/images/jaipur/16f0bbc507db43.webp",
      "/images/jaipur/f29b1c616ed7b5.webp",
      "/images/jaipur/2d483aceb58415.webp",
      "/images/jaipur/0f49c2d7a3ea94.webp",
      "/images/jaipur/3720ec837a9b21.webp"
    ]
  },
  // 3. WorkSpace Coworking - Vaishali Nagar
  {
    id: 43,
    name: "WorkSpace Coworking",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹2,819",
    period: "/ Month",
    priceFormatted: "₹2,819 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/abc654232f15c4.webp",
      "/images/jaipur/7824d08974b012.webp",
      "/images/jaipur/b635fd252fb700.webp",
      "/images/jaipur/80a6a2fe680de6.webp",
      "/images/jaipur/ed0ad0e873a9c8.webp",
      "/images/jaipur/d96213f53a8b2b.webp"
    ]
  },
  // 4. Sigma Cowork - Jhotwara
  {
    id: 44,
    name: "Sigma Cowork",
    badge: null,
    rating: null,
    area: "Jhotwara",
    location: "Jhotwara, Jaipur",
    price: "₹2,900",
    period: "/ Month",
    priceFormatted: "₹2,900 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/bda6ffcffe82bb.webp",
      "/images/jaipur/918f75f740fa22.webp",
      "/images/jaipur/2545803f426603.webp",
      "/images/jaipur/5302ec39d2f897.webp",
      "/images/jaipur/e34a1ac1185631.webp",
      "/images/jaipur/dbfa284f8ff4bf.webp"
    ]
  },
  // 5. MDM Fire Services - Vaishali Nagar
  {
    id: 45,
    name: "MDM Fire Services",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹40,000",
    period: "/ Month",
    priceFormatted: "₹40,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/67ae5f23127d78.webp",
      "/images/jaipur/87b93f838c8903.webp",
      "/images/jaipur/c14311fc29fdc2.webp",
      "/images/jaipur/d6d41d0ede15c8.webp"
    ]
  },
  // 6. 7P WorkSpaces - Malviya Nagar
  {
    id: 46,
    name: "7P WorkSpaces",
    badge: null,
    rating: null,
    area: "Malviya Nagar",
    location: "Malviya Nagar, Jaipur",
    price: "₹6,499",
    period: "/ Month",
    priceFormatted: "₹6,499 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/0b52a9b2c9ed5b.webp",
      "/images/jaipur/632e3989b5ec62.webp",
      "/images/jaipur/67266fda5f228b.webp",
      "/images/jaipur/70e2d80f3feb31.webp",
      "/images/jaipur/af32991411808d.webp",
      "/images/jaipur/8a46474de6504f.webp"
    ]
  },
  // 7. Workhauz Co-Working - C-Scheme
  {
    id: 47,
    name: "Workhauz Co-Working",
    badge: null,
    rating: null,
    area: "C-Scheme",
    location: "C-Scheme, Jaipur",
    price: "₹2,499",
    period: "/ Month",
    priceFormatted: "₹2,499 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/b4fefbc1e010fd.webp",
      "/images/jaipur/7ba1ccbcb0824a.webp",
      "/images/jaipur/91c3e675186fee.webp",
      "/images/jaipur/f7076967a9d1db.webp",
      "/images/jaipur/644625bf21885a.webp",
      "/images/jaipur/f39e36d3251822.webp"
    ]
  },
  // 8. Vara Coworking - Malviya Nagar
  {
    id: 48,
    name: "Vara Coworking",
    badge: null,
    rating: null,
    area: "Malviya Nagar",
    location: "Malviya Nagar, Jaipur",
    price: "₹8,000",
    period: "/ Month",
    priceFormatted: "₹8,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/949ec4988a011c.webp",
      "/images/jaipur/8f23657d6d1364.webp",
      "/images/jaipur/c30733a58cc76e.webp",
      "/images/jaipur/84c23a34ea72fc.webp",
      "/images/jaipur/5afec4281d15e0.webp",
      "/images/jaipur/49223ebc645e4e.webp"
    ]
  }
];

// ============================================================================
// Page 2 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoFinalJaipurOfficeCards = [
  // 1. VPM Coworking - Mansarovar
  {
    id: 49,
    name: "VPM Coworking",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹3,499",
    period: "/ Month",
    priceFormatted: "₹3,499 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/eea3f61602d0ca.webp",
      "/images/jaipur/ea4a9a46661027.webp",
      "/images/jaipur/95d0a8606ce32c.webp",
      "/images/jaipur/e12e8d2ee908c7.webp",
      "/images/jaipur/e09427f7d13e20.webp",
      "/images/jaipur/43afdee0885ab6.webp"
    ]
  },
  // 2. Invocob 2.0 Coworking - Triveni Nagar
  {
    id: 50,
    name: "Invocob 2.0 Coworking",
    badge: null,
    rating: null,
    area: "Triveni Nagar",
    location: "Triveni Nagar, Jaipur",
    price: "₹3,000",
    period: "/ Month",
    priceFormatted: "₹3,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/3a85edf0699468.webp",
      "/images/jaipur/c812db2772c64d.webp",
      "/images/jaipur/901f2c50151f88.webp",
      "/images/jaipur/10fc5f95331654.webp"
    ]
  },
  // 3. Cubicle Crushers - Raja Park
  {
    id: 51,
    name: "Cubicle Crushers",
    badge: null,
    rating: null,
    area: "Raja Park",
    location: "Raja Park, Jaipur",
    price: "₹4,500",
    period: "/ Month",
    priceFormatted: "₹4,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/9a10cbf76db66e.webp",
      "/images/jaipur/70c561bacabf92.webp",
      "/images/jaipur/ff8fd65334a695.webp",
      "/images/jaipur/c85af953dcbdac.webp",
      "/images/jaipur/85520d68dc162d.webp"
    ]
  },
  // 4. ShareSpace - Vaishali Nagar
  {
    id: 52,
    name: "ShareSpace",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹5,999",
    period: "/ Month",
    priceFormatted: "₹5,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/e62a0e94912528.webp",
      "/images/jaipur/39ee9d994f2c14.webp",
      "/images/jaipur/09f387a80bbe8b.webp",
      "/images/jaipur/69729b07ff9cbc.webp"
    ]
  },
  // 5. Cowocoli - Tonk Road
  {
    id: 53,
    name: "Cowocoli",
    badge: null,
    rating: null,
    area: "Tonk Road",
    location: "Tonk Road, Jaipur",
    price: "₹6,999",
    period: "/ Month",
    priceFormatted: "₹6,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/cf6d6bbd7fe9b2.webp",
      "/images/jaipur/4b4a15d5caf3fa.webp",
      "/images/jaipur/f54fa073edd247.webp",
      "/images/jaipur/2c9f17127bac9d.webp",
      "/images/jaipur/e7d2ebd41f5a05.webp"
    ]
  },
  // 6. Mr Cowork - Mansarovar
  {
    id: 54,
    name: "Mr Cowork",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹7,999",
    period: "/ Month",
    priceFormatted: "₹7,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/9195c789f181e3.webp",
      "/images/jaipur/3f2dbbe808beb4.webp",
      "/images/jaipur/69c77f1039ea53.webp",
      "/images/jaipur/e481e0e9956e51.webp",
      "/images/jaipur/0f8144686d7876.webp"
    ]
  },
  // 7. Workhauz - Malviya Nagar
  {
    id: 55,
    name: "Workhauz",
    badge: null,
    rating: null,
    area: "Malviya Nagar",
    location: "Malviya Nagar, Jaipur",
    price: "₹2,499",
    period: "/ Month",
    priceFormatted: "₹2,499 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/fc44982ce30e2f.webp",
      "/images/jaipur/6da4954c885113.webp",
      "/images/jaipur/7d323e5f7425f0.webp",
      "/images/jaipur/d33a215e75bd5a.webp",
      "/images/jaipur/569bb2c2614508.webp"
    ]
  },
  // 8. B Coworking space - DCM
  {
    id: 56,
    name: "B Coworking space",
    badge: null,
    rating: null,
    area: "DCM",
    location: "DCM, Jaipur",
    price: "₹7,000",
    period: "/ Month",
    priceFormatted: "₹7,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/1a1fe9eec7d0dd.webp",
      "/images/jaipur/f37ae95179314f.webp",
      "/images/jaipur/100763177f3f08.webp",
      "/images/jaipur/83c89affc8762f.webp",
      "/images/jaipur/31b70b2bcf7f73.webp"
    ]
  }
];

// ============================================================================
// Page 2 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoFeaturedJaipurOfficeCards = [
  // 1. Creware Coworks - Mansarovar
  {
    id: 57,
    name: "Creware Coworks",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹5,999",
    period: "/ Month",
    priceFormatted: "₹5,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/539552c3b24a5e.webp",
      "/images/jaipur/de6edf5db13eb0.webp",
      "/images/jaipur/b6187d1047437e.webp",
      "/images/jaipur/ffc6508bb4cfc0.webp",
      "/images/jaipur/6fc8f52ebf13c2.webp",
      "/images/jaipur/109af3af24189e.webp"
    ]
  },
  // 2. The coworker - Vaishali Nagar
  {
    id: 58,
    name: "The coworker",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/6311076f61fab8.webp",
      "/images/jaipur/6ddc75233501a3.webp",
      "/images/jaipur/02f114e5697850.webp",
      "/images/jaipur/ae4efa1b7b7e42.webp",
      "/images/jaipur/d34edbb45e2a17.webp"
    ]
  },
  // 3. Plot No 60 - Bani Park
  {
    id: 59,
    name: "Plot No 60",
    badge: null,
    rating: null,
    area: "Bani Park",
    location: "Bani Park, Jaipur",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/4a16abf2e35435.webp",
      "/images/jaipur/67e42d6079bee3.webp",
      "/images/jaipur/3c272694c281f6.webp",
      "/images/jaipur/b42f0917a36767.webp",
      "/images/jaipur/489b31497320a4.webp"
    ]
  },
  // 4. Smartworks - Mansarovar
  {
    id: 60,
    name: "Smartworks",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹9,000",
    period: "/ Month",
    priceFormatted: "₹9,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/d19a0d97b3a035.webp",
      "/images/jaipur/b7d573ba28e28f.webp",
      "/images/jaipur/8367cc60fbd893.webp",
      "/images/jaipur/43f752ae7829e7.webp",
      "/images/jaipur/ea00cc7f3bf6b0.webp"
    ]
  },
  // 5. Suits Workspace - C-Scheme
  {
    id: 61,
    name: "Suits Workspace",
    badge: null,
    rating: null,
    area: "C-Scheme",
    location: "C-Scheme, Jaipur",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/e543616cdaa975.webp",
      "/images/jaipur/dd501e9faa1a20.webp",
      "/images/jaipur/29b5cfc55ff6d2.webp",
      "/images/jaipur/aef8099f88ec5c.webp",
      "/images/jaipur/b8438d8e162bac.webp",
      "/images/jaipur/a1e5da51b43b0c.webp"
    ]
  },
  // 6. 23rd Avenue - Tonk Road
  {
    id: 62,
    name: "23rd Avenue",
    badge: null,
    rating: null,
    area: "Tonk Road",
    location: "Tonk Road, Jaipur",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/b62aaa5c384a1a.webp",
      "/images/jaipur/c556ccaacfe270.webp",
      "/images/jaipur/9a21a3bbdd41db.webp",
      "/images/jaipur/829bce58f8b77a.webp",
      "/images/jaipur/cc0e01486f99bb.webp"
    ]
  },
  // 7. Bloom Co-work - Vaishali Nagar
  {
    id: 63,
    name: "Bloom Co-work",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹4,999",
    period: "/ Month",
    priceFormatted: "₹4,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/9a63309bc9be4b.webp",
      "/images/jaipur/709b401924d465.webp",
      "/images/jaipur/0c3af0ead013ac.webp",
      "/images/jaipur/1e3ba34fbb55b2.webp",
      "/images/jaipur/c2a86df0b44028.webp",
      "/images/jaipur/ab73310102b961.webp"
    ]
  },
  // 8. The Hustle Deck - Vaishali Nagar
  {
    id: 64,
    name: "The Hustle Deck",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹6,999",
    period: "/ Month",
    priceFormatted: "₹6,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/6410dfec16eb3c.webp",
      "/images/jaipur/02d1dece3be3d9.webp",
      "/images/jaipur/33a5ee38f28afc.webp",
      "/images/jaipur/d5c45558770382.webp",
      "/images/jaipur/055b203cff43cb.webp",
      "/images/jaipur/2c44a8464e1c2e.webp"
    ]
  }
];

// ============================================================================
// Page 3 cards - top grid (right under the area filter buttons).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeJaipurOfficeCards = [
  // 1. Coworking Town - Mansarovar
  {
    id: 65,
    name: "Coworking Town",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹6,999",
    period: "/ Month",
    priceFormatted: "₹6,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/544ecbd31459a6.webp",
      "/images/jaipur/9cb4b9b167371a.webp",
      "/images/jaipur/7693815dc9126e.webp",
      "/images/jaipur/88b16fea4cb8f7.webp",
      "/images/jaipur/1554d0574e74b3.webp",
      "/images/jaipur/81a751a3a7c865.webp"
    ]
  },
  // 2. Worktine - Mansarovar
  {
    id: 66,
    name: "Worktine",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹4,999",
    period: "/ Month",
    priceFormatted: "₹4,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/9c02e1a1438845.webp",
      "/images/jaipur/8c4de13e383638.webp",
      "/images/jaipur/350e4c6d40fe4c.webp",
      "/images/jaipur/38cc731ea74360.webp",
      "/images/jaipur/f505c7a3e0159b.webp",
      "/images/jaipur/0312bea2d3ebb4.webp"
    ]
  },
  // 3. Celebso Startup Valley - Lalkothi
  {
    id: 67,
    name: "Celebso Startup Valley",
    badge: null,
    rating: null,
    area: "Lalkothi",
    location: "Lalkothi, Jaipur",
    price: "₹6,999",
    period: "/ Month",
    priceFormatted: "₹6,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/61d653ce089e59.webp",
      "/images/jaipur/3652b32ac4c5ab.webp",
      "/images/jaipur/0d8a66434a31b6.webp",
      "/images/jaipur/fe31ca9fe18a62.webp",
      "/images/jaipur/90d597f1afd9d4.webp",
      "/images/jaipur/f1d53e7d8a3ac8.webp"
    ]
  },
  // 4. The Hustle Deck - Vaishali Nagar
  {
    id: 68,
    name: "The Hustle Deck",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹6,999",
    period: "/ Month",
    priceFormatted: "₹6,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/e016c3fc9853c6.webp",
      "/images/jaipur/a4e631b72299fb.webp",
      "/images/jaipur/1d7447d3df4dcd.webp",
      "/images/jaipur/6df76595a89321.webp",
      "/images/jaipur/99ccdf8d5d4e45.webp",
      "/images/jaipur/10f6f011f5874c.webp"
    ]
  }
];

// ============================================================================
// Page 3 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeMoreJaipurOfficeCards = [
  // 1. J Startup House - Lalkothi
  {
    id: 69,
    name: "J Startup House",
    badge: null,
    rating: null,
    area: "Lalkothi",
    location: "Lalkothi, Jaipur",
    price: "₹4,999",
    period: "/ Month",
    priceFormatted: "₹4,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/614b0846d5d5e3.webp",
      "/images/jaipur/67a25e918a50c0.webp",
      "/images/jaipur/87e0468734c1dd.webp",
      "/images/jaipur/27a4e758d47cb1.webp",
      "/images/jaipur/cfdd95cf2e641d.webp",
      "/images/jaipur/b0495d59ad1ec6.webp"
    ]
  },
  // 2. Jeev Business Solutions - Tonk Road
  {
    id: 70,
    name: "Jeev Business Solutions",
    badge: null,
    rating: null,
    area: "Tonk Road",
    location: "Tonk Road, Jaipur",
    price: "₹4,999",
    period: "/ Month",
    priceFormatted: "₹4,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/2611c59b92d3b8.webp",
      "/images/jaipur/b249375e1223b8.webp",
      "/images/jaipur/63a3bce9ad9c5a.webp",
      "/images/jaipur/c6e05ca42fd83c.webp",
      "/images/jaipur/4f969b68583b67.webp",
      "/images/jaipur/6ae1123f1fc296.webp"
    ]
  },
  // 3. HUBIN - Malviya Nagar
  {
    id: 71,
    name: "HUBIN",
    badge: null,
    rating: null,
    area: "Malviya Nagar",
    location: "Malviya Nagar, Jaipur",
    price: "₹4,999",
    period: "/ Month",
    priceFormatted: "₹4,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/delhi/c2f38f0b2a0b5a.webp",
      "/images/delhi/8e607030be20a0.webp",
      "/images/delhi/63eee6d1f5609e.webp",
      "/images/delhi/33fffe8e9ce270.webp"
    ]
  },
  // 4. Pratham Karyalaya - Shyam Nagar
  {
    id: 72,
    name: "Pratham Karyalaya",
    badge: null,
    rating: null,
    area: "Shyam Nagar",
    location: "Shyam Nagar, Jaipur",
    price: "₹5,499",
    period: "/ Month",
    priceFormatted: "₹5,499 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/557319679f8651.webp",
      "/images/jaipur/9cfa9cbd47187c.webp",
      "/images/jaipur/296301112e4af7.webp",
      "/images/jaipur/c2f2bc0fdc10a5.webp"
    ]
  }
];

// ============================================================================
// Page 3 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeFinalJaipurOfficeCards = [
  // 1. CoWork'In - Vaishali Nagar
  {
    id: 73,
    name: "CoWork'In",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹5,999",
    period: "/ Month",
    priceFormatted: "₹5,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/7f18442f8bc597.webp",
      "/images/jaipur/945f3b5812e6d3.webp",
      "/images/jaipur/be73b7c6975c7c.webp",
      "/images/jaipur/e5b3d9345d4f94.webp",
      "/images/jaipur/8501903c503dd2.webp"
    ]
  },
  // 2. Hobnob Coworks - Mansarovar
  {
    id: 74,
    name: "Hobnob Coworks",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹5,000",
    period: "/ Month",
    priceFormatted: "₹5,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/e70bc4da965d4b.webp",
      "/images/jaipur/eed84e5dc545d6.webp",
      "/images/jaipur/2f3a3b64a7180a.webp",
      "/images/jaipur/007a2004e3b0fc.webp",
      "/images/jaipur/cd75908ee775d2.webp",
      "/images/jaipur/06abd40c38ea63.webp"
    ]
  },
  // 3. Workinova Coworking Space - Vaishali Nagar
  {
    id: 75,
    name: "Workinova Coworking Space",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹5,499",
    period: "/ Month",
    priceFormatted: "₹5,499 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/1f5d00571eac27.webp",
      "/images/jaipur/80bf478fc943ad.webp",
      "/images/jaipur/fe17a774d469c1.webp",
      "/images/jaipur/88a1aa163cca80.webp",
      "/images/jaipur/14ca838b18344f.webp"
    ]
  },
  // 4. K Coworking - Vaishali Nagar
  {
    id: 76,
    name: "K Coworking",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹3,500",
    period: "/ Month",
    priceFormatted: "₹3,500 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/cbcb4db596b143.webp",
      "/images/jaipur/d0329c94feb4c4.webp",
      "/images/jaipur/70e7cbb0cca6f0.webp",
      "/images/jaipur/6ba043578a95fa.webp",
      "/images/jaipur/4f8e50436d4d41.webp",
      "/images/jaipur/c72b835eeea988.webp"
    ]
  }
];

// ============================================================================
// Page 3 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeFeaturedJaipurOfficeCards = [
  // 1. Cubice - Vaishali Nagar
  {
    id: 77,
    name: "Cubice",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹6,999",
    period: "/ Month",
    priceFormatted: "₹6,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/0806d695f601ed.webp",
      "/images/jaipur/d4eb3a73b2fd04.webp",
      "/images/jaipur/e4a287ccfbdc0a.webp",
      "/images/jaipur/f810adec53e5dd.webp",
      "/images/jaipur/2f4eff13e582ad.webp"
    ]
  }
];

// ============================================================================
// Page 4 cards - top grid (right under the area filter buttons).
// Shown when pagination button 4 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageFourJaipurOfficeCards = [];

// NOTE: These cards are ONLY shown when a specific area filter button is clicked.
// They are real nearby Jaipur coworking listings (true area/location kept) added to the selected area.
export const areaExtraOfficeCards = {
  // Extra cards for the "Vaishali Nagar" filter
  "Vaishali Nagar": [
    // 1. Hashtag - Vaishali Nagar
    {
      id: 102,
      name: "Hashtag",
      badge: null,
      rating: null,
      area: "Vaishali Nagar",
      location: "Vaishali Nagar, Jaipur",
      price: "₹5,800",
      period: "/ Month",
      priceFormatted: "₹5,800 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/d8883bb4208c9e.webp",
        "/images/jaipur/5afd22fda56ffd.webp",
        "/images/jaipur/b3b237b83ebf0d.webp",
        "/images/jaipur/7f5829c032fdca.webp",
        "/images/jaipur/95154bc6850184.webp"
      ]
    },
    // 2. Suits Coworking Spaces - Vaishali Nagar
    {
      id: 103,
      name: "Suits Coworking Spaces",
      badge: null,
      rating: null,
      area: "Vaishali Nagar",
      location: "Vaishali Nagar, Jaipur",
      price: "₹5,000",
      period: "/ Month",
      priceFormatted: "₹5,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/dbfe56de9e8dfc.webp",
        "/images/jaipur/1df4cb6838428c.webp",
        "/images/jaipur/f74f6499dfa139.webp",
        "/images/jaipur/9a1e4562019dc1.webp",
        "/images/jaipur/3fe626341220a4.webp",
        "/images/jaipur/22e8e75d1bb7bd.webp"
      ]
    },
    // 3. Creware Coworks - Vaishali Nagar
    {
      id: 104,
      name: "Creware Coworks",
      badge: null,
      rating: null,
      area: "Vaishali Nagar",
      location: "Vaishali Nagar, Jaipur",
      price: "₹6,000",
      period: "/ Month",
      priceFormatted: "₹6,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/df1605ef0373f7.webp",
        "/images/jaipur/4f42bec75897d6.webp",
        "/images/jaipur/937d0ad23b6f97.webp",
        "/images/jaipur/2467e2bf7fb992.webp",
        "/images/jaipur/9ca7ca6d93c47d.webp",
        "/images/jaipur/353e88cd1a780e.webp"
      ]
    },
    // 4. Red Art Works - Vaishali Nagar
    {
      id: 108,
      name: "Red Art Works",
      badge: null,
      rating: null,
      area: "Vaishali Nagar",
      location: "Vaishali Nagar, Jaipur",
      price: "₹6,000",
      period: "/ Month",
      priceFormatted: "₹6,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/3aac6b42ff1184.webp",
        "/images/jaipur/6e7dc4ef9d2bee.webp",
        "/images/jaipur/816ec5e8fed263.webp",
        "/images/jaipur/6b13375a715993.webp",
        "/images/jaipur/fed51b3b50d0b3.webp",
        "/images/jaipur/d168e1671aa29f.webp"
      ]
    },
    // 5. As One Coworking - Vaishali Nagar
    {
      id: 128,
      name: "As One Coworking",
      badge: null,
      rating: null,
      area: "Vaishali Nagar",
      location: "Vaishali Nagar, Jaipur",
      price: "₹3,500",
      period: "/ Month",
      priceFormatted: "₹3,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/0c233b3a1c65d9.webp",
        "/images/jaipur/4d9d6264a6f25b.webp",
        "/images/jaipur/5758f02976857c.webp",
        "/images/jaipur/fa8c324e1a6abc.webp",
        "/images/jaipur/39d4e75db4d783.webp",
        "/images/jaipur/80d3f0d72664f8.webp"
      ]
    },
    // 6. WorkZoned - Vaishali Nagar
    {
      id: 134,
      name: "WorkZoned",
      badge: null,
      rating: null,
      area: "Vaishali Nagar",
      location: "Vaishali Nagar, Jaipur",
      price: "₹4,500",
      period: "/ Month",
      priceFormatted: "₹4,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/23be0c9c55e512.webp",
        "/images/jaipur/c8d311ec9ce6f7.webp",
        "/images/jaipur/11f8aed1b876c7.webp",
        "/images/jaipur/82d1150acb65c4.webp",
        "/images/jaipur/435aa2327be2cb.webp"
      ]
    },
    // 7. DevX - Vaishali Nagar
    {
      id: 140,
      name: "DevX",
      badge: null,
      rating: null,
      area: "Vaishali Nagar",
      location: "Vaishali Nagar, Jaipur",
      price: "₹1",
      period: "/ Month",
      priceFormatted: "₹1 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/9a60cb2fd73172.webp",
        "/images/jaipur/abd3d97b6d8fac.webp",
        "/images/jaipur/f0b25dabd3f489.webp",
        "/images/jaipur/c6222a6fc11ab9.webp"
      ]
    }
  ],
  // Extra cards for the "Mansarovar" filter
  "Mansarovar": [
    // 8. White Polar Spaces - Mansarovar
    {
      id: 84,
      name: "White Polar Spaces",
      badge: null,
      rating: null,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹5,499",
      period: "/ Month",
      priceFormatted: "₹5,499 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/3dde182ad5ed2c.webp",
        "/images/jaipur/7949948b21b96d.webp",
        "/images/jaipur/7f5a86b0e5d5bb.webp",
        "/images/jaipur/773304dea8d7c3.webp",
        "/images/jaipur/4e178fb4b9341f.webp"
      ]
    },
    // 9. Co-work Town - Mansarovar
    {
      id: 92,
      name: "Co-work Town",
      badge: null,
      rating: null,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹4,499",
      period: "/ Month",
      priceFormatted: "₹4,499 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/cb766fb2c30a5a.webp",
        "/images/jaipur/b8d938327fc57b.webp",
        "/images/jaipur/1559b13488c67c.webp",
        "/images/jaipur/e1af196d85a83d.webp",
        "/images/jaipur/2de8697cf155d9.webp",
        "/images/jaipur/a44427a8544537.webp"
      ]
    },
    // 10. Arvian Coworking - Mansarovar
    {
      id: 93,
      name: "Arvian Coworking",
      badge: null,
      rating: null,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹4,000",
      period: "/ Month",
      priceFormatted: "₹4,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/10593c06d2935a.webp",
        "/images/jaipur/c002e74c03ad7b.webp",
        "/images/jaipur/b6edabf5d8101c.webp",
        "/images/jaipur/7f6924d902e7da.webp",
        "/images/jaipur/dc718447353c5c.webp",
        "/images/jaipur/32f70dbd303d09.webp"
      ]
    },
    // 11. Jaipur Co-Working - Mansarovar
    {
      id: 94,
      name: "Jaipur Co-Working",
      badge: null,
      rating: null,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹3,499",
      period: "/ Month",
      priceFormatted: "₹3,499 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/9583293d55e6bb.webp",
        "/images/jaipur/baf64f9da97734.webp",
        "/images/jaipur/527b7c18053571.webp",
        "/images/jaipur/a0aa40cf32cef0.webp",
        "/images/jaipur/6bb8c2a25b515d.webp"
      ]
    },
    // 12. Jaipur Coworking Space - Mansarovar
    {
      id: 95,
      name: "Jaipur Coworking Space",
      badge: null,
      rating: null,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹5,000",
      period: "/ Month",
      priceFormatted: "₹5,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/0b934911159e7f.webp",
        "/images/jaipur/fffa3c633db617.webp",
        "/images/jaipur/614f6c684052ea.webp",
        "/images/jaipur/c4005d0e944ac8.webp",
        "/images/jaipur/d8cbf64c5bcf10.webp",
        "/images/jaipur/c2eda46bf449cd.webp"
      ]
    },
    // 13. Go4 My Desk - Mansarovar
    {
      id: 96,
      name: "Go4 My Desk",
      badge: null,
      rating: null,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹5,999",
      period: "/ Month",
      priceFormatted: "₹5,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/e4863ad8fe87e9.webp",
        "/images/jaipur/94698b8f68a49f.webp",
        "/images/jaipur/1d269f2829a98b.webp",
        "/images/jaipur/7b7339ba507ed6.webp",
        "/images/jaipur/b2a0a680a14889.webp"
      ]
    },
    // 14. Suits Cafe - Mansarovar
    {
      id: 142,
      name: "Suits Cafe",
      badge: null,
      rating: null,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹4,500",
      period: "/ Month",
      priceFormatted: "₹4,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/5b9dbed94650c6.webp",
        "/images/jaipur/b963949c4f2ded.webp",
        "/images/jaipur/3f0b1322ada0bf.webp",
        "/images/jaipur/282f209f60279f.webp",
        "/images/jaipur/8c2ba53c4ace4e.webp",
        "/images/jaipur/f4754346cf9044.webp"
      ]
    },
    // 15. Mansarovar Co-Working Hub - Mansarovar
    {
      id: 149,
      name: "Mansarovar Co-Working Hub",
      badge: null,
      rating: null,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹3,000",
      period: "/ Month",
      priceFormatted: "₹3,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/431664aeee4b7e.webp",
        "/images/jaipur/d5205e6810a9a4.webp",
        "/images/jaipur/3cced46b324895.webp",
        "/images/jaipur/1430e8e66b3e70.webp",
        "/images/jaipur/0838fb80204ffe.webp",
        "/images/jaipur/4b5447e71f4d11.webp"
      ]
    },
    // 16. CITY HIVE - Mansarovar
    {
      id: 154,
      name: "CITY HIVE",
      badge: null,
      rating: null,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹5,500",
      period: "/ Month",
      priceFormatted: "₹5,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/16a1821220e99f.webp",
        "/images/jaipur/ed5ec5d64a3faf.webp",
        "/images/jaipur/4fec0073740a25.webp",
        "/images/jaipur/d4b030cdf3a8d2.webp",
        "/images/jaipur/16835454025369.webp",
        "/images/jaipur/e7cbe85c9b3b90.webp"
      ]
    }
  ],
  // Extra cards for the "Tonk Road" filter
  "Tonk Road": [
    // 17. Jeev Business Solutions - Tonk Road
    {
      id: 70,
      name: "Jeev Business Solutions",
      badge: null,
      rating: null,
      area: "Tonk Road",
      location: "Tonk Road, Jaipur",
      price: "₹4,999",
      period: "/ Month",
      priceFormatted: "₹4,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/2611c59b92d3b8.webp",
        "/images/jaipur/b249375e1223b8.webp",
        "/images/jaipur/63a3bce9ad9c5a.webp",
        "/images/jaipur/c6e05ca42fd83c.webp",
        "/images/jaipur/4f969b68583b67.webp",
        "/images/jaipur/6ae1123f1fc296.webp"
      ]
    },
    // 18. Connekt Coworking Signature Elite - Tonk Road
    {
      id: 2,
      name: "Connekt Coworking Signature Elite",
      badge: "Premium",
      rating: 3.4,
      area: "Tonk Road",
      location: "Tonk Road, Jaipur",
      price: "₹7,999",
      period: "/ Month",
      priceFormatted: "₹7,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/2bbe72c30de31a.webp",
        "/images/jaipur/dbfcdca4efaac5.webp",
        "/images/jaipur/62138f499bb044.webp",
        "/images/jaipur/0162faf0c6a0db.webp",
        "/images/jaipur/185dacdaafc774.webp",
        "/images/jaipur/7a63de9b164aec.webp"
      ]
    },
    // 19. Urban Excubator - Tonk Road
    {
      id: 27,
      name: "Urban Excubator",
      badge: "Popular",
      rating: 4.8,
      area: "Tonk Road",
      location: "Tonk Road, Jaipur",
      price: "₹6,999",
      period: "/ Month",
      priceFormatted: "₹6,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/00fa9e68b4c7e2.webp",
        "/images/jaipur/f4307e3eef4b83.webp",
        "/images/jaipur/ced2e04e07ce09.webp",
        "/images/jaipur/d2de1411234e0e.webp",
        "/images/jaipur/1c6939696d1398.webp",
        "/images/jaipur/3b6460452e285f.webp"
      ]
    },
    // 20. WaveX Cowork - Tonk Road
    {
      id: 22,
      name: "WaveX Cowork",
      badge: null,
      rating: null,
      area: "Tonk Road",
      location: "Tonk Rd, Jaipur",
      price: "₹8,500",
      period: "/ Month",
      priceFormatted: "₹8,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/57e338794ee5e4.webp",
        "/images/jaipur/8dbc260c95b526.webp",
        "/images/jaipur/625a5cca88560b.webp",
        "/images/jaipur/6b1b0e05cd6c2a.webp",
        "/images/jaipur/67d594c75ad381.webp"
      ]
    },
    // 21. vera - Tonk Road
    {
      id: 36,
      name: "vera",
      badge: null,
      rating: null,
      area: "Tonk Road",
      location: "Tonk Road, Jaipur",
      price: "₹5,100",
      period: "/ Month",
      priceFormatted: "₹5,100 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/8f2afda8d90892.webp",
        "/images/jaipur/35fa60dce034a5.webp",
        "/images/jaipur/d25aafc288a49e.webp",
        "/images/jaipur/50067b1e4f6b4b.webp",
        "/images/jaipur/60fc7f1176f771.webp",
        "/images/jaipur/b768bea6fef1ed.webp"
      ]
    },
    // 22. Make It Worth Digital - Tonk Road
    {
      id: 98,
      name: "Make It Worth Digital",
      badge: null,
      rating: null,
      area: "Tonk Road",
      location: "Tonk Road, Jaipur",
      price: "₹8,000",
      period: "/ Month",
      priceFormatted: "₹8,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/9fe32c382edb1d.webp",
        "/images/jaipur/9cdd20b322e7af.webp",
        "/images/jaipur/4129665d7217ee.webp",
        "/images/jaipur/1b3242a8f25181.webp",
        "/images/jaipur/e169ae606c675a.webp"
      ]
    },
    // 23. Cowocoli - Tonk Road
    {
      id: 53,
      name: "Cowocoli",
      badge: "Popular",
      rating: 4.7,
      area: "Tonk Road",
      location: "Tonk Road, Jaipur",
      price: "₹6,999",
      period: "/ Month",
      priceFormatted: "₹6,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/cf6d6bbd7fe9b2.webp",
        "/images/jaipur/4b4a15d5caf3fa.webp",
        "/images/jaipur/f54fa073edd247.webp",
        "/images/jaipur/2c9f17127bac9d.webp",
        "/images/jaipur/e7d2ebd41f5a05.webp"
      ]
    },
    // 24. Prime Coworks - Tonk Road
    {
      id: 1,
      name: "Prime Coworks",
      badge: null,
      rating: null,
      area: "Tonk Road",
      location: "Prime Coworks, 5th Floor, Pooja Tower, Gopalura Bypass, Jaipur",
      price: "₹499",
      period: "/ Hour",
      priceFormatted: "₹499 / Hour",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/2b63fd31778b43.webp",
        "/images/jaipur/abfb9e7a5f3e5f.webp",
        "/images/jaipur/a8c715efe32e24.webp",
        "/images/jaipur/e5d86c14dd450d.webp",
        "/images/jaipur/f54cfd640f5a5c.webp",
        "/images/jaipur/6d5f2b5c1e9a8c.webp"
      ]
    },
    // 25. Coworkin - Tonk Road
    {
      id: 129,
      name: "Coworkin",
      badge: null,
      rating: null,
      area: "Tonk Road",
      location: "Tonk Road, Jaipur",
      price: "₹12,000",
      period: "/ Month",
      priceFormatted: "₹12,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/48c0f9e5a77024.webp",
        "/images/jaipur/6890419d211122.webp",
        "/images/jaipur/ca0ee42fc92b55.webp",
        "/images/jaipur/bf0508895575ed.webp",
        "/images/jaipur/4331840f6b2610.webp",
        "/images/jaipur/c84f50c0230c77.webp"
      ]
    },
    // 26. Invocob 2.0 - Tonk Road
    {
      id: 143,
      name: "Invocob 2.0",
      badge: null,
      rating: null,
      area: "Tonk Road",
      location: "Tonk Road, Jaipur",
      price: "₹4,000",
      period: "/ Month",
      priceFormatted: "₹4,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/ddbfd6382035d9.webp",
        "/images/jaipur/5b9fee5c940653.webp",
        "/images/jaipur/00758f0fa7f36e.webp",
        "/images/jaipur/c642000a26e593.webp",
        "/images/jaipur/ffb45e2bd4e8be.webp",
        "/images/jaipur/c6de540d602bea.webp"
      ]
    }
  ],
  // Extra cards for the "Lalkothi" filter
  "Lalkothi": [
    // 27. CAdd Centre - Bapu Nagar
    {
      id: 6001,
      name: "CAdd Centre",
      badge: null,
      rating: null,
      area: "Bapu Nagar",
      location: "Bapu Nagar, Jaipur",
      price: "₹5,000",
      period: "/ Month",
      priceFormatted: "₹5,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/44cfec1998389a.webp",
        "/images/jaipur/fa22188f53d045.webp",
        "/images/jaipur/88c5367a7b839f.webp",
        "/images/jaipur/7461e858f17150.webp",
        "/images/jaipur/d58041db6b963f.webp"
      ]
    },
    // 28. Suits Workspace - C-Scheme
    {
      id: 61,
      name: "Suits Workspace",
      badge: null,
      rating: null,
      area: "C-Scheme",
      location: "C Scheme, Jaipur",
      price: "₹6,000",
      period: "/ Month",
      priceFormatted: "₹6,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/e543616cdaa975.webp",
        "/images/jaipur/dd501e9faa1a20.webp",
        "/images/jaipur/29b5cfc55ff6d2.webp",
        "/images/jaipur/aef8099f88ec5c.webp",
        "/images/jaipur/b8438d8e162bac.webp",
        "/images/jaipur/a1e5da51b43b0c.webp"
      ]
    },
    // 29. Connekt Coworking Signature Elite - Tonk Road
    {
      id: 2,
      name: "Connekt Coworking Signature Elite",
      badge: "Premium",
      rating: 3.4,
      area: "Tonk Road",
      location: "Tonk Road, Jaipur",
      price: "₹7,999",
      period: "/ Month",
      priceFormatted: "₹7,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/2bbe72c30de31a.webp",
        "/images/jaipur/dbfcdca4efaac5.webp",
        "/images/jaipur/62138f499bb044.webp",
        "/images/jaipur/0162faf0c6a0db.webp",
        "/images/jaipur/185dacdaafc774.webp",
        "/images/jaipur/7a63de9b164aec.webp"
      ]
    },
    // 30. Cowocoli - Tonk Road
    {
      id: 53,
      name: "Cowocoli",
      badge: "Popular",
      rating: 4.7,
      area: "Tonk Road",
      location: "Tonk Road, Jaipur",
      price: "₹6,999",
      period: "/ Month",
      priceFormatted: "₹6,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/cf6d6bbd7fe9b2.webp",
        "/images/jaipur/4b4a15d5caf3fa.webp",
        "/images/jaipur/f54fa073edd247.webp",
        "/images/jaipur/2c9f17127bac9d.webp",
        "/images/jaipur/e7d2ebd41f5a05.webp"
      ]
    },
    // 31. The Social Stays (formerly ArtBuzz) - Civil Lines
    {
      id: 16,
      name: "The Social Stays (formerly ArtBuzz)",
      badge: "Popular",
      rating: 4.5,
      area: "Civil Lines",
      location: "Civil Lines, Jaipur",
      price: "₹5,500",
      period: "/ Month",
      priceFormatted: "₹5,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/10e2d6f45a61a7.webp",
        "/images/jaipur/86860140c89cbb.webp",
        "/images/jaipur/7f795659971faa.webp",
        "/images/jaipur/c657ffb01feb8d.webp",
        "/images/jaipur/643e6e83a7275f.webp",
        "/images/jaipur/58b32bcfaee93e.webp"
      ]
    },
    // 32. Wish Cowork Elite - Civil Lines
    {
      id: 6,
      name: "Wish Cowork Elite",
      badge: null,
      rating: null,
      area: "Civil Lines",
      location: "Civil lines, Jaipur",
      price: "₹7,999",
      period: "/ Month",
      priceFormatted: "₹7,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/f19a28894be566.webp",
        "/images/jaipur/a799ce9b22c88f.webp",
        "/images/jaipur/5710dcf9d707be.webp",
        "/images/jaipur/e36208d33e9be7.webp",
        "/images/jaipur/7bfbdded9d7fed.webp",
        "/images/jaipur/21bd98eab9dd37.webp"
      ]
    },
    // 33. Diverse Web Strategies Private Limited - Civil Lines
    {
      id: 6002,
      name: "Diverse Web Strategies Private Limited",
      badge: null,
      rating: null,
      area: "Civil Lines",
      location: "Hawa Sadak, Jaipur",
      price: "₹2,500",
      period: "/ Month",
      priceFormatted: "₹2,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/5476479bd8bbf6.webp",
        "/images/jaipur/49e878673804fc.webp",
        "/images/jaipur/1159c6b53dc72e.webp",
        "/images/jaipur/b721e723d1ddfe.webp",
        "/images/jaipur/4e0665b50a190c.webp",
        "/images/jaipur/b79f225d05db09.webp"
      ]
    },
    // 34. White Polar Spaces - Mansarovar
    {
      id: 84,
      name: "White Polar Spaces",
      badge: "Popular",
      rating: 5,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹5,499",
      period: "/ Month",
      priceFormatted: "₹5,499 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/3dde182ad5ed2c.webp",
        "/images/jaipur/7949948b21b96d.webp",
        "/images/jaipur/7f5a86b0e5d5bb.webp",
        "/images/jaipur/773304dea8d7c3.webp",
        "/images/jaipur/4e178fb4b9341f.webp"
      ]
    },
    // 35. The Urban Hub Co-Working Space - Lalkothi
    {
      id: 123,
      name: "The Urban Hub Co-Working Space",
      badge: null,
      rating: null,
      area: "Lalkothi",
      location: "Lalkothi, Jaipur",
      price: "₹5,500",
      period: "/ Month",
      priceFormatted: "₹5,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/b77f042d2a8fe9.webp",
        "/images/jaipur/ce6a0db133139b.webp",
        "/images/jaipur/8a14a3cbc9afd8.webp",
        "/images/jaipur/dfb141da359f61.webp",
        "/images/jaipur/280ae7fbfe6d45.webp",
        "/images/jaipur/da0b18096ab36f.webp"
      ]
    },
    // 36. Times Group - Lalkothi
    {
      id: 130,
      name: "Times Group",
      badge: null,
      rating: null,
      area: "Lalkothi",
      location: "Lalkothi, Jaipur",
      price: "₹7,000",
      period: "/ Month",
      priceFormatted: "₹7,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/36796d248b83b4.webp",
        "/images/jaipur/f0a17fcebc3fea.webp",
        "/images/jaipur/d7fe2a31a123c9.webp",
        "/images/jaipur/210cb7ae388c84.webp",
        "/images/jaipur/211fc1a83ad0ee.webp",
        "/images/jaipur/28383a354ca128.webp"
      ]
    }
  ],
  // Extra cards for the "Indrapuri" filter
  "Indrapuri": [],
  // Extra cards for the "Ganpati Nagar" filter
  "Ganpati Nagar": [],
  // Extra cards for the "Pratap Nagar" filter
  "Pratap Nagar": [
    // 37. Co Desk - Pratap Nagar
    {
      id: 97,
      name: "Co Desk",
      badge: null,
      rating: null,
      area: "Pratap Nagar",
      location: "Pratap Nagar, Jaipur",
      price: "₹5,000",
      period: "/ Month",
      priceFormatted: "₹5,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/ac0833cb0cea7f.webp",
        "/images/jaipur/a93d9abdf8da5c.webp",
        "/images/jaipur/9a11c7f726e9ae.webp",
        "/images/jaipur/3a6c0c1faa5676.webp",
        "/images/jaipur/39badd89760d4e.webp"
      ]
    },
    // 38. GVFC - Pratap Nagar
    {
      id: 115,
      name: "GVFC",
      badge: null,
      rating: null,
      area: "Pratap Nagar",
      location: "Pratap Nagar, Jaipur",
      price: "₹4,000",
      period: "/ Month",
      priceFormatted: "₹4,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/7a4a7e52eebb80.webp",
        "/images/jaipur/39d91e720c2c60.webp",
        "/images/jaipur/78f6995baf4c20.webp",
        "/images/jaipur/6d216b4cb55834.webp",
        "/images/jaipur/acf7d93f8c75ad.webp",
        "/images/jaipur/4928570838b2d2.webp"
      ]
    }
  ],
  // Extra cards for the "Nirman Nagar" filter
  "Nirman Nagar": [
    // 39. Desk 33 - Malviya Nagar
    {
      id: 6004,
      name: "Desk 33",
      badge: "Popular",
      rating: 5,
      area: "Malviya Nagar",
      location: "Malviya Nagar, Jaipur",
      price: "₹4,499",
      period: "/ Month",
      priceFormatted: "₹4,499 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/d13290e2d45636.webp",
        "/images/jaipur/b8d90412f13960.webp",
        "/images/jaipur/2917aa3b6c2f91.webp",
        "/images/jaipur/c35343ed572b63.webp"
      ]
    },
    // 40. Invocob Enterprise - Tagore Nagar
    {
      id: 28,
      name: "Invocob Enterprise",
      badge: "Popular",
      rating: 4.9,
      area: "Tagore Nagar",
      location: "Tagore Nagar, Jaipur",
      price: "₹3,999",
      period: "/ Month",
      priceFormatted: "₹3,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/e1a7ea196676bd.webp",
        "/images/jaipur/bca626b294b97e.webp",
        "/images/jaipur/23afa4e90554a8.webp",
        "/images/jaipur/6e60a4f7ad863d.webp",
        "/images/jaipur/b7f8573b1f7dbf.webp",
        "/images/jaipur/fa4353fed94569.webp"
      ]
    },
    // 41. B Coworking space - DCM
    {
      id: 56,
      name: "B Coworking space",
      badge: null,
      rating: null,
      area: "DCM",
      location: "Ajmer Road, Jaipur",
      price: "₹7,000",
      period: "/ Month",
      priceFormatted: "₹7,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/1a1fe9eec7d0dd.webp",
        "/images/jaipur/f37ae95179314f.webp",
        "/images/jaipur/100763177f3f08.webp",
        "/images/jaipur/83c89affc8762f.webp",
        "/images/jaipur/31b70b2bcf7f73.webp"
      ]
    },
    // 42. 225 West - Ajmer Road
    {
      id: 12,
      name: "225 West",
      badge: "Premium",
      rating: 4.8,
      area: "Ajmer Road",
      location: "Ajmer Road, Jaipur",
      price: "₹14,999",
      period: "/ Month",
      priceFormatted: "₹14,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/22754a4b2e0a79.webp",
        "/images/jaipur/b396583e525653.webp",
        "/images/jaipur/c7cf2145a43a2f.webp",
        "/images/jaipur/9572b81e95f326.webp",
        "/images/jaipur/45fedc993162b5.webp",
        "/images/jaipur/76f38daa318eda.webp"
      ]
    },
    // 43. Coffic Coworking Space - Shanti Nagar
    {
      id: 6005,
      name: "Coffic Coworking Space",
      badge: "Popular",
      rating: 4.4,
      area: "Shanti Nagar",
      location: "Shanti Nagar, Jaipur",
      price: "₹4,999",
      period: "/ Month",
      priceFormatted: "₹4,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/8af2cd4d0b524d.webp",
        "/images/jaipur/ce3b8b74e203a5.webp",
        "/images/jaipur/3e8270aa97d033.webp",
        "/images/jaipur/c4377d48c32d5c.webp",
        "/images/jaipur/d6a11d726151a5.webp"
      ]
    },
    // 44. Jaipur Coworking Space - Mansarovar
    {
      id: 95,
      name: "Jaipur Coworking Space",
      badge: null,
      rating: null,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹5,500",
      period: "/ Month",
      priceFormatted: "₹5,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/0b934911159e7f.webp",
        "/images/jaipur/fffa3c633db617.webp",
        "/images/jaipur/614f6c684052ea.webp",
        "/images/jaipur/c4005d0e944ac8.webp",
        "/images/jaipur/d8cbf64c5bcf10.webp",
        "/images/jaipur/c2eda46bf449cd.webp"
      ]
    },
    // 45. RAW Coworking and Office Space - Mansarovar
    {
      id: 5,
      name: "RAW Coworking and Office Space",
      badge: "Premium",
      rating: 4.9,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹6,000",
      period: "/ Month",
      priceFormatted: "₹6,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/a5d83a56170884.webp",
        "/images/jaipur/6d51b6f504381f.webp",
        "/images/jaipur/841c9860c9537a.webp",
        "/images/jaipur/180f2c961b949e.webp",
        "/images/jaipur/e0ea0e2e5f71d2.webp",
        "/images/jaipur/ca2f0e85a7d6bb.webp"
      ]
    },
    // 46. WorkSpace Coworking - Vaishali Nagar
    {
      id: 43,
      name: "WorkSpace Coworking",
      badge: null,
      rating: null,
      area: "Vaishali Nagar",
      location: "Vaishali Nagar, Jaipur",
      price: "₹5,999",
      period: "/ Month",
      priceFormatted: "₹5,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/abc654232f15c4.webp",
        "/images/jaipur/7824d08974b012.webp",
        "/images/jaipur/b635fd252fb700.webp",
        "/images/jaipur/80a6a2fe680de6.webp",
        "/images/jaipur/ed0ad0e873a9c8.webp",
        "/images/jaipur/d96213f53a8b2b.webp"
      ]
    },
    // 47. Arvian Coworking - Mansarovar
    {
      id: 93,
      name: "Arvian Coworking",
      badge: null,
      rating: null,
      area: "Mansarovar",
      location: "Shanthi Nagar, Mansarovar, Jaipur",
      price: "₹4,000",
      period: "/ Month",
      priceFormatted: "₹4,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/10593c06d2935a.webp",
        "/images/jaipur/c002e74c03ad7b.webp",
        "/images/jaipur/b6edabf5d8101c.webp",
        "/images/jaipur/7f6924d902e7da.webp",
        "/images/jaipur/dc718447353c5c.webp",
        "/images/jaipur/32f70dbd303d09.webp"
      ]
    },
    // 48. K Coworking - Vaishali Nagar
    {
      id: 76,
      name: "K Coworking",
      badge: "Popular",
      rating: null,
      area: "Vaishali Nagar",
      location: "Vaishali Nagar, Jaipur",
      price: "₹3,500",
      period: "/ Month",
      priceFormatted: "₹3,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/cbcb4db596b143.webp",
        "/images/jaipur/d0329c94feb4c4.webp",
        "/images/jaipur/70e7cbb0cca6f0.webp",
        "/images/jaipur/6ba043578a95fa.webp",
        "/images/jaipur/4f8e50436d4d41.webp",
        "/images/jaipur/c72b835eeea988.webp"
      ]
    },
    // 49. ACS One Co-work - Vaishali Nagar
    {
      id: 17,
      name: "ACS One Co-work",
      badge: null,
      rating: null,
      area: "Vaishali Nagar",
      location: "RV Tower, Nityanand Nagar, Vaishali Nagar Jaipur",
      price: "₹5,000",
      period: "/ Month",
      priceFormatted: "₹5,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/b25726c67f88be.webp",
        "/images/jaipur/7b7a2309751295.webp",
        "/images/jaipur/ca29ce6bcb45fa.webp",
        "/images/jaipur/8cedf38cee03a9.webp",
        "/images/jaipur/b6039b0be9fc09.webp",
        "/images/jaipur/4222f5c9b3f41f.webp"
      ]
    },
    // 50. Wnikle Coworks - Jaipur
    {
      id: 13,
      name: "Wnikle Coworks",
      badge: null,
      rating: null,
      area: "Jaipur",
      location: "Hotel Royal Akshyam, Near New Vivek metro station, Jaipur",
      price: "₹3,750",
      period: "/ Month",
      priceFormatted: "₹3,750 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/50343cdbed784f.webp",
        "/images/jaipur/9ff60406d189f4.webp",
        "/images/jaipur/87a4d4333d22a4.webp",
        "/images/jaipur/e1348d8aa88b58.webp",
        "/images/jaipur/171a45656125ff.webp",
        "/images/jaipur/dfe8c81b571622.webp"
      ]
    },
    // 51. Codeskk - Nirman Nagar
    {
      id: 133,
      name: "Codeskk",
      badge: null,
      rating: null,
      area: "Nirman Nagar",
      location: "Nirman Nagar, Jaipur",
      price: "₹3,999",
      period: "/ Month",
      priceFormatted: "₹3,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/90fdcf0a6f4777.webp",
        "/images/jaipur/22a4f92ec1aea2.webp",
        "/images/jaipur/11e3a89bf33f5f.webp",
        "/images/jaipur/292d628e5dbf75.webp",
        "/images/jaipur/8ac2d8eda9c4d0.webp",
        "/images/jaipur/e6a8f8ef3fe886.webp"
      ]
    }
  ],
  // Extra cards for the "Subhash Nagar" filter
  "Subhash Nagar": [
    // 52. Dafftar Coworking - Shastri Nagar
    {
      id: 14,
      name: "Dafftar Coworking",
      badge: null,
      rating: null,
      area: "Shastri Nagar",
      location: "Shastri Nagar, Jaipur",
      price: "₹4,800",
      period: "/ Month",
      priceFormatted: "₹4,800 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/462ae3abaefd8a.webp",
        "/images/jaipur/c885e8cc1672fa.webp",
        "/images/jaipur/ae994b6d1e5725.webp",
        "/images/jaipur/090984ecca7579.webp",
        "/images/jaipur/044a025a16ab4e.webp"
      ]
    },
    // 53. Plot No 60 - Bani Park
    {
      id: 59,
      name: "Plot No 60",
      badge: null,
      rating: null,
      area: "Bani Park",
      location: "Bani Park, Jaipur",
      price: "₹6,000",
      period: "/ Month",
      priceFormatted: "₹6,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/4a16abf2e35435.webp",
        "/images/jaipur/67e42d6079bee3.webp",
        "/images/jaipur/3c272694c281f6.webp",
        "/images/jaipur/b42f0917a36767.webp",
        "/images/jaipur/489b31497320a4.webp"
      ]
    },
    // 54. Workhauz - Malviya Nagar
    {
      id: 55,
      name: "Workhauz",
      badge: "Popular",
      rating: 4.7,
      area: "Malviya Nagar",
      location: "Malviya Nagar, Jaipur",
      price: "₹8,499",
      period: "/ Month",
      priceFormatted: "₹8,499 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/fc44982ce30e2f.webp",
        "/images/jaipur/6da4954c885113.webp",
        "/images/jaipur/7d323e5f7425f0.webp",
        "/images/jaipur/d33a215e75bd5a.webp",
        "/images/jaipur/569bb2c2614508.webp"
      ]
    },
    // 55. WurkZone - Vaishali Nagar
    {
      id: 29,
      name: "WurkZone",
      badge: null,
      rating: null,
      area: "Vaishali Nagar",
      location: "Vidyadhar Nagar, Jaipur",
      price: "₹4,750",
      period: "/ Month",
      priceFormatted: "₹4,750 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/7608bfcb28e28f.webp",
        "/images/jaipur/a6f230bc2706ab.webp",
        "/images/jaipur/cc46b75f67ed13.webp",
        "/images/jaipur/f1ab5835a429af.webp",
        "/images/jaipur/a03e13ce71e1a2.webp",
        "/images/jaipur/d837ea3f7c558a.webp"
      ]
    },
    // 56. PhoebusIn - Mansarovar
    {
      id: 33,
      name: "PhoebusIn",
      badge: "Popular",
      rating: 4.5,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹7,499",
      period: "/ Month",
      priceFormatted: "₹7,499 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/148912541a2a64.webp",
        "/images/jaipur/57ab36ae500899.webp",
        "/images/jaipur/1fff0622816fff.webp",
        "/images/jaipur/facc3416263f03.webp",
        "/images/jaipur/5ed42a7127c6a2.webp"
      ]
    },
    // 57. Nineth Space - Ashok Nagar
    {
      id: 6008,
      name: "Nineth Space",
      badge: "Popular",
      rating: 4.7,
      area: "Ashok Nagar",
      location: "Ashok Nagar, Jaipur",
      price: "₹10,999",
      period: "/ Month",
      priceFormatted: "₹10,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/0b044a098fcfa1.webp",
        "/images/jaipur/d71014d6fa22df.webp",
        "/images/jaipur/477f2ce2960627.webp",
        "/images/jaipur/537a6486934fa5.webp",
        "/images/jaipur/91a221be7a4ed5.webp"
      ]
    },
    // 58. Cowork Iksana - MI Road
    {
      id: 7,
      name: "Cowork Iksana",
      badge: "Special Offer",
      rating: 4.8,
      area: "MI Road",
      location: "M.I. Road, Jaipur",
      price: "₹8,500",
      period: "/ Month",
      priceFormatted: "₹8,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/d4b7df7a9efe5a.webp",
        "/images/jaipur/7d64b093af2499.webp",
        "/images/jaipur/77ab517e59f80d.webp",
        "/images/jaipur/1820a826277765.webp"
      ]
    },
    // 59. Office in Wall City - MI Road
    {
      id: 6009,
      name: "Office in Wall City",
      badge: null,
      rating: null,
      area: "MI Road",
      location: "M.I.Road, Jaipur",
      price: "₹10,000",
      period: "/ Month",
      priceFormatted: "₹10,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/bdec161eb393d4.webp",
        "/images/jaipur/e1376771214919.webp",
        "/images/jaipur/5fbaa4f291bdce.webp",
        "/images/jaipur/d6a0c52df65d72.webp",
        "/images/jaipur/cabc6d42286c60.webp",
        "/images/jaipur/94cd4d3b83e842.webp"
      ]
    },
    // 60. Collabo Corner - Malviya Nagar
    {
      id: 20,
      name: "Collabo Corner",
      badge: "Popular",
      rating: 4.9,
      area: "Malviya Nagar",
      location: "Civil Lines, Jaipur",
      price: "₹6,499",
      period: "/ Month",
      priceFormatted: "₹6,499 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/13ad22900de151.webp",
        "/images/jaipur/ea98596a901c51.webp",
        "/images/jaipur/db095d881936fe.webp",
        "/images/jaipur/a7387ea489c272.webp",
        "/images/jaipur/66ce63d4467000.webp",
        "/images/jaipur/abeb66e15358d6.webp"
      ]
    },
    // 61. The Social Stays (formerly ArtBuzz) - Civil Lines
    {
      id: 16,
      name: "The Social Stays (formerly ArtBuzz)",
      badge: "Popular",
      rating: 4.5,
      area: "Civil Lines",
      location: "Civil Lines, Jaipur",
      price: "₹5,500",
      period: "/ Month",
      priceFormatted: "₹5,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/10e2d6f45a61a7.webp",
        "/images/jaipur/86860140c89cbb.webp",
        "/images/jaipur/7f795659971faa.webp",
        "/images/jaipur/c657ffb01feb8d.webp",
        "/images/jaipur/643e6e83a7275f.webp",
        "/images/jaipur/58b32bcfaee93e.webp"
      ]
    },
    // 62. Suits Workspace - C-Scheme
    {
      id: 61,
      name: "Suits Workspace",
      badge: null,
      rating: null,
      area: "C-Scheme",
      location: "C Scheme, Jaipur",
      price: "₹6,000",
      period: "/ Month",
      priceFormatted: "₹6,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/e543616cdaa975.webp",
        "/images/jaipur/dd501e9faa1a20.webp",
        "/images/jaipur/29b5cfc55ff6d2.webp",
        "/images/jaipur/aef8099f88ec5c.webp",
        "/images/jaipur/b8438d8e162bac.webp",
        "/images/jaipur/a1e5da51b43b0c.webp"
      ]
    },
    // 63. GET SET WORK - Civil Lines
    {
      id: 6010,
      name: "GET SET WORK",
      badge: null,
      rating: null,
      area: "Civil Lines",
      location: "Civil Lines, Jaipur",
      price: "₹1,200",
      period: "/ Hour",
      priceFormatted: "₹1,200 / Hour",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/318f52bfe182a0.webp",
        "/images/jaipur/ca6eb61258bb15.webp",
        "/images/jaipur/6bede03faf04d4.webp",
        "/images/jaipur/5a49dd77baf1c3.webp"
      ]
    },
    // 64. Diverse Web Strategies Private Limited - Civil Lines
    {
      id: 6002,
      name: "Diverse Web Strategies Private Limited",
      badge: null,
      rating: null,
      area: "Civil Lines",
      location: "Hawa Sadak, Jaipur",
      price: "₹2,500",
      period: "/ Month",
      priceFormatted: "₹2,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/5476479bd8bbf6.webp",
        "/images/jaipur/49e878673804fc.webp",
        "/images/jaipur/1159c6b53dc72e.webp",
        "/images/jaipur/b721e723d1ddfe.webp",
        "/images/jaipur/4e0665b50a190c.webp",
        "/images/jaipur/b79f225d05db09.webp"
      ]
    },
    // 65. Wish Cowork Elite - Civil Lines
    {
      id: 6,
      name: "Wish Cowork Elite",
      badge: null,
      rating: null,
      area: "Civil Lines",
      location: "Civil lines, Jaipur",
      price: "₹7,999",
      period: "/ Month",
      priceFormatted: "₹7,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/f19a28894be566.webp",
        "/images/jaipur/a799ce9b22c88f.webp",
        "/images/jaipur/5710dcf9d707be.webp",
        "/images/jaipur/e36208d33e9be7.webp",
        "/images/jaipur/7bfbdded9d7fed.webp",
        "/images/jaipur/21bd98eab9dd37.webp"
      ]
    },
    // 66. Connekt Coworking Signature Elite - Tonk Road
    {
      id: 2,
      name: "Connekt Coworking Signature Elite",
      badge: "Premium",
      rating: 3.4,
      area: "Tonk Road",
      location: "Tonk Road, Jaipur",
      price: "₹7,999",
      period: "/ Month",
      priceFormatted: "₹7,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/2bbe72c30de31a.webp",
        "/images/jaipur/dbfcdca4efaac5.webp",
        "/images/jaipur/62138f499bb044.webp",
        "/images/jaipur/0162faf0c6a0db.webp",
        "/images/jaipur/185dacdaafc774.webp",
        "/images/jaipur/7a63de9b164aec.webp"
      ]
    },
    // 67. Silo Coworking - Vaishali Nagar
    {
      id: 31,
      name: "Silo Coworking",
      badge: null,
      rating: null,
      area: "Vaishali Nagar",
      location: "Queens Road, Vaishali Nagar, Jaipur",
      price: "₹3,500",
      period: "/ Month",
      priceFormatted: "₹3,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/5aec1933c6c170.webp",
        "/images/jaipur/f5182690d340cf.webp",
        "/images/jaipur/93aec2e90a3b9b.webp",
        "/images/jaipur/03f395c7d79bdd.webp"
      ]
    }
  ],
  // Extra cards for the "Shyam Nagar" filter
  "Shyam Nagar": [
    // 68. Wnikle Coworks - Jaipur
    {
      id: 13,
      name: "Wnikle Coworks",
      badge: null,
      rating: null,
      area: "Jaipur",
      location: "Hotel Royal Akshyam, Near New Vivek metro station, Jaipur",
      price: "₹3,750",
      period: "/ Month",
      priceFormatted: "₹3,750 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/50343cdbed784f.webp",
        "/images/jaipur/9ff60406d189f4.webp",
        "/images/jaipur/87a4d4333d22a4.webp",
        "/images/jaipur/e1348d8aa88b58.webp",
        "/images/jaipur/171a45656125ff.webp",
        "/images/jaipur/dfe8c81b571622.webp"
      ]
    },
    // 69. CoWork'In - Vaishali Nagar
    {
      id: 73,
      name: "CoWork'In",
      badge: null,
      rating: null,
      area: "Vaishali Nagar",
      location: "Vaishali Nagar, Jaipur",
      price: "₹5,999",
      period: "/ Month",
      priceFormatted: "₹5,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/7f18442f8bc597.webp",
        "/images/jaipur/945f3b5812e6d3.webp",
        "/images/jaipur/be73b7c6975c7c.webp",
        "/images/jaipur/e5b3d9345d4f94.webp",
        "/images/jaipur/8501903c503dd2.webp"
      ]
    },
    // 70. Desk 33 - Malviya Nagar
    {
      id: 6004,
      name: "Desk 33",
      badge: "Popular",
      rating: 5,
      area: "Malviya Nagar",
      location: "Malviya Nagar, Jaipur",
      price: "₹4,499",
      period: "/ Month",
      priceFormatted: "₹4,499 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/d13290e2d45636.webp",
        "/images/jaipur/b8d90412f13960.webp",
        "/images/jaipur/2917aa3b6c2f91.webp",
        "/images/jaipur/c35343ed572b63.webp"
      ]
    },
    // 71. Coffic Coworking Space - Shanti Nagar
    {
      id: 6005,
      name: "Coffic Coworking Space",
      badge: "Popular",
      rating: 4.4,
      area: "Shanti Nagar",
      location: "Shanti Nagar, Jaipur",
      price: "₹4,999",
      period: "/ Month",
      priceFormatted: "₹4,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/8af2cd4d0b524d.webp",
        "/images/jaipur/ce3b8b74e203a5.webp",
        "/images/jaipur/3e8270aa97d033.webp",
        "/images/jaipur/c4377d48c32d5c.webp",
        "/images/jaipur/d6a11d726151a5.webp"
      ]
    },
    // 72. Jaipur Coworking Space - Mansarovar
    {
      id: 95,
      name: "Jaipur Coworking Space",
      badge: null,
      rating: null,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹5,500",
      period: "/ Month",
      priceFormatted: "₹5,500 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/0b934911159e7f.webp",
        "/images/jaipur/fffa3c633db617.webp",
        "/images/jaipur/614f6c684052ea.webp",
        "/images/jaipur/c4005d0e944ac8.webp",
        "/images/jaipur/d8cbf64c5bcf10.webp",
        "/images/jaipur/c2eda46bf449cd.webp"
      ]
    },
    // 73. Launchpad - Nirman Nagar
    {
      id: 21,
      name: "Launchpad",
      badge: null,
      rating: null,
      area: "Nirman Nagar",
      location: "Nirman Nagar, Jaipur",
      price: "₹5,000",
      period: "/ Month",
      priceFormatted: "₹5,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/60e0a19d7e0ccb.webp",
        "/images/jaipur/224e307a049776.webp",
        "/images/jaipur/567816d720c657.webp",
        "/images/jaipur/97e0c0b44ddeb1.webp",
        "/images/jaipur/98666177bc455a.webp",
        "/images/jaipur/3196f51737f0bd.webp"
      ]
    },
    // 74. Qbicle - Nirman Nagar
    {
      id: 34,
      name: "Qbicle",
      badge: null,
      rating: null,
      area: "Nirman Nagar",
      location: "3rd Floor, Chase Tower, Jaipur",
      price: "₹4,499",
      period: "/ Month",
      priceFormatted: "₹4,499 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/da484ce4f8a78d.webp",
        "/images/jaipur/a3df73d7579525.webp",
        "/images/jaipur/8ab599c2ef0f2d.webp",
        "/images/jaipur/9d351ec6dd1016.webp",
        "/images/jaipur/f60998c43eee78.webp"
      ]
    },
    // 75. ACS One Co-work - Vaishali Nagar
    {
      id: 17,
      name: "ACS One Co-work",
      badge: null,
      rating: null,
      area: "Vaishali Nagar",
      location: "RV Tower, Nityanand Nagar, Vaishali Nagar Jaipur",
      price: "₹5,000",
      period: "/ Month",
      priceFormatted: "₹5,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/b25726c67f88be.webp",
        "/images/jaipur/7b7a2309751295.webp",
        "/images/jaipur/ca29ce6bcb45fa.webp",
        "/images/jaipur/8cedf38cee03a9.webp",
        "/images/jaipur/b6039b0be9fc09.webp",
        "/images/jaipur/4222f5c9b3f41f.webp"
      ]
    },
    // 76. B Coworking space - DCM
    {
      id: 56,
      name: "B Coworking space",
      badge: null,
      rating: null,
      area: "DCM",
      location: "Ajmer Road, Jaipur",
      price: "₹7,000",
      period: "/ Month",
      priceFormatted: "₹7,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/1a1fe9eec7d0dd.webp",
        "/images/jaipur/f37ae95179314f.webp",
        "/images/jaipur/100763177f3f08.webp",
        "/images/jaipur/83c89affc8762f.webp",
        "/images/jaipur/31b70b2bcf7f73.webp"
      ]
    },
    // 77. Wish CoWork - Nirman Nagar
    {
      id: 11,
      name: "Wish CoWork",
      badge: "Trending",
      rating: 4.9,
      area: "Nirman Nagar",
      location: "Nirman nagar, Jaipur",
      price: "₹5,000",
      period: "/ Month",
      priceFormatted: "₹5,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/f3411afe23eca7.webp",
        "/images/jaipur/2c437af36cbbe8.webp",
        "/images/jaipur/459e467c5a835f.webp",
        "/images/jaipur/1fd2a0ad5a0e9f.webp",
        "/images/jaipur/52a389da3042ba.webp"
      ]
    },
    // 78. RAW Coworking and Office Space - Mansarovar
    {
      id: 5,
      name: "RAW Coworking and Office Space",
      badge: "Premium",
      rating: 4.9,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹6,000",
      period: "/ Month",
      priceFormatted: "₹6,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/a5d83a56170884.webp",
        "/images/jaipur/6d51b6f504381f.webp",
        "/images/jaipur/841c9860c9537a.webp",
        "/images/jaipur/180f2c961b949e.webp",
        "/images/jaipur/e0ea0e2e5f71d2.webp",
        "/images/jaipur/ca2f0e85a7d6bb.webp"
      ]
    },
    // 79. White Polar Spaces - Mansarovar
    {
      id: 84,
      name: "White Polar Spaces",
      badge: "Popular",
      rating: 5,
      area: "Mansarovar",
      location: "Mansarovar, Jaipur",
      price: "₹5,499",
      period: "/ Month",
      priceFormatted: "₹5,499 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/3dde182ad5ed2c.webp",
        "/images/jaipur/7949948b21b96d.webp",
        "/images/jaipur/7f5a86b0e5d5bb.webp",
        "/images/jaipur/773304dea8d7c3.webp",
        "/images/jaipur/4e178fb4b9341f.webp"
      ]
    },
    // 80. White Collar Coworks - Nirman Nagar
    {
      id: 3,
      name: "White Collar Coworks",
      badge: "Popular",
      rating: 5,
      area: "Nirman Nagar",
      location: "Nirman Nagar, Jaipur",
      price: "₹5,499",
      period: "/ Month",
      priceFormatted: "₹5,499 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/b40a5bef1029ba.webp",
        "/images/jaipur/88f190c08bf687.webp",
        "/images/jaipur/54251a49f128cd.webp",
        "/images/jaipur/842a4f6c52a0a7.webp",
        "/images/jaipur/b6c702e2dc510d.webp",
        "/images/jaipur/8c4f28ac103ba4.webp"
      ]
    },
    // 81. Invocob Enterprise - Tagore Nagar
    {
      id: 28,
      name: "Invocob Enterprise",
      badge: "Popular",
      rating: 4.9,
      area: "Tagore Nagar",
      location: "Tagore Nagar, Jaipur",
      price: "₹3,999",
      period: "/ Month",
      priceFormatted: "₹3,999 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/e1a7ea196676bd.webp",
        "/images/jaipur/bca626b294b97e.webp",
        "/images/jaipur/23afa4e90554a8.webp",
        "/images/jaipur/6e60a4f7ad863d.webp",
        "/images/jaipur/b7f8573b1f7dbf.webp",
        "/images/jaipur/fa4353fed94569.webp"
      ]
    },
    // 82. M&L Consulting Pvt.Ltd - Shyam Nagar
    {
      id: 119,
      name: "M&L Consulting Pvt.Ltd",
      badge: null,
      rating: null,
      area: "Shyam Nagar",
      location: "Shyam Nagar, Jaipur",
      price: "₹6,000",
      period: "/ Month",
      priceFormatted: "₹6,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/9ebd564692a8ca.webp",
        "/images/jaipur/de81016af7e045.webp",
        "/images/jaipur/dcd0d7ad8cae06.webp",
        "/images/jaipur/6bf59038b223cd.webp",
        "/images/jaipur/bad9317e730ac5.webp",
        "/images/jaipur/a1faeef2735dff.webp"
      ]
    },
    // 83. Coworkin - Shyam Nagar
    {
      id: 120,
      name: "Coworkin",
      badge: null,
      rating: null,
      area: "Shyam Nagar",
      location: "Shyam Nagar, Jaipur",
      price: "₹8,000",
      period: "/ Month",
      priceFormatted: "₹8,000 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/95e3938e3b4cfd.webp",
        "/images/jaipur/4540a1c2a42a12.webp",
        "/images/jaipur/abe19c0fdfb147.webp",
        "/images/jaipur/a699e40b267471.webp",
        "/images/jaipur/f4cffe774df014.webp",
        "/images/jaipur/43223476fae1b2.webp"
      ]
    },
    // 84. THE WORKNOT - Shyam Nagar
    {
      id: 126,
      name: "THE WORKNOT",
      badge: null,
      rating: null,
      area: "Shyam Nagar",
      location: "Shyam Nagar, Jaipur",
      price: "₹4,400",
      period: "/ Month",
      priceFormatted: "₹4,400 / Month",
      ctaText: "Get Quote",
      images: [
        "/images/jaipur/8e20a7bad16c58.webp",
        "/images/jaipur/af1c4a9405bfc0.webp",
        "/images/jaipur/821a8a31adf542.webp",
        "/images/jaipur/fc84382e9f477e.webp",
        "/images/jaipur/9dd888ab5e132e.webp",
        "/images/jaipur/da85fbf2212721.webp"
      ]
    }
  ],
};

// ============================================================================
// Page 1 cards - top grid (right under the area filter buttons).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const similarJaipurOfficeCards = [
  // 1. Prime Coworks - Tonk Road
  {
    id: 1,
    name: "Prime Coworks",
    badge: null,
    rating: null,
    area: "Tonk Road",
    location: "Tonk Road, Jaipur",
    price: "₹6,000",
    period: "/ Month",
    priceFormatted: "₹6,000 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/2b63fd31778b43.webp",
      "/images/jaipur/abfb9e7a5f3e5f.webp",
      "/images/jaipur/a8c715efe32e24.webp",
      "/images/jaipur/e5d86c14dd450d.webp",
      "/images/jaipur/f54cfd640f5a5c.webp",
      "/images/jaipur/6d5f2b5c1e9a8c.webp"
    ]
  },
  // 2. Connekt Coworking Signature Elite - Tonk Road
  {
    id: 2,
    name: "Connekt Coworking Signature Elite",
    badge: null,
    rating: null,
    area: "Tonk Road",
    location: "Tonk Road, Jaipur",
    price: "₹749",
    period: "/ Month",
    priceFormatted: "₹749 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/2bbe72c30de31a.webp",
      "/images/jaipur/dbfcdca4efaac5.webp",
      "/images/jaipur/62138f499bb044.webp",
      "/images/jaipur/0162faf0c6a0db.webp",
      "/images/jaipur/185dacdaafc774.webp",
      "/images/jaipur/7a63de9b164aec.webp"
    ]
  },
  // 3. White Collar Coworks - Nirman Nagar
  {
    id: 3,
    name: "White Collar Coworks",
    badge: null,
    rating: null,
    area: "Nirman Nagar",
    location: "Nirman Nagar, Jaipur",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/b40a5bef1029ba.webp",
      "/images/jaipur/88f190c08bf687.webp",
      "/images/jaipur/54251a49f128cd.webp",
      "/images/jaipur/842a4f6c52a0a7.webp",
      "/images/jaipur/b6c702e2dc510d.webp",
      "/images/jaipur/8c4f28ac103ba4.webp"
    ]
  },
  // 4. Kowork Space - Vaishali Nagar
  {
    id: 4,
    name: "Kowork Space",
    badge: null,
    rating: null,
    area: "Vaishali Nagar",
    location: "Vaishali Nagar, Jaipur",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/2c5cb8a7b92791.webp",
      "/images/jaipur/d91e40ab045e10.webp",
      "/images/jaipur/c57ba4285d45a2.webp",
      "/images/jaipur/77214267c22bd5.webp",
      "/images/jaipur/915b921be2067d.webp",
      "/images/jaipur/ae3c022da14aa6.webp"
    ]
  },
  // 5. RAW Coworking and Office Space - Mansarovar
  {
    id: 5,
    name: "RAW Coworking and Office Space",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/a5d83a56170884.webp",
      "/images/jaipur/6d51b6f504381f.webp",
      "/images/jaipur/841c9860c9537a.webp",
      "/images/jaipur/180f2c961b949e.webp",
      "/images/jaipur/e0ea0e2e5f71d2.webp",
      "/images/jaipur/ca2f0e85a7d6bb.webp"
    ]
  },
  // 6. Wish Cowork Elite - Civil Lines
  {
    id: 6,
    name: "Wish Cowork Elite",
    badge: null,
    rating: null,
    area: "Civil Lines",
    location: "Civil Lines, Jaipur",
    price: "₹6,999",
    period: "/ Month",
    priceFormatted: "₹6,999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/f19a28894be566.webp",
      "/images/jaipur/a799ce9b22c88f.webp",
      "/images/jaipur/5710dcf9d707be.webp",
      "/images/jaipur/e36208d33e9be7.webp",
      "/images/jaipur/7bfbdded9d7fed.webp",
      "/images/jaipur/21bd98eab9dd37.webp"
    ]
  },
  // 7. Cowork Iksana - MI Road
  {
    id: 7,
    name: "Cowork Iksana",
    badge: null,
    rating: null,
    area: "MI Road",
    location: "MI Road, Jaipur",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/d4b7df7a9efe5a.webp",
      "/images/jaipur/7d64b093af2499.webp",
      "/images/jaipur/77ab517e59f80d.webp",
      "/images/jaipur/1820a826277765.webp"
    ]
  },
  // 8. Creware - Mansarovar
  {
    id: 8,
    name: "Creware",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/ac93fb3ed88d5a.webp",
      "/images/jaipur/54893ae415353b.webp",
      "/images/jaipur/f19108bc33a31a.webp",
      "/images/jaipur/09222fe0bb11b1.webp",
      "/images/jaipur/948129a9920f45.webp"
    ]
  },
  // 9. Office Culture - Mansarovar
  {
    id: 9,
    name: "Office Culture",
    badge: null,
    rating: null,
    area: "Mansarovar",
    location: "Mansarovar, Jaipur",
    price: "₹999",
    period: "/ Month",
    priceFormatted: "₹999 / Month",
    ctaText: "Get Quote",
    images: [
      "/images/jaipur/95604f8a7cf0ba.webp",
      "/images/jaipur/ce52d84fa990e9.webp",
      "/images/jaipur/fed8482a280cb5.webp",
      "/images/jaipur/bf7766cde72037.webp",
      "/images/jaipur/26918b60205ce6.webp",
      "/images/jaipur/bbf6ce12152cf1.webp"
    ]
  }
];

// ============================================================================
// Page 1 cards - top grid (right under the area filter buttons).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const allJaipurOfficeCards = [
  ...jaipurOfficeCards,
  ...moreJaipurOfficeCards,
  ...finalJaipurOfficeCards,
  ...featuredJaipurOfficeCards,
  ...pageTwoJaipurOfficeCards,
  ...pageTwoMoreJaipurOfficeCards,
  ...pageTwoFinalJaipurOfficeCards,
  ...pageTwoFeaturedJaipurOfficeCards,
  ...pageThreeJaipurOfficeCards,
  ...pageThreeMoreJaipurOfficeCards,
  ...pageThreeFinalJaipurOfficeCards,
  ...pageThreeFeaturedJaipurOfficeCards,
  ...pageFourJaipurOfficeCards,
  ...similarJaipurOfficeCards,
  ...Object.values(areaExtraOfficeCards).flat()
];

/**
 * Find a Jaipur card from its URL slug (or numeric id). Returns the card or null.
 */
export const getJaipurOfficeCardById = (id) => findOfficeBySlug(allJaipurOfficeCards, id, "jaipur");
/**
 * Build the URL slug / path of a Jaipur card (e.g. "/name-area-jaipur").
 */
export const getJaipurOfficeSlug = (space) => officePath(allJaipurOfficeCards, space, "jaipur");

// ============================================================================
// "Explore Top Coworking Locations" tiles at the bottom of the page (area name, title, photo). Clicking a tile filters by that area.
// ============================================================================
export const topJaipurCoworkingLocations = [
  // 1. Vaishali Nagar
  {
    id: "loc-vaishali-nagar",
    name: "Vaishali Nagar",
    title: "Coworking Space in Vaishali Nagar",
    image: "/images/jaipur/2c5cb8a7b92791.webp",
    ctaText: "Explore Spaces"
  },
  // 2. Mansarovar
  {
    id: "loc-mansarovar",
    name: "Mansarovar",
    title: "Coworking Space in Mansarovar",
    image: "/images/jaipur/a5d83a56170884.webp",
    ctaText: "Explore Spaces"
  },
  // 3. Tonk Road
  {
    id: "loc-tonk-road",
    name: "Tonk Road",
    title: "Coworking Space in Tonk Road",
    image: "/images/jaipur/2b63fd31778b43.webp",
    ctaText: "Explore Spaces"
  },
  // 4. Lalkothi
  {
    id: "loc-lalkothi",
    name: "Lalkothi",
    title: "Coworking Space in Lalkothi",
    image: "/images/jaipur/a7534981dbc61f.webp",
    ctaText: "Explore Spaces"
  },
  // 5. Indrapuri
  // {
    // id: "loc-indrapuri",
    // name: "Indrapuri",
    // title: "Coworking Space in Indrapuri",
    // image: "/images/jaipur/2b63fd31778b43.webp",
    // ctaText: "Explore Spaces"
  // },
  // 6. Ganpati Nagar
  // {
    // id: "loc-ganpati-nagar",
    // name: "Ganpati Nagar",
    // title: "Coworking Space in Ganpati Nagar",
    // image: "/images/jaipur/2b63fd31778b43.webp",
    // ctaText: "Explore Spaces"
  // },
  // 7. Pratap Nagar
  {
    id: "loc-pratap-nagar",
    name: "Pratap Nagar",
    title: "Coworking Space in Pratap Nagar",
    image: "/images/jaipur/77aa8f9a9151f4.webp",
    ctaText: "Explore Spaces"
  },
  // 8. Nirman Nagar
  {
    id: "loc-nirman-nagar",
    name: "Nirman Nagar",
    title: "Coworking Space in Nirman Nagar",
    image: "/images/jaipur/b40a5bef1029ba.webp",
    ctaText: "Explore Spaces"
  },
  // 9. Subhash Nagar
  // {
    // id: "loc-subhash-nagar",
    // name: "Subhash Nagar",
    // title: "Coworking Space in Subhash Nagar",
    // image: "/images/jaipur/b40a5bef1029ba.webp",
    // ctaText: "Explore Spaces"
  // },
  // 10. Shyam Nagar
  {
    id: "loc-shyam-nagar",
    name: "Shyam Nagar",
    title: "Coworking Space in Shyam Nagar",
    image: "/images/jaipur/497f4ac31fc2ca.webp",
    ctaText: "Explore Spaces"
  }
];
