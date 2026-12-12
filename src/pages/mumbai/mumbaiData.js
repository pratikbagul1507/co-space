import { findOfficeBySlug, officePath } from "../../common/slug.js";
/**
 * Mumbai Coworking Spaces Matrix Layout Data & Neighborhood Filters
 * Sourced from verified active coworking listings in Mumbai (cofynd.com, qdesq.com and other public listings):
 * name, area, starting price and photos are taken from each real listing.
 * Prices are the monthly price per seat shown on the listing ("On Request" when none is published).
 * Ratings are not published for these listings, so they are left empty.
 */

export const mumbaiNeighborhoods = [
  "Andheri East",
  "Andheri",
  "Lower Parel",
  "Navi Mumbai",
  "Powai",
  "Andheri West",
  "BKC",
  "Thane",
  "Bandra East",
  "Chembur",
  "Goregaon",
  "Worli",
  "Borivali West",
  "Fort",
  "Vikhroli",
  "Borivali",
  "Churchgate",
  "Dadar",
  "Kandivali West",
  "Mulund",
  "Mulund West",
  "Thane West",
  "Vashi",
  "B Wing",
  "Ballard Estate",
  "Bandra",
  "Bandra West",
  "CBD Belapur",
  "Colaba",
  "Dadar East",
  "Dadar West",
  "Deonar",
  "Equinox",
  "Ghatkopar West",
  "Goregaon East",
  "Goregaon West",
  "Jogeshwari East",
  "Juinagar",
  "Kala Ghoda",
  "LBS Marg",
  "Lightbridge",
  "Mahim",
  "Mahim West",
  "Malad",
  "Malad West",
  "Nariman Point",
  "Nerul",
  "Sakinaka",
  "Shanti Nagar",
  "Vikhroli West",
  "Vile Parle",
  "Belapur",
  "Kharghar",
  "Sanpada",
  "Sector 14",
  "Santacruz East",
  "Santacruz West",
  "Khar West",
  "Juhu",
  "Netaji Subhash Nagar",
  "Amrut Nagar",
  "Yashodham",
  "Bhandup",
  "Wagle Industrial Estate",
  "Chandivali",
  "Gundavali",
  "Bhim Nagar",
  "Andheri Kurla Road",
  "South Mumbai",
  "Marine Drive",
  "Kurla",
  "Prabhadevi",
  "Marzban Road",
  "Kamala Nagar",
  "Mulund East",
  "Turbhe",
  "Railway Colony",
  "Marol MIDC Industry Estate",
  "Sai Wadi"
];

