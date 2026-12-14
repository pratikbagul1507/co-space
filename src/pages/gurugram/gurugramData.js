import { findOfficeBySlug, officePath } from '../../common/slug.js';
/**
 * Gurugram coworking data file.
 * Holds everything the listing page and the office-detail page need:
 *   - area filter names, page-wise card lists, banners and pagination settings
 *   - area-specific extra cards, similar-space cards and the slug lookup helpers
 * Card data (name, area, price, photos) comes from public coworking listing sites.
 */

// Data store for Gurugram
export const gurugramAreas = [
  "All",
  "Golf Course Road",
  "DLF Cyber City",
  "Cyber Hub",
  "Golf Course Extension Road",
  "Udyog Vihar",
  "Sector 44",
  "Sohna Road",
  "Sector 32"
];

// ============================================================================
// All Gurugram coworking cards of this city (name, badge, rating, area, location, price, period, images).
// ============================================================================
export const gurugramSpaces = [
  // 1. 91springboard Augusta Point - Golf Course Road
  {
    id: 1,
    name: '91springboard Augusta Point',
    badge: 'Popular',
    rating: 4.2,
    area: 'Golf Course Road',
    location: 'Golf Course Road, Gurgaon',
    price: '₹11,999',
    period: '/ Month',
    priceFormatted: '₹11,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/434a82fca06292.webp',
      '/images/gurugram/8fc0ebde49e712.webp',
      '/images/gurugram/90a19c8fb21050.webp',
      '/images/gurugram/3c664dfb91f346.webp',
      '/images/gurugram/493f262f49fa01.webp',
      '/images/gurugram/c2a3b234045327.webp'
    ]
  },
  // 2. Awfis Paras Trinity - Golf Course Extension Road
  {
    id: 2,
    name: 'Awfis Paras Trinity',
    badge: 'Popular',
    rating: 4.4,
    area: 'Golf Course Extension Road',
    location: 'Golf Course Extension Road, Gurgaon',
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/5cb20d1bbbf439.webp',
      '/images/gurugram/a4fa6928504ffb.webp',
      '/images/gurugram/400f1424c4205a.webp',
      '/images/gurugram/74bee8ca7a1b27.webp',
      '/images/gurugram/a69c5d80dfddd4.webp',
      '/images/gurugram/65572e2b6a53dd.webp'
    ]
  },
  // 3. Wonder Works - Sector 32
  {
    id: 3,
    name: 'Wonder Works',
    badge: 'Premium',
    rating: 4.4,
    area: 'Sector 32',
    location: 'Sector 32, Gurgaon',
    price: '₹6,999',
    period: '/ Month',
    priceFormatted: '₹6,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/03be6035626041.webp',
      '/images/gurugram/9268040c8d5cbe.webp',
      '/images/gurugram/a7149932e13ba8.webp',
      '/images/gurugram/814fa4ed8e60b7.webp',
      '/images/gurugram/a260fd91e66789.webp',
      '/images/gurugram/291e09aed6549b.webp'
    ]
  },
  // 4. CoWrks Paras Twin Towers A - Golf Course Road
  {
    id: 4,
    name: 'CoWrks Paras Twin Towers A',
    badge: 'Popular',
    rating: 4.5,
    area: 'Golf Course Road',
    location: 'Golf Course Road, Gurgaon',
    price: '₹18,999',
    period: '/ Month',
    priceFormatted: '₹18,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/6bde12f73749bd.webp',
      '/images/gurugram/ba2fcea5941c79.webp',
      '/images/gurugram/09e0c140c21bbb.webp',
      '/images/gurugram/652c69bf95b233.webp',
      '/images/gurugram/00f30f579676e8.webp',
      '/images/gurugram/a838265f417226.webp'
    ]
  },
  // 5. 91springboard Sector 44 - Sector 44
  {
    id: 5,
    name: '91springboard Sector 44',
    badge: 'Popular',
    rating: 4.1,
    area: 'Sector 44',
    location: 'Sector 44, Gurgaon',
    price: '₹6,999',
    period: '/ Month',
    priceFormatted: '₹6,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/3c3ad5993a5e4a.webp',
      '/images/gurugram/6ec2f1089d2a9f.webp',
      '/images/gurugram/8f016650cc6a3e.webp',
      '/images/gurugram/17ea4976016416.webp',
      '/images/gurugram/f38be8799d0fd7.webp'
    ]
  },
  // 6. Awfis Ambience Mall - DLF Cyber City
  {
    id: 6,
    name: 'Awfis Ambience Mall',
    badge: 'Popular',
    rating: 4.1,
    area: 'DLF Cyber City',
    location: 'DLF Cyber City, Gurgaon',
    price: '₹10,999',
    period: '/ Month',
    priceFormatted: '₹10,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/delhi/3c28307aebad60.webp',
      '/images/delhi/f14b9a43dc3ee1.webp',
      '/images/delhi/cdb39aa48d0626.webp',
      '/images/delhi/edde5d5ddf0276.webp',
      '/images/delhi/7c2d874cd9aeb5.webp'
    ]
  },
  // 7. VentureX Sector 29 - Sector 29
  {
    id: 7,
    name: 'VentureX Sector 29',
    badge: 'Popular',
    rating: 4.2,
    area: 'Sector 29',
    location: 'Sector 29, Gurgaon',
    price: '₹12,999',
    period: '/ Month',
    priceFormatted: '₹12,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/ede669d5d2b386.webp',
      '/images/gurugram/ee043d1da3894d.webp',
      '/images/gurugram/79110e99b4a707.webp',
      '/images/gurugram/80faab90e7a440.webp',
      '/images/gurugram/5a084f6997a8d0.webp',
      '/images/gurugram/8cf248cc0fedec.webp',
      '/images/gurugram/79d68588d7443e.webp'
    ]
  },
  // 8. Work2share - Udyog Vihar
  {
    id: 8,
    name: 'Work2share',
    badge: 'Popular',
    rating: 4.8,
    area: 'Udyog Vihar',
    location: 'Udyog Vihar, Gurgaon',
    price: '₹5,999',
    period: '/ Month',
    priceFormatted: '₹5,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/fec78992c6130e.webp',
      '/images/gurugram/3943d131647aaa.webp',
      '/images/gurugram/65232c6c28b955.webp',
      '/images/gurugram/20510aeeed98e5.webp',
      '/images/gurugram/e990c57b3456a8.webp',
      '/images/gurugram/2e09f25888d617.webp'
    ]
  },
  // 9. Regus JMD Regent Square - MG Road
  {
    id: 9,
    name: 'Regus JMD Regent Square',
    badge: 'Popular',
    rating: 3.7,
    area: 'MG Road',
    location: 'MG Road, Gurgaon',
    price: '₹12,999',
    period: '/ Month',
    priceFormatted: '₹12,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/b275b5baa12e87.webp',
      '/images/gurugram/9ab553cec2cac8.webp',
      '/images/gurugram/188acb6de41cf8.webp',
      '/images/gurugram/74e32ae3e45129.webp',
      '/images/gurugram/a550f881859f45.webp'
    ]
  },
  // 10. Awfis Unitech Cyber Park - Sector 39
  {
    id: 10,
    name: 'Awfis Unitech Cyber Park',
    badge: 'Premium',
    rating: 4.4,
    area: 'Sector 39',
    location: 'Sector 39, Gurgaon',
    price: '₹6,999',
    period: '/ Month',
    priceFormatted: '₹6,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/dcd24d58022b45.webp',
      '/images/gurugram/ad95d1f3f6c4c2.webp',
      '/images/gurugram/ca423486fa5351.webp',
      '/images/gurugram/7ce5e096175a52.webp',
      '/images/gurugram/aa05cb1015afa6.webp',
      '/images/gurugram/cc5c0ae6e7b4d5.webp',
      '/images/gurugram/1a070d38e3e9d8.webp'
    ]
  },
  // 11. Awfis Augusta Point - Golf Course Road
  {
    id: 11,
    name: 'Awfis Augusta Point',
    badge: 'Premium',
    rating: 4.3,
    area: 'Golf Course Road',
    location: 'Golf Course Road, Gurgaon',
    price: '₹9,999',
    period: '/ Month',
    priceFormatted: '₹9,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/d0d0b486eb54ff.webp',
      '/images/gurugram/f5466a099926ac.webp',
      '/images/gurugram/0ee2514689d361.webp',
      '/images/gurugram/b258ab4be45960.webp',
      '/images/gurugram/97945d311a5a27.webp',
      '/images/gurugram/b643e1afd329ad.webp'
    ]
  },
  // 12. Regus 49 Sohna Road - Sohna Road
  {
    id: 12,
    name: 'Regus 49 Sohna Road',
    badge: 'Premium',
    rating: 4.5,
    area: 'Sohna Road',
    location: 'Sohna Road, Gurgaon',
    price: '₹9,999',
    period: '/ Month',
    priceFormatted: '₹9,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/a7e3e4019511d6.webp',
      '/images/gurugram/5e7248bbcb303a.webp',
      '/images/gurugram/b80af3975935b2.webp',
      '/images/gurugram/539a4f8c849f91.webp',
      '/images/gurugram/79364b97fee198.webp',
      '/images/gurugram/fffe4585780e3d.webp'
    ]
  },
  // 13. Regus Unitech Cyber Park - Sector 39
  {
    id: 13,
    name: 'Regus Unitech Cyber Park',
    badge: 'Premium',
    rating: 4.3,
    area: 'Sector 39',
    location: 'Sector 39, Gurgaon',
    price: '₹10,999',
    period: '/ Month',
    priceFormatted: '₹10,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/64be067263e049.webp',
      '/images/gurugram/a2783ea85c8549.webp',
      '/images/gurugram/e340f4624b0f0c.webp',
      '/images/gurugram/26bb520dff1ed5.webp',
      '/images/gurugram/ebf1aeca1a9639.webp',
      '/images/gurugram/a925c3d8462907.webp',
      '/images/gurugram/49471d7a3fa71f.webp'
    ]
  },
  // 14. Awfis Suncity Success Tower - Golf Course Extension Road
  {
    id: 14,
    name: 'Awfis Suncity Success Tower',
    badge: 'Premium',
    rating: 4.4,
    area: 'Golf Course Extension Road',
    location: 'Golf Course Extension Road, Gurgaon',
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/85c517a677c7f4.webp',
      '/images/gurugram/18ae278d4db931.webp',
      '/images/gurugram/f6bef4d9942fdc.webp',
      '/images/gurugram/65ff12fefba868.webp',
      '/images/gurugram/0bd0f652347305.webp'
    ]
  },
  // 15. The Executive Center DLF Downtown - DLF Cyber City
  {
    id: 15,
    name: 'The Executive Center DLF Downtown',
    badge: 'Premium',
    rating: 5.0,
    area: 'DLF Cyber City',
    location: 'DLF Cyber City, Gurgaon',
    price: '₹59,999',
    period: '/ Month',
    priceFormatted: '₹59,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/delhi/8d68d0c94fcf73.webp',
      '/images/delhi/f5a4c58f716c20.webp',
      '/images/gurugram/64e4c95df3f5f3.webp',
      '/images/delhi/da9426d8417111.webp',
      '/images/delhi/d8b19c745ed35a.webp',
      '/images/delhi/ce33d3e1921d14.webp'
    ]
  },
  // 16. The Executive Center One Horizon Center - Golf Course Road
  {
    id: 16,
    name: 'The Executive Center One Horizon Center',
    badge: 'Premium',
    rating: 4.7,
    area: 'Golf Course Road',
    location: 'Golf Course Road, Gurgaon',
    price: '₹39,999',
    period: '/ Month',
    priceFormatted: '₹39,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/b84115d01f7d35.webp',
      '/images/gurugram/5e9f9606d6ba5b.webp',
      '/images/gurugram/a7946ba8e75a76.webp',
      '/images/gurugram/74807c707a3ba2.webp',
      '/images/gurugram/5ef663d64698e7.webp'
    ]
  },
  // 17. Innov8 CLC - Sector 44
  {
    id: 17,
    name: 'Innov8 CLC',
    badge: 'Popular',
    rating: 4.1,
    area: 'Sector 44',
    location: 'Sector 44, Gurgaon',
    price: '₹6,999',
    period: '/ Month',
    priceFormatted: '₹6,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/a146340068d4f8.webp',
      '/images/gurugram/e4d3bf58912edc.webp',
      '/images/gurugram/18f44b130e9040.webp',
      '/images/gurugram/f4817a71588bc7.webp',
      '/images/gurugram/1c2e860e3ce703.webp'
    ]
  },
  // 18. The Executive Centre DLF Cyber City - DLF Cyber City
  {
    id: 18,
    name: 'The Executive Centre DLF Cyber City',
    badge: 'Premium',
    rating: 4.6,
    area: 'DLF Cyber City',
    location: 'DLF Cyber City, Gurgaon',
    price: '₹14,999',
    period: '/ Month',
    priceFormatted: '₹14,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/1f8514b6f0e52d.webp',
      '/images/gurugram/fa6704e91da2c1.webp',
      '/images/gurugram/1126b1d8900161.webp',
      '/images/gurugram/7c0ae76e055d6e.webp',
      '/images/gurugram/cb1dc019fd6a05.webp',
      '/images/gurugram/885b0d21a57761.webp'
    ]
  },
  // 19. The Office Pass Paras Downtown Center - Golf Course Road
  {
    id: 19,
    name: 'The Office Pass Paras Downtown Center',
    badge: 'Premium',
    rating: 4.5,
    area: 'Golf Course Road',
    location: 'Golf Course Road, Gurgaon',
    price: '₹13,999',
    period: '/ Month',
    priceFormatted: '₹13,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/429d57d8bac0bb.webp',
      '/images/gurugram/b4d9a2d4152d69.webp',
      '/images/gurugram/84e421418ef6fc.webp',
      '/images/gurugram/2c338ec96d83b7.webp',
      '/images/gurugram/afe266f2adef92.webp',
      '/images/gurugram/9aa42dcbd780ad.webp'
    ]
  },
  // 20. The Executive Center Two Horizon Center - Golf Course Road
  {
    id: 20,
    name: 'The Executive Center Two Horizon Center',
    badge: 'Premium',
    rating: 4.7,
    area: 'Golf Course Road',
    location: 'Golf Course Road, Gurgaon',
    price: '₹44,999',
    period: '/ Month',
    priceFormatted: '₹44,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/c208763cc39085.webp',
      '/images/gurugram/6eb88a127419cb.webp',
      '/images/gurugram/78210094e1dc16.webp',
      '/images/gurugram/465428a0fe7125.webp',
      '/images/gurugram/54ac93af719016.webp',
      '/images/gurugram/b575ee4f170138.webp'
    ]
  },
  // 21. Innov8 Unitech Cyber Park - Unitech Cyber Park
  {
    id: 21,
    name: 'Innov8 Unitech Cyber Park',
    badge: 'Premium',
    rating: 5.0,
    area: 'Unitech Cyber Park',
    location: 'Unitech Cyber Park, Gurgaon',
    price: '₹11,499',
    period: '/ Month',
    priceFormatted: '₹11,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/71b2882ca2e9da.webp',
      '/images/gurugram/19cd5337db5138.webp',
      '/images/gurugram/796886f81cef4c.webp',
      '/images/gurugram/47d07a3eec6d91.webp',
      '/images/gurugram/83df3782372a22.webp',
      '/images/gurugram/73c5618cc34841.webp'
    ]
  },
  // 22. Smartworks RK Four Square - DLF Cyber City
  {
    id: 22,
    name: 'Smartworks RK Four Square',
    badge: 'Popular',
    rating: 4.0,
    area: 'DLF Cyber City',
    location: 'DLF Cyber City, Gurgaon',
    price: '₹19,999',
    period: '/ Month',
    priceFormatted: '₹19,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/ef22eb40ce19e6.webp',
      '/images/gurugram/3f05eecdc31c4c.webp',
      '/images/gurugram/b8771d7e1ab014.webp',
      '/images/gurugram/f4f8b2abcc64c8.webp',
      '/images/gurugram/f4a72a90f956a7.webp',
      '/images/gurugram/3ec352e8b47e92.webp'
    ]
  },
  // 23. The Executive Center DLF Cyber Park - DLF Cyber City
  {
    id: 23,
    name: 'The Executive Center DLF Cyber Park',
    badge: 'Premium',
    rating: 4.6,
    area: 'DLF Cyber City',
    location: 'DLF Cyber City, Gurgaon',
    price: '₹59,999',
    period: '/ Month',
    priceFormatted: '₹59,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/f4eca595441e07.webp',
      '/images/gurugram/e3ae4d9e17a589.webp',
      '/images/gurugram/74fc6faf7446b7.webp',
      '/images/gurugram/6184ad5e4b2801.webp',
      '/images/gurugram/ef930026466c41.webp'
    ]
  },
  // 24. The Office Pass Operation Control Center - DLF Cyber City
  {
    id: 24,
    name: 'The Office Pass Operation Control Center',
    badge: 'Premium',
    rating: 4.5,
    area: 'DLF Cyber City',
    location: 'DLF Cyber City, Gurgaon',
    price: '₹11,999',
    period: '/ Month',
    priceFormatted: '₹11,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/c9883d51e145c7.webp',
      '/images/gurugram/6f6df9a925b265.webp',
      '/images/gurugram/35f21eacfcfdd6.webp',
      '/images/gurugram/3ff0b86ee6db17.webp',
      '/images/gurugram/48ffbad4c4f439.webp',
      '/images/gurugram/47bd5d744f25c4.webp',
      '/images/gurugram/d9b168bfbd48f9.webp'
    ]
  },
  // 25. CoWrks Cyber City - DLF Cyber City
  {
    id: 25,
    name: 'CoWrks Cyber City',
    badge: 'Popular',
    rating: 4.7,
    area: 'DLF Cyber City',
    location: 'DLF Cyber City, Gurgaon',
    price: '₹19,999',
    period: '/ Month',
    priceFormatted: '₹19,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/9f9e40ee6f4f4d.webp',
      '/images/gurugram/faac9a2377035a.webp',
      '/images/gurugram/8272f1b933502d.webp',
      '/images/gurugram/7d8b4bc43a852f.webp',
      '/images/gurugram/5fb9beef768f29.webp',
      '/images/gurugram/d9bc33c523e14b.webp',
      '/images/gurugram/d6ea4c8c7bb2d8.webp'
    ]
  },
  // 26. Smartworks Golf View Towers - Golf Course Road
  {
    id: 26,
    name: 'Smartworks Golf View Towers',
    badge: 'Near Metro',
    rating: 3.3,
    area: 'Golf Course Road',
    location: 'Golf Course Road, Gurgaon',
    price: '₹12,999',
    period: '/ Month',
    priceFormatted: '₹12,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/01047bfac3f3ab.webp',
      '/images/gurugram/f8ebffebbeefa1.webp',
      '/images/gurugram/89542083ea39db.webp',
      '/images/gurugram/f3e7f5e7a7decc.webp',
      '/images/gurugram/a5b75c72acd2cd.webp',
      '/images/gurugram/f7cdf15571cf5b.webp'
    ]
  },
  // 27. Innov8 Orchid Center - Golf Course Road
  {
    id: 27,
    name: 'Innov8 Orchid Center',
    badge: 'Premium',
    rating: 4.3,
    area: 'Golf Course Road',
    location: 'Golf Course Road, Gurgaon',
    price: '₹11,999',
    period: '/ Month',
    priceFormatted: '₹11,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/98d2c82990bcea.webp',
      '/images/gurugram/66eecc673f9373.webp',
      '/images/gurugram/a354b598a80d72.webp',
      '/images/gurugram/3679788c13337d.webp',
      '/images/gurugram/418499ca5ef1b6.webp',
      '/images/gurugram/d1b04eb60d0640.webp',
      '/images/gurugram/621c7b155815b3.webp'
    ]
  },
  // 28. Smartworks ASF Insignia - Vatsal Valley
  {
    id: 28,
    name: 'Smartworks ASF Insignia',
    badge: 'Popular',
    rating: 4.1,
    area: 'Vatsal Valley',
    location: 'Vatsal Valley, Gurgaon',
    price: '₹14,999',
    period: '/ Month',
    priceFormatted: '₹14,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/b8b0b2c5c6aa13.webp',
      '/images/gurugram/8ee8d6a5af2e2b.webp',
      '/images/gurugram/b4b6a5d209593d.webp',
      '/images/gurugram/64f62f3aafad90.webp'
    ]
  },
  // 29. IndiQube Vatika - Golf Course Road
  {
    id: 29,
    name: 'IndiQube Vatika',
    badge: 'Premium',
    rating: 4.8,
    area: 'Golf Course Road',
    location: 'Golf Course Road, Gurgaon',
    price: '₹14,999',
    period: '/ Month',
    priceFormatted: '₹14,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/7728b652134460.webp',
      '/images/gurugram/9502b254db5962.webp',
      '/images/gurugram/64dedb32a621d5.webp',
      '/images/gurugram/e6c10ca39dd223.webp'
    ]
  },
  // 30. The Office Pass JMD Megapolis - Sohna Road
  {
    id: 30,
    name: 'The Office Pass JMD Megapolis',
    badge: 'Premium',
    rating: 4.8,
    area: 'Sohna Road',
    location: 'Sohna Road, Gurgaon',
    price: '₹6,499',
    period: '/ Month',
    priceFormatted: '₹6,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/34153100842534.webp',
      '/images/gurugram/b9a2cc210a7f29.webp',
      '/images/gurugram/053e5eac402061.webp',
      '/images/gurugram/d939b88a665565.webp',
      '/images/gurugram/be19e5c96af8b1.webp',
      '/images/gurugram/b381f0b72ead5b.webp'
    ]
  },
  // 31. IndiQube Unitech Cyber Park - Unitech Cyber Park
  {
    id: 31,
    name: 'IndiQube Unitech Cyber Park',
    badge: 'Popular',
    rating: 4.1,
    area: 'Unitech Cyber Park',
    location: 'Unitech Cyber Park, Gurgaon',
    price: '₹14,999',
    period: '/ Month',
    priceFormatted: '₹14,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/61d1a11454c3b3.webp',
      '/images/gurugram/b577f7b99ad522.webp',
      '/images/gurugram/98d0531815d26d.webp',
      '/images/gurugram/67dbf565ad6d02.webp',
      '/images/gurugram/e5e8132d26f14d.webp'
    ]
  },
  // 32. VentureX Silverton Tower - Golf Course Extension Road
  {
    id: 32,
    name: 'VentureX Silverton Tower',
    badge: 'Popular',
    rating: 4.3,
    area: 'Golf Course Extension Road',
    location: 'Golf Course Extension Road, Gurgaon',
    price: '₹9,999',
    period: '/ Month',
    priceFormatted: '₹9,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/89ab95715ecefe.webp',
      '/images/gurugram/ef95217b3a9ebb.webp',
      '/images/gurugram/4ee2e23c54a32a.webp',
      '/images/gurugram/e3f51ffb17a36e.webp',
      '/images/gurugram/993b6d7239e510.webp'
    ]
  },
  // 33. AltF Orchid Business Park - Sohna Road
  {
    id: 33,
    name: 'AltF Orchid Business Park',
    badge: 'Premium',
    rating: 5.0,
    area: 'Sohna Road',
    location: 'Sohna Road, Gurgaon',
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/7ae3247d1eee49.webp',
      '/images/gurugram/e88d56bd48afe4.webp',
      '/images/gurugram/c8641763a3d77e.webp',
      '/images/gurugram/5487a675665083.webp',
      '/images/gurugram/13acf5150860f4.webp',
      '/images/gurugram/3941a27c8c0509.webp'
    ]
  },
  // 34. AltF MGF Megacity - MG Road
  {
    id: 34,
    name: 'AltF MGF Megacity',
    badge: 'Popular',
    rating: 5.0,
    area: 'MG Road',
    location: 'MG Road, Gurgaon',
    price: '₹9,999',
    period: '/ Month',
    priceFormatted: '₹9,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/bde4233b85a53e.webp',
      '/images/gurugram/05cdede2a19748.webp',
      '/images/gurugram/f3677fd398f57b.webp',
      '/images/gurugram/1f003b166f199d.webp',
      '/images/gurugram/230fd9cf493716.webp'
    ]
  },
  // 35. Plus Offices - Golf Course Extension Road
  {
    id: 35,
    name: 'Plus Offices',
    badge: 'Popular',
    rating: 4.8,
    area: 'Golf Course Extension Road',
    location: 'Golf Course Extension Road, Gurgaon',
    price: '₹6,999',
    period: '/ Month',
    priceFormatted: '₹6,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/bf5c90f1624408.webp',
      '/images/gurugram/c6093ed156f902.webp',
      '/images/gurugram/7f4f0eabb23f52.webp',
      '/images/gurugram/e7d2eb6a270973.webp',
      '/images/gurugram/b974202edf93fb.webp',
      '/images/gurugram/e6c55ea9d629fe.webp'
    ]
  },
  // 36. Venture X Landmark Cyberpark - Golf Course Extension Road
  {
    id: 36,
    name: 'Venture X Landmark Cyberpark',
    badge: 'Popular',
    rating: 4.9,
    area: 'Golf Course Extension Road',
    location: 'Golf Course Extension Road, Gurgaon',
    price: '₹12,999',
    period: '/ Month',
    priceFormatted: '₹12,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/bcf6fb486b0278.webp',
      '/images/gurugram/2248d8b099f819.webp',
      '/images/gurugram/6259fd6f711450.webp',
      '/images/gurugram/31170f2056c99d.webp',
      '/images/gurugram/57e66508630aa4.webp',
      '/images/gurugram/aaf1af9f975fbb.webp'
    ]
  },
  // 37. Divine Workspace - Sector 27
  {
    id: 37,
    name: 'Divine Workspace',
    badge: null,
    rating: null,
    area: 'Sector 27',
    location: 'Sector 27, Gurugram',
    price: '₹14,000',
    period: '/ Month',
    priceFormatted: '₹14,000 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/17e904a0792c51.webp',
      '/images/gurugram/6fdb04c382b4b2.webp',
      '/images/gurugram/97a00d13422938.webp',
      '/images/gurugram/4ae997ed30dbc6.webp'
    ]
  },
  // 38. CoworkInsta - DLF Phase IV
  {
    id: 38,
    name: 'CoworkInsta',
    badge: 'Popular',
    rating: 4.8,
    area: 'DLF Phase IV',
    location: 'DLF Phase IV, Gurgaon',
    price: '₹7,499',
    period: '/ Month',
    priceFormatted: '₹7,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/206e6937017375.webp',
      '/images/gurugram/848768a5db3f0f.webp',
      '/images/gurugram/6aea6927cbfdd9.webp',
      '/images/gurugram/10048c667cadc3.webp',
    ]
  },
  // 39. AltF Coworking JMD Empire Square - MG Road
  {
    id: 39,
    name: 'AltF Coworking JMD Empire Square',
    badge: 'Popular',
    rating: 4.6,
    area: 'MG Road',
    location: 'MG Road, Gurgaon',
    price: '₹10,999',
    period: '/ Month',
    priceFormatted: '₹10,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/6d1282e71c1f3b.webp',
      '/images/gurugram/e8e6145a5b01fa.webp',
      '/images/gurugram/67518da1aa9185.webp',
      '/images/gurugram/3c46989fff5614.webp',
      '/images/gurugram/404070b2128d57.webp',
      '/images/gurugram/a42e20dc2641bb.webp'
    ]
  },
  // 40. Co Offiz - Golf Course Extension Road
  {
    id: 40,
    name: 'Co Offiz',
    badge: 'Premium',
    rating: 4.8,
    area: 'Golf Course Extension Road',
    location: 'Golf Course Extension Road, Gurgaon',
    price: '₹8,999',
    period: '/ Month',
    priceFormatted: '₹8,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/13b93861dd41c8.webp',
      '/images/gurugram/9b5226c9fef504.webp',
      '/images/gurugram/781d287dcc2ce2.webp',
      '/images/gurugram/4a969d5f4843ce.webp',
      '/images/gurugram/129552bcc5e18f.webp'
    ]
  },
  // 41. AltF Coworking Suncity Success Tower - Golf Course Extension Road
  {
    id: 41,
    name: 'AltF Coworking Suncity Success Tower',
    badge: 'Premium',
    rating: 4.5,
    area: 'Golf Course Extension Road',
    location: 'Golf Course Extension Road, Gurgaon',
    price: '₹7,499',
    period: '/ Month',
    priceFormatted: '₹7,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/80ac8168944d35.webp',
      '/images/gurugram/ce4b59870b5517.webp',
      '/images/gurugram/9b993b471e957d.webp',
      '/images/gurugram/ff4300b6fb24c1.webp',
      '/images/gurugram/68d07e5beb444c.webp',
      '/images/gurugram/eefa515231c3d6.webp'
    ]
  },
  // Photos added 13 Nov 2026 from https://www.coworkingcafe.com/coworking-property/in/hr/gurugram/truworx-golf-course-rd/
  {
    id: 42,
    name: 'Truworx',
    badge: 'Popular',
    rating: 4.5,
    area: 'DLF Phase 1',
    location: 'DLF Phase 1, Gurgaon',
    price: '₹8,999',
    period: '/ Month',
    priceFormatted: '₹8,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/14dd094116fdca.webp',
      '/images/gurugram/295e006f8e46cf.webp',
      '/images/gurugram/7faf8ec660e556.webp',
      '/images/gurugram/e95b02fa1510f6.webp',
      '/images/gurugram/4acfd9f473539e.webp'
    ]
  },
  // 42. Truworx - DLF Phase 1
  // 43. MiQB - Sector 18
  {
    id: 43,
    name: 'MiQB',
    badge: 'Popular',
    rating: 4.6,
    area: 'Sector 18',
    location: 'Sector 18, Gurgaon',
    price: '₹5,999',
    period: '/ Month',
    priceFormatted: '₹5,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/cfb7bf6d847842.webp',
      '/images/gurugram/b256c5a772b906.webp',
      '/images/gurugram/4445c4e3dba7f9.webp',
      '/images/gurugram/507bc7a0bd77a7.webp',
      '/images/gurugram/818bd4595aeea8.webp',
      '/images/gurugram/07b930687ec373.webp',
      '/images/gurugram/89ef09c41f585c.webp',
      '/images/gurugram/297397870ab3a3.webp'
    ]
  },
  // 44. Cowos - Sohna Road
  {
    id: 44,
    name: 'Cowos',
    badge: 'Popular',
    rating: 5.0,
    area: 'Sohna Road',
    location: 'Sohna Road, Gurgaon',
    price: '₹8,999',
    period: '/ Month',
    priceFormatted: '₹8,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/e27b0465a83029.webp',
      '/images/gurugram/daa73349f046af.webp',
      '/images/gurugram/22f4b61cdca71b.webp',
      '/images/gurugram/1a72135545d1a9.webp',
      '/images/gurugram/e2692e14041fef.webp'
    ]
  },
  // 45. Vatika First India Place - MG Road
  {
    id: 45,
    name: 'Vatika First India Place',
    badge: 'Popular',
    rating: 4.4,
    area: 'MG Road',
    location: 'MG Road, Gurgaon',
    price: '₹24,999',
    period: '/ Month',
    priceFormatted: '₹24,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/f2951ae972e194.webp',
      '/images/gurugram/28d3831cd7229d.webp',
      '/images/gurugram/96707f4687e966.webp',
      '/images/gurugram/33c1d72a302cfd.webp',
      '/images/gurugram/d1c5287aabd01b.webp'
    ]
  },
  // 46. SupremeWork - Sohna Road
  {
    id: 46,
    name: 'SupremeWork',
    badge: 'Popular',
    rating: 4.9,
    area: 'Sohna Road',
    location: 'Sohna Road, Gurgaon',
    price: '₹4,999',
    period: '/ Month',
    priceFormatted: '₹4,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/f4f2526f8f6452.webp',
      '/images/gurugram/c4ea6eb0565250.webp',
      '/images/gurugram/ebd4a740c52102.webp',
      '/images/gurugram/331ee2902fbba6.webp',
      '/images/gurugram/1e8e0f4c0c3a93.webp',
      '/images/gurugram/7bbc5d470b8774.webp',
      '/images/gurugram/fccdb11d1d5699.webp'
    ]
  },
  // 47. STEP 01 WorkSpaces - Sector 32
  {
    id: 47,
    name: 'STEP 01 WorkSpaces',
    badge: 'Popular',
    rating: 4.2,
    area: 'Sector 32',
    location: 'Sector 32, Gurgaon',
    price: '₹6,499',
    period: '/ Month',
    priceFormatted: '₹6,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/c215f77c5db46e.webp',
      '/images/gurugram/38e6a7a2757e39.webp',
      '/images/gurugram/e90eff94dd5ae7.webp',
      '/images/gurugram/043aa2d3e3a4c6.webp',
      '/images/gurugram/fe89aebd0e5d55.webp',
      '/images/gurugram/198df326ef7d72.webp'
    ]
  },
  // 48. The OfficeBay - Manesar
  // [hidden: photos not available]
  // {
    // id: 48,
    // name: 'The OfficeBay',
    // badge: 'Popular',
    // rating: 3.6,
    // area: 'Manesar',
    // location: 'Manesar, Gurgaon',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // 49. Vatika Business Centre Vatika Triangle - MG Road
  {
    id: 49,
    name: 'Vatika Business Centre Vatika Triangle',
    badge: 'Popular',
    rating: 4.2,
    area: 'MG Road',
    location: 'MG Road, Gurgaon',
    price: '₹11,999',
    period: '/ Month',
    priceFormatted: '₹11,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/7526df202cbc1a.webp',
      '/images/gurugram/883022e60fa03a.webp',
      '/images/gurugram/d6df441fdf82d8.webp',
      '/images/gurugram/47e8fb6489a576.webp',
      '/images/gurugram/b987b7ba6bce0f.webp',
      '/images/gurugram/57ffe822faca77.webp',
      '/images/gurugram/1435ed7b10c777.webp'
    ]
  },
  // Photos added 13 Nov 2026 from https://coworkingers.com/?p=14366
  {
    id: 50,
    name: 'Shulin Enterprises',
    badge: 'Special Offer',
    rating: 3.8,
    area: 'Sector 3',
    location: 'Sector 3, Gurgaon',
    price: '₹9,999',
    period: '/ Month',
    priceFormatted: '₹9,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/e268c4563b84ce.webp',
      '/images/gurugram/e095ae5df35570.webp',
      '/images/gurugram/7a873c6f8fc0b1.webp',
      '/images/gurugram/03cca97adf94f7.webp'
    ] // TODO: add images
  },
  // 50. Shulin Enterprises - Sector 3
  // 51. Altrade Platina Building - MG Road
  {
    id: 51,
    name: 'Altrade Platina Building',
    badge: 'Popular',
    rating: 4.4,
    area: 'MG Road',
    location: 'MG Road, Gurgaon',
    price: '₹13,999',
    period: '/ Month',
    priceFormatted: '₹13,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/17c01c372c2694.webp',
      '/images/gurugram/acd2e4e4b7ac93.webp',
      '/images/gurugram/6b7260eed61fbe.webp',
      '/images/gurugram/aa2bd73fbf5f7b.webp',
      '/images/gurugram/869947ccb620db.webp'
    ]
  },
  // 52. ThinkValley B-17 - Sector 32
  {
    id: 52,
    name: 'ThinkValley B-17',
    badge: 'Popular',
    rating: 4.2,
    area: 'Sector 32',
    location: 'Sector 32, Gurgaon',
    price: '₹8,499',
    period: '/ Month',
    priceFormatted: '₹8,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/252d9613bc13bd.webp',
      '/images/gurugram/81d9efb1e097cf.webp',
      '/images/gurugram/7b0ff69bfbbedd.webp',
      '/images/gurugram/8578770d508a47.webp',
      '/images/gurugram/52b13118702fc0.webp',
      '/images/gurugram/d40e4b504b47f1.webp',
      '/images/gurugram/58377464b5ed52.webp'
    ]
  },
  // 53. 91springboard - Udyog Vihar
  {
    id: 53,
    name: '91springboard',
    badge: 'Popular',
    rating: 4.4,
    area: 'Udyog Vihar',
    location: 'Udyog Vihar, Gurgaon',
    price: '₹8,999',
    period: '/ Month',
    priceFormatted: '₹8,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/629a7fdb07ba78.webp',
      '/images/gurugram/c91bb930f8608b.webp',
      '/images/gurugram/b76d93e16e0a58.webp',
      '/images/gurugram/faa21fa4edc035.webp',
      '/images/gurugram/099a49c2de98dc.webp',
      '/images/gurugram/699fc1dc66b30a.webp',
      '/images/gurugram/f34acb9e870869.webp',
      '/images/gurugram/2ee2df627048cd.webp'
    ]
  },
  // 54. Work Bee India JMD Megapolis - Sohna Road
  {
    id: 54,
    name: 'Work Bee India JMD Megapolis',
    badge: 'Popular',
    rating: 4.7,
    area: 'Sohna Road',
    location: 'Sohna Road, Gurgaon',
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/8eceda05a78551.webp',
      '/images/gurugram/1b00ae8fa26eb9.webp',
      '/images/gurugram/8ce5d36ecf6241.webp',
      '/images/gurugram/3eef6a382f3db7.webp',
      '/images/gurugram/d2e07f4186472a.webp',
      '/images/gurugram/893dc49dfe0f18.webp'
    ]
  },
  // 55. Workie - Sector 44
  {
    id: 55,
    name: 'Workie',
    badge: 'Popular',
    rating: 4.0,
    area: 'Sector 44',
    location: 'Sector 44, Gurgaon',
    price: '₹10,499',
    period: '/ Month',
    priceFormatted: '₹10,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/92977335f8d7ff.webp',
      '/images/gurugram/42fffb8d600736.webp',
      '/images/gurugram/c6b7a0fadeddaf.webp',
      '/images/gurugram/f70d369d956e03.webp',
      '/images/gurugram/095f123f068ee6.webp',
      '/images/gurugram/7ce0d63de17476.webp',
      '/images/gurugram/241408c3a4838a.webp',
      '/images/gurugram/e1fedd620e9cbe.webp'
    ]
  },
  // 56. Nimble Cowork - Udyog Vihar
  {
    id: 56,
    name: 'Nimble Cowork',
    badge: 'Popular',
    rating: 4.4,
    area: 'Udyog Vihar',
    location: 'Udyog Vihar, Gurgaon',
    price: '₹7,499',
    period: '/ Month',
    priceFormatted: '₹7,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/4444656debaad9.webp',
      '/images/gurugram/9863c6f5562d93.webp',
      '/images/gurugram/a4690ed86ccf83.webp',
      '/images/gurugram/eb0ac011839ed9.webp',
      '/images/gurugram/a1f6d28d0f0453.webp',
      '/images/gurugram/60ded1000e9e63.webp',
      '/images/gurugram/9e22fb025c9e74.webp'
    ]
  },
  // 57. Apeejay Business Centre - DLF Cyber City
  {
    id: 57,
    name: 'Apeejay Business Centre',
    badge: 'Popular',
    rating: 5.0,
    area: 'DLF Cyber City',
    location: 'DLF Cyber City, Gurgaon',
    price: '₹23,999',
    period: '/ Month',
    priceFormatted: '₹23,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/7026fac36ce986.webp',
      '/images/gurugram/5ba74f3c24c7dc.webp',
      '/images/gurugram/1951d51defb3e2.webp',
      '/images/gurugram/cbf7cb99b9ea64.webp',
      '/images/gurugram/593c397e94cc2d.webp',
      '/images/gurugram/a67b79b7a981cc.webp'
    ]
  },
  // 58. Plus Offices - Sector 44
  {
    id: 58,
    name: 'Plus Offices',
    badge: 'Popular',
    rating: 4.5,
    area: 'Sector 44',
    location: 'Sector 44, Gurgaon',
    price: '₹8,999',
    period: '/ Month',
    priceFormatted: '₹8,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/95ffd509e7efc9.webp',
      '/images/gurugram/69718ecaee7bde.webp',
      '/images/gurugram/c385230867339d.webp',
      '/images/gurugram/c4727737cc8635.webp',
      '/images/gurugram/17b71b0fa2d622.webp'
    ]
  },
  // 59. The Office Pass - Unitech Cyber Park
  {
    id: 59,
    name: 'The Office Pass',
    badge: 'Popular',
    rating: 4.4,
    area: 'Unitech Cyber Park',
    location: 'Unitech Cyber Park, Gurgaon',
    price: '₹8,999',
    period: '/ Month',
    priceFormatted: '₹8,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/3d898b1cda8760.webp',
      '/images/gurugram/fe7efbbff68aea.webp',
      '/images/gurugram/c8f50f51b79d20.webp',
      '/images/gurugram/08b583cb06c4db.webp',
      '/images/gurugram/890ce5dc8a48a3.webp'
    ]
  },
  // 60. Cube8 MM Towers - Udyog Vihar
  {
    id: 60,
    name: 'Cube8 MM Towers',
    badge: 'Popular',
    rating: 4.3,
    area: 'Udyog Vihar',
    location: 'Udyog Vihar, Gurgaon',
    price: '₹6,499',
    period: '/ Month',
    priceFormatted: '₹6,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/7daf727df0cd3d.webp',
      '/images/gurugram/7baaae81eb9de0.webp',
      '/images/gurugram/b5282ce7e5a77c.webp',
      '/images/gurugram/6f3a9ff5e11460.webp',
      '/images/gurugram/95d7974ccae88b.webp'
    ]
  },
  // 61. AltF Plaza Mall - MG Road
  {
    id: 61,
    name: 'AltF Plaza Mall',
    badge: 'Popular',
    rating: 4.1,
    area: 'MG Road',
    location: 'MG Road, Gurgaon',
    price: '₹8,999',
    period: '/ Month',
    priceFormatted: '₹8,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/f003a2f63072e5.webp',
      '/images/gurugram/6b81a4ecf8c0bb.webp',
      '/images/gurugram/b1bc34d1953b60.webp',
      '/images/gurugram/c78f3af3a0485d.webp',
      '/images/gurugram/c52324a0c5a9c2.webp',
      '/images/gurugram/77df71f91ae9cd.webp'
    ]
  },
  // 62. My Offiz - Udyog Vihar
  {
    id: 62,
    name: 'My Offiz',
    badge: 'Popular',
    rating: 4.2,
    area: 'Udyog Vihar',
    location: 'Udyog Vihar, Gurgaon',
    price: '₹6,499',
    period: '/ Month',
    priceFormatted: '₹6,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/b61a83c7940e8f.webp',
      '/images/gurugram/1d8dc1f7d9f1c4.webp',
      '/images/gurugram/c6c8c869ff55a3.webp',
      '/images/gurugram/756eed1cd4b2cd.webp',
      '/images/gurugram/39da39e5bbd98f.webp',
      '/images/gurugram/5e67217957b7e7.webp'
    ]
  },
  // 63. Desker - Golf Course Road
  {
    id: 63,
    name: 'Desker',
    badge: 'Popular',
    rating: 4.9,
    area: 'Golf Course Road',
    location: 'Golf Course Road, Gurgaon',
    price: '₹19,999',
    period: '/ Month',
    priceFormatted: '₹19,999 / Month',
    ctaText: 'Get Quote',
    images: [
      "/images/gurugram/9fc6887c7a4d23.webp",
      "/images/gurugram/d7b860b686c6e1.webp",
      "/images/gurugram/82e4448c907d59.webp",
      "/images/gurugram/0a8556ba380ab5.webp",
      "/images/gurugram/5b95c00245219f.webp",
      "/images/gurugram/0153c7955c935f.webp",
      "/images/gurugram/43071e971d944c.webp",
      "/images/gurugram/ed306c08c5bcef.webp",
      "/images/gurugram/438405bbab1a20.webp",
      "/images/gurugram/eab957a0c86eff.webp"

    ]
  },
  // 64. CorporatEdge Cyber Hub - DLF Cyber City
  {
    id: 64,
    name: 'CorporatEdge Cyber Hub',
    badge: 'Popular',
    rating: 4.7,
    area: 'DLF Cyber City',
    location: 'DLF Cyber City, Gurgaon',
    price: '₹24,999',
    period: '/ Month',
    priceFormatted: '₹24,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/53c364ce536214.webp',
      '/images/gurugram/56054b203bdb22.webp',
      '/images/gurugram/dd191a94fd0a3b.webp',
      '/images/gurugram/d8f5e91970eeab.webp',
      '/images/gurugram/4cce9b9c929aca.webp',
      '/images/gurugram/ab9ae314a679f1.webp'
    ]
  },
  // 65. iWorkk - Sector 14
  {
    id: 65,
    name: 'iWorkk',
    badge: 'Popular',
    rating: 4.8,
    area: 'Sector 14',
    location: 'Sector 14, Gurgaon',
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/5c4ba80dea2da6.webp',
      '/images/gurugram/cae401a827af9b.webp',
      '/images/gurugram/3745a87a7c7a0f.webp',
      '/images/gurugram/d8daed84b6e7a4.webp',
      '/images/gurugram/33989aa2a51726.webp'
    ]
  },
  // 66. CoElevate DLF Corporate Greens - Sector 74A
  {
    id: 66,
    name: 'CoElevate DLF Corporate Greens',
    badge: 'Popular',
    rating: 4.9,
    area: 'Sector 74A',
    location: 'Sector 74A, Gurgaon',
    price: '₹6,499',
    period: '/ Month',
    priceFormatted: '₹6,499 / Month',
    ctaText: 'Get Quote',
    images: [
      "/images/gurugram/94bbf9ab137d80.webp",
      "/images/gurugram/8cfef874063b0e.webp",
      "/images/gurugram/1f52fb58256c7c.webp",
      "/images/gurugram/10540d5109246a.webp",
      "/images/gurugram/a97012e96b0488.webp",
      "/images/gurugram/ca724193d6ee8b.webp",
      "/images/gurugram/07707c2d0cd8c2.webp",
      "/images/gurugram/25e53a91ab1681.webp",
      "/images/gurugram/198c8986af37ab.webp",

    ]
  },
  // 67. India Accelerator - MG Road
  {
    id: 67,
    name: 'India Accelerator',
    badge: 'Popular',
    rating: 4.6,
    area: 'MG Road',
    location: 'MG Road, Gurgaon',
    price: '₹13,499',
    period: '/ Month',
    priceFormatted: '₹13,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/0458e6049cb0aa.webp',
      '/images/gurugram/9276b0ea828218.webp',
      '/images/gurugram/c0dcf511533420.webp',
      '/images/gurugram/368d5719de0cf3.webp',
      '/images/gurugram/ea9168c92bbf6b.webp'
    ]
  },
  // 68. Coactives - Sector 44
  {
    id: 68,
    name: 'Coactives',
    badge: 'Popular',
    rating: 4.8,
    area: 'Sector 44',
    location: 'Sector 44, Gurgaon',
    price: '₹5,999',
    period: '/ Month',
    priceFormatted: '₹5,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/0b4d79042a0776.webp',
      '/images/gurugram/7492637cbf5207.webp',
      '/images/gurugram/fc8732804ccf7d.webp',
      '/images/gurugram/fa582026f3a932.webp',
      '/images/gurugram/f09e2980e30489.webp',
      '/images/gurugram/546e0d123f31ea.webp',
      '/images/gurugram/6ce9f47e7bae87.webp'
    ]
  },
  // 69. Vorkzone JMD Megapolis - Sohna Road
  {
    id: 69,
    name: 'Vorkzone JMD Megapolis',
    badge: 'Special Offer',
    rating: 3.8,
    area: 'Sohna Road',
    location: 'Sohna Road, Gurgaon',
    price: '₹5,999',
    period: '/ Month',
    priceFormatted: '₹5,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/9d0441b5eaf66f.webp',
      '/images/gurugram/651e2d09332025.webp',
      '/images/gurugram/345f515b9deb96.webp',
      '/images/gurugram/89f255f4391639.webp',
      '/images/gurugram/064cbe9e884957.webp'
    ]
  },
  // 70. Incuspaze - Udyog Vihar
  {
    id: 70,
    name: 'Incuspaze',
    badge: 'Popular',
    rating: 4.5,
    area: 'Udyog Vihar',
    location: 'Udyog Vihar, Gurgaon',
    price: '₹8,999',
    period: '/ Month',
    priceFormatted: '₹8,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/7a8bb3a2908236.webp',
      '/images/gurugram/486e7534109ea3.webp',
      '/images/gurugram/47f657dcc2aa57.webp',
      '/images/gurugram/aab77b375dc0bf.webp',
      '/images/gurugram/4099613437a095.webp',
      '/images/gurugram/35274c49935a40.webp'
    ]
  },
  // 71. Oahfeo Workspaces - Sector 46
  {
    id: 71,
    name: 'Oahfeo Workspaces',
    badge: 'Popular',
    rating: 4.8,
    area: 'Sector 46',
    location: 'Sector 46, Gurgaon',
    price: '₹4,999',
    period: '/ Month',
    priceFormatted: '₹4,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/fda67fa5fa1f15.webp',
      '/images/gurugram/c3a25e4a04948c.webp',
      '/images/gurugram/1c1d803519c3a1.webp',
      '/images/gurugram/98cde14a01ea65.webp',
      '/images/gurugram/8f4238783dcecb.webp',
      '/images/gurugram/75f92066fba9dc.webp'
    ]
  },
  // 72. 91springboard - Udyog Vihar
  {
    id: 72,
    name: '91springboard',
    badge: 'Popular',
    rating: 4.0,
    area: 'Udyog Vihar',
    location: 'Udyog Vihar, Gurgaon',
    price: '₹9,999',
    period: '/ Month',
    priceFormatted: '₹9,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/8b7118320211f6.webp',
      '/images/gurugram/3d5addc9636e40.webp',
      '/images/gurugram/0c0ee85f2877f6.webp',
      '/images/gurugram/90b07a4e586da7.webp',
      '/images/gurugram/b3850ee06d24d5.webp',
      '/images/gurugram/38b10995a70b18.webp'
    ]
  },
  // 73. Innohouse - Sector 32
  {
    id: 73,
    name: 'Innohouse',
    badge: 'Popular',
    rating: 4.2,
    area: 'Sector 32',
    location: 'Sector 32, Gurgaon',
    price: '₹6,999',
    period: '/ Month',
    priceFormatted: '₹6,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/b117e6c092d370.webp',
      '/images/gurugram/46e8c27a0a74dd.webp',
      '/images/gurugram/e562e91b0d0063.webp',
      '/images/gurugram/5cd1272aeb3146.webp',
      '/images/gurugram/1801a0c081f7e2.webp'
    ]
  },
  // 74. Redbasil - DLF Phase 1
  {
    id: 74,
    name: 'Redbasil',
    badge: 'Popular',
    rating: 4.9,
    area: 'DLF Phase 1',
    location: 'DLF Phase 1, Gurgaon',
    price: '₹6,499',
    period: '/ Month',
    priceFormatted: '₹6,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/b6d5b8338f81dd.webp',
      '/images/gurugram/9a51769ac55a6e.webp',
      '/images/gurugram/7eb474cc6d0d18.webp',
      '/images/gurugram/7ac586cecafeac.webp'
    ]
  },
  // 75. Team CoWork - Sector 26
  {
    id: 75,
    name: 'Team CoWork',
    badge: 'Popular',
    rating: 4.1,
    area: 'Sector 26',
    location: 'Sector 26, Gurgaon',
    price: '₹7,499',
    period: '/ Month',
    priceFormatted: '₹7,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/0f98109c0fbcb8.webp',
      '/images/gurugram/5f4efdffa1d92c.webp',
      '/images/gurugram/510a4c4e441c19.webp',
      '/images/gurugram/993259f5512f9b.webp',
      '/images/gurugram/efc32f9ff2397c.webp',
      '/images/gurugram/8ae1837255fff8.webp'
    ]
  },
  // 76. BuildUP WorkSpaces - Udyog Vihar
  {
    id: 76,
    name: 'BuildUP WorkSpaces',
    badge: 'Popular',
    rating: 5.0,
    area: 'Udyog Vihar',
    location: 'Udyog Vihar, Gurgaon',
    price: '₹4,999',
    period: '/ Month',
    priceFormatted: '₹4,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/4bfc5bc36792e3.webp',
      '/images/gurugram/863e430ce8966d.webp',
      '/images/gurugram/9b6148d592b297.webp',
      '/images/gurugram/96de98a13fa024.webp',
      '/images/gurugram/b8c85330280080.webp'
    ]
  },
  // 77. 91Springboard Vatika Triangle - MG Road
  {
    id: 77,
    name: '91Springboard Vatika Triangle',
    badge: 'Popular',
    rating: 4.4,
    area: 'MG Road',
    location: 'MG Road, Gurgaon',
    price: '₹15,999',
    period: '/ Month',
    priceFormatted: '₹15,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/06b26c660d9bb1.webp',
      '/images/gurugram/015668a86e0600.webp',
      '/images/gurugram/a9356f3201318c.webp',
      '/images/gurugram/44dd51af7c20d8.webp',
      '/images/gurugram/ad0dd0488f52b0.webp',
      '/images/gurugram/c72b58fc85351a.webp',
      '/images/gurugram/152f40bd4d910f.webp'
    ]
  },
  // 78. 91springboard DLF Building No 7A - DLF Cyber City
  {
    id: 78,
    name: '91springboard DLF Building No 7A',
    badge: 'Popular',
    rating: 4.5,
    area: 'DLF Cyber City',
    location: 'DLF Cyber City, Gurgaon',
    price: '₹24,999',
    period: '/ Month',
    priceFormatted: '₹24,999 / Month',
    ctaText: 'Get Quote',
    images: [
      "/images/gurugram/03fc1580fb72d8.webp",
      "/images/gurugram/4fc75a5c3814cf.webp",
      "/images/gurugram/9f00f309a59c8a.webp",
      "/images/gurugram/6f1c6755f9b5a2.webp",
      "/images/gurugram/c2dca88e73597b.webp",
      "/images/gurugram/64b6246a815391.webp",
      "/images/gurugram/236f7d1bdf71d0.webp",
      "/images/gurugram/0c75d817d942a3.webp",
      "/images/gurugram/4a64af71f3f244.webp",
      "/images/gurugram/3951fb30953b86.webp"

    ]
  },
  // [hidden: photos not available]
  // {
    // id: 79,
    // name: 'One Culture Tech Garden',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Sector 35',
    // location: 'Sector 35, Gurgaon',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: [] // TODO: add images
  // },
  // 79. One Culture Tech Garden - Sector 35
  // 80. Oahfeo Workspaces Backyard - Sector 39
  {
    id: 80,
    name: 'Oahfeo Workspaces Backyard',
    badge: 'Popular',
    rating: 4.9,
    area: 'Sector 39',
    location: 'Sector 39, Gurgaon',
    price: '₹6,499',
    period: '/ Month',
    priceFormatted: '₹6,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/9c68914f25f370.webp',
      '/images/gurugram/aecb423c57bfe0.webp',
      '/images/gurugram/968d7ce678c078.webp',
      '/images/gurugram/9468a068d45793.webp',
      '/images/gurugram/b757c27d8590f9.webp'
    ]
  },
  // 81. TRIOS Akaya One - Sector 32
  {
    id: 81,
    name: 'TRIOS Akaya One',
    badge: 'Popular',
    rating: 4.9,
    area: 'Sector 32',
    location: 'Sector 32, Gurgaon',
    price: '₹7,499',
    period: '/ Month',
    priceFormatted: '₹7,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/6762081f0ae8fc.webp',
      '/images/gurugram/f23ce214038211.webp',
      '/images/gurugram/fbf5fde24c5246.webp',
      '/images/gurugram/0881efb1df55a3.webp',
      '/images/gurugram/41ca394bc7b6dd.webp'
    ]
  },
  // 82. The Circle Work Palm Spring Plaza - Golf Course Road
  {
    id: 82,
    name: 'The Circle Work Palm Spring Plaza',
    badge: 'Popular',
    rating: 4.8,
    area: 'Golf Course Road',
    location: 'Golf Course Road, Gurgaon',
    price: '₹19,999',
    period: '/ Month',
    priceFormatted: '₹19,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/c777743fc1ee26.webp',
      '/images/gurugram/7687e8200451fc.webp',
      '/images/gurugram/9a88aee6a7b6da.webp',
      '/images/gurugram/dc45186c1d5813.webp'
    ]
  },
  // 83. One Co.Work - Sushant Lok Phase I
  {
    id: 83,
    name: 'One Co.Work',
    badge: 'Popular',
    rating: 3.8,
    area: 'Sushant Lok Phase I',
    location: 'Sushant Lok Phase I, Gurgaon',
    price: '₹5,999',
    period: '/ Month',
    priceFormatted: '₹5,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/443e3329e99140.webp',
      '/images/gurugram/090a21c0debb4e.webp',
      '/images/gurugram/e47236d288cded.webp',
      '/images/gurugram/81f596be40010f.webp'
    ]
  },
  // 84. SupremeWork - Sohna Road
  {
    id: 84,
    name: 'SupremeWork',
    badge: null,
    rating: 4.7,
    area: 'Sohna Road',
    location: 'Sohna Road, Gurgaon',
    price: '₹4,999',
    period: '/ Month',
    priceFormatted: '₹4,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/7459a6de8e7425.webp',
      '/images/gurugram/b4104575e708c9.webp',
      '/images/gurugram/f020c999d28fd9.webp'
    ]
  },
  // 85. Startup Office 101 - Golf Course Road
  // [hidden: photos not available]
  // {
    // id: 85,
    // name: 'Startup Office 101',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Golf Course Road',
    // location: 'Golf Course Road, Gurgaon',
    // price: '₹11,999',
    // period: '/ Month',
    // priceFormatted: '₹11,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // 86. Regus Unitech Cyber Park 2 - Sector 39
  {
    id: 86,
    name: 'Regus Unitech Cyber Park 2',
    badge: 'Premium',
    rating: 4.3,
    area: 'Sector 39',
    location: 'Sector 39, Gurgaon',
    price: '₹12,999',
    period: '/ Month',
    priceFormatted: '₹12,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/d20ffd97bb95a8.webp',
      "/images/gurugram/e60173af0a3c53.webp",
      "/images/gurugram/98f23b610915ba.webp",
      "/images/gurugram/4fa1e34345c370.webp"

    ]
  },
  // 87. India Accelerator - Golf Course Extension
  {
    id: 87,
    name: 'India Accelerator',
    badge: 'Popular',
    rating: 4.8,
    area: 'Golf Course Extension',
    location: 'Golf Course Extension, Gurgaon',
    price: '₹9,999',
    period: '/ Month',
    priceFormatted: '₹9,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/8d1bef18154b45.webp',
      '/images/gurugram/3590d444eca803.webp',
      '/images/gurugram/b745448c83b8fe.webp',
      '/images/gurugram/ca33c50d388e8c.webp'
    ]
  },
  // 88. Spring House Welldone Tech Park - Sohna Road
  {
    id: 88,
    name: 'Spring House Welldone Tech Park',
    badge: 'Popular',
    rating: 4.9,
    area: 'Sohna Road',
    location: 'Sohna Road, Gurgaon',
    price: '₹5,999',
    period: '/ Month',
    priceFormatted: '₹5,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/90235392ea47d0.webp',
      '/images/gurugram/1d274f3965f992.webp',
      '/images/gurugram/f28cc406ee4694.webp',
      '/images/gurugram/f285e045f8db41.webp',
      '/images/gurugram/39fbb9908008d0.webp',
      '/images/gurugram/d8911268252d54.webp'
    ]
  },
  // 89. DesqWorx JMD Megapolis - Sohna Road
  {
    id: 89,
    name: 'DesqWorx JMD Megapolis',
    badge: 'Popular',
    rating: 4.6,
    area: 'Sohna Road',
    location: 'Sohna Road, Gurgaon',
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/e8d16910ce76b6.webp',
      "/images/gurugram/f7978683121d82.webp",
      "/images/gurugram/ddde118d2ef0ca.webp",
      "/images/gurugram/ef2a7d8035659f.webp",
      "/images/gurugram/f7f601a7eed26a.webp",
      "/images/gurugram/b1901001cead21.webp"

    ]
  },
  // 90. Altrade Business Centre - DLF Cyber City
  {
    id: 90,
    name: 'Altrade Business Centre',
    badge: 'Popular',
    rating: 4.8,
    area: 'DLF Cyber City',
    location: 'DLF Cyber City, Gurgaon',
    price: '₹14,999',
    period: '/ Month',
    priceFormatted: '₹14,999 / Month',
    ctaText: 'Get Quote',
    images: [
      "/images/gurugram/d2710a3758540a.webp",
      "/images/gurugram/95fbced5b3e4c8.webp",
      "/images/gurugram/c4356e089a8f02.webp",
      "/images/gurugram/049da6f06dd1b0.webp",
      "/images/gurugram/c32ce6b8b6f48a.webp",
      "/images/gurugram/e422ea25dc0b6f.webp",
      "/images/gurugram/7063e95f93d9dd.webp",
      "/images/gurugram/c064920e9367ed.webp"
    ]
  },
  // 91. Corporate Nexus - Sector 18
  {
    id: 91,
    name: 'Corporate Nexus',
    badge: 'Premium',
    rating: 4.5,
    area: 'Sector 18',
    location: 'Sector 18, Gurgaon',
    price: '₹7,499',
    period: '/ Month',
    priceFormatted: '₹7,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/5dc5f24528aa30.webp',
      '/images/gurugram/a8daa622ba2cb0.webp',
      '/images/gurugram/58f2d6789cb4a9.webp',
      '/images/gurugram/5677985a73e67f.webp'
    ]
  },
  // 92. WorkPod - Sector 44
  {
    id: 92,
    name: 'WorkPod',
    badge: 'Popular',
    rating: 4.3,
    area: 'Sector 44',
    location: 'Sector 44, Gurgaon',
    price: '₹7,499',
    period: '/ Month',
    priceFormatted: '₹7,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/e9a2ade3651814.webp',
      '/images/gurugram/197f1d55a7e870.webp',
      '/images/gurugram/4a78770d43ffcf.webp',
      '/images/gurugram/118a5d984a74e3.webp'
    ]
  },
  // 93. Spring House JMD Galleria - DLF Phase IV
  {
    id: 93,
    name: 'Spring House JMD Galleria',
    badge: 'Popular',
    rating: 4.6,
    area: 'DLF Phase IV',
    location: 'DLF Phase IV, Gurgaon',
    price: '₹6,999',
    period: '/ Month',
    priceFormatted: '₹6,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/08371e3bec592a.webp',
      '/images/gurugram/1888ff8651aa67.webp',
      '/images/gurugram/5197497d313425.webp',
      '/images/gurugram/33c0ce966f7000.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 94,
    // name: 'Green Gold 56',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Golf Course Road',
    // location: 'Golf Course Road, Gurgaon',
    // price: '₹9,999',
    // period: '/ Month',
    // priceFormatted: '₹9,999 / Month',
    // ctaText: 'Get Quote',
    // images: [] // TODO: add images
  // },
  // 94. Green Gold 56 - Golf Course Road
  // 95. SupremeWork Ocus Technopolies - Golf Course Road
  {
    id: 95,
    name: 'SupremeWork Ocus Technopolies',
    badge: 'Near Metro',
    rating: 3.0,
    area: 'Golf Course Road',
    location: 'Golf Course Road, Gurgaon',
    price: '₹8,499',
    period: '/ Month',
    priceFormatted: '₹8,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/a3b32424273f43.webp',
      '/images/gurugram/64fef9de9f9d18.webp',
      '/images/gurugram/a32dd3444373f9.webp'
    ]
  },
  // 96. Innov8 DLF Cybergreen - DLF Cyber Greens
  {
    id: 96,
    name: 'Innov8 DLF Cybergreen',
    badge: 'Premium',
    rating: 4.9,
    area: 'DLF Cyber Greens',
    location: 'DLF Cyber Greens, Gurgaon',
    price: '₹20,999',
    period: '/ Year',
    priceFormatted: '₹20,999 / Year',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/a6e59b00f81b91.webp',
      '/images/gurugram/39de55c088762b.webp',
      '/images/gurugram/2abdd765028726.webp',
      '/images/gurugram/059ee4e6b02822.webp'
    ]
  },
  // 97. Avanta Business Centre - MG Road
  {
    id: 97,
    name: 'Avanta Business Centre',
    badge: 'Popular',
    rating: 5.0,
    area: 'MG Road',
    location: 'MG Road, Gurgaon',
    price: '₹14,999',
    period: '/ Month',
    priceFormatted: '₹14,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/1366d6510defe6.webp',
      '/images/gurugram/a10fae1b8ae74d.webp',
      '/images/gurugram/c01d396af0bf60.webp',
      '/images/gurugram/fa042783dbc92f.webp'
    ]
  },
  // 98. SupremeWork Eros City Square Mall - Sector 49
  {
    id: 98,
    name: 'SupremeWork Eros City Square Mall',
    badge: 'Special Offer',
    rating: 3.0,
    area: 'Sector 49',
    location: 'Sector 49, Gurgaon',
    price: '₹7,499',
    period: '/ Month',
    priceFormatted: '₹7,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/d1ae86e787ab1d.webp',
      '/images/gurugram/ed39e3919dc8ea.webp',
      '/images/gurugram/f0a44beef03ce9.webp',
      '/images/gurugram/8e5229772e792b.webp',
      '/images/gurugram/c508725463a8a5.webp',
      '/images/gurugram/cb124e8e712a0b.webp'
    ]
  },
  // 99. Spring House Grand Mall - MG Road
  {
    id: 99,
    name: 'Spring House Grand Mall',
    badge: 'Premium',
    rating: 4.4,
    area: 'MG Road',
    location: 'MG Road, Gurgaon',
    price: '₹11,999',
    period: '/ Month',
    priceFormatted: '₹11,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/bc2360fc21cf68.webp',
      '/images/gurugram/1f8b517491042b.webp',
      '/images/gurugram/2a54d82258972a.webp',
      '/images/gurugram/6a80a7e6e50efc.webp'
    ]
  },
  // 100. Fume Coworking 1.0 - Sector 18
  {
    id: 100,
    name: 'Fume Coworking 1.0',
    badge: 'Popular',
    rating: 4.5,
    area: 'Sector 18',
    location: 'Sector 18, Gurgaon',
    price: '₹6,999',
    period: '/ Month',
    priceFormatted: '₹6,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/ae4dccd69b08fb.webp',
      '/images/gurugram/09b49bbf503bc3.webp',
      '/images/gurugram/1ba3e36ff57459.webp',
      '/images/gurugram/816aae2c716fee.webp',
      '/images/gurugram/7461c23529631f.webp'
    ]
  },
  // 101. Worxspace Coworking Welldone Tech Park - Sohna Road
  {
    id: 101,
    name: 'Worxspace Coworking Welldone Tech Park',
    badge: 'Popular',
    rating: 4.7,
    area: 'Sohna Road',
    location: 'Sohna Road, Gurgaon',
    price: '₹8,999',
    period: '/ Month',
    priceFormatted: '₹8,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/4bcaff053d451f.webp',
      '/images/gurugram/76a1a5229606c2.webp',
      '/images/gurugram/c208040b182aa3.webp',
      '/images/gurugram/2b01a84ae7494b.webp'
    ]
  },
  // 102. Incuspaze Campus 2 - Sector 18
  {
    id: 102,
    name: 'Incuspaze Campus 2',
    badge: 'Popular',
    rating: 5.0,
    area: 'Sector 18',
    location: 'Sector 18, Gurgaon',
    price: '₹8,999',
    period: '/ Month',
    priceFormatted: '₹8,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/640f67979175c0.webp',
      '/images/gurugram/10c3a9bd2f4144.webp',
      '/images/gurugram/68b1386db0431b.webp',
      '/images/gurugram/10fd59b5879319.webp',
      '/images/gurugram/d3f165c5415cc3.webp'
    ]
  },
  // 103. Incuspaze M3M Urbana - Golf Course Extension Road
  {
    id: 103,
    name: 'Incuspaze M3M Urbana',
    badge: 'Popular',
    rating: 4.0,
    area: 'Golf Course Extension Road',
    location: 'Golf Course Extension Road, Gurgaon',
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/5fbe1d25a6ad5d.webp',
      '/images/gurugram/b24b851b4ffce2.webp',
      '/images/gurugram/6aff18a6208787.webp',
      '/images/gurugram/e977a77825ba76.webp'
    ]
  },
  // 104. Startup Offices India - Golf Course Road
  // [hidden: photos not available]
  // {
    // id: 104,
    // name: 'Startup Offices India',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Golf Course Road',
    // location: 'Golf Course Road, Gurgaon',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // 105. Collabora8 - MG Road
  {
    id: 105,
    name: 'Collabora8',
    badge: 'Popular',
    rating: 5.0,
    area: 'MG Road',
    location: 'MG Road, Gurgaon',
    price: '₹12,999',
    period: '/ Month',
    priceFormatted: '₹12,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/a66577a93c8743.webp',
      '/images/gurugram/fd1d5e70251e06.webp',
      '/images/gurugram/efd3c602b7043e.webp',
      '/images/gurugram/6ee79507a54fc1.webp'
    ]
  },
  // 106. Whizdom Club - Golf Course Road
  // [hidden: photos not available]
  // {
    // id: 106,
    // name: 'Whizdom Club',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Golf Course Road',
    // location: 'Golf Course Road, Gurgaon',
    // price: '₹18,999',
    // period: '/ Month',
    // priceFormatted: '₹18,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // 107. AltF MPD Tower - Golf Course Road
  {
    id: 107,
    name: 'AltF MPD Tower',
    badge: 'Popular',
    rating: 4.9,
    area: 'Golf Course Road',
    location: 'Golf Course Road, Gurgaon',
    price: '₹13,999',
    period: '/ Month',
    priceFormatted: '₹13,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/7a14a7cd9a180d.webp',
      '/images/gurugram/c595421ec5737c.webp',
      '/images/gurugram/9896d719a6d6e4.webp',
      '/images/gurugram/665d63afde0e6a.webp',
      '/images/gurugram/8889ea9534cb75.webp',
      '/images/gurugram/0c3824a881467c.webp'
    ]
  },
  // 108. SupremeWork - Sector 44
  {
    id: 108,
    name: 'SupremeWork',
    badge: 'Popular',
    rating: 4.4,
    area: 'Sector 44',
    location: 'Sector 44, Gurgaon',
    price: '₹4,999',
    period: '/ Month',
    priceFormatted: '₹4,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/61e72294cb4344.webp',
      '/images/gurugram/88d2dacf8a47c3.webp',
      '/images/gurugram/a16a32dba6ee89.webp'
    ]
  },
  // 109. Cospaces - Sector 44
  {
    id: 109,
    name: 'Cospaces',
    badge: 'Popular',
    rating: 5.0,
    area: 'Sector 44',
    location: 'Sector 44, Gurgaon',
    price: '₹8,499',
    period: '/ Month',
    priceFormatted: '₹8,499 / Month',
    ctaText: 'Get Quote',
    images: [
      "/images/gurugram/5604939555a6dd.webp",
      "/images/gurugram/9397a69f8b6689.webp",
      "/images/gurugram/39f60a9f07eee9.webp",
      "/images/gurugram/f97df53622c5f7.webp",
      "/images/gurugram/99ea41fc7619b9.webp",
      "/images/gurugram/26f794412a3e4f.webp",
      "/images/gurugram/602f6916294a21.webp",
      "/images/gurugram/cfb56def29ad46.webp",
      "/images/gurugram/eeda463f571661.webp",
      "/images/gurugram/b3f83a5620d23f.webp"

    ]
  },
  // 110. The Circle Work - Sector 29
  {
    id: 110,
    name: 'The Circle Work',
    badge: 'Popular',
    rating: 4.5,
    area: 'Sector 29',
    location: 'Sector 29, Gurgaon',
    price: '₹14,999',
    period: '/ Month',
    priceFormatted: '₹14,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/2b07d8fd0c2ba5.webp',
      '/images/gurugram/8c7ab417a5e72e.webp',
      '/images/gurugram/369f680d12cad4.webp',
      '/images/gurugram/3202d6749e258b.webp'
    ]
  },
  // 111. Skootr - DLF Cyber City
  // [hidden: photos not available]
  // {
    // id: 111,
    // name: 'Skootr',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'DLF Cyber City',
    // location: 'DLF Cyber City, Gurgaon',
    // price: '₹24,999',
    // period: '/ Month',
    // priceFormatted: '₹24,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // 112. Acquir Brickworks - Sector 18
  {
    id: 112,
    name: 'Acquir Brickworks',
    badge: 'Popular',
    rating: 4.0,
    area: 'Sector 18',
    location: 'Sector 18, Gurgaon',
    price: '₹5,999',
    period: '/ Month',
    priceFormatted: '₹5,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/d8065dc7b73780.webp',
      '/images/gurugram/f856a19459f4ff.webp',
      '/images/gurugram/4fc09ac3162869.webp',
      '/images/gurugram/ffe71b0613af24.webp'
    ]
  },
  // 113. Synq.Work - Sector 29
  {
    id: 113,
    name: 'Synq.Work',
    badge: 'Premium',
    rating: 4.9,
    area: 'Sector 29',
    location: 'Sector 29, Gurgaon',
    price: '₹13,499',
    period: '/ Month',
    priceFormatted: '₹13,499 / Month',
    ctaText: 'Get Quote',
    images: [
      "/images/gurugram/bb0e89fbb539f5.webp",
      "/images/gurugram/1948a7c0eeebdd.webp",
      "/images/gurugram/bfcde152a4af5d.webp",
      "/images/gurugram/e8421149878e77.webp"

    ]
  },
  // 114. Kibu Udyog Vihar - Udyog Vihar
  {
    id: 114,
    name: 'Kibu Udyog Vihar',
    badge: 'Popular',
    rating: 4.9,
    area: 'Udyog Vihar',
    location: 'Udyog Vihar, Gurgaon',
    price: '₹6,499',
    period: '/ Month',
    priceFormatted: '₹6,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/75ac5c63df8860.webp',
      '/images/gurugram/640467adfb4215.webp',
      '/images/gurugram/adc90f14b76559.webp',
      '/images/gurugram/7603ad27861dfd.webp'
    ]
  },
  // 115. SevenHive Coworking - Sector 47
  {
    id: 115,
    name: 'SevenHive Coworking',
    badge: 'Premium',
    rating: 4.9,
    area: 'Sector 47',
    location: 'Sector 47, Gurgaon',
    price: '₹6,499',
    period: '/ Month',
    priceFormatted: '₹6,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/39bfe317a5935f.webp',
      '/images/gurugram/1d9ffd0e5941c7.webp',
      '/images/gurugram/6a1ebfc857d60f.webp',
      '/images/gurugram/06059a6aba9adb.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 116,
    // name: 'GC Towers',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Udyog Vihar',
    // location: 'Udyog Vihar, Gurgaon',
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // images: [] // TODO: add images
  // },
  // 116. GC Towers - Udyog Vihar
  // 117. Infrapro Spaces - Sector 44
  {
    id: 117,
    name: 'Infrapro Spaces',
    badge: 'Premium',
    rating: 4.3,
    area: 'Sector 44',
    location: 'Sector 44, Gurgaon',
    price: '₹6,999',
    period: '/ Month',
    priceFormatted: '₹6,999 / Month',
    ctaText: 'Get Quote',
    images: ["/images/gurugram/ad86c50b0f5be3.webp",
      "/images/gurugram/64ab6c4c501f19.webp",
      "/images/gurugram/48737d9de43341.webp",
      "/images/gurugram/5eb9b02e3c1281.webp",
      "/images/gurugram/c786b7e8854062.webp",
      "/images/gurugram/1f7fb1cefa1b48.webp",
      "/images/gurugram/94fbca0311e4ab.webp",
      "/images/gurugram/c01f5bcf5f1535.webp",
      "/images/gurugram/210c44cf482172.webp"
    ]
  },
  // 118. Mooz Coworking - Sector 44
  {
    id: 118,
    name: 'Mooz Coworking',
    badge: 'Premium',
    rating: 4.9,
    area: 'Sector 44',
    location: 'Sector 44, Gurgaon',
    price: '₹7,499',
    period: '/ Month',
    priceFormatted: '₹7,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/d1ebfa4af95e4a.webp',
      '/images/gurugram/4fca5d361f318e.webp',
      '/images/gurugram/dd0fc7a2fd16ba.webp',
      '/images/gurugram/555afc38eb87ac.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 119,
    // name: 'Easy Works Space',
    // badge: 'Premium',
    // rating: 4.3,
    // area: 'Sector 48',
    // location: 'Sector 48, Gurgaon',
    // price: '₹5,900',
    // period: '/ Month',
    // priceFormatted: '₹5,900 / Month',
    // ctaText: 'Get Quote',
    // images: [] // TODO: add images
  // },
  // 119. Easy Works Space - Sector 48
  // 120. Quest Coworks - Sector 51
  {
    id: 120,
    name: 'Quest Coworks',
    badge: 'Premium',
    rating: 4.5,
    area: 'Sector 51',
    location: 'Sector 51, Gurgaon',
    price: '₹6,499',
    period: '/ Month',
    priceFormatted: '₹6,499 / Month',
    ctaText: 'Get Quote',
    images: [
      "/images/gurugram/40c211f53edc59.webp",
      "/images/gurugram/ef601b81939d82.webp",
      "/images/gurugram/fa9227153ee592.webp",
      "/images/gurugram/d09e23cb96733c.webp",
      "/images/gurugram/d986c24ab01d9c.webp"
    ]
  },
  // 121. Oahfeo Impose - Sector 74
  {
    id: 121,
    name: 'Oahfeo Impose',
    badge: null,
    rating: null,
    area: 'Sector 74',
    location: 'Sector 74, Gurgaon',
    price: '₹6,500',
    period: '/ Month',
    priceFormatted: '₹6,500 / Month',
    ctaText: 'Get Quote',
    images: [
       "/images/gurugram/a71026e41daa24.webp",
  "/images/gurugram/7b947a0210c3a2.webp",
  "/images/gurugram/5768fd97b0d5cd.webp",
  "/images/gurugram/0e9aea794d2c09.webp",
  "/images/gurugram/f068808dc5dfc9.webp"

    ] 
  },
  // 122. Onward Workspaces - Udyog Vihar
  {
    id: 122,
    name: 'Onward Workspaces',
    badge: 'Popular',
    rating: 4.5,
    area: 'Udyog Vihar',
    location: 'Udyog Vihar, Gurgaon',
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/f8479b35f1bb67.webp',
      '/images/gurugram/19c97e8b518dd4.webp',
      '/images/gurugram/77a2d34ee9f2d9.webp',
      '/images/gurugram/f05e0c8fc17f82.webp'
    ]
  },
  // 123. Synapse - Udyog Vihar
  {
    id: 123,
    name: 'Synapse',
    badge: null,
    rating: null,
    area: 'Udyog Vihar',
    location: 'Udyog Vihar, Gurgaon',
    price: '₹5,999',
    period: '/ Month',
    priceFormatted: '₹5,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/d8c674fe212747.webp',
      '/images/gurugram/b63785940d5492.webp',
      '/images/gurugram/ad648355502020.webp',
      '/images/gurugram/57de2d511a063c.webp'
    ]
  },
  // 124. Cospaces Cowork - DLF Phase 1
  // [hidden: photos not available]
  // {
    // id: 124,
    // name: 'Cospaces Cowork',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'DLF Phase 1',
    // location: 'DLF Phase 1, Gurgaon',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 125,
    // name: 'OTS Solutions',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Sector 47',
    // location: 'Sector 47, Gurgaon',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: [] // TODO: add images
  // },
  // 125. OTS Solutions - Sector 47
  // 126. CorporatEdge Two Horizon Centre - Golf Course Road
  {
    id: 126,
    name: 'CorporatEdge Two Horizon Centre',
    badge: 'Popular',
    rating: 4.6,
    area: 'Golf Course Road',
    location: 'Golf Course Road, Gurgaon',
    price: '₹41,999',
    period: '/ Month',
    priceFormatted: '₹41,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/f48008f11a5241.webp',
      '/images/gurugram/023ef59369f261.webp',
      '/images/gurugram/2cd0d11f705bec.webp',
      '/images/gurugram/89d24596e783b0.webp',
      '/images/gurugram/b6e37ffde22cee.webp'
    ]
  },
  // 127. Beyond Just Work Jmd Empire - Golf Course Extension Road
  {
    id: 127,
    name: 'Beyond Just Work Jmd Empire',
    badge: null,
    rating: 4.1,
    area: 'Golf Course Extension Road',
    location: 'Golf Course Extension Road, Gurgaon',
    price: '₹6,499',
    period: '/ Month',
    priceFormatted: '₹6,499 / Month',
    ctaText: 'Get Quote',
    images: [
        '/images/gurugram/360f92c004cb04.webp',
        '/images/gurugram/30626bff374d13.webp',
        '/images/gurugram/83904897fffe4d.webp',
        '/images/gurugram/dbad37edfa468a.webp'
    ] 
  },
  // [hidden: photos not available]
  // {
    // id: 128,
    // name: 'Livance Coworking',
    // badge: 'Near Metro',
    // rating: null,
    // area: 'Udyog Vihar',
    // location: 'Udyog Vihar, Gurgaon',
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // images: ['/images/placeholder.svg']
  // },
  // 128. Livance Coworking - Udyog Vihar
  // 129. IREP Workspaces Splendor Spectrum One - Golf Course Extension Road
  {
    id: 129,
    name: 'IREP Workspaces Splendor Spectrum One',
    badge: null,
    rating: 4.0,
    area: 'Golf Course Extension Road',
    location: 'Golf Course Extension Road, Gurgaon',
    price: '₹8,999',
    period: '/ Month',
    priceFormatted: '₹8,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/e6c6b22542e992.webp',
      '/images/gurugram/bd7fe7bb425e7b.webp',
      '/images/gurugram/88c79fbc53c16e.webp',
      '/images/gurugram/12ab1d9f0a0436.webp'
    ] 
  },
  // 130. Worksiva - Sector 15
  {
    id: 130,
    name: 'Worksiva',
    badge: null,
    rating: null,
    area: 'Sector 15',
    location: 'Sector 15, Gurgaon',
    price: '₹29,999',
    period: '/ Month',
    priceFormatted: '₹29,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/ab145d1f7f8d0b.webp',
      '/images/gurugram/97dc11b9e49ccb.webp',
      '/images/gurugram/6ddaafb39016b0.webp',
      '/images/gurugram/79046b3a0d1ef5.webp',
      '/images/gurugram/3ee116e964d925.webp'
    ]
  },
  // 131. Ananta Coworking - Sohna Road
  {
    id: 131,
    name: 'Ananta Coworking',
    badge: 'Premium',
    rating: 4.7,
    area: 'Sohna Road',
    location: 'Sohna Road, Gurgaon',
    price: '₹6,499',
    period: '/ Month',
    priceFormatted: '₹6,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/a0ee7871c7ec4a.webp',
      '/images/gurugram/3b6487d19075d4.webp',
      '/images/gurugram/58aa412a1b73af.webp',
      '/images/gurugram/30edf87c24a6bc.webp'
    ]
  },
  // 132. Vibrant Palm - Sector 53
  {
    id: 132,
    name: 'Vibrant Palm',
    badge: 'Premium',
    rating: 4.7,
    area: 'Sector 53',
    location: 'Sector 53, Gurgaon',
    price: '₹22,500',
    period: '/ Month',
    priceFormatted: '₹22,500 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/9d5c5ac46d6912.webp',
      '/images/gurugram/df60a944f11346.webp',
      '/images/gurugram/78e86fa38a7740.webp',
      '/images/gurugram/cd836ca3635d7e.webp'
    ]
  },
  // 133. Deskriver - Pegasus One - Golf Course Road
  {
    id: 133,
    name: 'Deskriver - Pegasus One',
    badge: 'Premium',
    rating: 4.7,
    area: 'Golf Course Road',
    location: 'Golf Course Road, Gurgaon',
    price: '₹21,999',
    period: '/ Month',
    priceFormatted: '₹21,999 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/303a2dc9470547.webp',
      '/images/gurugram/c37d40f486c5fc.webp',
      '/images/gurugram/f0b117bc824e6d.webp',
      '/images/gurugram/028e973e67391d.webp',
      '/images/gurugram/9a6ffbfb9f166f.webp'
    ]
  },
  // 134. Showffice - Sector 44
  {
    id: 134,
    name: 'Showffice',
    badge: 'Popular',
    rating: 4.9,
    area: 'Sector 44',
    location: 'Sector 44, Gurgaon',
    price: '₹8,499',
    period: '/ Month',
    priceFormatted: '₹8,499 / Month',
    ctaText: 'Get Quote',
    images: [
      '/images/gurugram/b995d50e984b71.webp',
      '/images/gurugram/9773dccd4821ac.webp',
      '/images/gurugram/c9d326bf129610.webp',
      '/images/gurugram/7b6322b72d8195.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 135,
    // name: 'Mugz Cafe & Co-working',
    // badge: 'Premium',
    // rating: 4.7,
    // area: 'Gwal Pahari',
    // location: 'Gwal Pahari, Gurugram, Bandhwari',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // images: [] // TODO: add images
  // },
  // [hidden: photos not available]
  // {
    // id: 136,
    // name: 'Webelio Workspace',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Gurugram',
    // location: 'Gurugram, Haryana',
    // price: '₹4,999',
    // period: '/ Month',
    // priceFormatted: '₹4,999 / Month',
    // ctaText: 'Get Quote',
    // images: [] // TODO: add images
  // }
  // 135. Mugz Cafe & Co-working - Gwal Pahari
  // 136. Webelio Workspace - Gurugram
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

// How many cards are shown on one page.
export const SPACES_PER_PAGE = 16;

// Pagination settings: total number of pages and the page that opens first.
export const paginationData = {
  totalPages: Math.ceil(gurugramSpaces.length / SPACES_PER_PAGE),
  initialPage: 1
};

// Area filter names derived from the area list (the "All" entry removed, because the page has its own All button).
export const gurugramNeighborhoods = gurugramAreas.filter((area) => area !== 'All');

// ============================================================================
// Every Gurugram card in one list (all pages + extras). The detail page uses this list to find a card by its URL slug.
// ============================================================================
export const allGurugramOfficeCards = gurugramSpaces;

/**
 * Find a Gurugram card from its URL slug (or numeric id). Returns the card or null.
 */
export const getGurugramOfficeCardById = (id) => findOfficeBySlug(allGurugramOfficeCards, id, 'gurugram');
/**
 * Build the URL slug / path of a Gurugram card (e.g. "/name-area-gurugram").
 */
export const getGurugramOfficeSlug = (space) => officePath(allGurugramOfficeCards, space, 'gurugram');

// Top locations: first few areas, each using the first available photo from a space in that area
export const topGurugramCoworkingLocations = gurugramNeighborhoods.slice(0, 10).map((name) => {
  const withImage = gurugramSpaces.find((s) => s.area === name && s.images && s.images.length > 0);
  return {
    id: `loc-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    name,
    title: `Coworking Space in ${name}`,
    image: withImage ? withImage.images[0] : perfectWorkspaceBanner.bgImage,
    ctaText: 'Explore Spaces'
  };
});

// Alias of the list above, kept so other files can import either spelling of the name.
export const areas = gurugramAreas;
export const spaces = gurugramSpaces;
// Default export: bundle of the main lists/helpers for modules that import the whole file.
export default { areas: gurugramAreas, spaces: gurugramSpaces };