// ============================================================================
// All listing pages. mumbaiPages[0] is page 1, mumbaiPages[1] is page 2 ...
// Each page holds 4 blocks (top grid, second, third, featured) of up to 8 cards.
// ============================================================================
export const mumbaiPages = [
  [
    [
      {
        "id": 1,
        "name": "BHIVE Platinum BKC",
        "badge": "Premium",
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "₹29,999",
        "period": "/ Month",
        "priceFormatted": "₹29,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/7e9e2aa3ffb4ed.webp",
          "/images/mumbai/94c4d7377c0581.webp",
          "/images/mumbai/746df91b6ed353.webp",
          "/images/mumbai/1cd790a36af992.webp",
          "/images/mumbai/7e0798f49832c2.webp",
          "/images/mumbai/27d69f16f57a7a.webp",
          "/images/mumbai/b3bfab50431d76.webp",
          "/images/mumbai/4c5e657583dd1d.webp",
          "/images/mumbai/3adfaa41471120.webp",
          "/images/mumbai/8dfd9c9d8d970f.webp",
          "/images/mumbai/6834a24702db3e.webp"
        ]
      },
      {
        "id": 2,
        "name": "Innov8 Parinee Crescenzo",
        "badge": "Premium",
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "₹25,999",
        "period": "/ Month",
        "priceFormatted": "₹25,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/56af3b62088c6b.webp",
          "/images/mumbai/cc3d0636b33e2f.webp",
          "/images/mumbai/c5daca8c1c86c5.webp",
          "/images/mumbai/8b1b993418f611.webp",
          "/images/mumbai/adc8fcf8b07599.webp",
          "/images/mumbai/b34bc2c43405fa.webp"
        ]
      },
      {
        "id": 3,
        "name": "Connekt",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9b4c72b9fea9c0.webp",
          "/images/mumbai/cf5dfebc129f5c.webp",
          "/images/mumbai/ceb9fd195e85d8.webp",
          "/images/mumbai/afd6cb9348dcec.webp",
          "/images/mumbai/62f753fc348187.webp",
          "/images/mumbai/233eed65038bdf.webp",
          "/images/mumbai/a904cc18fcb24a.webp",
          "/images/mumbai/8529c4b863fd27.webp"
        ]
      },
      {
        "id": 4,
        "name": "Innov8 Boston House",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹16,999",
        "period": "/ Month",
        "priceFormatted": "₹16,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/7e7f8b32654c03.webp",
          "/images/mumbai/0211d8d491461f.webp",
          "/images/mumbai/30199a84a8fdf8.webp",
          "/images/mumbai/03d748a372c370.webp",
          "/images/mumbai/effc3672dc6cb5.webp",
          "/images/mumbai/7ab1cafc603a8a.webp"
        ]
      },
      {
        "id": 5,
        "name": "Awfis One International Centre",
        "badge": "Popular",
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹22,999",
        "period": "/ Month",
        "priceFormatted": "₹22,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/210f7a8ed0b5e7.webp",
          "/images/mumbai/8e68a79edcd4a3.webp",
          "/images/mumbai/3fb92469c3c23e.webp",
          "/images/mumbai/58630e5ecc98f8.webp",
          "/images/mumbai/89b483cffeebbf.webp",
          "/images/mumbai/12a274eba19e64.webp"
        ]
      },
      {
        "id": 6,
        "name": "Awfis Parinee Crescenzo",
        "badge": "Popular",
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "₹18,999",
        "period": "/ Month",
        "priceFormatted": "₹18,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/3365909ab67bb1.webp",
          "/images/mumbai/690ac3b8445ede.webp",
          "/images/mumbai/fbfa85ae37a2d1.webp",
          "/images/mumbai/ce1b8532549d87.webp",
          "/images/mumbai/a39569af3218a4.webp",
          "/images/mumbai/250c8b5c4dbed7.webp"
        ]
      },
      {
        "id": 7,
        "name": "IndiQube Arena",
        "badge": "Popular",
        "rating": null,
        "area": "Jogeshwari East",
        "location": "Jogeshwari East, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/0617d1dcf2e8e1.webp",
          "/images/mumbai/75214ed5714cac.webp",
          "/images/mumbai/28c37a2653cbf5.webp",
          "/images/mumbai/513d0b9f9b2e6f.webp",
          "/images/mumbai/087dbf2287f415.webp"
        ]
      },
      {
        "id": 8,
        "name": "Awfis Aston Building",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹10,999",
        "period": "/ Month",
        "priceFormatted": "₹10,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/3914e92dce45a7.webp",
          "/images/mumbai/6b4a0afb5d3b21.webp",
          "/images/mumbai/a440181b0fa435.webp",
          "/images/mumbai/3630b7a4b7478a.webp",
          "/images/mumbai/e8beb19f0ae1d9.webp",
          "/images/mumbai/fc3efeb1aa223e.webp",
          "/images/mumbai/dfb410593d27ad.webp",
          "/images/mumbai/09dd7d0dcf82c7.webp"
        ]
      }
    ],
    [
      {
        "id": 9,
        "name": "DA Coworking Andheri",
        "badge": "Special Offer",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹8,999",
        "period": "/ Month",
        "priceFormatted": "₹8,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/957150b535f395.webp",
          "/images/mumbai/22fb4263e7c447.webp",
          "/images/mumbai/0f169466d488bf.webp",
          "/images/mumbai/d3a182f5ac89d9.webp",
          "/images/mumbai/908835509bc2d0.webp"
        ]
      },
      {
        "id": 10,
        "name": "IndiQube Lakeview",
        "badge": "Popular",
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2ad2d2b15e35b8.webp",
          "/images/mumbai/5e4b65a31e6838.webp",
          "/images/mumbai/5667009e17a884.webp",
          "/images/mumbai/7962d1532034b1.webp",
          "/images/mumbai/a598697df8eb12.webp"
        ]
      },
      {
        "id": 11,
        "name": "Awfis Empire Tower",
        "badge": "Popular",
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹12,999",
        "period": "/ Month",
        "priceFormatted": "₹12,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/3544bf14f57f9c.webp",
          "/images/mumbai/d852ddbf085814.webp",
          "/images/mumbai/4e896f05d35a05.webp",
          "/images/mumbai/0437d5c541a880.webp",
          "/images/mumbai/48b5e9417c2198.webp",
          "/images/mumbai/553ea86e9c2535.webp"
        ]
      },
      {
        "id": 12,
        "name": "Smartworks Paradigm",
        "badge": "Popular",
        "rating": null,
        "area": "Malad West",
        "location": "Malad West, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/37547bc2d652dc.webp",
          "/images/mumbai/668e25593173de.webp",
          "/images/mumbai/f2a6c66893b33d.webp",
          "/images/mumbai/abf9f86f244e07.webp",
          "/images/mumbai/f3d602a843ea97.webp"
        ]
      },
      {
        "id": 13,
        "name": "Awfis Bhairav Milestone",
        "badge": "Premium",
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "₹12,999",
        "period": "/ Month",
        "priceFormatted": "₹12,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e130a24260cec0.webp",
          "/images/mumbai/78ef45838700a1.webp",
          "/images/mumbai/0ae4b2b757114e.webp",
          "/images/mumbai/c4a7dac4a03ccb.webp",
          "/images/mumbai/894a38b029853a.webp"
        ]
      },
      {
        "id": 14,
        "name": "Smartworks Times Square",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/786c2f25840c27.webp",
          "/images/mumbai/f834ff68dc002b.webp",
          "/images/mumbai/b1154b6568bb25.webp",
          "/images/mumbai/ec581003a4a800.webp",
          "/images/mumbai/dd7006561eda29.webp"
        ]
      },
      {
        "id": 15,
        "name": "Awfis Ruby Towers",
        "badge": "Popular",
        "rating": null,
        "area": "Dadar",
        "location": "Dadar, Mumbai",
        "price": "₹14,499",
        "period": "/ Month",
        "priceFormatted": "₹14,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/c79b2f2a90fd5c.webp",
          "/images/mumbai/b0bc5b840a7a2e.webp",
          "/images/mumbai/5220931f40d468.webp",
          "/images/mumbai/c55fa4bd2e6ffd.webp",
          "/images/mumbai/dde436c156fc36.webp"
        ]
      },
      {
        "id": 16,
        "name": "Smartworks Fleet House",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/7a332b550c806f.webp",
          "/images/mumbai/3dad0ba8e698c1.webp",
          "/images/mumbai/21698467bac03a.webp",
          "/images/mumbai/d9848f57c3f7f3.webp",
          "/images/mumbai/4c0bef429db5a8.webp",
          "/images/mumbai/ea9b3421804f93.webp",
          "/images/mumbai/df925a4c0bd30b.webp",
          "/images/mumbai/469a6aa9f5194a.webp"
        ]
      }
    ],
    [
      {
        "id": 17,
        "name": "Awfis Kalpataru Prime",
        "badge": "Popular",
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "₹12,999",
        "period": "/ Month",
        "priceFormatted": "₹12,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a689563e6845c4.webp",
          "/images/mumbai/b0d777c4975e96.webp",
          "/images/mumbai/96b3e3fd7371e8.webp",
          "/images/mumbai/03fda4f1df4d08.webp",
          "/images/mumbai/abcfd441955cbc.webp",
          "/images/mumbai/8195174e7261a5.webp"
        ]
      },
      {
        "id": 18,
        "name": "Innov8 Q Parc",
        "badge": "Popular",
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/5868672df2746a.webp",
          "/images/mumbai/958882732d11bd.webp",
          "/images/mumbai/3adf365f5f60d9.webp",
          "/images/mumbai/93b06199627129.webp",
          "/images/mumbai/5da057bc7c1338.webp",
          "/images/mumbai/f6f86d7c97f02d.webp"
        ]
      },
      {
        "id": 19,
        "name": "Awfis Lodha iThink",
        "badge": "Popular",
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b52432a2f7bd43.webp",
          "/images/mumbai/9422eee54a5312.webp",
          "/images/mumbai/bbbbf4ce5eb6bd.webp",
          "/images/mumbai/99da46ede55176.webp",
          "/images/mumbai/16aff618decc9c.webp"
        ]
      },
      {
        "id": 20,
        "name": "Innov8 PAN Infotech",
        "badge": "Premium",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹13,999",
        "period": "/ Month",
        "priceFormatted": "₹13,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/43fb86e78336d9.webp",
          "/images/mumbai/4d494664c2e202.webp",
          "/images/mumbai/52cb4f0f0922d1.webp",
          "/images/mumbai/8bb53d81719861.webp",
          "/images/mumbai/d0677e54ce44b5.webp",
          "/images/mumbai/af21139fb27329.webp",
          "/images/mumbai/26456de84484e6.webp"
        ]
      },
      {
        "id": 21,
        "name": "Regus Dev Corpora",
        "badge": "Popular",
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "₹13,499",
        "period": "/ Month",
        "priceFormatted": "₹13,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/25bcbd41ad7ebd.webp",
          "/images/mumbai/e989607a0b1707.webp",
          "/images/mumbai/62676c2f22cdaa.webp",
          "/images/mumbai/140e513568b242.webp",
          "/images/mumbai/dc4960f72a12ea.webp"
        ]
      },
      {
        "id": 22,
        "name": "Awfis Skyline Icon",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹12,999",
        "period": "/ Month",
        "priceFormatted": "₹12,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/07d41e1fbab1fd.webp",
          "/images/mumbai/dd593b9a4559bc.webp",
          "/images/mumbai/9f85cd4bb605c4.webp",
          "/images/mumbai/10ead3f020bc29.webp",
          "/images/mumbai/0383f7cee4e292.webp"
        ]
      },
      {
        "id": 23,
        "name": "Innov8 Times Square",
        "badge": "Premium",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹15,999",
        "period": "/ Month",
        "priceFormatted": "₹15,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/8cca2a752a346d.webp",
          "/images/mumbai/e3f7b74b0d8207.webp",
          "/images/mumbai/9095f9b61956ac.webp",
          "/images/mumbai/2f6795ecb00db0.webp",
          "/images/mumbai/c9a6001bfc7e5f.webp",
          "/images/mumbai/9f304b8ea58fa1.webp"
        ]
      },
      {
        "id": 24,
        "name": "Awfis Auram QParc",
        "badge": "Popular",
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/3d70d32a956b2d.webp",
          "/images/mumbai/5c494023801af1.webp",
          "/images/mumbai/797f6df4a428a7.webp",
          "/images/mumbai/2d267c3de53f63.webp",
          "/images/mumbai/4d45ca7b6273bd.webp"
        ]
      }
    ],
    [
      {
        "id": 25,
        "name": "The Executive Centre The Capital",
        "badge": "Popular",
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "₹59,999",
        "period": "/ Month",
        "priceFormatted": "₹59,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/7780dd2d612beb.webp",
          "/images/mumbai/15c5d256c08079.webp",
          "/images/mumbai/66a1d7de2570e4.webp",
          "/images/mumbai/69a833c9392b51.webp",
          "/images/mumbai/7faf042d83a6da.webp",
          "/images/mumbai/a538b7c2ee9875.webp",
          "/images/mumbai/90cbc056459a9f.webp"
        ]
      },
      {
        "id": 26,
        "name": "Awfis Raheja Titanium",
        "badge": "Popular",
        "rating": null,
        "area": "Goregaon",
        "location": "Goregaon, Mumbai",
        "price": "₹16,499",
        "period": "/ Month",
        "priceFormatted": "₹16,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/0ded65cb0718de.webp",
          "/images/mumbai/fa16953b1ac6b5.webp",
          "/images/mumbai/5f94b2391d12fb.webp",
          "/images/mumbai/b96f2a4eb004c4.webp",
          "/images/mumbai/aafbb39cf4e308.webp"
        ]
      },
      {
        "id": 27,
        "name": "Innov8 Solitaire Corporate Park",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹14,999",
        "period": "/ Month",
        "priceFormatted": "₹14,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/464d0b5a1e0cac.webp",
          "/images/mumbai/ac0bd70b16eff8.webp",
          "/images/mumbai/795e85f43ff551.webp",
          "/images/mumbai/59efaede62293e.webp",
          "/images/mumbai/b26c61dc557335.webp"
        ]
      },
      {
        "id": 28,
        "name": "Awfis Adani Inspire BKC",
        "badge": "Popular",
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "₹22,999",
        "period": "/ Month",
        "priceFormatted": "₹22,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9b483cec5762b2.webp",
          "/images/mumbai/5a7032ada5663c.webp",
          "/images/mumbai/35e440d009ded4.webp",
          "/images/mumbai/59c58e52503095.webp",
          "/images/mumbai/1ba5146f9a6680.webp",
          "/images/mumbai/30fc32503b70d7.webp"
        ]
      },
      {
        "id": 29,
        "name": "The Executive Centre Parinee Crescenzo",
        "badge": "Premium",
        "rating": null,
        "area": "Bandra East",
        "location": "Bandra East, Mumbai",
        "price": "₹59,999",
        "period": "/ Month",
        "priceFormatted": "₹59,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/6e946f56f49f24.webp",
          "/images/mumbai/a5b2bfc5f380da.webp",
          "/images/mumbai/543ca186787fe3.webp",
          "/images/mumbai/e0d9a0f34f9f15.webp",
          "/images/mumbai/2dfe86430bf511.webp",
          "/images/mumbai/17d1c19557b5fc.webp"
        ]
      },
      {
        "id": 30,
        "name": "Awfis Vaman Techno Center",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹12,999",
        "period": "/ Month",
        "priceFormatted": "₹12,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/6d579ea9119840.webp",
          "/images/mumbai/84240af603b06d.webp",
          "/images/mumbai/81b92834c91e9e.webp",
          "/images/mumbai/cfec5b6487d0e1.webp",
          "/images/mumbai/59bbc169707769.webp"
        ]
      },
      {
        "id": 31,
        "name": "The Executive Centre Maker Maxity",
        "badge": "Premium",
        "rating": null,
        "area": "Bandra East",
        "location": "Bandra East, Mumbai",
        "price": "₹59,999",
        "period": "/ Month",
        "priceFormatted": "₹59,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/54eb0d3e1d32f3.webp",
          "/images/mumbai/d040e306b9856a.webp",
          "/images/mumbai/96422880122fe7.webp",
          "/images/mumbai/b006e200601480.webp",
          "/images/mumbai/c3b7537e703ad6.webp",
          "/images/mumbai/02dadd9a148158.webp",
          "/images/mumbai/03c3a2714b2096.webp"
        ]
      },
      {
        "id": 32,
        "name": "Awfis Raheja Mindspace",
        "badge": "Popular",
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/425cad76202ac5.webp",
          "/images/mumbai/01798ee1f09cb1.webp",
          "/images/mumbai/c475e7ab737b99.webp",
          "/images/mumbai/04b1302be7523d.webp",
          "/images/mumbai/621afcd013cc85.webp"
        ]
      }
    ]
  ],
  [
    [
      {
        "id": 33,
        "name": "The Executive Centre FIFC",
        "badge": "Premium",
        "rating": null,
        "area": "Bandra East",
        "location": "Bandra East, Mumbai",
        "price": "₹59,999",
        "period": "/ Month",
        "priceFormatted": "₹59,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/1b28adbac4dbf5.webp",
          "/images/mumbai/14f7b1f043cb04.webp",
          "/images/mumbai/dcc7f075a83950.webp",
          "/images/mumbai/601aa09def6d7e.webp",
          "/images/mumbai/49e04db1a1c230.webp",
          "/images/mumbai/976a91d326bbed.webp"
        ]
      },
      {
        "id": 34,
        "name": "Regus Tiffany Building",
        "badge": "Popular",
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "₹9,499",
        "period": "/ Month",
        "priceFormatted": "₹9,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/cc270f3cf0032b.webp",
          "/images/mumbai/4243eda7e4710d.webp",
          "/images/mumbai/534a41182815ce.webp",
          "/images/mumbai/f4e38b9cecee1a.webp",
          "/images/mumbai/a7d1c0d54a27ce.webp"
        ]
      },
      {
        "id": 35,
        "name": "Regus Rupa Renaissance",
        "badge": "Popular",
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹8,999",
        "period": "/ Month",
        "priceFormatted": "₹8,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a1aaa0ac17415a.webp",
          "/images/mumbai/d232f57e344557.webp",
          "/images/mumbai/c15152a6e10896.webp",
          "/images/mumbai/0aecbeffca4274.webp",
          "/images/mumbai/6cf1a798f7e7c5.webp",
          "/images/mumbai/febd48939b5ee5.webp",
          "/images/mumbai/bcd7d921bdead7.webp",
          "/images/mumbai/eaddbb1992580b.webp"
        ]
      },
      {
        "id": 36,
        "name": "Regus Rupa Solitaire",
        "badge": "Popular",
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹8,999",
        "period": "/ Month",
        "priceFormatted": "₹8,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/059b05e80900ee.webp",
          "/images/mumbai/dbe29e8c78a9f8.webp",
          "/images/mumbai/6fa95f3371418b.webp",
          "/images/mumbai/7079aead40ed24.webp",
          "/images/mumbai/a4b841fb28d42c.webp",
          "/images/mumbai/d5890974f43a1e.webp"
        ]
      },
      {
        "id": 37,
        "name": "Regus Imperial Business Park",
        "badge": "Popular",
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹10,999",
        "period": "/ Month",
        "priceFormatted": "₹10,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/1c944c9b4be181.webp",
          "/images/mumbai/172bc6a25f4b8a.webp",
          "/images/mumbai/7f62bbad74b275.webp",
          "/images/mumbai/c8a9061b217984.webp",
          "/images/mumbai/5d91566d85d639.webp",
          "/images/mumbai/ff728b06d03166.webp"
        ]
      },
      {
        "id": 38,
        "name": "Regus Platinum Techno Park",
        "badge": "Popular",
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹19,999",
        "period": "/ Month",
        "priceFormatted": "₹19,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/5ca42968da73ee.webp",
          "/images/mumbai/09ffadbf546354.webp",
          "/images/mumbai/d02c73545a37cb.webp",
          "/images/mumbai/8c71d518c40b89.webp",
          "/images/mumbai/0561c575f94e9d.webp"
        ]
      },
      {
        "id": 39,
        "name": "Regus Inspire Hub",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹16,999",
        "period": "/ Month",
        "priceFormatted": "₹16,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/1081f66405e483.webp",
          "/images/mumbai/7677a020908d12.webp",
          "/images/mumbai/26708ef08613d5.webp",
          "/images/mumbai/6505074b1de3e0.webp",
          "/images/mumbai/53a7ba67a1096c.webp",
          "/images/mumbai/538f0414f5a5e2.webp",
          "/images/mumbai/af85bea253467a.webp",
          "/images/mumbai/acff6db1f35b36.webp"
        ]
      },
      {
        "id": 40,
        "name": "Regus Supreme Business Park",
        "badge": "Popular",
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹17,699",
        "period": "/ Month",
        "priceFormatted": "₹17,699 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/953e796bec5758.webp",
          "/images/mumbai/cd28b72c46e09f.webp",
          "/images/mumbai/d79f1952c3c1ea.webp",
          "/images/mumbai/8815f0f9eb4e8b.webp",
          "/images/mumbai/07438b454ff6ce.webp",
          "/images/mumbai/e24a952fabac4d.webp"
        ]
      }
    ],
    [
      {
        "id": 41,
        "name": "Regus Dynasty Business Park",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a5f3955352afb6.webp",
          "/images/mumbai/e75a238e765047.webp",
          "/images/mumbai/86a4d9bd46411f.webp",
          "/images/mumbai/4c46c7b81be309.webp",
          "/images/mumbai/3dacccf4b4e264.webp"
        ]
      },
      {
        "id": 42,
        "name": "91springboard",
        "badge": "Popular",
        "rating": null,
        "area": "Vikhroli",
        "location": "Vikhroli, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/552b0546483ae7.webp",
          "/images/mumbai/da35925c311d39.webp",
          "/images/mumbai/cb546ea666dc6a.webp",
          "/images/mumbai/fe4017a44cb1b1.webp",
          "/images/mumbai/64fa16458cc1d8.webp",
          "/images/mumbai/1bbc20fcf5c4b2.webp",
          "/images/mumbai/8c3c2c25fb1be2.webp"
        ]
      },
      {
        "id": 43,
        "name": "91Springboard 74 Technopark",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹13,999",
        "period": "/ Month",
        "priceFormatted": "₹13,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/be3de744931b44.webp",
          "/images/mumbai/770133f6b02b0b.webp",
          "/images/mumbai/1a8fd427c5fe00.webp",
          "/images/mumbai/cbde9039d7c1fc.webp",
          "/images/mumbai/80b2023088fb25.webp",
          "/images/mumbai/586f1ffb3ba318.webp",
          "/images/mumbai/cb6c74060cace6.webp"
        ]
      },
      {
        "id": 44,
        "name": "91Springboard BKC Kalina",
        "badge": "Popular",
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "₹14,999",
        "period": "/ Month",
        "priceFormatted": "₹14,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2a09125e9c9347.webp",
          "/images/mumbai/f614436f84e3c0.webp",
          "/images/mumbai/502f7a50b4200a.webp",
          "/images/mumbai/923793b7b352f9.webp",
          "/images/mumbai/96d249c7493e17.webp",
          "/images/mumbai/b647bc659cbca7.webp",
          "/images/mumbai/ef481f2ecdf2f9.webp"
        ]
      },
      {
        "id": 45,
        "name": "My Desk Techno IT Park",
        "badge": "Special Offer",
        "rating": null,
        "area": "Borivali",
        "location": "Borivali, Mumbai",
        "price": "₹7,499",
        "period": "/ Month",
        "priceFormatted": "₹7,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/3ad5b2320f92b6.webp",
          "/images/mumbai/f77bb1e279531e.webp",
          "/images/mumbai/7fa6a26f035b7b.webp",
          "/images/mumbai/b850e8f5262dbe.webp",
          "/images/mumbai/db53014067721e.webp",
          "/images/mumbai/f8bed8a80f3ca6.webp"
        ]
      },
      {
        "id": 46,
        "name": "WeGrow Business Facilitators",
        "badge": "Popular",
        "rating": null,
        "area": "Vashi",
        "location": "Vashi, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d10f8ec94e1e3a.webp",
          "/images/mumbai/63ad3cd742d5ff.webp",
          "/images/mumbai/0b217604b76a48.webp",
          "/images/mumbai/dbd32c45fb9398.webp",
          "/images/mumbai/5403f563a135d0.webp",
          "/images/mumbai/933d02fb7dc280.webp",
          "/images/mumbai/5889335d75b9f7.webp"
        ]
      },
      {
        "id": 47,
        "name": "Ministry of New",
        "badge": "Popular",
        "rating": null,
        "area": "Fort",
        "location": "Fort, Mumbai",
        "price": "₹21,999",
        "period": "/ Month",
        "priceFormatted": "₹21,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e3b2968ee7a850.webp",
          "/images/mumbai/e0c0fed9a62222.webp",
          "/images/mumbai/56510eab0210e9.webp",
          "/images/mumbai/25cbd4c184fcbf.webp",
          "/images/mumbai/09132b717939b4.webp",
          "/images/mumbai/867d6b07926d87.webp",
          "/images/mumbai/f58c78f8c64078.webp"
        ]
      },
      {
        "id": 48,
        "name": "Community Coworks",
        "badge": "Premium",
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹8,999",
        "period": "/ Month",
        "priceFormatted": "₹8,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/60637b6b4de881.webp",
          "/images/mumbai/535c84b1c50a89.webp",
          "/images/mumbai/2777fb0593c006.webp",
          "/images/mumbai/2b8969dc181af3.webp",
          "/images/mumbai/5c13569c2bd391.webp",
          "/images/mumbai/a6e0196611792e.webp",
          "/images/mumbai/c6dbe44826565c.webp",
          "/images/mumbai/0ea822d6097bf1.webp",
          "/images/mumbai/30e02e967ae69c.webp"
        ]
      }
    ],
    [
      {
        "id": 49,
        "name": "Mumbai Coworking",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹17,999",
        "period": "/ Month",
        "priceFormatted": "₹17,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/08c0e734eb58d2.webp",
          "/images/mumbai/a0bd91f531ce16.webp",
          "/images/mumbai/ff747f033df429.webp",
          "/images/mumbai/53af6a3f15068f.webp",
          "/images/mumbai/cef0ae8c0b8192.webp",
          "/images/mumbai/a360b69fc0bf6a.webp",
          "/images/mumbai/ea95e50cd2801d.webp",
          "/images/mumbai/a2f6d86dda7163.webp"
        ]
      },
      {
        "id": 50,
        "name": "The Boardroom Modi House",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹15,999",
        "period": "/ Month",
        "priceFormatted": "₹15,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/05f69871dcaabf.webp",
          "/images/mumbai/8e4643c6172801.webp",
          "/images/mumbai/08cca9056c3ec9.webp",
          "/images/mumbai/6c993a6940ceb4.webp",
          "/images/mumbai/2b0582453e8673.webp",
          "/images/mumbai/ba4ad6ed38a097.webp",
          "/images/mumbai/de2ab46116fea1.webp",
          "/images/mumbai/ad93a46f07acd5.webp"
        ]
      },
      {
        "id": 51,
        "name": "Ascend Cowork",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹6,999",
        "period": "/ Month",
        "priceFormatted": "₹6,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/6d8135d8e7ffd4.webp",
          "/images/mumbai/5d49911aaee463.webp",
          "/images/mumbai/cd8bd35c3e36c5.webp",
          "/images/mumbai/48bc312ce67236.webp",
          "/images/mumbai/d17a3ab515b771.webp",
          "/images/mumbai/16551e2539d9a7.webp",
          "/images/mumbai/3dd4723f1f97ea.webp"
        ]
      },
      {
        "id": 52,
        "name": "Avirahi",
        "badge": "Popular",
        "rating": null,
        "area": "Borivali",
        "location": "Borivali, Mumbai",
        "price": "₹8,499",
        "period": "/ Month",
        "priceFormatted": "₹8,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e6d98b0ea78f4f.webp",
          "/images/mumbai/33aa0a03d385c2.webp",
          "/images/mumbai/1faecbb57acf2d.webp",
          "/images/mumbai/a2e937822e4533.webp",
          "/images/mumbai/fdb7b724689bc5.webp",
          "/images/mumbai/61784ff501405d.webp"
        ]
      },
      {
        "id": 53,
        "name": "Bootstart Coworking – Wakefield House",
        "badge": "Popular",
        "rating": null,
        "area": "Worli",
        "location": "Worli, Mumbai",
        "price": "₹7,499",
        "period": "/ Month",
        "priceFormatted": "₹7,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2bdf5c83a8bf18.webp",
          "/images/mumbai/416011b09554d5.webp",
          "/images/mumbai/d61bf157b6fc08.webp",
          "/images/mumbai/570a3de8ca8cb0.webp",
          "/images/mumbai/d9b4fc9db1c160.webp",
          "/images/mumbai/f1ce7ac45e1ab0.webp"
        ]
      },
      {
        "id": 54,
        "name": "One Degree",
        "badge": "Popular",
        "rating": null,
        "area": "LBS Marg",
        "location": "LBS Marg, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/ed7b756469fb45.webp",
          "/images/mumbai/cbaa8d8c6434e5.webp",
          "/images/mumbai/aaf615793fb636.webp",
          "/images/mumbai/e6d8695177bfae.webp",
          "/images/mumbai/154fa78523c258.webp",
          "/images/mumbai/0779320a93c0c9.webp",
          "/images/mumbai/74a064c8ca2118.webp",
          "/images/mumbai/af077a9f576427.webp",
          "/images/mumbai/9863eeaa7d98eb.webp",
          "/images/mumbai/4d596e94d69ffa.webp",
          "/images/mumbai/a76c1075d7df52.webp"
        ]
      },
      {
        "id": 55,
        "name": "Lumos Cowork Shree Padmini Building",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/103211eff8a9fc.webp",
          "/images/mumbai/e27112d4daeeb4.webp",
          "/images/mumbai/1ce1ecd54abfef.webp",
          "/images/mumbai/459f219eacf62d.webp",
          "/images/mumbai/973d8e8902fda9.webp",
          "/images/mumbai/7db614f05eecc8.webp",
          "/images/mumbai/fac295704965ab.webp",
          "/images/mumbai/8bf55c64cb9c2e.webp"
        ]
      },
      {
        "id": 56,
        "name": "Empire Business Centre Empire Complex",
        "badge": "Popular",
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹25,999",
        "period": "/ Month",
        "priceFormatted": "₹25,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/56fd642e381de9.webp",
          "/images/mumbai/b690daa6e0c2bd.webp",
          "/images/mumbai/8c70954f0186ee.webp",
          "/images/mumbai/83626972d9362a.webp",
          "/images/mumbai/5789200cef6d4b.webp",
          "/images/mumbai/655cdc3af1dd11.webp",
          "/images/mumbai/d7319b9d1decc0.webp"
        ]
      }
    ],
    [
      {
        "id": 57,
        "name": "WorkWise Trade World",
        "badge": "Popular",
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹12,999",
        "period": "/ Month",
        "priceFormatted": "₹12,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/0a238a69497247.webp",
          "/images/mumbai/2e2adbe56a57cc.webp",
          "/images/mumbai/e59dcb37ab93c4.webp",
          "/images/mumbai/6425b20ff22a38.webp",
          "/images/mumbai/2822feea49197f.webp",
          "/images/mumbai/fc73424ff5882a.webp"
        ]
      },
      {
        "id": 58,
        "name": "Quest Coworks Technopolis Knowledge Park",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹16,999",
        "period": "/ Month",
        "priceFormatted": "₹16,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e65829ecf28e80.webp",
          "/images/mumbai/7a2e08ae713e58.webp",
          "/images/mumbai/6f6620e26577c8.webp",
          "/images/mumbai/1865dc47da8853.webp",
          "/images/mumbai/1a73996ecd82f8.webp"
        ]
      },
      {
        "id": 59,
        "name": "Quest Offices",
        "badge": null,
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "₹18,000",
        "period": "/ Month",
        "priceFormatted": "₹18,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d19352487b984d.webp",
          "/images/mumbai/884b80d90abfff.webp",
          "/images/mumbai/3346aa819495cb.webp",
          "/images/mumbai/1302979f7e9e67.webp",
          "/images/mumbai/9c22c21f268f6f.webp",
          "/images/mumbai/395117becb32a8.webp",
          "/images/mumbai/7188e2c4b88edd.webp"
        ]
      },
      {
        "id": 60,
        "name": "Access Work",
        "badge": "Special Offer",
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹16,999",
        "period": "/ Month",
        "priceFormatted": "₹16,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/f947e99b7f0327.webp",
          "/images/mumbai/a87f8822a0faf0.webp",
          "/images/mumbai/18f377ac7e2679.webp",
          "/images/mumbai/601e63e81c9182.webp",
          "/images/mumbai/280893ae30711d.webp"
        ]
      },
      {
        "id": 61,
        "name": "Cowrks Prudential",
        "badge": "Popular",
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹19,999",
        "period": "/ Month",
        "priceFormatted": "₹19,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b6a090d1050b5d.webp",
          "/images/mumbai/b7a824a0aa4c92.webp",
          "/images/mumbai/f9faccbb9fc4a7.webp",
          "/images/mumbai/ae379d1fb92fdd.webp",
          "/images/mumbai/bef575c879947f.webp",
          "/images/mumbai/49dcc17e32c47f.webp",
          "/images/mumbai/bfe61934882b14.webp",
          "/images/mumbai/63d4b3bd10c09b.webp"
        ]
      },
      {
        "id": 62,
        "name": "Incuspaze Ackruti Star",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹15,999",
        "period": "/ Month",
        "priceFormatted": "₹15,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2584c3401a0ff7.webp",
          "/images/mumbai/3e4ad7eee42139.webp",
          "/images/mumbai/d87d14ea62d327.webp",
          "/images/mumbai/0da38c6960b574.webp",
          "/images/mumbai/dc69663dce88a7.webp",
          "/images/mumbai/5c5d9f7bb8589b.webp",
          "/images/mumbai/b26ef393c5e81c.webp",
          "/images/mumbai/8b5cb75f055ea2.webp",
          "/images/mumbai/fc97a53c987936.webp",
          "/images/mumbai/916ebf82587a0e.webp",
          "/images/mumbai/533047d3db2149.webp",
          "/images/mumbai/93a5dc2e596721.webp"
        ]
      },
      {
        "id": 63,
        "name": "Lets Work Runwal Square",
        "badge": "Popular",
        "rating": null,
        "area": "Mulund",
        "location": "Mulund, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/fd89e67d82c88a.webp",
          "/images/mumbai/ec7b59cf45afd4.webp",
          "/images/mumbai/b24d46b5c9a1f1.webp",
          "/images/mumbai/9e3676c063e5fe.webp",
          "/images/mumbai/402dbc015edb86.webp",
          "/images/mumbai/9c5d23451dffb7.webp",
          "/images/mumbai/8cc7190ecd7fd3.webp"
        ]
      },
      {
        "id": 64,
        "name": "Community Coworks Ackruti Trade Centre",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/745e82a1428848.webp",
          "/images/mumbai/5ed9db42c73db7.webp",
          "/images/mumbai/72d442656522e0.webp",
          "/images/mumbai/ea0ce5642cab82.webp",
          "/images/mumbai/2cc2314fd8b3b7.webp",
          "/images/mumbai/9cfceb84a0c271.webp",
          "/images/mumbai/f11a5c071649e9.webp",
          "/images/mumbai/8de6f83928d23d.webp"
        ]
      }
    ]
  ],
  [
    [
      {
        "id": 65,
        "name": "Incuspaze Hiranandani Lighthall Business Park",
        "badge": "Special Offer",
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹14,999",
        "period": "/ Month",
        "priceFormatted": "₹14,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/28403f262052e3.webp",
          "/images/mumbai/a0a1acfea6b7c9.webp",
          "/images/mumbai/8c720ff27e6e9b.webp",
          "/images/mumbai/e854d4c66a33d7.webp",
          "/images/mumbai/87937e97f19c49.webp",
          "/images/mumbai/ac66f9328d2025.webp"
        ]
      },
      {
        "id": 66,
        "name": "WorkCampus",
        "badge": "Popular",
        "rating": null,
        "area": "Kandivali West",
        "location": "Kandivali West, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/88485cd0229f42.webp",
          "/images/mumbai/25187c2381ced4.webp",
          "/images/mumbai/d2f858047e0163.webp",
          "/images/mumbai/3bf0c91dd54d10.webp",
          "/images/mumbai/cee091a30836f4.webp"
        ]
      },
      {
        "id": 67,
        "name": "WorkWave",
        "badge": "Popular",
        "rating": null,
        "area": "Mahim West",
        "location": "Mahim West, Mumbai",
        "price": "₹13,999",
        "period": "/ Month",
        "priceFormatted": "₹13,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/8eecb7540896e6.webp",
          "/images/mumbai/373513ce845aab.webp",
          "/images/mumbai/629e491f50c39d.webp",
          "/images/mumbai/e936f17e4594c3.webp",
          "/images/mumbai/2ec7b7b3ef0965.webp"
        ]
      },
      {
        "id": 68,
        "name": "Vatika Business Centre Trade Centre",
        "badge": "Popular",
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "₹26,999",
        "period": "/ Month",
        "priceFormatted": "₹26,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9a6d23a3efc795.webp",
          "/images/mumbai/c21b4afe2065b8.webp",
          "/images/mumbai/7e8a7bdca69bbb.webp",
          "/images/mumbai/9962a9bb2522a4.webp",
          "/images/mumbai/2e1a126df340dc.webp",
          "/images/mumbai/a49e52466ac4d8.webp"
        ]
      },
      {
        "id": 69,
        "name": "Mosaic Raaj Chambers",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹19,999",
        "period": "/ Month",
        "priceFormatted": "₹19,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9d4721ca81e452.webp",
          "/images/mumbai/20914d5ff86379.webp",
          "/images/mumbai/23e264739b973d.webp",
          "/images/mumbai/4fc07e4877837c.webp",
          "/images/mumbai/4adaecd0358769.webp",
          "/images/mumbai/a7a09dc2711f47.webp",
          "/images/mumbai/1787ba2a918d7d.webp",
          "/images/mumbai/185f5bbb83e672.webp"
        ]
      },
      {
        "id": 70,
        "name": "Samruddhi Associates",
        "badge": "Popular",
        "rating": null,
        "area": "Borivali West",
        "location": "Borivali West, Mumbai",
        "price": "₹8,999",
        "period": "/ Month",
        "priceFormatted": "₹8,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/f430ab2c4b95d5.webp",
          "/images/mumbai/0def077852e012.webp",
          "/images/mumbai/9a5d9ca03ab4ef.webp",
          "/images/mumbai/de790f05d73b43.webp"
        ]
      },
      {
        "id": 71,
        "name": "Star Coworking HMG House",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e38b99b4fecbb3.webp",
          "/images/mumbai/a31ab19dec2bcc.webp",
          "/images/mumbai/b2e5d9bef505a7.webp",
          "/images/mumbai/44eb5dd8f00eaa.webp",
          "/images/mumbai/384a695fc02d08.webp",
          "/images/mumbai/5b14e6cb404b48.webp",
          "/images/mumbai/d7156f12d62252.webp",
          "/images/mumbai/05af1eaffd4f92.webp",
          "/images/mumbai/0f747845527f9e.webp",
          "/images/mumbai/52d1f0ed3e90d5.webp"
        ]
      },
      {
        "id": 72,
        "name": "Resource Workspaces",
        "badge": "Popular",
        "rating": null,
        "area": "Chembur",
        "location": "Chembur, Mumbai",
        "price": "₹7,999",
        "period": "/ Month",
        "priceFormatted": "₹7,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/17129be4d90b87.webp",
          "/images/mumbai/11ac320bcbe46d.webp",
          "/images/mumbai/e97c533c2b2830.webp",
          "/images/mumbai/d2027ea6c06de7.webp",
          "/images/mumbai/127b576d8c275e.webp"
        ]
      }
    ],
    [
      {
        "id": 73,
        "name": "Of10",
        "badge": "Popular",
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹17,999",
        "period": "/ Month",
        "priceFormatted": "₹17,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/84632dd9594ebf.webp",
          "/images/mumbai/2e930dc53df296.webp",
          "/images/mumbai/3ddd066e0447a0.webp",
          "/images/mumbai/7ba818a15fb4af.webp",
          "/images/mumbai/c4b94302dfbe7c.webp",
          "/images/mumbai/9feb3f8fce8677.webp",
          "/images/mumbai/2077dd8f087d75.webp",
          "/images/mumbai/abc8496cbcba00.webp",
          "/images/mumbai/ab33afcb43661c.webp"
        ]
      },
      {
        "id": 74,
        "name": "Pinaki Workspace Lodha Supremus",
        "badge": "Popular",
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹18,999",
        "period": "/ Month",
        "priceFormatted": "₹18,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d4a45735e664c4.webp",
          "/images/mumbai/7ec3dfc83b09a8.webp",
          "/images/mumbai/ac1b215959a7a7.webp",
          "/images/mumbai/d363697eb3aaae.webp",
          "/images/mumbai/960f27f9133001.webp",
          "/images/mumbai/72d4f0feae62a8.webp",
          "/images/mumbai/9458759989e7bc.webp"
        ]
      },
      {
        "id": 75,
        "name": "Yesssworks 271 Business Park",
        "badge": "Popular",
        "rating": null,
        "area": "Goregaon",
        "location": "Goregaon, Mumbai",
        "price": "₹14,499",
        "period": "/ Month",
        "priceFormatted": "₹14,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/5544fa9cee4641.webp",
          "/images/mumbai/4d427841e36723.webp",
          "/images/mumbai/50d47827c73664.webp",
          "/images/mumbai/cdbbf100ccd166.webp",
          "/images/mumbai/121db360a5724f.webp",
          "/images/mumbai/4d7a8436914efe.webp",
          "/images/mumbai/5128c56ca5d1e5.webp",
          "/images/mumbai/3723eb20663fe8.webp",
          "/images/mumbai/4d3964a8f071f9.webp"
        ]
      },
      {
        "id": 76,
        "name": "Yesssworks Pinnacle Business Park",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b99fc25ef102a2.webp",
          "/images/mumbai/6ee7434129a183.webp",
          "/images/mumbai/b9a69bee441866.webp",
          "/images/mumbai/997c36c5897253.webp",
          "/images/mumbai/897cfc4c7e5d23.webp",
          "/images/mumbai/0a648f367e0fb1.webp",
          "/images/mumbai/a73b722b00d8a5.webp"
        ]
      },
      {
        "id": 77,
        "name": "YesssWorks Ackruti Softech Park",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹10,999",
        "period": "/ Month",
        "priceFormatted": "₹10,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/169cb4a03bae29.webp",
          "/images/mumbai/b95f39e7a6a572.webp",
          "/images/mumbai/e3e2db979b479c.webp",
          "/images/mumbai/f9471ca4b11a59.webp",
          "/images/mumbai/f0eaa199fb8d13.webp",
          "/images/mumbai/80ef1613b1558a.webp",
          "/images/mumbai/2f25f2ac84d245.webp"
        ]
      },
      {
        "id": 78,
        "name": "Rainbow Coworks",
        "badge": "Special Offer",
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/1e7ca4e94b86c5.webp",
          "/images/mumbai/e05bd2d4a3be15.webp",
          "/images/mumbai/370fd70efe91e7.webp",
          "/images/mumbai/771efba76da1f3.webp",
          "/images/mumbai/b7eaec3e170575.webp",
          "/images/mumbai/323e13dc7d0f04.webp",
          "/images/mumbai/ebdf5f03b137d4.webp",
          "/images/mumbai/994d0df76a7b12.webp"
        ]
      },
      {
        "id": 79,
        "name": "Teloz Spaces Synergy Business Park",
        "badge": "Popular",
        "rating": null,
        "area": "Goregaon",
        "location": "Goregaon, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/19de03128ef1e0.webp",
          "/images/mumbai/408d367ec32ea3.webp",
          "/images/mumbai/bbb91bcb7036cb.webp",
          "/images/mumbai/ee4632353adcbe.webp",
          "/images/mumbai/b09e374bac2a3c.webp",
          "/images/mumbai/b0f9c423a1757a.webp"
        ]
      },
      {
        "id": 80,
        "name": "Ausum Coworking & Business Centre",
        "badge": "Special Offer",
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "₹7,999",
        "period": "/ Month",
        "priceFormatted": "₹7,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d7f0b160ab6c7d.webp",
          "/images/mumbai/bd81242f802d0b.webp",
          "/images/mumbai/4b882423832b60.webp",
          "/images/mumbai/0a78b669d94743.webp",
          "/images/mumbai/34ad71cb0ab4e0.webp",
          "/images/mumbai/eeca1bed705b66.webp"
        ]
      }
    ],
    [
      {
        "id": 81,
        "name": "Globify",
        "badge": "Special Offer",
        "rating": null,
        "area": "Ghatkopar West",
        "location": "Ghatkopar West, Mumbai",
        "price": "₹8,999",
        "period": "/ Month",
        "priceFormatted": "₹8,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/4c3dbf10e71acf.webp",
          "/images/mumbai/c48abda150fff7.webp",
          "/images/mumbai/a0afac688701db.webp",
          "/images/mumbai/765bf42e5418d3.webp",
          "/images/mumbai/c8e2c2c31c6fa5.webp"
        ]
      },
      {
        "id": 82,
        "name": "Thinkers Nest",
        "badge": "Popular",
        "rating": null,
        "area": "Dadar",
        "location": "Dadar, Mumbai",
        "price": "₹8,499",
        "period": "/ Month",
        "priceFormatted": "₹8,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/44db7b7ca2d191.webp",
          "/images/mumbai/96a241df6e4562.webp",
          "/images/mumbai/caebc909867f7b.webp",
          "/images/mumbai/11f9a6786d7d6f.webp",
          "/images/mumbai/6ae0e95490327a.webp"
        ]
      },
      {
        "id": 83,
        "name": "Kontor Space",
        "badge": "Popular",
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "₹39,999",
        "period": "/ Month",
        "priceFormatted": "₹39,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9f76ba2a661094.webp",
          "/images/mumbai/08037ed046c367.webp",
          "/images/mumbai/a31f653bf29a92.webp",
          "/images/mumbai/eb25f957442b50.webp",
          "/images/mumbai/dfad841f460a5e.webp",
          "/images/mumbai/1971a340699992.webp",
          "/images/mumbai/469f805badd77d.webp"
        ]
      },
      {
        "id": 84,
        "name": "603 The Coworking Space Matulya Centre",
        "badge": "Special Offer",
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹10,999",
        "period": "/ Month",
        "priceFormatted": "₹10,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b23321e0d2d432.webp",
          "/images/mumbai/9ddf74623043a8.webp",
          "/images/mumbai/8335175b22a094.webp",
          "/images/mumbai/d01848eb16a378.webp",
          "/images/mumbai/b76210a9860c07.webp",
          "/images/mumbai/95aed923197906.webp",
          "/images/mumbai/bc1849e9c6e489.webp"
        ]
      },
      {
        "id": 85,
        "name": "Awfis VIOS Tower NCP",
        "badge": "Popular",
        "rating": null,
        "area": "Chembur",
        "location": "Chembur, Mumbai",
        "price": "₹15,999",
        "period": "/ Month",
        "priceFormatted": "₹15,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a31c3c9da64bb9.webp",
          "/images/mumbai/8d0e4bc441445e.webp",
          "/images/mumbai/8275a1bdd268aa.webp",
          "/images/mumbai/91171ea26c56c1.webp",
          "/images/mumbai/9700e754a6f90a.webp"
        ]
      },
      {
        "id": 86,
        "name": "Ecoworks Modi Business Park",
        "badge": "Popular",
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "₹10,499",
        "period": "/ Month",
        "priceFormatted": "₹10,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b0cbec8d5618bd.webp",
          "/images/mumbai/8cd04305e575a3.webp",
          "/images/mumbai/03800fd71128c0.webp",
          "/images/mumbai/99cd0b3339f576.webp",
          "/images/mumbai/731d2716274301.webp",
          "/images/mumbai/f95e115110ddcf.webp"
        ]
      },
      {
        "id": 87,
        "name": "Samruddhi Coworking",
        "badge": "Special Offer",
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "₹7,999",
        "period": "/ Month",
        "priceFormatted": "₹7,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a5b9aa29d6f40e.webp",
          "/images/mumbai/f25f6d5d5457a8.webp",
          "/images/mumbai/2afafa5b35eef7.webp",
          "/images/mumbai/b6af9bbf073cce.webp",
          "/images/mumbai/2d2adc97d5652d.webp"
        ]
      },
      {
        "id": 88,
        "name": "SOHO Architects",
        "badge": "Popular",
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹7,999",
        "period": "/ Month",
        "priceFormatted": "₹7,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/f45b5a10f28c16.webp",
          "/images/mumbai/63ea6e8791d724.webp",
          "/images/mumbai/9c641ed5c8346c.webp",
          "/images/mumbai/05fb12c818e64c.webp",
          "/images/mumbai/9d01b2dfc1706b.webp"
        ]
      }
    ],
    [
      {
        "id": 89,
        "name": "EFC Offices Empire Tower",
        "badge": "Popular",
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/dee0a866386b5b.webp",
          "/images/mumbai/805d4b380c1d33.webp",
          "/images/mumbai/d65097666b0b6c.webp",
          "/images/mumbai/df364c7501cb65.webp",
          "/images/mumbai/19c8a6e40dc05f.webp",
          "/images/mumbai/0f500303482c67.webp"
        ]
      },
      {
        "id": 90,
        "name": "Cowork Collision",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹8,499",
        "period": "/ Month",
        "priceFormatted": "₹8,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/3069ca71d1f383.webp",
          "/images/mumbai/d7afb56fc87225.webp",
          "/images/mumbai/2caf9dee81a2e0.webp",
          "/images/mumbai/54462e7692620b.webp",
          "/images/mumbai/3d41cd80a31763.webp",
          "/images/mumbai/747e9c5eacf91e.webp"
        ]
      },
      {
        "id": 91,
        "name": "Spartan Cowork Crystal Plaza",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹7,999",
        "period": "/ Month",
        "priceFormatted": "₹7,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/3af25e36baf80f.webp",
          "/images/mumbai/58cb8c16e28a18.webp",
          "/images/mumbai/8cbafe0c4754af.webp",
          "/images/mumbai/bf7b8cd67b44b7.webp",
          "/images/mumbai/cbbbd9caa19cf8.webp"
        ]
      },
      {
        "id": 92,
        "name": "Millennial Pod",
        "badge": "Popular",
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹14,999",
        "period": "/ Month",
        "priceFormatted": "₹14,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/eafbecdf75ea38.webp",
          "/images/mumbai/eddb6ec50b55ff.webp",
          "/images/mumbai/3b6d7bfb3e8005.webp",
          "/images/mumbai/002090315cabf8.webp",
          "/images/mumbai/0924d51655aaeb.webp",
          "/images/mumbai/f2ad46aece5068.webp",
          "/images/mumbai/7829fa03797fae.webp",
          "/images/mumbai/49e15f8b18ac39.webp",
          "/images/mumbai/947d917b044860.webp"
        ]
      },
      {
        "id": 93,
        "name": "TriggerXchange",
        "badge": "Popular",
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹9,499",
        "period": "/ Month",
        "priceFormatted": "₹9,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2da04a034ada42.webp",
          "/images/mumbai/4c55a5274885b4.webp",
          "/images/mumbai/fade8d40f24361.webp",
          "/images/mumbai/a6e3225ec7524b.webp",
          "/images/mumbai/e3542dd65747f9.webp"
        ]
      },
      {
        "id": 94,
        "name": "Kontor Space",
        "badge": "Popular",
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/4221d83eb16f31.webp",
          "/images/mumbai/ba562c1c96402c.webp",
          "/images/mumbai/72c62e60b82a80.webp",
          "/images/mumbai/b093b6df45f271.webp",
          "/images/mumbai/8a74cd7f34deff.webp",
          "/images/mumbai/7407ebed002e35.webp"
        ]
      },
      {
        "id": 95,
        "name": "EsziWorkN The Capital",
        "badge": "Special Offer",
        "rating": null,
        "area": "Bandra East",
        "location": "Bandra East, Mumbai",
        "price": "₹19,999",
        "period": "/ Month",
        "priceFormatted": "₹19,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/0c9eadf4a13f3b.webp",
          "/images/mumbai/c78dd267174682.webp",
          "/images/mumbai/7a0c139cd5bcfd.webp",
          "/images/mumbai/130f621c7430b0.webp",
          "/images/mumbai/e2742e98657ed1.webp",
          "/images/mumbai/f59a06f9344939.webp",
          "/images/mumbai/f86251af3c0f15.webp"
        ]
      },
      {
        "id": 96,
        "name": "Apeejay Business Centre",
        "badge": "Popular",
        "rating": null,
        "area": "Churchgate",
        "location": "Churchgate, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b4862c337ac00c.webp",
          "/images/mumbai/2ef5d63d17fe6c.webp",
          "/images/mumbai/1ef493b6dd45ae.webp",
          "/images/mumbai/b3eb117ea1d328.webp",
          "/images/mumbai/3c33d91dc50590.webp"
        ]
      }
    ]
  ],
  [
    [
      {
        "id": 97,
        "name": "101 Workshare Vibe",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹8,999",
        "period": "/ Month",
        "priceFormatted": "₹8,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/cf7b6c9c78b65e.webp",
          "/images/mumbai/eaf51c81845f05.webp",
          "/images/mumbai/a5904736f44424.webp",
          "/images/mumbai/06bb7d00559e37.webp",
          "/images/mumbai/1bdf39aba6debb.webp"
        ]
      },
      {
        "id": 98,
        "name": "Famous Working Company",
        "badge": "Popular",
        "rating": null,
        "area": "Worli",
        "location": "Worli, Mumbai",
        "price": "₹16,999",
        "period": "/ Month",
        "priceFormatted": "₹16,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/135b7692429845.webp",
          "/images/mumbai/8de0f4d34d2062.webp",
          "/images/mumbai/3e23b786aeda90.webp",
          "/images/mumbai/b56f0d798c76b6.webp",
          "/images/mumbai/e642bdeda1d833.webp",
          "/images/mumbai/c89ade6ffd7c68.webp",
          "/images/mumbai/67ef1e96e74853.webp",
          "/images/mumbai/b05fa7eef2f3e6.webp"
        ]
      },
      {
        "id": 99,
        "name": "Regus Duru House",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹12,999",
        "period": "/ Month",
        "priceFormatted": "₹12,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/503c4ef0cd5d0a.webp",
          "/images/mumbai/8949a8b2204001.webp",
          "/images/mumbai/2274ef2e5ae1cb.webp",
          "/images/mumbai/8349a1088015f3.webp",
          "/images/mumbai/8cce0410799da6.webp",
          "/images/mumbai/aad5cb96b88709.webp"
        ]
      },
      {
        "id": 100,
        "name": "Garage Coworks",
        "badge": "Popular",
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹13,999",
        "period": "/ Month",
        "priceFormatted": "₹13,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e10e49a7791279.webp",
          "/images/mumbai/d99782dbef2660.webp",
          "/images/mumbai/8866c8f5e19043.webp",
          "/images/mumbai/fa8022144b2059.webp",
          "/images/mumbai/c1444a7f435087.webp",
          "/images/mumbai/fd308f33c5c278.webp",
          "/images/mumbai/abc2ce6b249e1e.webp"
        ]
      },
      {
        "id": 101,
        "name": "Regus Kaledonia",
        "badge": "Special Offer",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹13,999",
        "period": "/ Month",
        "priceFormatted": "₹13,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/429248e8350522.webp",
          "/images/mumbai/a64e502e390918.webp",
          "/images/mumbai/97aa91442822d9.webp",
          "/images/mumbai/d84abb3370b3a4.webp",
          "/images/mumbai/5e2b82b87bfe07.webp",
          "/images/mumbai/acf44e38368f54.webp",
          "/images/mumbai/1e6e525d14ae42.webp",
          "/images/mumbai/4dd1a8a55d0f9c.webp"
        ]
      },
      {
        "id": 102,
        "name": "The Quorum",
        "badge": "Popular",
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹19,999",
        "period": "/ Month",
        "priceFormatted": "₹19,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/c8e44fc67ff969.webp",
          "/images/mumbai/243f19bf10d9a1.webp",
          "/images/mumbai/3ff8e827fe0a40.webp",
          "/images/mumbai/cf7c30cc971dfb.webp",
          "/images/mumbai/0f999139e28436.webp"
        ]
      },
      {
        "id": 103,
        "name": "Regus Corporate Park II",
        "badge": "Near Metro",
        "rating": null,
        "area": "Chembur",
        "location": "Chembur, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/5015a8f00cd6aa.webp",
          "/images/mumbai/1ada8e71df1d8c.webp",
          "/images/mumbai/a320c3cc381d77.webp",
          "/images/mumbai/6f4a94699d76a8.webp",
          "/images/mumbai/12c28a224d0a79.webp",
          "/images/mumbai/1c0e574a55a1d7.webp"
        ]
      },
      {
        "id": 104,
        "name": "Regus Platina 11F BKC",
        "badge": "Premium",
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "₹17,699",
        "period": "/ Month",
        "priceFormatted": "₹17,699 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/295fc5226e708a.webp",
          "/images/mumbai/01bdd1c49ea1bd.webp",
          "/images/mumbai/79f12e35513c59.webp",
          "/images/mumbai/2691808c6e9706.webp",
          "/images/mumbai/a661adcecb0673.webp",
          "/images/mumbai/f83d4e4714f5bd.webp"
        ]
      }
    ],
    [
      {
        "id": 105,
        "name": "Accesswork",
        "badge": "Special Offer",
        "rating": null,
        "area": "Malad",
        "location": "Malad, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/02c85c0b64fdba.webp",
          "/images/mumbai/ea8459ddb9887e.webp",
          "/images/mumbai/c122d57ed97b0d.webp",
          "/images/mumbai/e2c83f25dd2f71.webp",
          "/images/mumbai/f1d73c72fb6a81.webp"
        ]
      },
      {
        "id": 106,
        "name": "Divine hub",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹7,999",
        "period": "/ Month",
        "priceFormatted": "₹7,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/08b57e5afe07ee.webp",
          "/images/mumbai/9ebab376a0e47f.webp",
          "/images/mumbai/a97304f52f11fe.webp",
          "/images/mumbai/68c684926a08e2.webp",
          "/images/mumbai/7341c02f326f0b.webp",
          "/images/mumbai/82c99cde0f6b51.webp"
        ]
      },
      {
        "id": 107,
        "name": "Blue Lotus WorkAdda",
        "badge": "Popular",
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "₹15,999",
        "period": "/ Month",
        "priceFormatted": "₹15,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e9dfc3786a6eea.webp",
          "/images/mumbai/ceca1b7fbafacc.webp",
          "/images/mumbai/0a62f3a54fe058.webp",
          "/images/mumbai/424ada38f543a5.webp",
          "/images/mumbai/72ba3c9377bb5e.webp",
          "/images/mumbai/405af09868976a.webp"
        ]
      },
      {
        "id": 108,
        "name": "Redbrick Offices Kaledonia",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹12,999",
        "period": "/ Month",
        "priceFormatted": "₹12,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/710b403a8c3122.webp",
          "/images/mumbai/02d7877e9e7b42.webp",
          "/images/mumbai/34e418a846d699.webp",
          "/images/mumbai/e43eed03e0eb40.webp",
          "/images/mumbai/3333b3c8600e27.webp",
          "/images/mumbai/1fc03f8bbc0b19.webp",
          "/images/mumbai/bab835a06b30cf.webp"
        ]
      },
      {
        "id": 109,
        "name": "Mumbai Coworking 2.0",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹15,999",
        "period": "/ Month",
        "priceFormatted": "₹15,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a7d345a97e6b0c.webp",
          "/images/mumbai/5ba20cc9bcd0dd.webp",
          "/images/mumbai/9269c36f7b8e94.webp",
          "/images/mumbai/2c5a355ae55c80.webp",
          "/images/mumbai/69c95a85d80dad.webp",
          "/images/mumbai/7cce11c95f28ee.webp",
          "/images/mumbai/01a6c3dd36100a.webp",
          "/images/mumbai/2eadf8f5b201fa.webp",
          "/images/mumbai/00bc1866f12ed7.webp",
          "/images/mumbai/e027ccf87b34ab.webp",
          "/images/mumbai/d22365e0981f43.webp",
          "/images/mumbai/56a4d5bad8fa72.webp"
        ]
      },
      {
        "id": 110,
        "name": "One Coworks",
        "badge": "Popular",
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹13,499",
        "period": "/ Month",
        "priceFormatted": "₹13,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/57600648959b2d.webp",
          "/images/mumbai/6998af8fdd1bd8.webp",
          "/images/mumbai/153752af9e14a9.webp",
          "/images/mumbai/1f52a216687fbd.webp",
          "/images/mumbai/2755d6083d2a44.webp",
          "/images/mumbai/3defd3e537b966.webp"
        ]
      },
      {
        "id": 111,
        "name": "Mumbai Coworks",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/579f39fe0b200c.webp",
          "/images/mumbai/3ac895584ddd76.webp",
          "/images/mumbai/55e463f37c024a.webp",
          "/images/mumbai/972c6402f7acd5.webp",
          "/images/mumbai/2ad53e555beb07.webp",
          "/images/mumbai/a390fd9baa4bff.webp"
        ]
      },
      {
        "id": 112,
        "name": "The Playce Marathon Maxima",
        "badge": "Popular",
        "rating": null,
        "area": "Mulund",
        "location": "Mulund, Mumbai",
        "price": "₹7,499",
        "period": "/ Month",
        "priceFormatted": "₹7,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/42d579866bd506.webp",
          "/images/mumbai/1e7dd2be3cefc5.webp",
          "/images/mumbai/bf9b6749076a4d.webp",
          "/images/mumbai/d5c96de40ae513.webp",
          "/images/mumbai/2a036d9fd7a0c6.webp",
          "/images/mumbai/ea4ebf683f5c33.webp"
        ]
      }
    ],
    [
      {
        "id": 113,
        "name": "Dextrus",
        "badge": "Popular",
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "₹24,499",
        "period": "/ Month",
        "priceFormatted": "₹24,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/dde1aa62d07508.webp",
          "/images/mumbai/511d04c7e9ccd7.webp",
          "/images/mumbai/6072086b627ef1.webp",
          "/images/mumbai/737f1c4966eb44.webp",
          "/images/mumbai/d731400fdd6af2.webp",
          "/images/mumbai/93c482f5f371ef.webp",
          "/images/mumbai/e259dc99e452a2.webp"
        ]
      },
      {
        "id": 114,
        "name": "603 The Coworking Space Makhija Arcade",
        "badge": "Popular",
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "₹12,999",
        "period": "/ Month",
        "priceFormatted": "₹12,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/6e4ad95e8e6049.webp",
          "/images/mumbai/90529a9348e13a.webp",
          "/images/mumbai/7dcd44b2426dd3.webp",
          "/images/mumbai/3d8158b1b2b720.webp",
          "/images/mumbai/eeca7168327dc1.webp",
          "/images/mumbai/93ad5fee33bf20.webp",
          "/images/mumbai/0ea733ce9dbd76.webp",
          "/images/mumbai/4383cb779e3db1.webp",
          "/images/mumbai/1e47e44ea17938.webp"
        ]
      },
      {
        "id": 115,
        "name": "YesssWorks Andheri - AT.",
        "badge": "Premium",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹12,999",
        "period": "/ Month",
        "priceFormatted": "₹12,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/289e3b17dc66ff.webp",
          "/images/mumbai/53f08b1508d75d.webp",
          "/images/mumbai/b69e784695f6e4.webp",
          "/images/mumbai/b647a17a3adf68.webp",
          "/images/mumbai/54f8f79c48c2ba.webp",
          "/images/mumbai/2956540cc6c689.webp",
          "/images/mumbai/860dacd8f1f3db.webp"
        ]
      },
      {
        "id": 116,
        "name": "Plug N Work",
        "badge": "Popular",
        "rating": null,
        "area": "Vile Parle",
        "location": "Vile Parle, Mumbai",
        "price": "₹15,999",
        "period": "/ Month",
        "priceFormatted": "₹15,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/089925521349dc.webp",
          "/images/mumbai/5498fc27364af2.webp",
          "/images/mumbai/3b4238f9a22103.webp",
          "/images/mumbai/b9162e81d2028b.webp",
          "/images/mumbai/836d5050913632.webp",
          "/images/mumbai/48c8f203d53990.webp",
          "/images/mumbai/fcdf8cf2399205.webp",
          "/images/mumbai/40a960ff5dd7af.webp",
          "/images/mumbai/898ed2a5cc5c91.webp"
        ]
      },
      {
        "id": 117,
        "name": "Awfis Raghuleela",
        "badge": "Popular",
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹7,999",
        "period": "/ Month",
        "priceFormatted": "₹7,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d64617ae46f0b2.webp",
          "/images/mumbai/f50bb9dc71f79b.webp",
          "/images/mumbai/e97b6af877b2f5.webp",
          "/images/mumbai/e026876f7c423b.webp",
          "/images/mumbai/ba03ddceec4d01.webp",
          "/images/mumbai/a7f29cdd82f921.webp"
        ]
      },
      {
        "id": 118,
        "name": "Golden Ratio",
        "badge": null,
        "rating": null,
        "area": "Goregaon West",
        "location": "Goregaon West, Mumbai",
        "price": "₹8,999",
        "period": "/ Month",
        "priceFormatted": "₹8,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/fd6433013a393e.webp",
          "/images/mumbai/327e83473cf990.webp",
          "/images/mumbai/cf761a3a4057f4.webp",
          "/images/mumbai/b5e3620f2caace.webp",
          "/images/mumbai/54904e47acc700.webp"
        ]
      },
      {
        "id": 119,
        "name": "Cowrks",
        "badge": "Popular",
        "rating": null,
        "area": "Worli",
        "location": "Worli, Mumbai",
        "price": "₹24,999",
        "period": "/ Month",
        "priceFormatted": "₹24,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/6d4fd116d7bd50.webp",
          "/images/mumbai/054266d2ab441c.webp",
          "/images/mumbai/6c96ed5ebecdb5.webp",
          "/images/mumbai/895d337e448834.webp",
          "/images/mumbai/1ede07589c0d8e.webp",
          "/images/mumbai/14782184b8ddea.webp"
        ]
      },
      {
        "id": 120,
        "name": "91Springboard Lotus",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/efa35215d4cf99.webp",
          "/images/mumbai/cdf61df2c1c682.webp",
          "/images/mumbai/35b46fa1ab699d.webp",
          "/images/mumbai/d0dda127377bd2.webp",
          "/images/mumbai/0aae0cda0dedac.webp",
          "/images/mumbai/77bec4e420b7d4.webp",
          "/images/mumbai/5b243b634cb2ab.webp",
          "/images/mumbai/4948e51109d974.webp"
        ]
      }
    ],
    [
      {
        "id": 121,
        "name": "Awfis R City Mall",
        "badge": "Popular",
        "rating": null,
        "area": "Vikhroli",
        "location": "Vikhroli, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9c6c5f4932db1b.webp",
          "/images/mumbai/b1ccfb22bc8372.webp",
          "/images/mumbai/4f8e847e69ddf4.webp",
          "/images/mumbai/1ff9abb01a5428.webp",
          "/images/mumbai/3536169fb4fc2b.webp"
        ]
      },
      {
        "id": 122,
        "name": "97 Tech Coworking",
        "badge": "Popular",
        "rating": null,
        "area": "Goregaon",
        "location": "Goregaon, Mumbai",
        "price": "₹7,999",
        "period": "/ Month",
        "priceFormatted": "₹7,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/8e6bb0d89b1b20.webp",
          "/images/mumbai/70235709c61226.webp",
          "/images/mumbai/2f93f539943209.webp",
          "/images/mumbai/dec82339b76c22.webp",
          "/images/mumbai/b94eb3d2cc3bf9.webp",
          "/images/mumbai/4ae6432b9d045a.webp"
        ]
      },
      {
        "id": 123,
        "name": "DevX Dynasty Business Park",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹13,999",
        "period": "/ Month",
        "priceFormatted": "₹13,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/f87b6ac9c4c6a4.webp",
          "/images/mumbai/8b213f40b3a183.webp",
          "/images/mumbai/35aa9cf22a7bb3.webp",
          "/images/mumbai/85c0dbeac34313.webp",
          "/images/mumbai/1a5dec868aa7ff.webp",
          "/images/mumbai/622db53291de00.webp",
          "/images/mumbai/4cf62a0059f67d.webp",
          "/images/mumbai/6ada87b938a9bb.webp"
        ]
      },
      {
        "id": 124,
        "name": "Community Coworks",
        "badge": "Popular",
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹10,499",
        "period": "/ Month",
        "priceFormatted": "₹10,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/f57a9c7eb81c57.webp",
          "/images/mumbai/0618d563546c63.webp",
          "/images/mumbai/7aa02eb7fa33f4.webp",
          "/images/mumbai/b09e2316750505.webp",
          "/images/mumbai/b2f152f669333d.webp"
        ]
      },
      {
        "id": 125,
        "name": "Kontor Space",
        "badge": "Premium",
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹10,999",
        "period": "/ Month",
        "priceFormatted": "₹10,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a7ce12e6558481.webp",
          "/images/mumbai/1875571630c8e9.webp",
          "/images/mumbai/5158c2e12ff55a.webp",
          "/images/mumbai/3731829cc697dd.webp",
          "/images/mumbai/9c2707b8f9c168.webp"
        ]
      },
      {
        "id": 126,
        "name": "Awfis Bellona",
        "badge": "Premium",
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "₹12,499",
        "period": "/ Month",
        "priceFormatted": "₹12,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/fc6c0de16592a5.webp",
          "/images/mumbai/362f246ee1512d.webp",
          "/images/mumbai/26f597627429cc.webp",
          "/images/mumbai/f6f3a31eaffced.webp"
        ]
      },
      {
        "id": 127,
        "name": "Simpliwork",
        "badge": "Premium",
        "rating": null,
        "area": "Vikhroli",
        "location": "Vikhroli, Mumbai",
        "price": "₹7,999",
        "period": "/ Month",
        "priceFormatted": "₹7,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/c124811bc00fcd.webp",
          "/images/mumbai/aa8a7ad5cc5e2f.webp",
          "/images/mumbai/a32bde77190806.webp",
          "/images/mumbai/4a4da880cbd8d2.webp"
        ]
      },
      {
        "id": 128,
        "name": "Apna Office",
        "badge": "Popular",
        "rating": null,
        "area": "Vashi",
        "location": "Vashi, Mumbai",
        "price": "₹7,999",
        "period": "/ Month",
        "priceFormatted": "₹7,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/13219f2d5349b6.webp",
          "/images/mumbai/b491e041706b6b.webp",
          "/images/mumbai/70f84d502ad1d5.webp",
          "/images/mumbai/2dfa63cba3e1b5.webp",
          "/images/mumbai/2688f94b24c9fa.webp",
          "/images/mumbai/3e551509f934b3.webp",
          "/images/mumbai/a1799ba6fc6f7e.webp"
        ]
      }
    ]
  ],
  [
    [
      {
        "id": 129,
        "name": "Bloomdesk Kandivali West",
        "badge": "Popular",
        "rating": null,
        "area": "Kandivali West",
        "location": "Kandivali West, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d8854ea4213ed0.webp",
          "/images/mumbai/fbdf228504bc40.webp",
          "/images/mumbai/ad2034b9ac7cf8.webp",
          "/images/mumbai/1c6d1379e9e4cc.webp",
          "/images/mumbai/b03a6b4815307e.webp"
        ]
      },
      {
        "id": 130,
        "name": "WorkLoft",
        "badge": "Special Offer",
        "rating": null,
        "area": "Churchgate",
        "location": "Churchgate, Mumbai",
        "price": "₹10,999",
        "period": "/ Month",
        "priceFormatted": "₹10,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/f92d40bf50b4cc.webp",
          "/images/mumbai/7da7245706af90.webp",
          "/images/mumbai/e74c4b07149638.webp",
          "/images/mumbai/23ec846e802836.webp",
          "/images/mumbai/61ae3f42209daa.webp",
          "/images/mumbai/5ac3cf26a20987.webp",
          "/images/mumbai/9ae21b065797d4.webp"
        ]
      },
      {
        "id": 131,
        "name": "Kowork",
        "badge": "Popular",
        "rating": null,
        "area": "Borivali West",
        "location": "Borivali West, Mumbai",
        "price": "₹7,999",
        "period": "/ Month",
        "priceFormatted": "₹7,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d5069e1c34fdcb.webp",
          "/images/mumbai/c285ff6f73ab24.webp",
          "/images/mumbai/6a3241442318c0.webp",
          "/images/mumbai/1acfda6e4dc18e.webp",
          "/images/mumbai/07df63bc049143.webp"
        ]
      },
      {
        "id": 132,
        "name": "The Workables",
        "badge": "Popular",
        "rating": null,
        "area": "Borivali West",
        "location": "Borivali West, Mumbai",
        "price": "₹19,999",
        "period": "/ Month",
        "priceFormatted": "₹19,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b99a05bd475e33.webp",
          "/images/mumbai/1d2d69a3e1c0f8.webp",
          "/images/mumbai/b24ce2d5189f7f.webp",
          "/images/mumbai/8e9695154b030e.webp",
          "/images/mumbai/18699792eb2897.webp"
        ]
      },
      {
        "id": 133,
        "name": "Redbrick Offices",
        "badge": "Popular",
        "rating": null,
        "area": "Thane West",
        "location": "Thane West, Mumbai",
        "price": "₹8,999",
        "period": "/ Month",
        "priceFormatted": "₹8,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/cce1f5e4553710.webp",
          "/images/mumbai/8a84275590e0ab.webp",
          "/images/mumbai/b3a7d374ed8af4.webp",
          "/images/mumbai/eee66ef444a37c.webp",
          "/images/mumbai/cd2aa1cb976593.webp"
        ]
      },
      {
        "id": 134,
        "name": "Collaborate Hub",
        "badge": "Popular",
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹7,999",
        "period": "/ Month",
        "priceFormatted": "₹7,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/60a68b8c5f5a74.webp",
          "/images/mumbai/86f5a4776327b9.webp",
          "/images/mumbai/18f0159d413c07.webp",
          "/images/mumbai/8f59ac88e98ae3.webp",
          "/images/mumbai/e3a490845dce4f.webp",
          "/images/mumbai/9f8fde04fd2066.webp"
        ]
      },
      {
        "id": 135,
        "name": "Hour Space",
        "badge": "Popular",
        "rating": null,
        "area": "Colaba",
        "location": "Colaba, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/677d75cde90674.webp",
          "/images/mumbai/afd46ff929b8e1.webp",
          "/images/mumbai/dcbb68e5bf4e07.webp",
          "/images/mumbai/08f53a2cdccd6d.webp",
          "/images/mumbai/c4c1c37a37a592.webp",
          "/images/mumbai/8999dddb29c8d6.webp",
          "/images/mumbai/1bd6fec3716009.webp"
        ]
      },
      {
        "id": 136,
        "name": "Enjoy Coworking Space",
        "badge": null,
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/ee7001e1230635.webp",
          "/images/mumbai/750475ace39188.webp",
          "/images/mumbai/57840a46ce9056.webp",
          "/images/mumbai/1084359118da1a.webp",
          "/images/mumbai/194a437ba868f0.webp",
          "/images/mumbai/95f807e5c5de61.webp"
        ]
      }
    ],
    [
      {
        "id": 137,
        "name": "Innov8 Kalpataru Prime",
        "badge": null,
        "rating": null,
        "area": "Thane West",
        "location": "Thane West, Mumbai",
        "price": "₹13,999",
        "period": "/ Month",
        "priceFormatted": "₹13,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/c6a34b602d03c3.webp",
          "/images/mumbai/ed376e0bc4f34a.webp",
          "/images/mumbai/accf67b644d9b3.webp",
          "/images/mumbai/fe68ee83cb2ee7.webp",
          "/images/mumbai/18db507c7a48bd.webp"
        ]
      },
      {
        "id": 138,
        "name": "Workbay Coworking Deccan House",
        "badge": "Popular",
        "rating": null,
        "area": "Bandra West",
        "location": "Bandra West, Mumbai",
        "price": "₹18,499",
        "period": "/ Month",
        "priceFormatted": "₹18,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/c9972b9e562b96.webp",
          "/images/mumbai/66bfacf9a76f72.webp",
          "/images/mumbai/57edb0a4678a92.webp",
          "/images/mumbai/906520828792b6.webp",
          "/images/mumbai/f36778c9b1811a.webp"
        ]
      },
      {
        "id": 139,
        "name": "Cowork30",
        "badge": "Special Offer",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹8,999",
        "period": "/ Month",
        "priceFormatted": "₹8,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/31bb8a0a3c3432.webp",
          "/images/mumbai/9adbd127a3046a.webp",
          "/images/mumbai/5fa0c5253d887b.webp",
          "/images/mumbai/e17dec73067a74.webp",
          "/images/mumbai/3efcf9ecb5cf55.webp"
        ]
      },
      {
        "id": 140,
        "name": "Inspire Cospaces Boston House",
        "badge": "Special Offer",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹15,999",
        "period": "/ Month",
        "priceFormatted": "₹15,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/354105e47a2ccb.webp",
          "/images/mumbai/a679e1a52b6996.webp",
          "/images/mumbai/a75df4a90674f6.webp",
          "/images/mumbai/944f587d6db08b.webp",
          "/images/mumbai/fb5248d76bb566.webp"
        ]
      },
      {
        "id": 141,
        "name": "Officebing - Rupa Solitaire",
        "badge": null,
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹7,999",
        "period": "/ Month",
        "priceFormatted": "₹7,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/552ecb6f01742b.webp",
          "/images/mumbai/5c7f0ca7465439.webp",
          "/images/mumbai/0b13c8ff9c9a0c.webp",
          "/images/mumbai/818b4d2d4265ec.webp"
        ]
      },
      {
        "id": 142,
        "name": "Ascend Cowork",
        "badge": null,
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/202f0f31842a8d.webp",
          "/images/mumbai/5beec5f372505b.webp",
          "/images/mumbai/0fb851b9bbd960.webp",
          "/images/mumbai/f5516aa38e40f7.webp",
          "/images/mumbai/dfab549a2eb14c.webp"
        ]
      },
      {
        "id": 143,
        "name": "Vibrant Business Centre",
        "badge": "Popular",
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/ae21a3b1512e2f.webp",
          "/images/mumbai/0a993c9c69ab82.webp",
          "/images/mumbai/dede0d91c8a69c.webp",
          "/images/mumbai/49471253e619a3.webp",
          "/images/mumbai/97de703f636eb5.webp"
        ]
      },
      {
        "id": 144,
        "name": "Vatika Business Centre Supreme Business Park",
        "badge": "Popular",
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹21,999",
        "period": "/ Month",
        "priceFormatted": "₹21,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d8f5c7ff82cde0.webp",
          "/images/mumbai/e707d31283ce36.webp",
          "/images/mumbai/9b2898f8879e44.webp",
          "/images/mumbai/9f6bd13edd1679.webp",
          "/images/mumbai/59c951c3da3aef.webp",
          "/images/mumbai/41ac30b1f99d28.webp"
        ]
      }
    ],
    [
      {
        "id": 145,
        "name": "Vikas Hub",
        "badge": "Popular",
        "rating": null,
        "area": "Chembur",
        "location": "Chembur, Mumbai",
        "price": "₹13,999",
        "period": "/ Month",
        "priceFormatted": "₹13,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/ef905b02bc6faf.webp",
          "/images/mumbai/705b0514793028.webp",
          "/images/mumbai/9b4c772a12a353.webp",
          "/images/mumbai/7598bd5db02f86.webp",
          "/images/mumbai/1467994876698d.webp",
          "/images/mumbai/74dcb7c4681a63.webp",
          "/images/mumbai/957b0f0a3343c2.webp"
        ]
      },
      {
        "id": 146,
        "name": "Officebing Kailash Business Park",
        "badge": null,
        "rating": null,
        "area": "Vikhroli West",
        "location": "Vikhroli West, Mumbai",
        "price": "₹13,999",
        "period": "/ Month",
        "priceFormatted": "₹13,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/7229269cfa00f1.webp",
          "/images/mumbai/7f2a2ecc896e77.webp",
          "/images/mumbai/6f35fed15f6646.webp",
          "/images/mumbai/7fa02ec2a668c4.webp",
          "/images/mumbai/e073b9d750989d.webp",
          "/images/mumbai/664364ac844939.webp",
          "/images/mumbai/99b1891dab4f51.webp"
        ]
      },
      {
        "id": 147,
        "name": "Flexiworks",
        "badge": null,
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹11,000",
        "period": "/ Month",
        "priceFormatted": "₹11,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/5566ff766ff35a.webp",
          "/images/mumbai/0f93df20315b1f.webp",
          "/images/mumbai/c9fa090d20cbbd.webp",
          "/images/mumbai/efdc077c721ed1.webp",
          "/images/mumbai/6ebfcb3fcb5f1a.webp"
        ]
      },
      {
        "id": 148,
        "name": "Innov8 Peninsula Business Park",
        "badge": "Premium",
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹21,999",
        "period": "/ Month",
        "priceFormatted": "₹21,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/03402bdce7f893.webp",
          "/images/mumbai/70c1ecab86c5e3.webp",
          "/images/mumbai/61b340a674dbf3.webp",
          "/images/mumbai/95795746e150cc.webp"
        ]
      },
      {
        "id": 149,
        "name": "Momentum",
        "badge": "Near Metro",
        "rating": null,
        "area": "Fort",
        "location": "Fort, Mumbai",
        "price": "₹23,999",
        "period": "/ Month",
        "priceFormatted": "₹23,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2ea5e88da0b414.webp",
          "/images/mumbai/c70a94d6c31b0f.webp",
          "/images/mumbai/23bee13a831b9c.webp",
          "/images/mumbai/96bf6ca68905cb.webp",
          "/images/mumbai/3e613afc69be4a.webp",
          "/images/mumbai/060d35f4fe2f73.webp",
          "/images/mumbai/549eac81d00859.webp",
          "/images/mumbai/751f01dd1a6e9a.webp",
          "/images/mumbai/005a42993661f9.webp",
          "/images/mumbai/4b3b65604be66d.webp"
        ]
      },
      {
        "id": 150,
        "name": "Canvas CoWorks",
        "badge": null,
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a9fb1765a646b2.webp",
          "/images/mumbai/57f583217771ff.webp",
          "/images/mumbai/ff41d63a437cd5.webp",
          "/images/mumbai/6154c1497e0785.webp",
          "/images/mumbai/4a0cdad60e239a.webp",
          "/images/mumbai/b623a05020b06b.webp"
        ]
      },
      {
        "id": 151,
        "name": "Autopilot Offices",
        "badge": "Special Offer",
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹16,999",
        "period": "/ Month",
        "priceFormatted": "₹16,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/de5db60ac748ab.webp",
          "/images/mumbai/ddd9a48d461c47.webp",
          "/images/mumbai/50342f3c6fa354.webp",
          "/images/mumbai/7f752723e231a1.webp",
          "/images/mumbai/03ff99225e66ed.webp",
          "/images/mumbai/52ac1f6b8787d8.webp",
          "/images/mumbai/6e0247b12602bf.webp",
          "/images/mumbai/813352eeb0c7eb.webp",
          "/images/mumbai/5dfd23831865ac.webp"
        ]
      },
      {
        "id": 152,
        "name": "Workinger",
        "badge": null,
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2d24e6a16c0324.webp",
          "/images/mumbai/dba85017177aae.webp",
          "/images/mumbai/706e537c10a452.webp",
          "/images/mumbai/26c12261a9378f.webp",
          "/images/mumbai/19fbc69bbc45e9.webp",
          "/images/mumbai/f387512cf14768.webp",
          "/images/mumbai/e9fd9541224e2a.webp",
          "/images/mumbai/61ae5d4357e3fb.webp",
          "/images/mumbai/7caee6bfd86ab6.webp"
        ]
      }
    ],
    [
      {
        "id": 153,
        "name": "Letswork",
        "badge": "Popular",
        "rating": null,
        "area": "Mulund West",
        "location": "Mulund West, Mumbai",
        "price": "₹13,999",
        "period": "/ Month",
        "priceFormatted": "₹13,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2b71c24eb11eb8.webp",
          "/images/mumbai/5be7d76862a1e6.webp",
          "/images/mumbai/38aac0d09ce945.webp",
          "/images/mumbai/bdeabaf5c367ec.webp"
        ]
      },
      {
        "id": 154,
        "name": "Think Tank Coworking Space",
        "badge": "Special Offer",
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹12,999",
        "period": "/ Month",
        "priceFormatted": "₹12,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/80c6e3adc75680.webp",
          "/images/mumbai/1a37b7089debb9.webp",
          "/images/mumbai/24b8ac989a9c2c.webp",
          "/images/mumbai/c1cb90c5ec4c86.webp"
        ]
      },
      {
        "id": 155,
        "name": "Instinct Innovations",
        "badge": "Special Offer",
        "rating": null,
        "area": "Goregaon",
        "location": "Goregaon, Mumbai",
        "price": "₹12,499",
        "period": "/ Month",
        "priceFormatted": "₹12,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9d837b05604db9.webp",
          "/images/mumbai/3565bb5c82f764.webp",
          "/images/mumbai/3d4e6c93048fc3.webp",
          "/images/mumbai/921f62db6b5684.webp",
          "/images/mumbai/392c2fd3eba589.webp",
          "/images/mumbai/b946a0b3fe9a7c.webp"
        ]
      },
      {
        "id": 156,
        "name": "Studwork CoWorking",
        "badge": null,
        "rating": null,
        "area": "Sakinaka",
        "location": "Sakinaka, Mumbai",
        "price": "₹14,999",
        "period": "/ Month",
        "priceFormatted": "₹14,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d173f72e659f6d.webp",
          "/images/mumbai/fba7df2a4592ed.webp",
          "/images/mumbai/49e27b1ca0f73f.webp",
          "/images/mumbai/535f01e6909a0c.webp",
          "/images/mumbai/538a86ed31e065.webp",
          "/images/mumbai/b1fde60f7cdf18.webp",
          "/images/mumbai/3e775cc64edefd.webp",
          "/images/mumbai/5b0cae4beacf81.webp"
        ]
      },
      {
        "id": 157,
        "name": "Alloy Workspaces",
        "badge": "Near Metro",
        "rating": null,
        "area": "Deonar",
        "location": "Deonar, Mumbai",
        "price": "₹10,999",
        "period": "/ Month",
        "priceFormatted": "₹10,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9ea7316842ada4.webp",
          "/images/mumbai/2c5455118769fe.webp",
          "/images/mumbai/b77471a5f4b3ce.webp",
          "/images/mumbai/42a0762318001d.webp",
          "/images/mumbai/e07e0e6d0d202e.webp",
          "/images/mumbai/45093283037759.webp"
        ]
      },
      {
        "id": 158,
        "name": "Officino Co Working space",
        "badge": null,
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹14,999",
        "period": "/ Month",
        "priceFormatted": "₹14,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2f570e4d8bf583.webp",
          "/images/mumbai/fdb653283b45ba.webp",
          "/images/mumbai/df24d58b52119a.webp",
          "/images/mumbai/7a6c00acf4fe49.webp"
        ]
      },
      {
        "id": 159,
        "name": "Yanisa Coworking",
        "badge": "Popular",
        "rating": null,
        "area": "Mulund West",
        "location": "Mulund West, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/fc9f2141e619e1.webp",
          "/images/mumbai/ee33340c17206c.webp",
          "/images/mumbai/c08202ec8b33af.webp",
          "/images/mumbai/e0090585ffe6ac.webp",
          "/images/mumbai/1832ab9b33b307.webp",
          "/images/mumbai/9ad2be5e62bf23.webp"
        ]
      },
      {
        "id": 160,
        "name": "The Founders Coworks",
        "badge": "Popular",
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹14,999",
        "period": "/ Month",
        "priceFormatted": "₹14,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/311ccd939f219d.webp",
          "/images/mumbai/aed184ba443bc8.webp",
          "/images/mumbai/f94f528dc1914b.webp",
          "/images/mumbai/45433c5dc526c9.webp",
          "/images/mumbai/65b555b4572731.webp"
        ]
      }
    ]
  ],
  [
    [
      {
        "id": 161,
        "name": "GRD Cello Triumph",
        "badge": "Special Offer",
        "rating": null,
        "area": "Goregaon East",
        "location": "Goregaon East, Mumbai",
        "price": "₹11,999",
        "period": "/ Month",
        "priceFormatted": "₹11,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/780bacf08eaf7e.webp",
          "/images/mumbai/a5056a8841d548.webp",
          "/images/mumbai/e6fbb4ae66428a.webp",
          "/images/mumbai/132bf8591a6a2e.webp",
          "/images/mumbai/1e4c3f376b4e51.webp"
        ]
      },
      {
        "id": 162,
        "name": "108work",
        "badge": "Special Offer",
        "rating": null,
        "area": "Chembur",
        "location": "Chembur, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/25e8fec00e5c46.webp",
          "/images/mumbai/bbd7eb4a71f011.webp",
          "/images/mumbai/586d7b9749c029.webp",
          "/images/mumbai/1489dcc3a0eac7.webp",
          "/images/mumbai/2de2e2fe31d5c0.webp",
          "/images/mumbai/b1d45f9d061f08.webp"
        ]
      },
      {
        "id": 163,
        "name": "Connekt BKC",
        "badge": "Premium",
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "₹39,999",
        "period": "/ Month",
        "priceFormatted": "₹39,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/98c487b394abc7.webp",
          "/images/mumbai/e0983ae48ac301.webp",
          "/images/mumbai/7a7f73904951d9.webp",
          "/images/mumbai/654a4daae09d39.webp",
          "/images/mumbai/9125719e0402bd.webp",
          "/images/mumbai/dd7366bb7a2fe2.webp",
          "/images/mumbai/4f0e38e4502b72.webp",
          "/images/mumbai/128e25dbdd6fb6.webp",
          "/images/mumbai/53a9c00963c2c3.webp",
          "/images/mumbai/1503b71639fed8.webp",
          "/images/mumbai/205b77e0bdd03c.webp"
        ]
      },
      {
        "id": 164,
        "name": "My Branch",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹9,000",
        "period": "/ Month",
        "priceFormatted": "₹9,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/19af7126f2c9c1.webp",
          "/images/mumbai/52fe1c812d4083.webp",
          "/images/mumbai/cc50223de70904.webp",
          "/images/mumbai/c1b7acee42015c.webp",
          "/images/mumbai/190471306aa2f5.webp",
          "/images/mumbai/1225088ed5b18f.webp",
          "/images/mumbai/81a65cd7db480f.webp",
          "/images/mumbai/87b27c2438095c.webp"
        ]
      },
      {
        "id": 165,
        "name": "WeWork",
        "badge": null,
        "rating": null,
        "area": "Lightbridge",
        "location": "Lightbridge, Mumbai",
        "price": "₹25,000",
        "period": "/ Month",
        "priceFormatted": "₹25,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/baf12ca9e137af.webp",
          "/images/mumbai/24582386490f56.webp",
          "/images/mumbai/800d39a13c7597.webp",
          "/images/mumbai/e77259094cbb11.webp",
          "/images/mumbai/9072f3666bdcfe.webp"
        ]
      },
      {
        "id": 166,
        "name": "Studiotab",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹8,000",
        "period": "/ Month",
        "priceFormatted": "₹8,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/8349dc7ced7476.webp",
          "/images/mumbai/190961bdf9208d.webp",
          "/images/mumbai/6f617b84c42e62.webp",
          "/images/mumbai/4a9ecd3eb0600c.webp"
        ]
      },
      {
        "id": 167,
        "name": "Redbrickoffices",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹9,000",
        "period": "/ Month",
        "priceFormatted": "₹9,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/7d1b7bcb7bc773.webp",
          "/images/mumbai/0998e1ba6b951e.webp"
        ]
      },
      {
        "id": 168,
        "name": "Idea Square Business Centre",
        "badge": null,
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹15,000",
        "period": "/ Month",
        "priceFormatted": "₹15,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/7aad0fbff1fdfd.webp",
          "/images/mumbai/d14f55c3a7fd0f.webp",
          "/images/mumbai/654c898ff8f839.webp",
          "/images/mumbai/7e043b7e4449da.webp",
          "/images/mumbai/422a21a90ffe58.webp",
          "/images/mumbai/5b655a321a0816.webp",
          "/images/mumbai/4dbe078a33455c.webp",
          "/images/mumbai/13278120d5cf16.webp"
        ]
      }
    ],
    [
      {
        "id": 169,
        "name": "Vibgyor infra decor pvt ltd.",
        "badge": null,
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/33155e70a0e3a7.webp",
          "/images/mumbai/3929065672facd.webp"
        ]
      },
      {
        "id": 170,
        "name": "CoWrks",
        "badge": null,
        "rating": null,
        "area": "Equinox",
        "location": "Equinox, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/10feea80f2dfbd.webp",
          "/images/mumbai/6b87774c871cca.webp",
          "/images/mumbai/207a18273947c7.webp",
          "/images/mumbai/da5dbf739b5d8f.webp",
          "/images/mumbai/a7b30275340668.webp",
          "/images/mumbai/545e0cb9140753.webp",
          "/images/mumbai/234ae8a4a9be81.webp"
        ]
      },
      {
        "id": 171,
        "name": "DA Co Working Spaces",
        "badge": null,
        "rating": null,
        "area": "Bandra East",
        "location": "Bandra East, Mumbai",
        "price": "₹14,999",
        "period": "/ Month",
        "priceFormatted": "₹14,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/48691b1cdb7068.webp",
          "/images/mumbai/52b3ab01695868.webp",
          "/images/mumbai/1cacea66e655e9.webp",
          "/images/mumbai/58f50e748f2ffd.webp",
          "/images/mumbai/077ad5d3700ff7.webp",
          "/images/mumbai/0aef72a7236098.webp",
          "/images/mumbai/1a0eac744e8d61.webp",
          "/images/mumbai/db57016017ba3b.webp"
        ]
      },
      {
        "id": 172,
        "name": "Kontor Space",
        "badge": null,
        "rating": null,
        "area": "Bandra",
        "location": "Bandra, Mumbai",
        "price": "₹40,000",
        "period": "/ Month",
        "priceFormatted": "₹40,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d5ea2d8b062be5.webp",
          "/images/mumbai/72847028681ca2.webp",
          "/images/mumbai/3eb07827321411.webp",
          "/images/mumbai/56398204951968.webp",
          "/images/mumbai/4f28791f6c53e2.webp",
          "/images/mumbai/c093ac1c5697f1.webp",
          "/images/mumbai/ade4b2741e34e3.webp",
          "/images/mumbai/1dff5c3069bf38.webp"
        ]
      },
      {
        "id": 173,
        "name": "603 The CoWorking Space",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹15,000",
        "period": "/ Month",
        "priceFormatted": "₹15,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2d567ac84340fb.webp",
          "/images/mumbai/572bfdf5ff47fd.webp",
          "/images/mumbai/b047cb8d0625a1.webp",
          "/images/mumbai/3017e62ca5d450.webp",
          "/images/mumbai/98c19db3a04578.webp",
          "/images/mumbai/774cca4e304252.webp",
          "/images/mumbai/5ebbe975fed88f.webp"
        ]
      },
      {
        "id": 174,
        "name": "Property Manu Bhatia",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/ebef1309baa906.webp",
          "/images/mumbai/f364c087b7027c.webp"
        ]
      },
      {
        "id": 175,
        "name": "DBS Workspace",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹28,000",
        "period": "/ Month",
        "priceFormatted": "₹28,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/4dbd2126239581.webp",
          "/images/mumbai/5c0c20c052c4b8.webp"
        ]
      },
      {
        "id": 176,
        "name": "DBS",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/5e33dbce1507dd.webp",
          "/images/mumbai/b3f2b7b103b2c7.webp"
        ]
      }
    ],
    [
      {
        "id": 177,
        "name": "TBQ - The Business Quarter",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹27,000",
        "period": "/ Month",
        "priceFormatted": "₹27,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/3de862f921dccf.webp",
          "/images/mumbai/21e693e3036e3a.webp",
          "/images/mumbai/5bb5a13a8b3bc0.webp",
          "/images/mumbai/182e611e3a6984.webp",
          "/images/mumbai/07751831380163.webp"
        ]
      },
      {
        "id": 178,
        "name": "Redbrick Offices",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹30,000",
        "period": "/ Month",
        "priceFormatted": "₹30,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/669b0398db8e2f.webp",
          "/images/mumbai/de356c07b85587.webp",
          "/images/mumbai/b655f129f67777.webp",
          "/images/mumbai/9e99891919cffe.webp",
          "/images/mumbai/7146b734da3d90.webp",
          "/images/mumbai/7562e4006ff6ae.webp"
        ]
      },
      {
        "id": 179,
        "name": "Executive Spaces",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹12,000",
        "period": "/ Month",
        "priceFormatted": "₹12,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/7120e74aecc15d.webp",
          "/images/mumbai/fbfcad94cd0260.webp",
          "/images/mumbai/5254a9689bb49e.webp"
        ]
      },
      {
        "id": 180,
        "name": "Skyber Enterprises",
        "badge": null,
        "rating": null,
        "area": "Shanti Nagar",
        "location": "Shanti Nagar, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a4e2285d2ae9d2.webp",
          "/images/mumbai/597d62d583aba5.webp"
        ]
      },
      {
        "id": 181,
        "name": "DivineHub",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹7,500",
        "period": "/ Month",
        "priceFormatted": "₹7,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/bc8b9650b57696.webp",
          "/images/mumbai/b1337fde3d353c.webp"
        ]
      },
      {
        "id": 182,
        "name": "Spotlight Coworking",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹8,000",
        "period": "/ Month",
        "priceFormatted": "₹8,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/020cef8da3b87a.webp",
          "/images/mumbai/164b410f26e22e.webp",
          "/images/mumbai/def82989314b87.webp",
          "/images/mumbai/37f246dd92bf71.webp",
          "/images/mumbai/a5e64dae1afd50.webp",
          "/images/mumbai/6bfeba0769d7d9.webp",
          "/images/mumbai/1a110ea723e267.webp"
        ]
      },
      {
        "id": 183,
        "name": "Community coworks",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹14,000",
        "period": "/ Month",
        "priceFormatted": "₹14,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/4bb771342f90fc.webp",
          "/images/mumbai/f979f3bb17d937.webp",
          "/images/mumbai/0ef54deaac0420.webp"
        ]
      },
      {
        "id": 184,
        "name": "Kompass",
        "badge": null,
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹7,000",
        "period": "/ Month",
        "priceFormatted": "₹7,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/7cc7fc91ec908f.webp",
          "/images/mumbai/fb0a1645fa81af.webp",
          "/images/mumbai/777b3339d42286.webp"
        ]
      }
    ],
    [
      {
        "id": 185,
        "name": "Recreate Spaces",
        "badge": null,
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹10,000",
        "period": "/ Month",
        "priceFormatted": "₹10,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/487165e9bda3e6.webp",
          "/images/mumbai/9e2271e9a7a4c2.webp",
          "/images/mumbai/6d5791a3d9f895.webp",
          "/images/mumbai/7d5c03682d97be.webp",
          "/images/mumbai/526e30b0061fda.webp",
          "/images/mumbai/0cec588a46d6c3.webp"
        ]
      },
      {
        "id": 186,
        "name": "Spaces",
        "badge": null,
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/3755bd42ea62bb.webp",
          "/images/mumbai/50dbcd14d1a4dd.webp",
          "/images/mumbai/a900048a1e76b8.webp",
          "/images/mumbai/38f9faa508f35f.webp",
          "/images/mumbai/a05defdc1ac4ae.webp"
        ]
      },
      {
        "id": 187,
        "name": "Table Space",
        "badge": null,
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/6916bd41437dbc.webp",
          "/images/mumbai/5b015a98a7f890.webp",
          "/images/mumbai/cbca7724f618a4.webp",
          "/images/mumbai/d0abc81c22837d.webp",
          "/images/mumbai/ef9aa223474cdc.webp"
        ]
      },
      {
        "id": 188,
        "name": "Flignite Spaces",
        "badge": null,
        "rating": null,
        "area": "Dadar East",
        "location": "Dadar East, Mumbai",
        "price": "₹8,000",
        "period": "/ Month",
        "priceFormatted": "₹8,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d921cb3efbb62b.webp",
          "/images/mumbai/8b1411f7491d49.webp",
          "/images/mumbai/2eb336fee02de5.webp",
          "/images/mumbai/716907bf980335.webp",
          "/images/mumbai/779b1bccf85a04.webp"
        ]
      },
      {
        "id": 189,
        "name": "Awfis",
        "badge": null,
        "rating": null,
        "area": "Dadar West",
        "location": "Dadar West, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e2210af2a5b707.webp",
          "/images/mumbai/23058bdce6aa0c.webp",
          "/images/mumbai/7b28ca0b72bc86.webp",
          "/images/mumbai/3b64fe32fe551c.webp",
          "/images/mumbai/821d875cf73035.webp",
          "/images/mumbai/b6f14499f26e01.webp"
        ]
      },
      {
        "id": 190,
        "name": "Ram Mahal",
        "badge": null,
        "rating": null,
        "area": "Mahim",
        "location": "Mahim, Mumbai",
        "price": "₹5,500",
        "period": "/ Month",
        "priceFormatted": "₹5,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/261ac32c3b7bed.webp",
          "/images/mumbai/638aa3e7b3f8f1.webp"
        ]
      },
      {
        "id": 191,
        "name": "Blue Coworks",
        "badge": null,
        "rating": null,
        "area": "Worli",
        "location": "Worli, Mumbai",
        "price": "₹10,000",
        "period": "/ Month",
        "priceFormatted": "₹10,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/fb60514ca937da.webp",
          "/images/mumbai/27316c24de599d.webp",
          "/images/mumbai/1a7d2638025776.webp"
        ]
      },
      {
        "id": 192,
        "name": "Table Space",
        "badge": null,
        "rating": null,
        "area": "B Wing",
        "location": "B Wing, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b6596be5429d31.webp",
          "/images/mumbai/5a85b63ae7f3fd.webp",
          "/images/mumbai/b04bce59560de1.webp",
          "/images/mumbai/716fbba3d53b0a.webp",
          "/images/mumbai/f8727864ad68cf.webp"
        ]
      }
    ]
  ],
  [
    [
      {
        "id": 193,
        "name": "ORRITEL BUSINESS & ARBITRATION CENTRE",
        "badge": null,
        "rating": null,
        "area": "Kala Ghoda",
        "location": "Kala Ghoda, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/aa3690281aef77.webp",
          "/images/mumbai/4386a9e9207fc9.webp",
          "/images/mumbai/bf95b45c285fdc.webp",
          "/images/mumbai/973bb72a3ee359.webp",
          "/images/mumbai/3af03b284f8680.webp"
        ]
      },
      {
        "id": 194,
        "name": "WeWork",
        "badge": null,
        "rating": null,
        "area": "Nariman Point",
        "location": "Nariman Point, Mumbai",
        "price": "₹30,000",
        "period": "/ Month",
        "priceFormatted": "₹30,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/95457c3ab7faec.webp",
          "/images/mumbai/4054798ea6d792.webp",
          "/images/mumbai/d080868fc19c5b.webp",
          "/images/mumbai/15aa292f0941cb.webp"
        ]
      },
      {
        "id": 195,
        "name": "S G Spaces & Concepts Pvt Ltd",
        "badge": null,
        "rating": null,
        "area": "Fort",
        "location": "Fort, Mumbai",
        "price": "₹11,550",
        "period": "/ Month",
        "priceFormatted": "₹11,550 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/30869cc79d58c5.webp",
          "/images/mumbai/6ddcc0ceb1c57e.webp",
          "/images/mumbai/c84c4923558a72.webp"
        ]
      },
      {
        "id": 196,
        "name": "CST Co-working Space",
        "badge": null,
        "rating": null,
        "area": "Ballard Estate",
        "location": "Ballard Estate, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/6ef59810daec00.webp",
          "/images/mumbai/7a6b5cf41615f6.webp"
        ]
      },
      {
        "id": 197,
        "name": "PixDig Marketing",
        "badge": null,
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "₹12,000",
        "period": "/ Month",
        "priceFormatted": "₹12,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a9ce8cd32003fd.webp",
          "/images/mumbai/9b478ce99dabae.webp",
          "/images/mumbai/923548c9ae651f.webp",
          "/images/mumbai/bbbc766309dce7.webp",
          "/images/mumbai/44cf02cf20b76e.webp",
          "/images/mumbai/5b6f43a4a07895.webp"
        ]
      },
      {
        "id": 198,
        "name": "COWORKS BY STM",
        "badge": null,
        "rating": null,
        "area": "Nerul",
        "location": "Nerul, Mumbai",
        "price": "₹6,500",
        "period": "/ Month",
        "priceFormatted": "₹6,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e62902419d71dc.webp",
          "/images/mumbai/ee938fdd40639a.webp",
          "/images/mumbai/f6f20316e17b73.webp",
          "/images/mumbai/b7ef0fc088f4c6.webp",
          "/images/mumbai/004635357703db.webp"
        ]
      },
      {
        "id": 199,
        "name": "Redbrick",
        "badge": null,
        "rating": null,
        "area": "Juinagar",
        "location": "Juinagar, Mumbai",
        "price": "₹8,500",
        "period": "/ Month",
        "priceFormatted": "₹8,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/05ef0e590e8d17.webp",
          "/images/mumbai/f29ac575a9c226.webp",
          "/images/mumbai/e57e2ae158952b.webp",
          "/images/mumbai/3b8d1f5ad2a8c9.webp",
          "/images/mumbai/73acc5d458f24f.webp",
          "/images/mumbai/98cacd56bb63b1.webp",
          "/images/mumbai/c5dd5afef83434.webp",
          "/images/mumbai/03c154a48654bb.webp"
        ]
      },
      {
        "id": 200,
        "name": "My Branch",
        "badge": null,
        "rating": null,
        "area": "CBD Belapur",
        "location": "CBD Belapur, Mumbai",
        "price": "₹15,400",
        "period": "/ Month",
        "priceFormatted": "₹15,400 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2095492b5fd42d.webp",
          "/images/mumbai/9423cee582a80f.webp",
          "/images/mumbai/3a065211ad3185.webp",
          "/images/mumbai/4f771282d0edbc.webp",
          "/images/mumbai/c33f3a01945825.webp"
        ]
      }
    ],
    [
      {
        "id": 201,
        "name": "WorkLoft",
        "badge": null,
        "rating": null,
        "area": "CBD Belapur",
        "location": "CBD Belapur, Mumbai",
        "price": "₹9,000",
        "period": "/ Month",
        "priceFormatted": "₹9,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/6572ea0ca9b9fb.webp",
          "/images/mumbai/9671cc50a2a980.webp",
          "/images/mumbai/977d66a7f763e7.webp",
          "/images/mumbai/6d21e8e922238a.webp"
        ]
      },
      {
        "id": 202,
        "name": "Inspire Cospaces",
        "badge": null,
        "rating": null,
        "area": "Belapur",
        "location": "Belapur, Mumbai",
        "price": "₹8,800",
        "period": "/ Month",
        "priceFormatted": "₹8,800 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/5826862f4adf8c.webp",
          "/images/mumbai/7982dca814c43d.webp",
          "/images/mumbai/c511c8535bbd19.webp",
          "/images/mumbai/25cbad5a1f14c7.webp"
        ]
      },
      {
        "id": 203,
        "name": "School of RPA",
        "badge": null,
        "rating": null,
        "area": "Kharghar",
        "location": "Kharghar, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/bf5aa4a1fc2412.webp",
          "/images/mumbai/1a1d4d2d8b1c4a.webp"
        ]
      },
      {
        "id": 204,
        "name": "Ellora Fiesta",
        "badge": null,
        "rating": null,
        "area": "Sanpada",
        "location": "Sanpada, Mumbai",
        "price": "₹8,000",
        "period": "/ Month",
        "priceFormatted": "₹8,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/79343d04a583a2.webp",
          "/images/mumbai/f29faafa6e550e.webp",
          "/images/mumbai/249b2e37c58aef.webp",
          "/images/mumbai/31b3c8263b850d.webp"
        ]
      },
      {
        "id": 205,
        "name": "Swastik Mukherjee",
        "badge": null,
        "rating": null,
        "area": "Vashi",
        "location": "Vashi, Mumbai",
        "price": "₹7,00,00,000",
        "period": "/ Month",
        "priceFormatted": "₹7,00,00,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/823876da31a950.webp",
          "/images/mumbai/1a120e58347a9c.webp",
          "/images/mumbai/89505d59a1256b.webp"
        ]
      },
      {
        "id": 206,
        "name": "COWORKS BY STM",
        "badge": null,
        "rating": null,
        "area": "Sector 14",
        "location": "Sector 14, Mumbai",
        "price": "₹6,500",
        "period": "/ Month",
        "priceFormatted": "₹6,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/8d27dff4b98ec4.webp",
          "/images/mumbai/18a3523966180d.webp"
        ]
      },
      {
        "id": 207,
        "name": "Grid Consultants Pvt. Ltd.",
        "badge": null,
        "rating": null,
        "area": "Santacruz East",
        "location": "Santacruz East, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/6c4a8d03d56f89.webp",
          "/images/mumbai/dea4c9c9a20db2.webp"
        ]
      },
      {
        "id": 208,
        "name": "Taj Hotel",
        "badge": null,
        "rating": null,
        "area": "Santacruz East",
        "location": "Santacruz East, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/045a3d92b3502e.webp",
          "/images/mumbai/cf2970a52e31d2.webp"
        ]
      }
    ],
    [
      {
        "id": 209,
        "name": "Lemon Tree Co",
        "badge": null,
        "rating": null,
        "area": "Santacruz West",
        "location": "Santacruz West, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/bd85b7f0c4bd77.webp",
          "/images/mumbai/14a5d871a82fb8.webp",
          "/images/mumbai/445557ef02c2e6.webp"
        ]
      },
      {
        "id": 210,
        "name": "OURDESK",
        "badge": null,
        "rating": null,
        "area": "Khar West",
        "location": "Khar West, Mumbai",
        "price": "₹14,000",
        "period": "/ Month",
        "priceFormatted": "₹14,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/5920fcd5c108fd.webp",
          "/images/mumbai/875b54e4ef39d2.webp",
          "/images/mumbai/4f7d8564047b02.webp"
        ]
      },
      {
        "id": 211,
        "name": "The Emerald Hotel & Service Apartments",
        "badge": null,
        "rating": null,
        "area": "Juhu",
        "location": "Juhu, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d7a46ad4e8ec96.webp",
          "/images/mumbai/e386f60ba47c18.webp",
          "/images/mumbai/f203258bcc1eed.webp"
        ]
      },
      {
        "id": 212,
        "name": "Innov8",
        "badge": null,
        "rating": null,
        "area": "Netaji Subhash Nagar",
        "location": "Netaji Subhash Nagar, Mumbai",
        "price": "₹20,000",
        "period": "/ Month",
        "priceFormatted": "₹20,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/bca029ec1f3596.webp",
          "/images/mumbai/dbcdef291842a4.webp",
          "/images/mumbai/26425e727fa04f.webp",
          "/images/mumbai/b785b0bd01f6d9.webp",
          "/images/mumbai/f5f5895552ee1d.webp",
          "/images/mumbai/c5b4de60e785af.webp"
        ]
      },
      {
        "id": 213,
        "name": "Biostadt",
        "badge": null,
        "rating": null,
        "area": "Bandra East",
        "location": "Bandra East, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/7dc78cbf0596a7.webp",
          "/images/mumbai/d8e5984d9ccecf.webp"
        ]
      },
      {
        "id": 214,
        "name": "AIIG",
        "badge": null,
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/bd73213965920c.webp",
          "/images/mumbai/6e526927bb54c1.webp",
          "/images/mumbai/8b3079977b6fcc.webp",
          "/images/mumbai/c5e0f4edec7767.webp"
        ]
      },
      {
        "id": 215,
        "name": "Nehru Library & Research Centre",
        "badge": null,
        "rating": null,
        "area": "Bandra East",
        "location": "Bandra East, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/54fcfe434be5fa.webp",
          "/images/mumbai/dd523c021a07b8.webp"
        ]
      },
      {
        "id": 216,
        "name": "Innov8",
        "badge": null,
        "rating": null,
        "area": "Amrut Nagar",
        "location": "Amrut Nagar, Mumbai",
        "price": "₹11,000",
        "period": "/ Month",
        "priceFormatted": "₹11,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/6a3bb25ba17fde.webp",
          "/images/mumbai/177d424f8d2774.webp",
          "/images/mumbai/d259be9c123a42.webp",
          "/images/mumbai/55a4eb1ea9b1f3.webp",
          "/images/mumbai/dd3035cb5ef18e.webp",
          "/images/mumbai/a1aa1ded30ff23.webp",
          "/images/mumbai/7914d96220309c.webp",
          "/images/mumbai/2fefae2d81ab49.webp"
        ]
      }
    ],
    [
      {
        "id": 217,
        "name": "Eazy2Work C/O Detangle",
        "badge": null,
        "rating": null,
        "area": "Ghatkopar West",
        "location": "Ghatkopar West, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/6636d4ca58f1da.webp",
          "/images/mumbai/e0ffe6a761a9ed.webp"
        ]
      },
      {
        "id": 218,
        "name": "Simpliwork Offices",
        "badge": null,
        "rating": null,
        "area": "Vikhroli",
        "location": "Vikhroli, Mumbai",
        "price": "₹12,500",
        "period": "/ Month",
        "priceFormatted": "₹12,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9f7448adc94d79.webp",
          "/images/mumbai/2c7a44ea8c29dd.webp",
          "/images/mumbai/1ce451ab8f2ddb.webp",
          "/images/mumbai/c9ec6bfa08ebc8.webp",
          "/images/mumbai/9056dd167b0b8b.webp",
          "/images/mumbai/004a843f11f250.webp",
          "/images/mumbai/c4493305f9fe8c.webp",
          "/images/mumbai/a26acbc10959d8.webp"
        ]
      },
      {
        "id": 219,
        "name": "OfficeBing",
        "badge": null,
        "rating": null,
        "area": "Vikhroli West",
        "location": "Vikhroli West, Mumbai",
        "price": "₹13,499",
        "period": "/ Month",
        "priceFormatted": "₹13,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/f7174e38d247b2.webp",
          "/images/mumbai/258508781424e2.webp",
          "/images/mumbai/357e253d4aaba1.webp",
          "/images/mumbai/0fa497ca66bead.webp",
          "/images/mumbai/4c7798c572c32e.webp",
          "/images/mumbai/5b5db9e4c3f2db.webp",
          "/images/mumbai/25429e7af15be0.webp",
          "/images/mumbai/409f83a6a7d7ac.webp"
        ]
      },
      {
        "id": 220,
        "name": "COWRKS Powai",
        "badge": null,
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹25,000",
        "period": "/ Month",
        "priceFormatted": "₹25,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2c8ff6e7d7cd25.webp",
          "/images/mumbai/968fedb2b1a40c.webp",
          "/images/mumbai/5de0e210958f46.webp",
          "/images/mumbai/b15dafc0a76fcd.webp",
          "/images/mumbai/ae8093642c10fe.webp",
          "/images/mumbai/19b8edffa2d710.webp"
        ]
      },
      {
        "id": 221,
        "name": "Regus",
        "badge": null,
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹15,000",
        "period": "/ Month",
        "priceFormatted": "₹15,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2d8278fe84b8e2.webp",
          "/images/mumbai/83b26f2f8a4798.webp",
          "/images/mumbai/3e7ea6883ed8d3.webp",
          "/images/mumbai/a12a9c91267c82.webp",
          "/images/mumbai/c14950888fd67a.webp",
          "/images/mumbai/2793971dd2afa6.webp"
        ]
      },
      {
        "id": 222,
        "name": "Bharti Co Space",
        "badge": null,
        "rating": null,
        "area": "Ghatkopar West",
        "location": "Ghatkopar West, Mumbai",
        "price": "₹6,000",
        "period": "/ Month",
        "priceFormatted": "₹6,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/dbeffae33aa161.webp",
          "/images/mumbai/7e08e144e6f800.webp"
        ]
      },
      {
        "id": 223,
        "name": "LetsWork",
        "badge": null,
        "rating": null,
        "area": "Ghatkopar West",
        "location": "Ghatkopar West, Mumbai",
        "price": "₹8,000",
        "period": "/ Month",
        "priceFormatted": "₹8,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b9127cec56e280.webp",
          "/images/mumbai/d368d7bb29f9eb.webp",
          "/images/mumbai/9a55cb2f4bd641.webp",
          "/images/mumbai/f2d0b0ab8263f7.webp",
          "/images/mumbai/85986babd70985.webp",
          "/images/mumbai/1a30be76a26500.webp",
          "/images/mumbai/0fd31af6bbc4b0.webp",
          "/images/mumbai/baacbc2d83b61d.webp"
        ]
      },
      {
        "id": 224,
        "name": "Awfis",
        "badge": null,
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹17,000",
        "period": "/ Month",
        "priceFormatted": "₹17,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9ef9d387cd3ed5.webp",
          "/images/mumbai/f58103ee1298c9.webp",
          "/images/mumbai/7865440d4ef01e.webp",
          "/images/mumbai/f785c7abc9a55a.webp"
        ]
      }
    ]
  ],
  [
    [
      {
        "id": 225,
        "name": "iKeva Powai",
        "badge": null,
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e9e5197511b986.webp",
          "/images/mumbai/aac1f68768132a.webp",
          "/images/mumbai/8c95ae4e69c25d.webp"
        ]
      },
      {
        "id": 226,
        "name": "Dextrus",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹16,250",
        "period": "/ Month",
        "priceFormatted": "₹16,250 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/339f6b6e1a52fd.webp",
          "/images/mumbai/3d6a5a5224dd8b.webp",
          "/images/mumbai/9c04f08cdb646b.webp",
          "/images/mumbai/e08e3ba53532ec.webp",
          "/images/mumbai/f069a6353198a4.webp",
          "/images/mumbai/e30524df1d7748.webp"
        ]
      },
      {
        "id": 227,
        "name": "UrbanWrk",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/65c41dad55faef.webp",
          "/images/mumbai/4c0fa4353c4941.webp",
          "/images/mumbai/853ee18602b43e.webp",
          "/images/mumbai/0ab7f60fe4b7f4.webp"
        ]
      },
      {
        "id": 228,
        "name": "Collaborate Hub",
        "badge": null,
        "rating": null,
        "area": "Vashi",
        "location": "Vashi, Mumbai",
        "price": "₹7,000",
        "period": "/ Month",
        "priceFormatted": "₹7,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/59322c39ce7d8b.webp",
          "/images/mumbai/71ec8d5ecd71ff.webp",
          "/images/mumbai/bd11da2c3aeb77.webp",
          "/images/mumbai/527ee3c931fd26.webp"
        ]
      },
      {
        "id": 229,
        "name": "AWFIS",
        "badge": null,
        "rating": null,
        "area": "Vashi",
        "location": "Vashi, Mumbai",
        "price": "₹11,000",
        "period": "/ Month",
        "priceFormatted": "₹11,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/124754af8e4738.webp",
          "/images/mumbai/086b221e2ee38a.webp",
          "/images/mumbai/f7b0c7d99c2900.webp",
          "/images/mumbai/6b63003dce43c3.webp",
          "/images/mumbai/21cab8708fe82f.webp",
          "/images/mumbai/786f978688d15d.webp"
        ]
      },
      {
        "id": 230,
        "name": "MFC",
        "badge": null,
        "rating": null,
        "area": "Vashi",
        "location": "Vashi, Mumbai",
        "price": "₹10,000",
        "period": "/ Month",
        "priceFormatted": "₹10,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b0812fae598e50.webp",
          "/images/mumbai/5b137ef04dd9d4.webp"
        ]
      },
      {
        "id": 231,
        "name": "Minidesks",
        "badge": null,
        "rating": null,
        "area": "Vashi",
        "location": "Vashi, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/7ccf54d6768306.webp",
          "/images/mumbai/559cdd3507b24e.webp",
          "/images/mumbai/4279b16b135cd6.webp",
          "/images/mumbai/891fc3b89f72a6.webp"
        ]
      },
      {
        "id": 232,
        "name": "Trigger Xchange",
        "badge": null,
        "rating": null,
        "area": "Vashi",
        "location": "Vashi, Mumbai",
        "price": "₹6,500",
        "period": "/ Month",
        "priceFormatted": "₹6,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e2b5779b097e63.webp",
          "/images/mumbai/e4d874e259fe2a.webp",
          "/images/mumbai/f5c9bcc953a6dc.webp",
          "/images/mumbai/fb1779f8870eae.webp"
        ]
      }
    ],
    [
      {
        "id": 233,
        "name": "WeGrow",
        "badge": null,
        "rating": null,
        "area": "Vashi",
        "location": "Vashi, Mumbai",
        "price": "₹9,000",
        "period": "/ Month",
        "priceFormatted": "₹9,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/7be597845b826f.webp",
          "/images/mumbai/0b1885fa8f4613.webp",
          "/images/mumbai/1fd7582cad5383.webp",
          "/images/mumbai/8bc93bb9c68d2b.webp",
          "/images/mumbai/8813a8eff2225e.webp",
          "/images/mumbai/5d214ef2678f60.webp",
          "/images/mumbai/9478fa11c57330.webp",
          "/images/mumbai/6ca209ad47645d.webp"
        ]
      },
      {
        "id": 234,
        "name": "Teloz Spaces",
        "badge": null,
        "rating": null,
        "area": "Goregaon",
        "location": "Goregaon, Mumbai",
        "price": "₹8,999",
        "period": "/ Month",
        "priceFormatted": "₹8,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/47c3161342b95a.webp",
          "/images/mumbai/e807c6cd1cdf78.webp",
          "/images/mumbai/1650dadb29f6de.webp",
          "/images/mumbai/aba291b8678e49.webp",
          "/images/mumbai/a527d85f8e62c3.webp"
        ]
      },
      {
        "id": 235,
        "name": "WeWork",
        "badge": null,
        "rating": null,
        "area": "Goregaon",
        "location": "Goregaon, Mumbai",
        "price": "₹23,000",
        "period": "/ Month",
        "priceFormatted": "₹23,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/f25bfc73d8c2cb.webp",
          "/images/mumbai/b7b72683ab3581.webp",
          "/images/mumbai/52499fbf342e44.webp",
          "/images/mumbai/5db9487087b2a5.webp",
          "/images/mumbai/1ef089b1808b78.webp",
          "/images/mumbai/04675bc7822c42.webp"
        ]
      },
      {
        "id": 236,
        "name": "Table Space",
        "badge": null,
        "rating": null,
        "area": "Yashodham",
        "location": "Yashodham, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b15bcf3240699d.webp",
          "/images/mumbai/5f1fd9aec78872.webp",
          "/images/mumbai/d186f763e7121f.webp",
          "/images/mumbai/9f7b56bf7e3bb8.webp",
          "/images/mumbai/d5d58c2b9adac2.webp",
          "/images/mumbai/5dec674282010d.webp"
        ]
      },
      {
        "id": 237,
        "name": "The Playce",
        "badge": null,
        "rating": null,
        "area": "Bhandup",
        "location": "Bhandup, Mumbai",
        "price": "₹6,500",
        "period": "/ Month",
        "priceFormatted": "₹6,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d6d0f860b61a1a.webp",
          "/images/mumbai/ee4a247770d138.webp",
          "/images/mumbai/2f9a1ed5b4973f.webp",
          "/images/mumbai/937f5936159e4a.webp",
          "/images/mumbai/c5ae57055e3691.webp"
        ]
      },
      {
        "id": 238,
        "name": "Josho Learning",
        "badge": null,
        "rating": null,
        "area": "Mulund West",
        "location": "Mulund West, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/eeb85077fd83e6.webp",
          "/images/mumbai/113221144ea89a.webp",
          "/images/mumbai/f2d30c3009e8e9.webp",
          "/images/mumbai/43fa615a517a51.webp"
        ]
      },
      {
        "id": 239,
        "name": "NEXT School",
        "badge": null,
        "rating": null,
        "area": "Mulund West",
        "location": "Mulund West, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/dfe790962ea166.webp",
          "/images/mumbai/67bcd6dbb649db.webp",
          "/images/mumbai/a6f3076bf70d7a.webp"
        ]
      },
      {
        "id": 240,
        "name": "Diamond Event Space and Ruby Training Hall",
        "badge": null,
        "rating": null,
        "area": "Mulund West",
        "location": "Mulund West, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/909aceb3b24333.webp",
          "/images/mumbai/00925cb8efb349.webp"
        ]
      }
    ],
    [
      {
        "id": 241,
        "name": "AWFIS",
        "badge": null,
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "₹13,000",
        "period": "/ Month",
        "priceFormatted": "₹13,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/cc144154186881.webp",
          "/images/mumbai/af090b90c77e1e.webp",
          "/images/mumbai/65ef1093f0c88d.webp",
          "/images/mumbai/8ac06f9ffb8730.webp",
          "/images/mumbai/469f46bb56093d.webp",
          "/images/mumbai/489b74cd7bdc9d.webp",
          "/images/mumbai/12af49370d47d0.webp"
        ]
      },
      {
        "id": 242,
        "name": "Inspire Cospaces",
        "badge": null,
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "₹10,497",
        "period": "/ Month",
        "priceFormatted": "₹10,497 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/62f81a9f65a69c.webp",
          "/images/mumbai/ed03f6cf26f607.webp",
          "/images/mumbai/a838db648a5303.webp",
          "/images/mumbai/56b4493bd3e000.webp"
        ]
      },
      {
        "id": 243,
        "name": "JP INFRA",
        "badge": null,
        "rating": null,
        "area": "Wagle Industrial Estate",
        "location": "Wagle Industrial Estate, Mumbai",
        "price": "₹7,500",
        "period": "/ Month",
        "priceFormatted": "₹7,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/c57547cb0d904e.webp",
          "/images/mumbai/791f8f1585f3ed.webp"
        ]
      },
      {
        "id": 244,
        "name": "East Corp Group",
        "badge": null,
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/48bf3f7d51cfa0.webp",
          "/images/mumbai/155b46232d5513.webp"
        ]
      },
      {
        "id": 245,
        "name": "Silgate Solutions Limited",
        "badge": null,
        "rating": null,
        "area": "Thane West",
        "location": "Thane West, Mumbai",
        "price": "₹6,000",
        "period": "/ Month",
        "priceFormatted": "₹6,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e40a321ee9af02.webp",
          "/images/mumbai/b1af576ae57f1e.webp",
          "/images/mumbai/15ef56d79ea57e.webp"
        ]
      },
      {
        "id": 246,
        "name": "Executive Spaces",
        "badge": null,
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "₹95,000",
        "period": "/ Month",
        "priceFormatted": "₹95,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b3b5182184c1f4.webp",
          "/images/mumbai/cbce7ad54d5574.webp",
          "/images/mumbai/687a73fcc11bc1.webp",
          "/images/mumbai/4a5ec9a4f7f47d.webp",
          "/images/mumbai/db8897ff11f769.webp"
        ]
      },
      {
        "id": 247,
        "name": "RocketBox",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e07f9c6ef30d1e.webp",
          "/images/mumbai/97e203d75d1f27.webp"
        ]
      },
      {
        "id": 248,
        "name": "RedBrick",
        "badge": null,
        "rating": null,
        "area": "Chandivali",
        "location": "Chandivali, Mumbai",
        "price": "₹12,000",
        "period": "/ Month",
        "priceFormatted": "₹12,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/259f983aeb1a2d.webp",
          "/images/mumbai/8b3afdb73e337b.webp",
          "/images/mumbai/5b8458fc900b11.webp",
          "/images/mumbai/b0ad1cb96124ea.webp"
        ]
      }
    ],
    [
      {
        "id": 249,
        "name": "Kowo.Club",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹15,000",
        "period": "/ Month",
        "priceFormatted": "₹15,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/92caeecab3e8a3.webp",
          "/images/mumbai/ca7ec0a5f492b5.webp",
          "/images/mumbai/3b4b5e53e33035.webp",
          "/images/mumbai/99e39ce6eeb68b.webp",
          "/images/mumbai/94e55464da3d9a.webp",
          "/images/mumbai/20b7724218ca3b.webp",
          "/images/mumbai/a142649095a752.webp"
        ]
      },
      {
        "id": 250,
        "name": "Chase Consultancy",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2cf66fdbe932ed.webp",
          "/images/mumbai/0583eeb6f8c936.webp"
        ]
      },
      {
        "id": 251,
        "name": "Teloz Spaces",
        "badge": null,
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹11,000",
        "period": "/ Month",
        "priceFormatted": "₹11,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e8e6c9fa72c2ce.webp",
          "/images/mumbai/88b30c310a8d1d.webp",
          "/images/mumbai/f6f444c1cd8b6e.webp"
        ]
      },
      {
        "id": 252,
        "name": "GM Coworks",
        "badge": null,
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹10,000",
        "period": "/ Month",
        "priceFormatted": "₹10,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/1b07329f48343d.webp",
          "/images/mumbai/14b383bf9bd778.webp"
        ]
      },
      {
        "id": 253,
        "name": "DBS India",
        "badge": null,
        "rating": null,
        "area": "Nariman Point",
        "location": "Nariman Point, Mumbai",
        "price": "₹22,000",
        "period": "/ Month",
        "priceFormatted": "₹22,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/4040547a140fe1.webp",
          "/images/mumbai/379b904ea585a2.webp",
          "/images/mumbai/c1badfcc23286b.webp",
          "/images/mumbai/36fb24f3f00d53.webp"
        ]
      },
      {
        "id": 254,
        "name": "Smith and Thomson",
        "badge": null,
        "rating": null,
        "area": "Nariman Point",
        "location": "Nariman Point, Mumbai",
        "price": "₹7,500",
        "period": "/ Month",
        "priceFormatted": "₹7,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e7ea936e51da3d.webp",
          "/images/mumbai/61acce2bb46225.webp",
          "/images/mumbai/afbabf3e324567.webp",
          "/images/mumbai/2eea98087440db.webp"
        ]
      },
      {
        "id": 255,
        "name": "Millennial Pod Powai",
        "badge": null,
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹16,000",
        "period": "/ Month",
        "priceFormatted": "₹16,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d01eb413668e49.webp",
          "/images/mumbai/1b87b7dcd858be.webp"
        ]
      },
      {
        "id": 256,
        "name": "Gloria Business Centre",
        "badge": null,
        "rating": null,
        "area": "Thane West",
        "location": "Thane West, Mumbai",
        "price": "₹7,000",
        "period": "/ Month",
        "priceFormatted": "₹7,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/f00bc826920075.webp",
          "/images/mumbai/eef5874e2efbcf.webp",
          "/images/mumbai/cbad340d95097f.webp",
          "/images/mumbai/4ca66993130f06.webp",
          "/images/mumbai/02db807d7da68f.webp",
          "/images/mumbai/142cb066bb620a.webp",
          "/images/mumbai/680c9f142363e9.webp",
          "/images/mumbai/c1608734b73a47.webp"
        ]
      }
    ]
  ],
  [
    [
      {
        "id": 257,
        "name": "RedBrick",
        "badge": null,
        "rating": null,
        "area": "Thane West",
        "location": "Thane West, Mumbai",
        "price": "₹12,000",
        "period": "/ Month",
        "priceFormatted": "₹12,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9e4fc01f1d0cf2.webp",
          "/images/mumbai/62a29747811f7f.webp",
          "/images/mumbai/b0917ecb179740.webp"
        ]
      },
      {
        "id": 258,
        "name": "KontorSpace",
        "badge": null,
        "rating": null,
        "area": "Wagle Industrial Estate",
        "location": "Wagle Industrial Estate, Mumbai",
        "price": "₹9,000",
        "period": "/ Month",
        "priceFormatted": "₹9,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/1d9e384a048195.webp",
          "/images/mumbai/7c8c1030f040fc.webp",
          "/images/mumbai/22fc74152fb6ee.webp",
          "/images/mumbai/f1a9c404ea8fe3.webp",
          "/images/mumbai/27994041c86208.webp",
          "/images/mumbai/a17b12b7c3e09a.webp",
          "/images/mumbai/a5568d081e3f10.webp",
          "/images/mumbai/b0c36e9dd25d92.webp"
        ]
      },
      {
        "id": 259,
        "name": "Regus",
        "badge": null,
        "rating": null,
        "area": "Chandivali",
        "location": "Chandivali, Mumbai",
        "price": "₹11,900",
        "period": "/ Month",
        "priceFormatted": "₹11,900 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b782b862b6f5de.webp",
          "/images/mumbai/0b68ae7a9dc872.webp",
          "/images/mumbai/7e52ba5dd5f226.webp",
          "/images/mumbai/3214c443e0076b.webp",
          "/images/mumbai/5fc45a895591d4.webp",
          "/images/mumbai/d182ceaedc7e52.webp",
          "/images/mumbai/6e8bdd35576cf7.webp",
          "/images/mumbai/8dd762a0de5df7.webp"
        ]
      },
      {
        "id": 260,
        "name": "91SpringBoard",
        "badge": null,
        "rating": null,
        "area": "Santacruz East",
        "location": "Santacruz East, Mumbai",
        "price": "₹15,400",
        "period": "/ Month",
        "priceFormatted": "₹15,400 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9eec7263b956a3.webp",
          "/images/mumbai/5dc9d0e9f00c16.webp",
          "/images/mumbai/6c35e267aa3230.webp",
          "/images/mumbai/f727e61e5a0b35.webp",
          "/images/mumbai/2bd1373f6c93ec.webp",
          "/images/mumbai/ec4ee0bc0d321a.webp",
          "/images/mumbai/d83936ba1bbf75.webp"
        ]
      },
      {
        "id": 261,
        "name": "Classic Group",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹12,000",
        "period": "/ Month",
        "priceFormatted": "₹12,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/cc6ead63f3bf7c.webp",
          "/images/mumbai/da11043f1090d7.webp",
          "/images/mumbai/fcbf46d97b37f5.webp"
        ]
      },
      {
        "id": 262,
        "name": "Viva Connect",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/abe8a18ba40e58.webp",
          "/images/mumbai/b34c1d96c994d5.webp"
        ]
      },
      {
        "id": 263,
        "name": "Sunrise Coworking",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a8459cf89e167c.webp",
          "/images/mumbai/4b363168de088b.webp",
          "/images/mumbai/a30dfabe0dbdaf.webp"
        ]
      },
      {
        "id": 264,
        "name": "91springboard",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹11,800",
        "period": "/ Month",
        "priceFormatted": "₹11,800 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/6587ee4fbe2f83.webp",
          "/images/mumbai/0ec1784a91681d.webp",
          "/images/mumbai/c7c9916367f5e7.webp",
          "/images/mumbai/a429f1cec53de3.webp",
          "/images/mumbai/8d7116ffd1e2c4.webp",
          "/images/mumbai/015228232004d2.webp",
          "/images/mumbai/e314907e19bac6.webp"
        ]
      }
    ],
    [
      {
        "id": 265,
        "name": "Executive Spaces",
        "badge": null,
        "rating": null,
        "area": "Gundavali",
        "location": "Gundavali, Mumbai",
        "price": "₹13,000",
        "period": "/ Month",
        "priceFormatted": "₹13,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/0018f316ff6f59.webp",
          "/images/mumbai/1a681bd9ad35c6.webp"
        ]
      },
      {
        "id": 266,
        "name": "Zon CollabHub",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹14,000",
        "period": "/ Month",
        "priceFormatted": "₹14,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/3ea8f5c32ef642.webp",
          "/images/mumbai/408a8fc770803d.webp",
          "/images/mumbai/5a8dc5bf635087.webp",
          "/images/mumbai/d637b0b57d67b1.webp",
          "/images/mumbai/ff1c60f3182612.webp",
          "/images/mumbai/3c361cc8caa617.webp",
          "/images/mumbai/e44e9ca0c5b741.webp",
          "/images/mumbai/ab1da52c4f4947.webp"
        ]
      },
      {
        "id": 267,
        "name": "VENUES AND AVENUES",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹9,000",
        "period": "/ Month",
        "priceFormatted": "₹9,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a80b2b011405d3.webp",
          "/images/mumbai/94fecf14b84fbb.webp"
        ]
      },
      {
        "id": 268,
        "name": "Table Space",
        "badge": null,
        "rating": null,
        "area": "Bhim Nagar",
        "location": "Bhim Nagar, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/c2435e554e9d7d.webp",
          "/images/mumbai/c6c932a820930a.webp",
          "/images/mumbai/40147c68d2d754.webp",
          "/images/mumbai/cb4666e589250e.webp"
        ]
      },
      {
        "id": 269,
        "name": "Innov8",
        "badge": null,
        "rating": null,
        "area": "Andheri Kurla Road",
        "location": "Andheri Kurla Road, Mumbai",
        "price": "₹18,000",
        "period": "/ Month",
        "priceFormatted": "₹18,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/f0efb222083754.webp",
          "/images/mumbai/169245f8d3c465.webp",
          "/images/mumbai/0cc68999222999.webp",
          "/images/mumbai/5f2a35f083a675.webp",
          "/images/mumbai/fc54a76bd1037f.webp",
          "/images/mumbai/e9d4854ec87e77.webp",
          "/images/mumbai/54aad87c74cc34.webp",
          "/images/mumbai/c4a84307da86c0.webp"
        ]
      },
      {
        "id": 270,
        "name": "LetsWork",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹12,000",
        "period": "/ Month",
        "priceFormatted": "₹12,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/3255e8d1c81f69.webp",
          "/images/mumbai/7643e34d70592c.webp",
          "/images/mumbai/093172d78f9df3.webp"
        ]
      },
      {
        "id": 271,
        "name": "WeWork",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹15,000",
        "period": "/ Month",
        "priceFormatted": "₹15,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/963882a505b87d.webp",
          "/images/mumbai/94eabd117dab92.webp",
          "/images/mumbai/7e724a2709caef.webp",
          "/images/mumbai/bc64ec4bf2910d.webp",
          "/images/mumbai/3429edaad69bd3.webp",
          "/images/mumbai/e94afa773764d7.webp"
        ]
      },
      {
        "id": 272,
        "name": "WeWork Andheri",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹10,500",
        "period": "/ Month",
        "priceFormatted": "₹10,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2784556063c604.webp",
          "/images/mumbai/f32f78dbb96efd.webp",
          "/images/mumbai/0214f874fa0d5f.webp",
          "/images/mumbai/06bbd9cd4cd48f.webp",
          "/images/mumbai/2ad54de8a10871.webp",
          "/images/mumbai/7abfa539f0bda6.webp",
          "/images/mumbai/4105dd43086c51.webp",
          "/images/mumbai/037eff722fcefa.webp"
        ]
      }
    ],
    [
      {
        "id": 273,
        "name": "Veda CoWorks",
        "badge": null,
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/dee9b393473dd3.webp",
          "/images/mumbai/d89a8f37e01650.webp",
          "/images/mumbai/345109193cac0b.webp",
          "/images/mumbai/25d54b01d746dc.webp",
          "/images/mumbai/4d9db56e694d54.webp"
        ]
      },
      {
        "id": 274,
        "name": "Blue Mushroom Malad West",
        "badge": null,
        "rating": null,
        "area": "Malad West",
        "location": "Malad West, Mumbai",
        "price": "₹8,500",
        "period": "/ Month",
        "priceFormatted": "₹8,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2dbc2f7f709fe1.webp",
          "/images/mumbai/2da1db63d6256b.webp",
          "/images/mumbai/0ab56ae9e13f87.webp",
          "/images/mumbai/dae61c668b24e8.webp"
        ]
      },
      {
        "id": 275,
        "name": "Blue Mushroom In Malad West",
        "badge": null,
        "rating": null,
        "area": "Malad West",
        "location": "Malad West, Mumbai",
        "price": "₹8,500",
        "period": "/ Month",
        "priceFormatted": "₹8,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/f774f16bc89f48.webp",
          "/images/mumbai/875bd8fc869d82.webp",
          "/images/mumbai/9e3706f6103461.webp",
          "/images/mumbai/aca4912096ccf6.webp",
          "/images/mumbai/9078099bec66b4.webp",
          "/images/mumbai/93abc9037ba2b6.webp",
          "/images/mumbai/3e54942ec7a16b.webp",
          "/images/mumbai/4f8fcf68225ffc.webp"
        ]
      },
      {
        "id": 276,
        "name": "CFE Offices In Goregaon",
        "badge": null,
        "rating": null,
        "area": "Goregaon",
        "location": "Goregaon, Mumbai",
        "price": "₹5,000",
        "period": "/ Month",
        "priceFormatted": "₹5,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b448c7a8f3816d.webp",
          "/images/mumbai/55275ec5302c16.webp",
          "/images/mumbai/81174fb375920b.webp"
        ]
      },
      {
        "id": 277,
        "name": "WeWork Spectrum Tower In Malad",
        "badge": null,
        "rating": null,
        "area": "Malad",
        "location": "Malad, Mumbai",
        "price": "₹10,000",
        "period": "/ Month",
        "priceFormatted": "₹10,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/12a439a83ee9cd.webp",
          "/images/mumbai/6b416db693b17c.webp",
          "/images/mumbai/46667b8ea2d11e.webp",
          "/images/mumbai/e155b16beddee2.webp",
          "/images/mumbai/6d8c7d47823324.webp",
          "/images/mumbai/f8dea9c48f1b8f.webp",
          "/images/mumbai/430690f3a63a5d.webp",
          "/images/mumbai/041c147d9b2e36.webp"
        ]
      },
      {
        "id": 278,
        "name": "603 The CoWorking Space Bandra",
        "badge": null,
        "rating": null,
        "area": "Bandra",
        "location": "Bandra, Mumbai",
        "price": "₹12,999",
        "period": "/ Month",
        "priceFormatted": "₹12,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/5df7813ebed0cb.webp",
          "/images/mumbai/5e53558f73937e.webp",
          "/images/mumbai/88d564104e2b2e.webp",
          "/images/mumbai/a8bae98fcde6d3.webp",
          "/images/mumbai/a14c64369d30ee.webp",
          "/images/mumbai/bf668501a28997.webp",
          "/images/mumbai/7fced9e96a5c68.webp",
          "/images/mumbai/d8de812c0170d0.webp"
        ]
      },
      {
        "id": 279,
        "name": "Dextrus BKC Bandra East",
        "badge": null,
        "rating": null,
        "area": "Bandra East",
        "location": "Bandra East, Mumbai",
        "price": "₹17,750",
        "period": "/ Month",
        "priceFormatted": "₹17,750 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/4f9fafdba24b4f.webp",
          "/images/mumbai/c05ef6f70505be.webp",
          "/images/mumbai/40dbf556855095.webp",
          "/images/mumbai/2d4b435d640391.webp",
          "/images/mumbai/623df9e8ceba48.webp"
        ]
      },
      {
        "id": 280,
        "name": "Innov8 Vikhroli",
        "badge": null,
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9aaea7490b0b41.webp",
          "/images/mumbai/360c0c7da02f6c.webp",
          "/images/mumbai/eab37220957395.webp",
          "/images/mumbai/e05f9fa3f8f104.webp",
          "/images/mumbai/a5fcb89b2e74d7.webp",
          "/images/mumbai/84fbef075983ca.webp",
          "/images/mumbai/034dc66cd09c0b.webp",
          "/images/mumbai/384bef4cc9ec29.webp"
        ]
      }
    ],
    [
      {
        "id": 281,
        "name": "WorkAmp Nitco",
        "badge": null,
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9c289b9d0f1b25.webp",
          "/images/mumbai/f7d897fbfa43c0.webp",
          "/images/mumbai/a4cd2d25f41349.webp",
          "/images/mumbai/4c6b37f17179ec.webp",
          "/images/mumbai/4d69f10d93b05f.webp",
          "/images/mumbai/0241bcecf8c3b5.webp",
          "/images/mumbai/cee4170de70460.webp",
          "/images/mumbai/9c34794930c1f7.webp"
        ]
      },
      {
        "id": 282,
        "name": "AccessWork",
        "badge": null,
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/1e5b146940db91.webp",
          "/images/mumbai/f764c5c04f9ba5.webp",
          "/images/mumbai/fc9807e34738ac.webp",
          "/images/mumbai/8682ee6db4e0c9.webp",
          "/images/mumbai/a508d2035397b0.webp",
          "/images/mumbai/2b2aeb27a6f4cd.webp"
        ]
      },
      {
        "id": 283,
        "name": "Awfis In Powai",
        "badge": null,
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹10,000",
        "period": "/ Month",
        "priceFormatted": "₹10,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/ef5df4e254a290.webp",
          "/images/mumbai/27b33dd23d374f.webp",
          "/images/mumbai/1d989bcb0a46f9.webp",
          "/images/mumbai/54b31dd9470799.webp",
          "/images/mumbai/e31e8e83501832.webp",
          "/images/mumbai/7283052cadc4b9.webp",
          "/images/mumbai/599ff5aa71d407.webp",
          "/images/mumbai/7fd3625febc766.webp"
        ]
      },
      {
        "id": 284,
        "name": "Access Work In Powai",
        "badge": null,
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹14,000",
        "period": "/ Month",
        "priceFormatted": "₹14,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d18873598fa0a2.webp",
          "/images/mumbai/6dbf3cb9cf826b.webp",
          "/images/mumbai/e4439cd7d59644.webp",
          "/images/mumbai/c1fa89b62ed149.webp",
          "/images/mumbai/2e6447ebf2224b.webp",
          "/images/mumbai/ea157e0d42d042.webp",
          "/images/mumbai/7b8a8a9f045f8f.webp",
          "/images/mumbai/1812451d4fbd61.webp"
        ]
      },
      {
        "id": 285,
        "name": "WeWork Oberoi Commerz II In Goregaon",
        "badge": null,
        "rating": null,
        "area": "Goregaon",
        "location": "Goregaon, Mumbai",
        "price": "₹15,000",
        "period": "/ Month",
        "priceFormatted": "₹15,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/c00cb6b03e7273.webp",
          "/images/mumbai/8f2c4027245e58.webp",
          "/images/mumbai/c00b38a5439fa9.webp",
          "/images/mumbai/0214af832a15d1.webp",
          "/images/mumbai/f5e4430ed6609d.webp",
          "/images/mumbai/b25edd88890a53.webp",
          "/images/mumbai/f80ab991013f1c.webp",
          "/images/mumbai/6d47e571d56b89.webp"
        ]
      },
      {
        "id": 286,
        "name": "Community Coworks In Powai",
        "badge": null,
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹7,500",
        "period": "/ Month",
        "priceFormatted": "₹7,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/5db72d3c844400.webp",
          "/images/mumbai/fc0fb11339655b.webp",
          "/images/mumbai/0c0c7e42185821.webp",
          "/images/mumbai/17369116cc657e.webp"
        ]
      },
      {
        "id": 287,
        "name": "The Millennial Pod In Powai",
        "badge": null,
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹12,500",
        "period": "/ Month",
        "priceFormatted": "₹12,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2bed8cbdb82946.webp",
          "/images/mumbai/fb1439f58eac72.webp",
          "/images/mumbai/228da58120f5b8.webp",
          "/images/mumbai/48ad69053015ca.webp",
          "/images/mumbai/97f8ce729980f4.webp",
          "/images/mumbai/fd89bd092c3f20.webp",
          "/images/mumbai/a868ada047ac00.webp"
        ]
      },
      {
        "id": 288,
        "name": "91springboard Vikhroli",
        "badge": null,
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/ac93f99f77b92c.webp",
          "/images/mumbai/db9e0ecfc82d89.webp",
          "/images/mumbai/ef829b46803f24.webp",
          "/images/mumbai/dc3ef9d9827ae3.webp",
          "/images/mumbai/ed41d6b1dd834e.webp",
          "/images/mumbai/1bbe9528e39c7c.webp"
        ]
      }
    ]
  ],
  [
    [
      {
        "id": 289,
        "name": "IKeva In Powai",
        "badge": null,
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹8,500",
        "period": "/ Month",
        "priceFormatted": "₹8,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/31341d8651e7b9.webp",
          "/images/mumbai/17bae4f65cd94e.webp",
          "/images/mumbai/6ef3413b827f70.webp",
          "/images/mumbai/6a09f993ae9882.webp",
          "/images/mumbai/cf1e806d55aaf1.webp",
          "/images/mumbai/e6cd54f9f437a4.webp",
          "/images/mumbai/eb563a7718f736.webp",
          "/images/mumbai/4558b3c93b730d.webp"
        ]
      },
      {
        "id": 290,
        "name": "Of10",
        "badge": null,
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/aac7fa1ec840a9.webp",
          "/images/mumbai/0cad44ba674761.webp",
          "/images/mumbai/3300e0b0abfc9b.webp",
          "/images/mumbai/1f0c43f8db97b9.webp",
          "/images/mumbai/bbdbddd8fd1ddd.webp",
          "/images/mumbai/0602aa146b9e95.webp",
          "/images/mumbai/eb60cb403bdc55.webp"
        ]
      },
      {
        "id": 291,
        "name": "WorkWise Solutions In Vashi",
        "badge": null,
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "₹5,000",
        "period": "/ Month",
        "priceFormatted": "₹5,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/be47b43ef0b6bd.webp",
          "/images/mumbai/9b64f83de367d7.webp",
          "/images/mumbai/2b31949f459291.webp",
          "/images/mumbai/65395c69389dcf.webp",
          "/images/mumbai/67f613ce02d7a3.webp",
          "/images/mumbai/1f643fca2e3a69.webp",
          "/images/mumbai/09cb99c8cf7aff.webp",
          "/images/mumbai/4a629f4c83a2f1.webp"
        ]
      },
      {
        "id": 292,
        "name": "TriggerXchange Navi Mumbai Maharashtra",
        "badge": null,
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/8c94e535740653.webp",
          "/images/mumbai/4d55b36cb9d781.webp",
          "/images/mumbai/fbae5820e00912.webp",
          "/images/mumbai/98c83cab0fb099.webp",
          "/images/mumbai/7fe183b1f36627.webp",
          "/images/mumbai/df5878f00bf27e.webp",
          "/images/mumbai/beb1df2dab0208.webp",
          "/images/mumbai/2352a145734d25.webp"
        ]
      },
      {
        "id": 293,
        "name": "WeWork In Worli",
        "badge": null,
        "rating": null,
        "area": "South Mumbai",
        "location": "South Mumbai, Mumbai",
        "price": "₹15,000",
        "period": "/ Month",
        "priceFormatted": "₹15,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/7de36242b2be8e.webp",
          "/images/mumbai/2a3ebabf14dddc.webp",
          "/images/mumbai/afeec0fc5a6ec7.webp",
          "/images/mumbai/b3f3f4bac6febc.webp",
          "/images/mumbai/debc26768d7bee.webp",
          "/images/mumbai/63f0399654d832.webp",
          "/images/mumbai/7f7d859477e980.webp",
          "/images/mumbai/f243fc63e67462.webp"
        ]
      },
      {
        "id": 294,
        "name": "Arch N Rock",
        "badge": null,
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/32c4a54340d668.webp",
          "/images/mumbai/a5463eb2ee0f8c.webp",
          "/images/mumbai/1d4490f1416873.webp",
          "/images/mumbai/fceec55617bf43.webp",
          "/images/mumbai/46f1b4f5b67ceb.webp",
          "/images/mumbai/7a40a8b9c6e6e6.webp"
        ]
      },
      {
        "id": 295,
        "name": "WeWork Seawoods Grand Central",
        "badge": null,
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/4df8c7dda31ef7.webp",
          "/images/mumbai/e419497c08da4a.webp",
          "/images/mumbai/b197ed8dface0c.webp",
          "/images/mumbai/bef1a56f9037d2.webp",
          "/images/mumbai/d8fa1bbe66d8e3.webp",
          "/images/mumbai/b75e9da1629122.webp",
          "/images/mumbai/07a2865e2803e5.webp",
          "/images/mumbai/59e2afd99b0425.webp"
        ]
      },
      {
        "id": 296,
        "name": "WeGrow Group",
        "badge": null,
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/3ed50c83e67399.webp",
          "/images/mumbai/40d91df7e8ccd2.webp",
          "/images/mumbai/e6d51a21f74a1d.webp",
          "/images/mumbai/b45c151d175dc9.webp",
          "/images/mumbai/1cf28d5578c3d1.webp",
          "/images/mumbai/3417341ab51696.webp",
          "/images/mumbai/364411e38bc3ea.webp",
          "/images/mumbai/dce8e320ebd6e3.webp"
        ]
      }
    ],
    [
      {
        "id": 297,
        "name": "Cowrks In Worli",
        "badge": null,
        "rating": null,
        "area": "Worli",
        "location": "Worli, Mumbai",
        "price": "₹22,499",
        "period": "/ Month",
        "priceFormatted": "₹22,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b9448d3fab2556.webp",
          "/images/mumbai/6b570d2e1ed74f.webp",
          "/images/mumbai/d03568ce545e2f.webp",
          "/images/mumbai/4f6230baf74c37.webp",
          "/images/mumbai/0c0f1d4ae77687.webp",
          "/images/mumbai/e5c5109f05c291.webp",
          "/images/mumbai/dae52d59809fea.webp",
          "/images/mumbai/d1d45ffc9c7b83.webp"
        ]
      },
      {
        "id": 298,
        "name": "Bootstart Cowork In Ballard Estate",
        "badge": null,
        "rating": null,
        "area": "Fort",
        "location": "Fort Mumbai, Mumbai",
        "price": "₹7,999",
        "period": "/ Month",
        "priceFormatted": "₹7,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/c5b40f51a4bf2a.webp",
          "/images/mumbai/48cb1123e1f4cf.webp",
          "/images/mumbai/49cc4d6d0fdb04.webp",
          "/images/mumbai/e6cf2d5334a3e7.webp",
          "/images/mumbai/19614ad08f45af.webp",
          "/images/mumbai/a868ada047ac00.webp"
        ]
      },
      {
        "id": 299,
        "name": "The Garage Coworking In Marine Drive",
        "badge": null,
        "rating": null,
        "area": "Marine Drive",
        "location": "Marine Drive, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/55b79db47ba8f9.webp",
          "/images/mumbai/3d7f2d322b2114.webp",
          "/images/mumbai/d58d812512dd55.webp",
          "/images/mumbai/16f1ce9855175b.webp",
          "/images/mumbai/cbf59307a045eb.webp",
          "/images/mumbai/887dea1c1e66e7.webp",
          "/images/mumbai/3ed55fa267a590.webp",
          "/images/mumbai/847ce5cdf3c8fc.webp"
        ]
      },
      {
        "id": 300,
        "name": "Garage Coworking Lower Parel",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/57d73657dda57c.webp",
          "/images/mumbai/47ea3634d6e593.webp",
          "/images/mumbai/86e0b8d2616744.webp",
          "/images/mumbai/801935af32b610.webp",
          "/images/mumbai/e1e0fbf5442481.webp",
          "/images/mumbai/59c222e8e1186b.webp",
          "/images/mumbai/6899d9e3232240.webp",
          "/images/mumbai/5c9fde8c702ebc.webp"
        ]
      },
      {
        "id": 301,
        "name": "Awfis Andheri West Modi House",
        "badge": null,
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/212013b236aa0e.webp",
          "/images/mumbai/a5c801cd2c7709.webp",
          "/images/mumbai/1aa0c630d8c0ea.webp",
          "/images/mumbai/ee17d4a934e9c0.webp",
          "/images/mumbai/3d37565fcea07d.webp"
        ]
      },
      {
        "id": 302,
        "name": "Awfis Lokhandwala",
        "badge": null,
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹5,000",
        "period": "/ Month",
        "priceFormatted": "₹5,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/ab3e93c9536a33.webp",
          "/images/mumbai/86fa73048fff2c.webp",
          "/images/mumbai/2adff611c58879.webp",
          "/images/mumbai/6cf758ee203d96.webp",
          "/images/mumbai/daa996b0a545ba.webp",
          "/images/mumbai/2303a50911a778.webp"
        ]
      },
      {
        "id": 303,
        "name": "The BoardRoom Co-Working",
        "badge": null,
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/577ee32bcd9fb6.webp",
          "/images/mumbai/7d4f323cf2e95c.webp",
          "/images/mumbai/c6287db2cf5536.webp",
          "/images/mumbai/19897688b23b32.webp",
          "/images/mumbai/1651b738d1c314.webp",
          "/images/mumbai/3175f47eacf120.webp",
          "/images/mumbai/d70de734d317d8.webp"
        ]
      },
      {
        "id": 304,
        "name": "IKeva BKC Annexe",
        "badge": null,
        "rating": null,
        "area": "Kurla",
        "location": "Kurla, Mumbai",
        "price": "₹8,000",
        "period": "/ Month",
        "priceFormatted": "₹8,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/64d106c98ffe2c.webp",
          "/images/mumbai/5a27795d8e12bc.webp",
          "/images/mumbai/34d17eb3c9cfa6.webp",
          "/images/mumbai/ed2190756110a2.webp",
          "/images/mumbai/633fb4186be980.webp",
          "/images/mumbai/f7a68ee949170f.webp",
          "/images/mumbai/2506665a0a5b0d.webp",
          "/images/mumbai/1453f5d816dd32.webp"
        ]
      }
    ],
    [
      {
        "id": 305,
        "name": "Awfis Vashi Navi Mumbai Cyber One",
        "badge": null,
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/fcaab24f97615c.webp",
          "/images/mumbai/d333c40e800711.webp",
          "/images/mumbai/b359f7757ac7e5.webp",
          "/images/mumbai/ff529567ae6ffa.webp",
          "/images/mumbai/c51685e3771a8c.webp",
          "/images/mumbai/fccf4e8985cb86.webp"
        ]
      },
      {
        "id": 306,
        "name": "Lemon Tree Premier In Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹22,500",
        "period": "/ Month",
        "priceFormatted": "₹22,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/c1ff9be65badad.webp",
          "/images/mumbai/6801f69e3bd186.webp",
          "/images/mumbai/2211a934adc41c.webp",
          "/images/mumbai/afe5018dc1a952.webp",
          "/images/mumbai/a868ada047ac00.webp"
        ]
      },
      {
        "id": 307,
        "name": "Awfis Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/6a58df5afbc5a2.webp",
          "/images/mumbai/46a36766c0a5d4.webp",
          "/images/mumbai/b77a0efbfd093f.webp",
          "/images/mumbai/4de0290a348044.webp",
          "/images/mumbai/ee48bf51fcc4ce.webp"
        ]
      },
      {
        "id": 308,
        "name": "Flignite Spaces Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹6,500",
        "period": "/ Month",
        "priceFormatted": "₹6,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/734d854feb65da.webp",
          "/images/mumbai/37015ff1b57e46.webp",
          "/images/mumbai/3d2df93cdbff7e.webp",
          "/images/mumbai/023b4c77932ce7.webp",
          "/images/mumbai/a5336a8a7cad09.webp",
          "/images/mumbai/7c8aced3a32f5c.webp",
          "/images/mumbai/407dca3f43fb01.webp"
        ]
      },
      {
        "id": 309,
        "name": "Divine Hub Coworking Space Andheri",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/3bb5330222d180.webp",
          "/images/mumbai/1fd941f777eeb2.webp",
          "/images/mumbai/83f15e99c653f5.webp",
          "/images/mumbai/83774fc2ab7fa0.webp",
          "/images/mumbai/c0764f2c4a823b.webp",
          "/images/mumbai/268af55bf3a729.webp"
        ]
      },
      {
        "id": 310,
        "name": "YesssWorks Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹9,000",
        "period": "/ Month",
        "priceFormatted": "₹9,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/c34bc45afc9ca0.webp",
          "/images/mumbai/317baf7f8c3f2e.webp",
          "/images/mumbai/a4257f9c6fc669.webp",
          "/images/mumbai/25f9c766e337cf.webp",
          "/images/mumbai/488e4400d6a146.webp",
          "/images/mumbai/41c833f82edaeb.webp"
        ]
      },
      {
        "id": 311,
        "name": "IKeva BKC Annexe",
        "badge": null,
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/20f1ec0137d533.webp",
          "/images/mumbai/f95c82bd9990f4.webp",
          "/images/mumbai/9eca7228ddbfb2.webp",
          "/images/mumbai/4d3365cba8a91c.webp",
          "/images/mumbai/5385091e32eb6e.webp",
          "/images/mumbai/84ab5eb1ca84a3.webp"
        ]
      },
      {
        "id": 312,
        "name": "New Bridge Business Centre Andheri |Price And Images |",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹54,000",
        "period": "/ Month",
        "priceFormatted": "₹54,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/f74d901dedc353.webp",
          "/images/mumbai/2f3cdd35eac992.webp",
          "/images/mumbai/d87a161ea074c9.webp",
          "/images/mumbai/c46746e0658677.webp"
        ]
      }
    ],
    [
      {
        "id": 313,
        "name": "Chitrshaala In New Link Road",
        "badge": null,
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹7,500",
        "period": "/ Month",
        "priceFormatted": "₹7,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/3a954fda8a6efc.webp",
          "/images/mumbai/143aa13a040603.webp",
          "/images/mumbai/13d9bf27d331cf.webp",
          "/images/mumbai/5a9da91fbbe808.webp",
          "/images/mumbai/b1690102384688.webp"
        ]
      },
      {
        "id": 314,
        "name": "DevX Dynasty In Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹11,490",
        "period": "/ Month",
        "priceFormatted": "₹11,490 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/85f92212252198.webp",
          "/images/mumbai/c828d09b35014c.webp",
          "/images/mumbai/383c9137078b78.webp",
          "/images/mumbai/830b39945748df.webp",
          "/images/mumbai/96d1581d7e50cd.webp",
          "/images/mumbai/287775c2e19bf6.webp"
        ]
      },
      {
        "id": 315,
        "name": "At 101 Workshare Vibe In Andheri West",
        "badge": null,
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹5,000",
        "period": "/ Month",
        "priceFormatted": "₹5,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/42587fb9cede14.webp",
          "/images/mumbai/7aee7703ef5fa0.webp",
          "/images/mumbai/59a6ed5c25ed0e.webp",
          "/images/mumbai/adcb3f6bab5a5c.webp",
          "/images/mumbai/b511a5d2375284.webp"
        ]
      },
      {
        "id": 316,
        "name": "91Springboard 74 Techno Park Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/8906f2ccfc5c79.webp",
          "/images/mumbai/4b27399854e779.webp",
          "/images/mumbai/9b6e22b6df5ca4.webp",
          "/images/mumbai/e32abff14e862d.webp",
          "/images/mumbai/29d9a5cdbf5a24.webp",
          "/images/mumbai/1bd1377c357164.webp"
        ]
      },
      {
        "id": 317,
        "name": "Quest Coworks",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹9,000",
        "period": "/ Month",
        "priceFormatted": "₹9,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9ef981588a0a28.webp",
          "/images/mumbai/a64c5c52aafa5e.webp",
          "/images/mumbai/cb0787798978af.webp",
          "/images/mumbai/65d0a411fc7599.webp",
          "/images/mumbai/e0b190506e8f7f.webp",
          "/images/mumbai/1e28ee1a4c9008.webp",
          "/images/mumbai/207e7c6ba5b192.webp",
          "/images/mumbai/0b209c829b1d10.webp"
        ]
      },
      {
        "id": 318,
        "name": "Redbrick",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹10,000",
        "period": "/ Month",
        "priceFormatted": "₹10,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/6c80d2b965a4fc.webp",
          "/images/mumbai/17f1f13eb03c9f.webp",
          "/images/mumbai/a49c2596bbb514.webp",
          "/images/mumbai/36554f4a1c240f.webp",
          "/images/mumbai/10de6daa0cf062.webp",
          "/images/mumbai/664cca389b2749.webp",
          "/images/mumbai/b6e6e5b123609e.webp",
          "/images/mumbai/975057669d404b.webp"
        ]
      },
      {
        "id": 319,
        "name": "603 The Coworking Space",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹7,000",
        "period": "/ Month",
        "priceFormatted": "₹7,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/1988422f899608.webp",
          "/images/mumbai/4e82c6140b5752.webp",
          "/images/mumbai/5cc1c2aa074e89.webp",
          "/images/mumbai/55a9de2f7f79ac.webp",
          "/images/mumbai/ee363850acae51.webp",
          "/images/mumbai/905a20fbd82c54.webp",
          "/images/mumbai/e35396c08cb2ae.webp",
          "/images/mumbai/9532a6670711ed.webp"
        ]
      },
      {
        "id": 320,
        "name": "The Mosaic Co-working Space Maharashtra",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹15,000",
        "period": "/ Month",
        "priceFormatted": "₹15,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/30a9c4cfd0b746.webp",
          "/images/mumbai/f7e5d26eec47c3.webp",
          "/images/mumbai/23da107cbf5291.webp",
          "/images/mumbai/8d369420c8d6e4.webp",
          "/images/mumbai/f5dee445fbbed8.webp",
          "/images/mumbai/1213e6cc833f98.webp",
          "/images/mumbai/be67647ed1407a.webp",
          "/images/mumbai/9532a6670711ed.webp"
        ]
      }
    ]
  ],
  [
    [
      {
        "id": 321,
        "name": "Native Spaces Andheri",
        "badge": null,
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹7,500",
        "period": "/ Month",
        "priceFormatted": "₹7,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/51d457f87d8234.webp",
          "/images/mumbai/81c131faa11b22.webp",
          "/images/mumbai/5bc49de326454f.webp",
          "/images/mumbai/26ecd4259aea40.webp",
          "/images/mumbai/497371768c2d10.webp"
        ]
      },
      {
        "id": 322,
        "name": "Ecospaze By One Co.Work",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹17,999",
        "period": "/ Month",
        "priceFormatted": "₹17,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/cefb2154c5f43b.webp",
          "/images/mumbai/f9cc434252c0d6.webp",
          "/images/mumbai/d227c19b141759.webp",
          "/images/mumbai/55cb6c41b16ee0.webp",
          "/images/mumbai/618c24c95ac88c.webp"
        ]
      },
      {
        "id": 323,
        "name": "AccessWork Lower Parel",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/72b5a76aead819.webp",
          "/images/mumbai/85047ba496b330.webp",
          "/images/mumbai/6871581c5d8203.webp",
          "/images/mumbai/adb7c04511379b.webp",
          "/images/mumbai/4f19edd2c43dca.webp"
        ]
      },
      {
        "id": 324,
        "name": "Workwise",
        "badge": null,
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/298e5f54db2de9.webp",
          "/images/mumbai/c7aff7ff7905f8.webp",
          "/images/mumbai/2c738f8ad83af7.webp",
          "/images/mumbai/f8837216c6039f.webp",
          "/images/mumbai/48fc5af301785e.webp",
          "/images/mumbai/a52905d90906b6.webp"
        ]
      },
      {
        "id": 325,
        "name": "Innov8 Coworking Boston House Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹6,399",
        "period": "/ Month",
        "priceFormatted": "₹6,399 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/2e870dbd403835.webp",
          "/images/mumbai/d19efdcea632fb.webp",
          "/images/mumbai/84589071d20a50.webp",
          "/images/mumbai/fde73fab386891.webp",
          "/images/mumbai/d463b79c861531.webp",
          "/images/mumbai/b952c530cc1be0.webp",
          "/images/mumbai/1ebc99669d86fe.webp",
          "/images/mumbai/ce1fe119bdcc09.webp"
        ]
      },
      {
        "id": 326,
        "name": "Lumos CoWork",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹7,500",
        "period": "/ Month",
        "priceFormatted": "₹7,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/4bba59fad8a9f8.webp",
          "/images/mumbai/e914631cb0ab3e.webp",
          "/images/mumbai/637e98bb2a6fc4.webp",
          "/images/mumbai/8a70732faff8f3.webp",
          "/images/mumbai/a06ea944474468.webp",
          "/images/mumbai/f39d76a591fc0d.webp",
          "/images/mumbai/a11d688a23fb22.webp",
          "/images/mumbai/a7b213d5b53a66.webp"
        ]
      },
      {
        "id": 327,
        "name": "The Matchbox CoWork",
        "badge": null,
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/4b6712325174ed.webp",
          "/images/mumbai/70a37a0f94ea5c.webp",
          "/images/mumbai/d9a7bba1516af0.webp",
          "/images/mumbai/67dbfce54d592d.webp",
          "/images/mumbai/cd8bcc16218b4b.webp",
          "/images/mumbai/0041f77935df10.webp",
          "/images/mumbai/f7261ebe9eb166.webp"
        ]
      },
      {
        "id": 328,
        "name": "WeWork Chromium In Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹9,000",
        "period": "/ Month",
        "priceFormatted": "₹9,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/21056814ab73ba.webp",
          "/images/mumbai/d876bf58ea3fd1.webp",
          "/images/mumbai/c43fa60c0b5736.webp",
          "/images/mumbai/177ae08eb7df96.webp",
          "/images/mumbai/c2591e98e26126.webp"
        ]
      }
    ],
    [
      {
        "id": 329,
        "name": "WeWork Raheja Platinum In Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹15,000",
        "period": "/ Month",
        "priceFormatted": "₹15,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d8f26f6330b9bc.webp",
          "/images/mumbai/acddcd3f0f9471.webp",
          "/images/mumbai/ed8f8b0d4a3489.webp",
          "/images/mumbai/621b3c20ddc0a9.webp",
          "/images/mumbai/ef5f3f07f57d5b.webp",
          "/images/mumbai/f02d31675114e6.webp",
          "/images/mumbai/c0835e685a64ee.webp",
          "/images/mumbai/8884941d182148.webp"
        ]
      },
      {
        "id": 330,
        "name": "WeWork Enam Sambhav In BKC",
        "badge": null,
        "rating": null,
        "area": "BKC",
        "location": "Bkc, Mumbai",
        "price": "₹18,900",
        "period": "/ Month",
        "priceFormatted": "₹18,900 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/4c50f6dd848bea.webp",
          "/images/mumbai/109591fa7f3824.webp",
          "/images/mumbai/20a0ed6d1275f6.webp",
          "/images/mumbai/403c878f9dec3d.webp",
          "/images/mumbai/c82233c2cd3558.webp",
          "/images/mumbai/464f98b2b08c89.webp",
          "/images/mumbai/b14d0fa67bd325.webp",
          "/images/mumbai/902a3d4f28ac16.webp"
        ]
      },
      {
        "id": 331,
        "name": "JITO Incubation And Innovation Foundation In Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹4,899",
        "period": "/ Month",
        "priceFormatted": "₹4,899 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/fce3fa5fb05673.webp",
          "/images/mumbai/282c7f01ee0c41.webp",
          "/images/mumbai/d59a405d75984f.webp",
          "/images/mumbai/10a2c5dc99c9d2.webp",
          "/images/mumbai/ae225e4e6964bf.webp",
          "/images/mumbai/885d6229d6c200.webp",
          "/images/mumbai/497df08bd0f531.webp",
          "/images/mumbai/1791a2bddbad6e.webp"
        ]
      },
      {
        "id": 332,
        "name": "Guac Spaces In Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹5,999",
        "period": "/ Month",
        "priceFormatted": "₹5,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/dbdfe346bef02d.webp",
          "/images/mumbai/0e811d025dfcf0.webp",
          "/images/mumbai/9cb60bf35b1bdd.webp",
          "/images/mumbai/3645224a58eb9b.webp",
          "/images/mumbai/7fd17ae1e1092f.webp",
          "/images/mumbai/18327a6ef32df8.webp",
          "/images/mumbai/bcf5b82a3a7b37.webp",
          "/images/mumbai/b755b82932cf4c.webp"
        ]
      },
      {
        "id": 333,
        "name": "91springboard Lotus Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹8,000",
        "period": "/ Month",
        "priceFormatted": "₹8,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/ac468460a7e4a7.webp",
          "/images/mumbai/547a2a7c17d1e3.webp",
          "/images/mumbai/d431ec0a8587fa.webp",
          "/images/mumbai/548af3dbc04acb.webp",
          "/images/mumbai/4256923b304800.webp",
          "/images/mumbai/432d562ab15948.webp",
          "/images/mumbai/0ec1f03e51abef.webp",
          "/images/mumbai/011a2a9cebd6c3.webp"
        ]
      },
      {
        "id": 334,
        "name": "Incuspaze In Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹7,499",
        "period": "/ Month",
        "priceFormatted": "₹7,499 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/3ceb2abc9b5f8a.webp",
          "/images/mumbai/2ef17c69ef2fd6.webp",
          "/images/mumbai/e43254402e8e7c.webp",
          "/images/mumbai/81977ee831ce09.webp",
          "/images/mumbai/e8958d2dd7a774.webp",
          "/images/mumbai/a868ada047ac00.webp"
        ]
      },
      {
        "id": 335,
        "name": "Servcorp BKC",
        "badge": null,
        "rating": null,
        "area": "BKC",
        "location": "Bkc, Mumbai",
        "price": "₹25,000",
        "period": "/ Month",
        "priceFormatted": "₹25,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/0128d67293f0c9.webp",
          "/images/mumbai/a61e0c1d6a5dc9.webp",
          "/images/mumbai/bacf2f8ea75d14.webp"
        ]
      },
      {
        "id": 336,
        "name": "Community Coworks In Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹7,500",
        "period": "/ Month",
        "priceFormatted": "₹7,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b3a7a3230a6a38.webp",
          "/images/mumbai/5abd38b9a26066.webp",
          "/images/mumbai/9ac3a2b17c7b43.webp",
          "/images/mumbai/3d928300f204d7.webp"
        ]
      }
    ],
    [
      {
        "id": 337,
        "name": "Co.Lab.Oratory Asia In Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹4,500",
        "period": "/ Month",
        "priceFormatted": "₹4,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b1bdcdbe965fea.webp",
          "/images/mumbai/7c876f4e5b35a9.webp",
          "/images/mumbai/a5a5b459f18e52.webp",
          "/images/mumbai/43a1abbc438964.webp",
          "/images/mumbai/4902a4c93700e0.webp"
        ]
      },
      {
        "id": 338,
        "name": "Quest Offices In BKC",
        "badge": null,
        "rating": null,
        "area": "BKC",
        "location": "Bkc, Mumbai",
        "price": "₹9,999",
        "period": "/ Month",
        "priceFormatted": "₹9,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/1a9db6120c0bff.webp",
          "/images/mumbai/f6624ffdc76c53.webp",
          "/images/mumbai/7a4390461dfc9e.webp",
          "/images/mumbai/b45fd79688451a.webp",
          "/images/mumbai/a868ada047ac00.webp"
        ]
      },
      {
        "id": 339,
        "name": "IKeva BKC",
        "badge": null,
        "rating": null,
        "area": "BKC",
        "location": "Bkc, Mumbai",
        "price": "₹8,800",
        "period": "/ Month",
        "priceFormatted": "₹8,800 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/7163bb952c0a79.webp",
          "/images/mumbai/ed59a7adc6ea6f.webp",
          "/images/mumbai/44885333cfd4e5.webp"
        ]
      },
      {
        "id": 340,
        "name": "WeWork - Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹15,000",
        "period": "/ Month",
        "priceFormatted": "₹15,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/cc3bc7ee52fb3a.webp",
          "/images/mumbai/9598e6432c913b.webp",
          "/images/mumbai/8da69e836080dd.webp",
          "/images/mumbai/bd27325681b933.webp",
          "/images/mumbai/b00c175b9c99da.webp",
          "/images/mumbai/fa1a95433d93cf.webp",
          "/images/mumbai/d59a6f03f4c8e6.webp",
          "/images/mumbai/0840c3c1d05a8c.webp"
        ]
      },
      {
        "id": 341,
        "name": "WorkAmp Futurex Lower Parel",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/801935af32b610.webp",
          "/images/mumbai/5a9182cd3be8c7.webp",
          "/images/mumbai/3358cf7ec54648.webp",
          "/images/mumbai/f1ce4ae0e6a64c.webp",
          "/images/mumbai/7ebfdc1b8801cb.webp"
        ]
      },
      {
        "id": 342,
        "name": "Awfis Lower Parel",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/48d365d1d80e77.webp",
          "/images/mumbai/2941c83a4b77da.webp",
          "/images/mumbai/058da90cb769f1.webp",
          "/images/mumbai/bad51a264d06e1.webp",
          "/images/mumbai/b68587b63a0a9c.webp"
        ]
      },
      {
        "id": 343,
        "name": "Rise Mumbai Lower Parel",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a4d42efa5ead1c.webp",
          "/images/mumbai/dff6187f8b5851.webp",
          "/images/mumbai/dee2b9690a175d.webp",
          "/images/mumbai/23ee04229ae90c.webp",
          "/images/mumbai/20261382a0170f.webp",
          "/images/mumbai/29cba25f474bb9.webp",
          "/images/mumbai/4b5f184e17fce1.webp",
          "/images/mumbai/ab06530cc8b51d.webp"
        ]
      },
      {
        "id": 344,
        "name": "Work Square Andheri East",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/40c30d0e40d604.webp",
          "/images/mumbai/c117d2fdd3b63b.webp",
          "/images/mumbai/7e882eff0cfbb3.webp",
          "/images/mumbai/c2236e7b9c5da1.webp",
          "/images/mumbai/f0e2a53c466c15.webp",
          "/images/mumbai/e50d28388f1466.webp",
          "/images/mumbai/fe76f21c3bdf73.webp",
          "/images/mumbai/53f9d15fea9d54.webp"
        ]
      }
    ],
    [
      {
        "id": 345,
        "name": "Avirahi Office Spaces In Kandivali West",
        "badge": null,
        "rating": null,
        "area": "Kandivali West",
        "location": "Kandivali West, Mumbai",
        "price": "₹7,000",
        "period": "/ Month",
        "priceFormatted": "₹7,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b8df8e04fe581c.webp",
          "/images/mumbai/fdcc11749fd399.webp",
          "/images/mumbai/d433fdd1091957.webp",
          "/images/mumbai/cb1652e54dbd7e.webp",
          "/images/mumbai/9265e6fc5ea049.webp",
          "/images/mumbai/a868ada047ac00.webp"
        ]
      },
      {
        "id": 346,
        "name": "Spartan Co-Work",
        "badge": null,
        "rating": null,
        "area": "Andheri",
        "location": "Andheri, Mumbai",
        "price": "₹1,250",
        "period": "/ Month",
        "priceFormatted": "₹1,250 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/30dcde314cade7.webp",
          "/images/mumbai/2cd766f5015745.webp",
          "/images/mumbai/5b2bfc11708551.webp",
          "/images/mumbai/8e80b421f66b1b.webp",
          "/images/mumbai/fae41220555cf6.webp",
          "/images/mumbai/5f4833f0d3b3d4.webp",
          "/images/mumbai/1f03a105829b72.webp",
          "/images/mumbai/e140e07a3912e6.webp"
        ]
      },
      {
        "id": 347,
        "name": "The Playce",
        "badge": null,
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/5d9a2a97591136.webp",
          "/images/mumbai/0a4ad9f9648d36.webp",
          "/images/mumbai/160f2c6d571f27.webp",
          "/images/mumbai/73a6b33ced93df.webp",
          "/images/mumbai/763afe75cea28d.webp",
          "/images/mumbai/1bb18a4afcc138.webp",
          "/images/mumbai/f9685d4f80ee7e.webp",
          "/images/mumbai/144f1237300e84.webp"
        ]
      },
      {
        "id": 348,
        "name": "ZoomStart India",
        "badge": null,
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/0d22db7e3d97f6.webp",
          "/images/mumbai/244429f5f4fdd7.webp",
          "/images/mumbai/755eb8381e8232.webp",
          "/images/mumbai/c206451a265c2f.webp",
          "/images/mumbai/033e1ff7e95779.webp",
          "/images/mumbai/35c9032134e7ec.webp",
          "/images/mumbai/e1901325b44dbd.webp"
        ]
      },
      {
        "id": 349,
        "name": "91springboard",
        "badge": null,
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/881684f5eb2023.webp",
          "/images/mumbai/49dd229629863f.webp",
          "/images/mumbai/ce84c40c2ab0d2.webp",
          "/images/mumbai/596578e2b24c30.webp",
          "/images/mumbai/0e8a4a4f4aadf4.webp",
          "/images/mumbai/6c74f323303e11.webp"
        ]
      },
      {
        "id": 350,
        "name": "Mascots CoWork Andheri East",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹10,999",
        "period": "/ Month",
        "priceFormatted": "₹10,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/dccd3f8e29691c.webp",
          "/images/mumbai/4607e505b3931a.webp",
          "/images/mumbai/5f050feaf3486e.webp",
          "/images/mumbai/13a42295077445.webp",
          "/images/mumbai/014750724653a8.webp",
          "/images/mumbai/1b3e6e75555988.webp",
          "/images/mumbai/930cdfa4bd04fa.webp",
          "/images/mumbai/cfb250b6f77797.webp"
        ]
      },
      {
        "id": 351,
        "name": "OfficeBing",
        "badge": null,
        "rating": null,
        "area": "Navi Mumbai",
        "location": "Navi Mumbai, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/27e41530f42fb4.webp",
          "/images/mumbai/f5d45ed9174b85.webp",
          "/images/mumbai/98af125c264563.webp",
          "/images/mumbai/45d2cbf723d956.webp",
          "/images/mumbai/3524a9a9a5bd00.webp"
        ]
      },
      {
        "id": 352,
        "name": "Guac Spaces",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹5,999",
        "period": "/ Month",
        "priceFormatted": "₹5,999 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/e21ed7242f8faf.webp",
          "/images/mumbai/3ef7ee5b966df3.webp",
          "/images/mumbai/abb9719f744d26.webp",
          "/images/mumbai/ccfe59a0fde7fc.webp",
          "/images/mumbai/623df9e8ceba48.webp"
        ]
      }
    ]
  ],
  [
    [
      {
        "id": 353,
        "name": "The Boho Pad In Santacruz West",
        "badge": null,
        "rating": null,
        "area": "Santacruz West",
        "location": "Santacruz West, Mumbai",
        "price": "₹10,000",
        "period": "/ Month",
        "priceFormatted": "₹10,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/974e7e6b5bd29a.webp",
          "/images/mumbai/2760fa7baaaa0a.webp",
          "/images/mumbai/67550ec2a185b8.webp",
          "/images/mumbai/d4f370481f8e76.webp",
          "/images/mumbai/e307e4dcc948aa.webp",
          "/images/mumbai/83b1a17c2ee754.webp",
          "/images/mumbai/5ce5276f4169b9.webp",
          "/images/mumbai/a77215180f85ea.webp"
        ]
      },
      {
        "id": 354,
        "name": "One Degree Coworking In LBS Marg",
        "badge": null,
        "rating": null,
        "area": "Bhandup",
        "location": "Bhandup, Mumbai",
        "price": "₹5,000",
        "period": "/ Month",
        "priceFormatted": "₹5,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/1e2dc4ab038799.webp",
          "/images/mumbai/4ac7640d7a6301.webp",
          "/images/mumbai/e39dfb88f28b93.webp",
          "/images/mumbai/f16c3ccb7056de.webp",
          "/images/mumbai/d389c463ee83e4.webp",
          "/images/mumbai/05389bb73aecba.webp",
          "/images/mumbai/382682f3cea4a7.webp",
          "/images/mumbai/a7bb2d91e9caff.webp"
        ]
      },
      {
        "id": 355,
        "name": "WeWork In Nesco IT Park",
        "badge": null,
        "rating": null,
        "area": "Goregaon",
        "location": "Goregaon, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/5bba41a0025b5d.webp",
          "/images/mumbai/65ddd367fece9a.webp",
          "/images/mumbai/a6d247a8bcc6a8.webp",
          "/images/mumbai/9795c7df714b9e.webp",
          "/images/mumbai/183a6f836254db.webp",
          "/images/mumbai/27d33e1ee5592e.webp",
          "/images/mumbai/3dd8d4bb5d1609.webp",
          "/images/mumbai/fa2010b8758128.webp"
        ]
      },
      {
        "id": 356,
        "name": "WISE SNDTWU INCUBATION CENTRE",
        "badge": null,
        "rating": null,
        "area": "Santacruz West",
        "location": "Santacruz West, Mumbai",
        "price": "₹30,000",
        "period": "/ Month",
        "priceFormatted": "₹30,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/958497c5009f4c.webp"
        ]
      },
      {
        "id": 357,
        "name": "Attari Classes",
        "badge": null,
        "rating": null,
        "area": "Kurla",
        "location": "Kurla, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/15361cb55f19d5.webp"
        ]
      },
      {
        "id": 358,
        "name": "EFC Limited",
        "badge": null,
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "₹23,000",
        "period": "/ Month",
        "priceFormatted": "₹23,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/5b537ac87d0422.webp"
        ]
      },
      {
        "id": 359,
        "name": "The Learning Galaxy",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/0b356c97d93dd5.webp"
        ]
      },
      {
        "id": 360,
        "name": "Matulya Center",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹12,000",
        "period": "/ Month",
        "priceFormatted": "₹12,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/90f801cd6f2faa.webp"
        ]
      }
    ],
    [
      {
        "id": 361,
        "name": "Grove Workspaces",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹18,000",
        "period": "/ Month",
        "priceFormatted": "₹18,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/ffb8271cef0988.webp"
        ]
      },
      {
        "id": 362,
        "name": "NVL Services",
        "badge": null,
        "rating": null,
        "area": "Lower Parel",
        "location": "Lower Parel, Mumbai",
        "price": "₹10,000",
        "period": "/ Month",
        "priceFormatted": "₹10,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/dda7a594c4cec6.webp"
        ]
      },
      {
        "id": 363,
        "name": "AIIG",
        "badge": null,
        "rating": null,
        "area": "Prabhadevi",
        "location": "Prabhadevi, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d448901b1f610b.webp"
        ]
      },
      {
        "id": 364,
        "name": "Ztartup",
        "badge": null,
        "rating": null,
        "area": "Dadar West",
        "location": "Dadar West, Mumbai",
        "price": "₹25,000",
        "period": "/ Month",
        "priceFormatted": "₹25,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/79cabde51f12e8.webp"
        ]
      },
      {
        "id": 365,
        "name": "DBS India",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d4435bea3996f9.webp"
        ]
      },
      {
        "id": 366,
        "name": "Kohinoor Banquet's",
        "badge": null,
        "rating": null,
        "area": "Dadar East",
        "location": "Dadar East, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/6ddc795a037b2b.webp"
        ]
      },
      {
        "id": 367,
        "name": "CfE Offices",
        "badge": null,
        "rating": null,
        "area": "Dadar",
        "location": "Dadar, Mumbai",
        "price": "₹5,000",
        "period": "/ Month",
        "priceFormatted": "₹5,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a9f4574f8dc368.webp"
        ]
      },
      {
        "id": 368,
        "name": "CfE Offices",
        "badge": null,
        "rating": null,
        "area": "Dadar West",
        "location": "Dadar West, Mumbai",
        "price": "₹6,000",
        "period": "/ Month",
        "priceFormatted": "₹6,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/1a2ddc1dbd8371.webp"
        ]
      }
    ],
    [
      {
        "id": 369,
        "name": "Isloan",
        "badge": null,
        "rating": null,
        "area": "Churchgate",
        "location": "Churchgate, Mumbai",
        "price": "₹5,000",
        "period": "/ Month",
        "priceFormatted": "₹5,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/7d6b962fa79d62.webp"
        ]
      },
      {
        "id": 370,
        "name": "AIIG",
        "badge": null,
        "rating": null,
        "area": "Fort",
        "location": "Fort, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/fb9578a73bad87.webp"
        ]
      },
      {
        "id": 371,
        "name": "Oval By Galaxy",
        "badge": null,
        "rating": null,
        "area": "Churchgate",
        "location": "Churchgate, Mumbai",
        "price": "₹12,500",
        "period": "/ Month",
        "priceFormatted": "₹12,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/cd452a3106c6d3.webp"
        ]
      },
      {
        "id": 372,
        "name": "DBS India",
        "badge": null,
        "rating": null,
        "area": "Fort",
        "location": "Fort, Mumbai",
        "price": "₹12,900",
        "period": "/ Month",
        "priceFormatted": "₹12,900 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/72a6769cf2cc5c.webp"
        ]
      },
      {
        "id": 373,
        "name": "Bunder Room",
        "badge": null,
        "rating": null,
        "area": "Kala Ghoda",
        "location": "Kala Ghoda, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/38414cf121d199.webp"
        ]
      },
      {
        "id": 374,
        "name": "DBS",
        "badge": null,
        "rating": null,
        "area": "Marzban Road",
        "location": "Marzban Road, Mumbai",
        "price": "₹19,000",
        "period": "/ Month",
        "priceFormatted": "₹19,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/c70a3cb4680a26.webp"
        ]
      },
      {
        "id": 375,
        "name": "Rex Chamber Fort",
        "badge": null,
        "rating": null,
        "area": "Ballard Estate",
        "location": "Ballard Estate, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d6cd4fd9c88305.webp"
        ]
      },
      {
        "id": 376,
        "name": "Trackster Spaces",
        "badge": null,
        "rating": null,
        "area": "Nerul",
        "location": "Nerul, Mumbai",
        "price": "₹5,500",
        "period": "/ Month",
        "priceFormatted": "₹5,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/75cab5a2ffa430.webp"
        ]
      }
    ],
    [
      {
        "id": 377,
        "name": "Corpliance Business Solutions",
        "badge": null,
        "rating": null,
        "area": "Vashi",
        "location": "Vashi, Mumbai",
        "price": "₹6,000",
        "period": "/ Month",
        "priceFormatted": "₹6,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/5f84e18e34ddbb.webp"
        ]
      },
      {
        "id": 378,
        "name": "Netiizen Creative Spaces",
        "badge": null,
        "rating": null,
        "area": "Santacruz East",
        "location": "Santacruz East, Mumbai",
        "price": "₹8,000",
        "period": "/ Month",
        "priceFormatted": "₹8,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d7c6e223de58dd.webp"
        ]
      },
      {
        "id": 379,
        "name": "Book My Space",
        "badge": null,
        "rating": null,
        "area": "Kamala Nagar",
        "location": "Kamala Nagar, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/c0b632c420928e.webp"
        ]
      },
      {
        "id": 380,
        "name": "The Workables",
        "badge": null,
        "rating": null,
        "area": "Bandra West",
        "location": "Bandra West, Mumbai",
        "price": "₹15,000",
        "period": "/ Month",
        "priceFormatted": "₹15,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/f1fd14f7b4da36.webp"
        ]
      },
      {
        "id": 381,
        "name": "Brubaabaa Cafe",
        "badge": null,
        "rating": null,
        "area": "Bandra West",
        "location": "Bandra West, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b3c8a7c65cf510.webp"
        ]
      },
      {
        "id": 382,
        "name": "The Coworking company",
        "badge": null,
        "rating": null,
        "area": "Bandra West",
        "location": "Bandra West, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/db241985900884.webp"
        ]
      },
      {
        "id": 383,
        "name": "Bubble Office",
        "badge": null,
        "rating": null,
        "area": "Goregaon East",
        "location": "Goregaon East, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b864a84f27fd3e.webp"
        ]
      },
      {
        "id": 384,
        "name": "Toutle Space",
        "badge": null,
        "rating": null,
        "area": "Goregaon West",
        "location": "Goregaon West, Mumbai",
        "price": "₹8,500",
        "period": "/ Month",
        "priceFormatted": "₹8,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/713717f514f9df.webp"
        ]
      }
    ]
  ],
  [
    [
      {
        "id": 385,
        "name": "Inspire Cospaces",
        "badge": null,
        "rating": null,
        "area": "Goregaon",
        "location": "Goregaon, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a625c43df2976d.webp"
        ]
      },
      {
        "id": 386,
        "name": "The Playce",
        "badge": null,
        "rating": null,
        "area": "Mulund West",
        "location": "Mulund West, Mumbai",
        "price": "₹13,000",
        "period": "/ Month",
        "priceFormatted": "₹13,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9541d853980a83.webp"
        ]
      },
      {
        "id": 387,
        "name": "Vkube Coworking Space",
        "badge": null,
        "rating": null,
        "area": "Mulund East",
        "location": "Mulund East, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/5d0d455af69246.webp"
        ]
      },
      {
        "id": 388,
        "name": "Unitop",
        "badge": null,
        "rating": null,
        "area": "Thane West",
        "location": "Thane West, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/fb36985bb2f150.webp"
        ]
      },
      {
        "id": 389,
        "name": "Ukase Consultancy",
        "badge": null,
        "rating": null,
        "area": "Thane West",
        "location": "Thane West, Mumbai",
        "price": "₹8,000",
        "period": "/ Month",
        "priceFormatted": "₹8,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/1a289b0ec3788b.webp"
        ]
      },
      {
        "id": 390,
        "name": "SLP BPO Services",
        "badge": null,
        "rating": null,
        "area": "Thane West",
        "location": "Thane West, Mumbai",
        "price": "₹5,500",
        "period": "/ Month",
        "priceFormatted": "₹5,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/14171bc485307b.webp"
        ]
      },
      {
        "id": 391,
        "name": "RedBrick",
        "badge": null,
        "rating": null,
        "area": "BKC",
        "location": "BKC, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/8c6f165e9ed845.webp"
        ]
      },
      {
        "id": 392,
        "name": "Chintamani Jewellers Office",
        "badge": null,
        "rating": null,
        "area": "Prabhadevi",
        "location": "Prabhadevi, Mumbai",
        "price": "₹20,000",
        "period": "/ Month",
        "priceFormatted": "₹20,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/71669ab8bc53d2.webp"
        ]
      }
    ],
    [
      {
        "id": 393,
        "name": "OfficeBing",
        "badge": null,
        "rating": null,
        "area": "Turbhe",
        "location": "Turbhe, Mumbai",
        "price": "₹8,500",
        "period": "/ Month",
        "priceFormatted": "₹8,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/d49e97d4db9cfd.webp"
        ]
      },
      {
        "id": 394,
        "name": "Megastar Office",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹11,000",
        "period": "/ Month",
        "priceFormatted": "₹11,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/a5378817a9fbdb.webp"
        ]
      },
      {
        "id": 395,
        "name": "The Common Desk",
        "badge": null,
        "rating": null,
        "area": "Railway Colony",
        "location": "Railway Colony, Mumbai",
        "price": "₹8,500",
        "period": "/ Month",
        "priceFormatted": "₹8,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/248c43097ea53c.webp"
        ]
      },
      {
        "id": 396,
        "name": "COWORKS BY STM",
        "badge": null,
        "rating": null,
        "area": "Vashi",
        "location": "Vashi, Mumbai",
        "price": "₹6,500",
        "period": "/ Month",
        "priceFormatted": "₹6,500 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/f24121961cd1e3.webp"
        ]
      },
      {
        "id": 397,
        "name": "The Millennial Pod",
        "badge": null,
        "rating": null,
        "area": "Powai",
        "location": "Powai, Mumbai",
        "price": "₹12,000",
        "period": "/ Month",
        "priceFormatted": "₹12,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/caf59b3367a6d3.webp"
        ]
      },
      {
        "id": 398,
        "name": "Opulence",
        "badge": null,
        "rating": null,
        "area": "Marol MIDC Industry Estate",
        "location": "Marol MIDC Industry Estate, Mumbai",
        "price": "₹14,000",
        "period": "/ Month",
        "priceFormatted": "₹14,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b954612d1a648d.webp"
        ]
      },
      {
        "id": 399,
        "name": "Ginger Hotel",
        "badge": null,
        "rating": null,
        "area": "Sai Wadi",
        "location": "Sai Wadi, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/9c55ffdd9b4fde.webp"
        ]
      },
      {
        "id": 400,
        "name": "BLUE HAT FUSION",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹12,000",
        "period": "/ Month",
        "priceFormatted": "₹12,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/fb047abed10315.webp"
        ]
      }
    ],
    [
      {
        "id": 401,
        "name": "Times Square",
        "badge": null,
        "rating": null,
        "area": "Andheri East",
        "location": "Andheri East, Mumbai",
        "price": "₹10,000",
        "period": "/ Month",
        "priceFormatted": "₹10,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/279521388eac67.webp"
        ]
      },
      {
        "id": 402,
        "name": "Redbrick",
        "badge": null,
        "rating": null,
        "area": "Andheri West",
        "location": "Andheri West, Mumbai",
        "price": "₹12,000",
        "period": "/ Month",
        "priceFormatted": "₹12,000 / Month",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/900e7245e09c0f.webp"
        ]
      },
      {
        "id": 403,
        "name": "WeWork  Zenia",
        "badge": null,
        "rating": null,
        "area": "Thane",
        "location": "Thane, Mumbai",
        "price": "On Request",
        "period": "",
        "priceFormatted": "On Request",
        "ctaText": "Get Quote",
        "images": [
          "/images/mumbai/b9127edaae93b1.webp"
        ]
      }
    ],
    []
  ]
];

// Page 1 blocks (kept as named exports for compatibility)
export const mumbaiOfficeCards = mumbaiPages[0][0];
export const moreMumbaiOfficeCards = mumbaiPages[0][1];
export const finalMumbaiOfficeCards = mumbaiPages[0][2];
export const featuredMumbaiOfficeCards = mumbaiPages[0][3];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with Mycoworking',
  subtitle: 'Explore Flexible Coworking Solutions, Premium Amenities, and Prime Locations Across India',
  ctaText: 'Enquire Now',
  bgImage: '/images/agartala/cd75d854faa96b.webp'
};

// Aliases for compatibility (virtual office page reads these)
export const mumbaiAreas = mumbaiNeighborhoods;
export const mumbaiSpaces = mumbaiPages.flat(2);
export const areas = mumbaiAreas;
export const spaces = mumbaiSpaces;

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
  totalPages: 13,
  initialPage: 1
};

// Extra cards shown only when an area filter is clicked (none needed - every listing is already in the pages above)
export const areaExtraOfficeCards = {};

// ============================================================================
// Comprehensive Mumbai Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allMumbaiOfficeCards = mumbaiPages.flat(2);

/**
 * Find a Mumbai office card by slug (or legacy numeric id)
 * @param {string|number} id
 * @returns {object|null}
 */
export const getMumbaiOfficeCardById = (id) => findOfficeBySlug(allMumbaiOfficeCards, id, "mumbai");
export const getMumbaiOfficeSlug = (space) => officePath(allMumbaiOfficeCards, space, "mumbai");

// ============================================================================
// Top Coworking Locations in Mumbai (Explore by Neighborhood)
// ============================================================================
export const topMumbaiCoworkingLocations = [
  {
    "id": "loc-andheri-east",
    "name": "Andheri East",
    "title": "Coworking Space in Andheri East",
    "image": "/images/mumbai/9b4c72b9fea9c0.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-andheri",
    "name": "Andheri",
    "title": "Coworking Space in Andheri",
    "image": "/images/mumbai/3914e92dce45a7.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-lower-parel",
    "name": "Lower Parel",
    "title": "Coworking Space in Lower Parel",
    "image": "/images/mumbai/210f7a8ed0b5e7.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-navi-mumbai",
    "name": "Navi Mumbai",
    "title": "Coworking Space in Navi Mumbai",
    "image": "/images/mumbai/3544bf14f57f9c.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-powai",
    "name": "Powai",
    "title": "Coworking Space in Powai",
    "image": "/images/mumbai/2ad2d2b15e35b8.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-andheri-west",
    "name": "Andheri West",
    "title": "Coworking Space in Andheri West",
    "image": "/images/mumbai/1081f66405e483.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-bkc",
    "name": "BKC",
    "title": "Coworking Space in BKC",
    "image": "/images/mumbai/7e9e2aa3ffb4ed.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-thane",
    "name": "Thane",
    "title": "Coworking Space in Thane",
    "image": "/images/mumbai/e130a24260cec0.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-bandra-east",
    "name": "Bandra East",
    "title": "Coworking Space in Bandra East",
    "image": "/images/mumbai/6e946f56f49f24.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-chembur",
    "name": "Chembur",
    "title": "Coworking Space in Chembur",
    "image": "/images/mumbai/17129be4d90b87.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-goregaon",
    "name": "Goregaon",
    "title": "Coworking Space in Goregaon",
    "image": "/images/mumbai/0ded65cb0718de.webp",
    "ctaText": "Explore Spaces"
  },
  {
    "id": "loc-worli",
    "name": "Worli",
    "title": "Coworking Space in Worli",
    "image": "/images/mumbai/2bdf5c83a8bf18.webp",
    "ctaText": "Explore Spaces"
  }
];
