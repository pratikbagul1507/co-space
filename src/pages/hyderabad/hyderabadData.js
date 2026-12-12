import { findOfficeBySlug, officePath } from "../../common/slug.js";
/**
 * Hyderabad Coworking Spaces Data & Neighborhood Filters
 * The listings live in `hyderabadSpaces` (below). The page paginates and
 * filters that single list.
 */

export const hyderabadNeighborhoods = [
  'Hitec City',
  'Gachibowli',
  'Madhapur',
  'Kondapur',
  'Banjara Hills',
  'Jubilee Hills',
  'Begumpet',
  'Kukatpally',
  'Financial District',
  'Uppal',
  'Secunderabad',
  'Punjagutta',
  'Ameerpet',
  'Manikonda',
  'Nagole',
  'Shaikpet',
  'Champapet'
];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with Mycoworking',
  subtitle: 'Explore Flexible Coworking Solutions, Premium Amenities, and Prime Locations Across Hyderabad',
  ctaText: 'Enquire Now',
  bgImage: '/images/agartala/cd75d854faa96b.webp'
};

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

// Placeholder tiles (shared CoFynd stock images) - swap for Hyderabad-specific photos when available.
const sampleLocationImages = {
  'Hitec City': '/images/bangalore/2ae1f5dc426921.webp',
  'Gachibowli': '/images/bangalore/0b593da45a0ec7.webp',
  'Madhapur': '/images/bangalore/11ac585336c73d.webp',
  'Kondapur': '/images/bangalore/f94af735ba9cd1.webp',
  'Banjara Hills': '/images/bangalore/5c93620676e961.webp',
  'Jubilee Hills': '/images/bangalore/a9f636568db97a.webp',
  'Begumpet': '/images/bangalore/6d01593a30e2da.webp',
  'Kukatpally': '/images/bangalore/873f9ab731b8ab.webp',
  'Financial District': '/images/delhi/546c83252e5e1f.webp'
};

export const topHyderabadCoworkingLocations = Object.entries(sampleLocationImages).map(([name, image]) => ({
  id: `loc-${name.toLowerCase().replace(/\s+/g, '-')}`,
  name,
  title: `Coworking Space in ${name}`,
  image,
  ctaText: 'Explore Spaces'
}));

// images = first 4 photos from each space's Cofynd listing (img.cofynd.com). The Google Maps thumbnails used before were tiny
// (w203) and blocked/throttled by Google when loaded in the browser, so they showed as broken images.
export const hyderabadSpaces = [
 
  {
    id: 1,
    name: 'The Headquarters Pride',
    badge: 'Popular',
    rating: 4.4,
    area: 'Hitec City',
    location: 'Plot No. 4/1, Survey No. 64, Huda Techno Enclave, Madhapur, HITEC City, Hyderabad, Telangana 500081',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=6524660098372834091',
    images: [
      '/images/hyderabad/3893eeefddb405.webp',
      '/images/hyderabad/5e114ec2f7aace.webp',
      '/images/hyderabad/3df90882bc1e21.webp',
      '/images/hyderabad/fe89511008ae45.webp'
    ]
  },
  {
    id: 2,
    name: 'FunWork',
    badge: 'Premium',
    rating: 4.8,
    area: 'Kondapur',
    location: '4th Floor, Pranava Business Square, Unit 2 and 3, opposite AMB Mall, Kondapur, Kothaguda, Hyderabad, Telangana 500084',
    price: '₹6,500',
    period: '/ month',
    priceFormatted: '₹6,500 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=3560220882924040293',
    images: [
      '/images/hyderabad/2a3b484c3c0b4c.webp',
      '/images/hyderabad/b71a8ff463eea1.webp',
      '/images/hyderabad/3cee335af148a3.webp',
      '/images/hyderabad/31e183e087525a.webp'
    ]
  },
  {
    id: 3,
    name: 'The Headquarters Orbit',
    badge: 'Popular',
    rating: 5.0,
    area: 'Hitec City',
    location: '6th, 10th & 19th Floors, Plot No 30/C, Knowledge City Rd, Silpa Gram Craft Village, Serilingampally, Hyderabad, Telangana 500032',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=17067560690901518063',
    images: [
      '/images/hyderabad/ec409267660a8b.webp',
      '/images/hyderabad/0c5b164a66a220.webp',
      '/images/hyderabad/bcf6e332fb024b.webp',
      '/images/hyderabad/5a8ac4f768f6d3.webp'
    ]
  },
  {
    id: 4,
    name: 'CWS One',
    badge: 'Popular',
    rating: 4.5,
    area: 'Kondapur',
    location: 'Plot No: 40, 41 & 42, Survey No: 54 Kondapur, Hanuman Nagar, Serilingampalle (M), Hyderabad, Telangana 500084',
    price: '₹5,499',
    period: '/ month',
    priceFormatted: '₹5,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=16243398428054456803',
    images: [
      '/images/hyderabad/cff7e05c6c1262.webp',
      '/images/hyderabad/a549060d39aea7.webp',
      '/images/hyderabad/275e94bedeef93.webp',
      '/images/hyderabad/89a074d51a0efc.webp'
    ]
  },
  {
    id: 5,
    name: 'Pinakin Spaces',
    badge: 'Premium',
    rating: 4.9,
    area: 'Hitec City',
    location: 'Plot No.18/2, opposite IKEA, Sector-III, HUDA Techno Enclave, HITEC City, Hyderabad, Telangana 500081',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=10897804861633670574',
    images: [
      '/images/hyderabad/239cdda911a44b.webp',
      '/images/hyderabad/b532b661d97cc9.webp',
      '/images/hyderabad/cdda4c889e09c4.webp',
      '/images/hyderabad/dce6932cff9f2c.webp'
    ]
  },
  // CHECK: same name & area, but Maps listing reviews mostly describe a software firm
  {
    id: 6,
    name: 'Business Labs',
    badge: 'Premium',
    rating: 4.8,
    area: 'Begumpet',
    location: '507, Sardar Patel Rd, near Cream Stone, Sindhi Colony, Begumpet, Secunderabad, Hyderabad, Telangana 500003',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=7040501682459097879',
    images: [
      '/images/hyderabad/fae4581f2ec259.webp',
      '/images/hyderabad/fa156476be60a7.webp',
      '/images/hyderabad/17e5d9b0824559.webp',
      '/images/hyderabad/a2fb38d13a54d3.webp'
    ]
  },
  {
    id: 7,
    name: 'Smartworks Raheja Mindspace',
    badge: 'Popular',
    rating: 4.2,
    area: 'Hitec City',
    location: 'Building 3A and 3B, Raheja Mindspace, HUDA Techno Enclave, HITEC City, Hyderabad, Telangana 500081',
    price: '₹8,999',
    period: '/ month',
    priceFormatted: '₹8,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=3204034845381624601',
    images: [
      '/images/hyderabad/6ea66652516401.webp',
      '/images/hyderabad/73530ae74b7100.webp',
      '/images/hyderabad/fef37027098093.webp',
      '/images/hyderabad/8799849bde0505.webp'
    ]
  },
  {
    id: 8,
    name: '91Springboard',
    badge: 'Popular',
    rating: 4.4,
    area: 'Hitec City',
    location: '71, Hitech Madhapur Road, Jubilee Enclave, HITEC City, Hyderabad, Telangana 500081',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=8091726731184710925',
    images: [
      '/images/hyderabad/3f1f16f7ed4b98.webp',
      '/images/hyderabad/d4eca83963c095.webp',
      '/images/hyderabad/3691e0f5318a04.webp',
      '/images/hyderabad/757b5a937cc972.webp'
    ]
  },
  {
    id: 9,
    name: 'Awfis Lorven Tiara',
    badge: 'Popular',
    rating: 4.5,
    area: 'Kondapur',
    location: '1st - 4th Floor, Survey No 34, Kondapur, Laxmi Cyber City, Kothaguda, Hyderabad, Telangana 500084',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=1847815800394451921',
    images: [
      '/images/hyderabad/5ab7b2ee573b47.webp',
      '/images/hyderabad/6b4f5006c285e4.webp',
      '/images/hyderabad/cfb274073ec75b.webp',
      '/images/hyderabad/cd52621f1fb221.webp'
    ]
  },
  {
    id: 10,
    name: 'iKeva My Home Hub',
    badge: 'Popular',
    rating: 4.5,
    area: 'Hitec City',
    location: 'Block 1, Level 5, MyHome Hub, Madhapur, Patrika Nagar, HITEC City, Hyderabad, Telangana 500081',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=13137013546260006116',
    images: [
      '/images/hyderabad/2e7b13b7763d47.webp',
      '/images/hyderabad/0ab6e472ddbcb2.webp',
      '/images/hyderabad/eb538ca6476319.webp',
      '/images/hyderabad/0dd70171f2bfd7.webp'
    ]
  },
  {
    id: 11,
    name: '91Springboard',
    badge: 'Popular',
    rating: 4.5,
    area: 'Kondapur',
    location: 'Kondapur, Laxmi Cyber City, Whitefields, HITEC City, Hyderabad, Telangana 500084',
    price: '₹9,499',
    period: '/ month',
    priceFormatted: '₹9,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=13884769855746688618',
    images: [
      '/images/hyderabad/8340fa1505ca06.webp',
      '/images/hyderabad/4361bd397a239e.webp',
      '/images/hyderabad/22f2f6ec96a4aa.webp',
      '/images/hyderabad/64ea10de6d3b05.webp'
    ]
  },
  {
    id: 12,
    name: 'iSprout Ramky Selenium',
    badge: 'Popular',
    rating: 4.5,
    area: 'Gachibowli',
    location: 'Gachibowli, Hyderabad',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=17.421465,78.333093',
    images: [
      '/images/hyderabad/c14521ee06ae80.webp',
      '/images/hyderabad/c4793abcde3ebe.webp',
      '/images/hyderabad/f33748b8c3b80e.webp',
      '/images/hyderabad/fc761f213ee4b2.webp'
    ]
  },
  {
    id: 13,
    name: 'iKeva NSL Centrum',
    badge: 'Popular',
    rating: 4.0,
    area: 'Kukatpally',
    location: 'Level 3, NSL Centrum Mall, Road No. 1, opp. Nexus Mall, KPHB 5th Phase, Kukatpally, Hyderabad, Telangana 500085',
    price: '₹5,499',
    period: '/ month',
    priceFormatted: '₹5,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=6480587416277050426',
    images: [
      '/images/hyderabad/ba0f79d5eabdcb.webp',
      '/images/hyderabad/57facef37f7069.webp',
      '/images/hyderabad/6895a8d950c70d.webp',
      '/images/hyderabad/c8f56dfe361c85.webp'
    ]
  },
  {
    id: 14,
    name: 'Cowrks The Skyview 10',
    badge: 'Popular',
    rating: 4.7,
    area: 'Hitec City',
    location: 'The Skyview 10, Sy No 83/1, Hitech City Main Rd, Rai Durg, Hyderabad, Telangana 500032',
    price: '₹19,999',
    period: '/ month',
    priceFormatted: '₹19,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=10603024995945904054',
    images: [
      '/images/hyderabad/bfbf5e0c2fcbfd.webp',
      '/images/hyderabad/b49337f78857a9.webp',
      '/images/hyderabad/a261495baf2b48.webp',
      '/images/hyderabad/97c8869bc7d554.webp'
    ]
  },
  {
    id: 15,
    name: 'iSprout Sreshtha Marvel',
    badge: 'Popular',
    rating: 4.4,
    area: 'Gachibowli',
    location: '2nd floor, Sreshta Marvel, Sy.No.136, Kondapur Main Road, P Janardhan Reddy Nagar, Gachibowli, Hyderabad, Telangana 500032',
    price: '₹8,499',
    period: '/ month',
    priceFormatted: '₹8,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=5491669055629151393',
    images: [
      '/images/hyderabad/86cefbef8123f1.webp',
      '/images/hyderabad/bba0318a3c2d92.webp',
      '/images/hyderabad/19640002f0ed1e.webp',
      '/images/hyderabad/4d98c4890ed1b2.webp'
    ]
  },
  {
    id: 16,
    name: 'iKeva Lotus Heights',
    badge: 'Popular',
    rating: 4.1,
    area: 'Madhapur',
    location: '3, Lotus Heights, Kavuri Hills Phase 2 Rd, beside D-Mart, Kavuri Hills, Madhapur, Hyderabad, Telangana 500033',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=891657279914766333',
    images: [
      '/images/hyderabad/4a552fc8ef98ff.webp',
      '/images/hyderabad/9ce4fac437a0d4.webp',
      '/images/hyderabad/5b4d76091dd8e2.webp',
      '/images/hyderabad/a883f73173bc7d.webp'
    ]
  },
  {
    id: 17,
    name: 'InDesk',
    badge: 'Popular',
    rating: 4.5,
    area: 'Hitec City',
    location: 'HITEC City, Hyderabad',
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'NOT_VERIFIED',
    images: [
      '/images/hyderabad/f26033757fa587.webp',
      '/images/hyderabad/c45f6f507c86df.webp',
      '/images/hyderabad/de53ca11bbd1f2.webp',
      '/images/hyderabad/51a93f1c82cf84.webp'
    ]
  },
  {
    id: 18,
    name: 'CoKarma Mahaveer Radiance',
    badge: 'Popular',
    rating: 4.8,
    area: 'Jubilee Hills',
    location: '1st floor, Mahaveer Radiance, opp. Metro Pillar 1708, Road No. 36, CBI Colony, Jubilee Hills, Hyderabad, Telangana 500033',
    price: '₹8,999',
    period: '/ month',
    priceFormatted: '₹8,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=12169802285139536396',
    images: [
      '/images/hyderabad/afd33238eacb65.webp',
      '/images/hyderabad/d3be84ed32c635.webp',
      '/images/hyderabad/a7a079ae2368ce.webp',
      '/images/hyderabad/fd7043e8fe065e.webp'
    ]
  },
  {
    id: 19,
    name: 'iKeva Rajapushpa Summit',
    badge: 'Popular',
    rating: 5.0,
    area: 'Gachibowli',
    location: 'Level G, Rajapushpa Summit, ISB Rd, Financial District, Gachibowli, Nanakramguda, Telangana 500032',
    price: '₹11,999',
    period: '/ month',
    priceFormatted: '₹11,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=8195305218894582956',
    images: [
      '/images/hyderabad/33acf1e8a414e0.webp',
      '/images/hyderabad/5a0b0cefb92428.webp',
      '/images/hyderabad/9e67696a62cd4b.webp',
      '/images/hyderabad/ccce61cfd38ea4.webp'
    ]
  },
  {
    id: 20,
    name: 'iSprout Divyasree Trinity',
    badge: 'Popular',
    rating: 4.4,
    area: 'Hitec City',
    location: 'Plot No 25, Divyasree Trinity, Hitech City Main Rd, near Hexagon Capability Center, Phase 2, HITEC City, Hyderabad, Telangana 500081',
    price: '₹10,499',
    period: '/ month',
    priceFormatted: '₹10,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=8066643642140792476',
    images: [
      '/images/hyderabad/9bc88ef93ee5d9.webp',
      '/images/hyderabad/a526b851a32cad.webp',
      '/images/hyderabad/79ecb0552e0397.webp',
      '/images/hyderabad/d1eb0bd12d29f6.webp'
    ]
  },
  {
    id: 21,
    name: 'CoKarma Durga Towers',
    badge: 'Popular',
    rating: 4.8,
    area: 'Begumpet',
    location: '4th Floor, Durga Towers, Begumpet Road, Metro Pillar No C1315, Patigadda, Begumpet, Hyderabad, Telangana 500003',
    price: '₹10,499',
    period: '/ month',
    priceFormatted: '₹10,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=10904377907859921405',
    images: [
      '/images/hyderabad/b10d20f9788ad4.webp',
      '/images/hyderabad/28df239a354d75.webp',
      '/images/hyderabad/edd5fc90ff359d.webp',
      '/images/hyderabad/794ec55a8468b4.webp'
    ]
  },
  {
    id: 22,
    name: 'iKeva iLabs Centre',
    badge: 'Popular',
    rating: 4.5,
    area: 'Hitec City',
    location: 'Level 5, Block A, iLabs Centre, Inorbit Mall Rd, Software Units Layout, HITEC City, Hyderabad, Telangana 500081',
    price: '₹11,999',
    period: '/ month',
    priceFormatted: '₹11,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=1688978926522240211',
    images: [
      '/images/hyderabad/ccbe1f69236d7e.webp',
      '/images/hyderabad/9daaca156b554a.webp',
      '/images/hyderabad/ee6d06c857107f.webp',
      '/images/hyderabad/c8b6c4d04244cf.webp'
    ]
  },
  {
    id: 23,
    name: 'Redbricks',
    badge: 'Popular',
    rating: 4.7,
    area: 'Madhapur',
    location: 'Madhapur, Hyderabad',
    price: '₹11,999',
    period: '/ month',
    priceFormatted: '₹11,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=17.453003,78.361397',
    images: [
      '/images/hyderabad/95b91194ba87e2.webp',
      '/images/hyderabad/5602437e34e41d.webp',
      '/images/hyderabad/e1dd090525285d.webp',
      '/images/hyderabad/dc86cec77c1ec1.webp'
    ]
  },
  {
    id: 24,
    name: 'Unispace',
    badge: 'Popular',
    rating: 4.3,
    area: 'Madhapur',
    location: 'Madhapur, Hyderabad',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=17.447857,78.381224',
    images: [
      '/images/hyderabad/5e18d98222c9fa.webp',
      '/images/hyderabad/a0bfddc8ba9012.webp',
      '/images/hyderabad/0053004cca4b5c.webp',
      '/images/hyderabad/8a8c4b726d54a5.webp'
    ]
  },
  {
    id: 25,
    name: 'MBDesk',
    badge: 'Popular',
    rating: 4.0,
    area: 'Secunderabad',
    location: 'Plot No 12, above Haldirams & Kamal Watch Company, Janakapuri, HACP Colony, Karkhana, Secunderabad, Telangana 500009',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=2620974429198856318',
    images: [
      '/images/hyderabad/69fa6dfbc1752f.webp',
      '/images/hyderabad/4b3f6fddf1a53d.webp',
      '/images/hyderabad/af52e22c34ced1.webp',
      '/images/hyderabad/c072dabe02b44a.webp'
    ]
  },
  {
    id: 26,
    name: 'Indiqube Pearl',
    badge: 'Popular',
    rating: 4.4,
    area: 'Gachibowli',
    location: 'IndiQube Pearl, Mindspace Rd, P Janardhan Reddy Nagar, Gachibowli, Hyderabad, Telangana 500032',
    price: '₹6,499',
    period: '/ month',
    priceFormatted: '₹6,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=2577773943575560579',
    images: [
      '/images/hyderabad/fa2f76ddb1bf73.webp',
      '/images/hyderabad/8a356055870378.webp',
      '/images/hyderabad/48c8d70964b9f5.webp',
      '/images/hyderabad/250a9b6cacae83.webp'
    ]
  },
  {
    id: 27,
    name: 'Smartworks Aurobindo Galaxy',
    badge: 'Popular',
    rating: 4.4,
    area: 'Hitec City',
    location: 'Floor 8 & 9, Sy No 83/1, Hyderabad Knowledge City, Raidurg, Serilingampalle (M), Hyderabad, Telangana 500032',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=16010978273108568740',
    images: [
      '/images/hyderabad/6b198255bc3179.webp',
      '/images/hyderabad/d71fed114e7a90.webp',
      '/images/hyderabad/87b936278c4a45.webp',
      '/images/hyderabad/838764057c4b2b.webp'
    ]
  },
  {
    id: 28,
    name: 'Smartworks Purva Summit',
    badge: 'Popular',
    rating: 4.2,
    area: 'Hitec City',
    location: '5th Floor, Purva Summit, Whitefield Rd, opposite Tech Mahindra, Kondapur, HITEC City, Hyderabad, Telangana 500084',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=4340618276901827592',
    images: [
      '/images/hyderabad/a5ad517e70cb85.webp',
      '/images/hyderabad/e70e6d152d9599.webp',
      '/images/hyderabad/8113a37b2430e5.webp',
      '/images/hyderabad/861b2c64b8f455.webp'
    ]
  },
  {
    id: 29,
    name: 'Innovivi Centre of Excellence',
    badge: 'Popular',
    rating: 4.3,
    area: 'Jubilee Hills',
    location: 'Aditya Enclave, Venkatagiri, Jubilee Hills, Hyderabad, Telangana 500033',
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=2941588062087893190',
    images: [
      '/images/hyderabad/406d3365924a30.webp',
      '/images/hyderabad/854b708508e3fa.webp',
      '/images/hyderabad/44d79df209caaf.webp',
      '/images/hyderabad/3c1e3a86fcbfb8.webp'
    ]
  },
  {
    id: 30,
    name: 'Rent A desk',
    badge: 'Popular',
    rating: 4.3,
    area: 'Madhapur',
    location: 'Madhapur, Hyderabad',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=17.444606,78.385112',
    images: [
      '/images/hyderabad/7aa0dd917c0729.webp',
      '/images/hyderabad/9c15fa0993694c.webp',
      '/images/hyderabad/5535911fe5ac50.webp',
      '/images/hyderabad/6d1b40e653abb7.webp'
    ]
  },
  {
    id: 31,
    name: 'iSprout Purva Summit',
    badge: 'Popular',
    rating: 4.4,
    area: 'Hitec City',
    location: '2nd Floor, Purva Summit, Whitefield Rd, Kondapur, HITEC City, Hyderabad, Telangana 500084',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=5595206102535678352',
    images: [
      '/images/hyderabad/c9997df8c2183a.webp',
      '/images/hyderabad/93272237bd4ab4.webp',
      '/images/hyderabad/8de19a605a5245.webp',
      '/images/hyderabad/c94b8f02847f2a.webp'
    ]
  },
  {
    id: 32,
    name: 'CLOwork Newmark House',
    badge: 'Popular',
    rating: 4.3,
    area: 'Hitec City',
    location: 'First Floor & 403, New Mark House, 103, Hitech City Rd, opposite Medicover Hospital, Patrika Nagar, HITEC City, Hyderabad, Telangana 500081',
    price: '₹6,499',
    period: '/ month',
    priceFormatted: '₹6,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=8951285958445979023',
    images: [
      '/images/hyderabad/d6da87b8d9c21a.webp',
      '/images/hyderabad/b8230ecc62853a.webp',
      '/images/hyderabad/5f12d92de73688.webp',
      '/images/hyderabad/e14bcd2d3fd25c.webp'
    ]
  },
  // CHECK: only Incuspaze centre in Begumpet on Maps (name, area and 4.9 rating match), but the listing doesn't name Gumidelli Towers
  {
    id: 33,
    name: 'Incuspaze Gumidelli Towers',
    badge: 'Popular',
    rating: 4.9,
    area: 'Begumpet',
    location: 'Level 4(b), Old Airport Rd, Old Patigadda, Prakash Nagar, Begumpet, Hyderabad, Telangana 500016',
    price: '₹14,999',
    period: '/ month',
    priceFormatted: '₹14,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=2897866041066132776',
    images: [
      '/images/hyderabad/16884fcc1f43b0.webp',
      '/images/hyderabad/e4e9d87b8c4be0.webp',
      '/images/hyderabad/4baa3aec81cdbb.webp',
      '/images/hyderabad/82748a6d78d53f.webp'
    ]
  },
  {
    id: 34,
    name: 'iKeva Vaishnavi\'s Cynosure',
    badge: 'Popular',
    rating: 4.7,
    area: 'Gachibowli',
    location: 'Level 3, Vaishnavi\'s Cynosure, opp. RTTC, Telecom Nagar Extension, Gachibowli, Hyderabad, Telangana 500032',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=16932425769699324359',
    images: [
      '/images/hyderabad/cf504b04530e21.webp',
      '/images/hyderabad/5e08abf239be8d.webp',
      '/images/hyderabad/1b3fe12dc5bfbb.webp',
      '/images/hyderabad/90e23385c16140.webp'
    ]
  },
  {
    id: 35,
    name: 'Hatch Station',
    badge: 'Special Offer',
    rating: 4.2,
    area: 'Begumpet',
    location: 'Begumpet, Hyderabad',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=17.443479,78.387524',
    images: [
      '/images/hyderabad/29eca61c8c7a38.webp',
      '/images/hyderabad/5618278db8f4c8.webp',
      '/images/hyderabad/2fcb7ceceb7696.webp',
      '/images/hyderabad/387a371fa6d95e.webp'
    ]
  },
  {
    id: 36,
    name: 'Trinity Work Hub',
    badge: 'Popular',
    rating: 5.0,
    area: 'Kukatpally',
    location: 'Unit No. 114, Manjeera Trinity Corporate, Hitech Road, beside LuLu Mall, KPHB Phase 3, Kukatpally, Hyderabad, Telangana 500072',
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=9829743946648312453',
    images: [
      '/images/hyderabad/7bc3a1fcd783b3.webp',
      '/images/hyderabad/ea4aca0f70c504.webp',
      '/images/hyderabad/a3bb973b6ddb0c.webp',
      '/images/hyderabad/c7d3db765dbc8c.webp'
    ]
  },
  {
    id: 37,
    name: 'Sand Hill Hub',
    badge: 'Popular',
    rating: 4.5,
    area: 'Banjara Hills',
    location: 'B/1, 8-2-248, Journalist Colony, behind Maayas Furniture Store, VST Colony, Banjara Hills, Hyderabad, Telangana 500082',
    price: '₹8,999',
    period: '/ month',
    priceFormatted: '₹8,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=826437737810807225',
    images: [
      '/images/hyderabad/6c3fdabd4827ad.webp',
      '/images/hyderabad/6af70ad89e5b9d.webp',
      '/images/hyderabad/610cd1e08fc581.webp',
      '/images/hyderabad/2b594abeab8f5d.webp'
    ]
  },
  {
    id: 38,
    name: 'iKeva Sanali Info Park',
    badge: 'Popular',
    rating: 4.5,
    area: 'Banjara Hills',
    location: 'Level 1, Sanali Info Park, 8-2-120/113, Road No. 2, Park View Enclave, Banjara Hills, Hyderabad, Telangana 500034',
    price: '₹4,999',
    period: '/ month',
    priceFormatted: '₹4,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=3257261116652942845',
    images: [
      '/images/hyderabad/4f0631788869be.webp',
      '/images/hyderabad/b889eee8d652f6.webp',
      '/images/hyderabad/226293ad3f74c2.webp',
      '/images/hyderabad/a14e4f7b2d2bde.webp'
    ]
  },
    {
    id: 40,
    name: 'YashShree Space Studio',
    badge: 'Popular',
    rating: 5.0,
    area: 'Hitec City',
    location: 'Plot No. 11, Sector 3, HUDA Techno Enclave, HITEC City, Hyderabad, Telangana 500081',
    price: '₹8,499',
    period: '/ month',
    priceFormatted: '₹8,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=14276957513799516631',
    images: [
      '/images/hyderabad/3b64d6c1231bd6.webp',
      '/images/hyderabad/ac85281a2f7cb1.webp',
      '/images/hyderabad/4c6d43fa3fc633.webp',
      '/images/hyderabad/baf19ac586884c.webp'
    ]
  },
  {
    id: 41,
    name: 'CoKarma Liberty Plaza',
    badge: 'Popular',
    rating: 4.2,
    area: 'Banjara Hills',
    location: 'Banjara Hills, Hyderabad',
    price: '₹4,999',
    period: '/ month',
    priceFormatted: '₹4,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=17.406672,78.477713',
    images: [
      '/images/hyderabad/8c34718b3f43c6.webp',
      '/images/hyderabad/9a1c7952ec6b41.webp',
      '/images/hyderabad/ba0e5de8fc7745.webp',
      '/images/hyderabad/b0233fed244287.webp'
    ]
  },
  {
    id: 42,
    name: 'Rajapushpa Business Centre',
    badge: 'Popular',
    rating: 4.2,
    area: 'Kondapur',
    location: '4th Floor, Stoneridge Center, Survey No. 12p & 13p, opp. Google, Kondapur, Gachibowli, Hyderabad, Telangana 500084',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=17947100296554234844',
    images: [
      '/images/hyderabad/b8f8cf641dfe43.webp',
      '/images/hyderabad/b62972793b241a.webp',
      '/images/hyderabad/f56dc7781f5ec4.webp',
      '/images/hyderabad/d6f963ad275de7.webp'
    ]
  },
  {
    id: 43,
    name: 'P & S Kickstart',
    badge: 'Special Offer',
    rating: 4.9,
    area: 'Gachibowli',
    location: '5th Floor, Shanta Sriram Building, Sy No 126, PSR Prime Towers Rd, beside DLF Building, Indira Nagar, Gachibowli, Hyderabad, Telangana 500032',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=8971148982396539264',
    images: [
      '/images/hyderabad/1f93863c4e7c11.webp',
      '/images/hyderabad/a48a5900699a22.webp',
      '/images/hyderabad/67b5b6626fcc77.webp',
      '/images/hyderabad/1954835f1e2c32.webp'
    ]
  },
  {
    id: 44,
    name: 'Qhub',
    badge: 'Popular',
    rating: 4.3,
    area: 'Madhapur',
    location: 'Road No. 36 & 37, beside Madhapur Metro Station, CBI Colony, Jubilee Hills, Hyderabad, Telangana 500033',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=8672985955626634728',
    images: [
      '/images/hyderabad/4609427229da78.webp',
      '/images/hyderabad/ee570c6e877dff.webp',
      '/images/hyderabad/9c229b5344f0c8.webp',
      '/images/hyderabad/a530984b4be724.webp'
    ]
  },
  {
    id: 45,
    name: 'Coworking 24',
    badge: 'Popular',
    rating: 4.3,
    area: 'Jubilee Hills',
    location: 'Plot No. 1097, Road No. 36, near Peddamma Temple, CBI Colony, Jubilee Hills, Hyderabad, Telangana 500033',
    price: '₹5,499',
    period: '/ month',
    priceFormatted: '₹5,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=1643233057903159594',
    images: [
      '/images/hyderabad/d5482d5c24d4a5.webp',
      '/images/hyderabad/08ddd61a18dc45.webp',
      '/images/hyderabad/9f6dd6519130c0.webp',
      '/images/hyderabad/279c00488e03bd.webp'
    ]
  },
  {
    id: 46,
    name: 'Rent A Desk',
    badge: 'Popular',
    rating: 4.3,
    area: 'Hitec City',
    location: 'RAM SVR, Plot No 4/2, Sector 1, HUDA Techno Enclave, Hi-Tec City, Madhapur, Hyderabad, Telangana 500081',
    price: '₹8,499',
    period: '/ month',
    priceFormatted: '₹8,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=6326855249078680311',
    images: [
      '/images/hyderabad/bffd8d8e305277.webp',
      '/images/hyderabad/66d396edb2938a.webp',
      '/images/hyderabad/d8bc9bed2d1f29.webp',
      '/images/hyderabad/4b6d93385b56aa.webp'
    ]
  },
  {
    id: 47,
    name: 'Rent A Desk Mindspace',
    badge: 'Popular',
    rating: 4.3,
    area: 'Madhapur',
    location: 'Plot No. 37 & 38, Serenity Square, Vittal Rao Nagar, Madhapur, Hyderabad, Telangana 500081',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=9438919512733630701',
    images: [
      '/images/hyderabad/1190960998f447.webp',
      '/images/hyderabad/3b6d01a4a3fbbe.webp',
      '/images/hyderabad/ec756fd5d9cf28.webp',
      '/images/hyderabad/7bd37027abc977.webp'
    ]
  },
  {
    id: 48,
    name: 'Euro Space',
    badge: 'Popular',
    rating: 4.9,
    area: 'Gachibowli',
    location: 'Jyothi Imperial, Janardana Hills, P Janardhan Reddy Nagar, Gachibowli, Hyderabad, Telangana 500032',
    price: '₹6,499',
    period: '/ month',
    priceFormatted: '₹6,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=4119728592405867802',
    images: [
      '/images/hyderabad/5c519c3f77239b.webp',
      '/images/hyderabad/cc23a5416dd568.webp',
      '/images/hyderabad/6f468ad9a4389b.webp',
      '/images/hyderabad/e3b923ad29934e.webp'
    ]
  },
  {
    id: 49,
    name: 'Rent A Desk',
    badge: 'Popular',
    rating: 4.4,
    area: 'Jubilee Hills',
    location: '5th Floor, Babukhan Rasheed Plaza, Plot No. 682, Road No. 36, Aditya Enclave, Venkatagiri, Jubilee Hills, Hyderabad, Telangana 500033',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=16816495750301267716',
    images: [
      '/images/hyderabad/fbd005a5d247a0.webp',
      '/images/hyderabad/eb7d914f12bbcb.webp',
      '/images/hyderabad/d41b7b8eaa8731.webp',
      '/images/hyderabad/ae8362c00d40de.webp'
    ]
  },
  {
    id: 50,
    name: 'Alien Work Hub',
    badge: 'Popular',
    rating: 4.9,
    area: 'Kukatpally',
    location: 'Unit 406, 4th Floor, Manjeera Trinity Corporate, KPHB Phase 3, Kukatpally, Hyderabad, Telangana 500072',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=9896923479013034457',
    images: [
      '/images/hyderabad/6ba4002615adba.webp',
      '/images/hyderabad/9862403e52d567.webp',
      '/images/hyderabad/247140a4243832.webp',
      '/images/hyderabad/b29d00c40fce9d.webp'
    ]
  },
  {
    id: 51,
    name: 'One Day Coworking Labs',
    badge: 'Special Offer',
    rating: 4.9,
    area: 'Gachibowli',
    location: '5th Floor, DLF Cyber City, APHB Colony, Indira Nagar, Gachibowli, Hyderabad, Telangana 500032',
    price: '₹3,999',
    period: '/ month',
    priceFormatted: '₹3,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=4383142836699921608',
    images: [
      '/images/hyderabad/36001352c8a23f.webp',
      '/images/hyderabad/31bc9c0e5dcd2d.webp',
      '/images/hyderabad/63ed109f6fc2c5.webp',
      '/images/hyderabad/7cef9e0ec7f0a8.webp'
    ]
  },
  {
    id: 52,
    name: 'Inkube',
    badge: 'Popular',
    rating: 4.2,
    area: 'Gachibowli',
    location: '5th Floor, Oak Plaza, 1-61/SO/502 & 504, Khajaguda - Nanakramguda Rd, Chaitanya Enclave, Gachibowli, Hyderabad, Telangana 500104',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=15420223676637693458',
    images: [
      '/images/hyderabad/4e4a1e4720faed.webp',
      '/images/hyderabad/35a3ab63d475bd.webp',
      '/images/hyderabad/6225bfa5e4e5b0.webp',
      '/images/hyderabad/fe7d3655bc6666.webp'
    ]
  },
  {
    id: 53,
    name: 'DevX',
    badge: 'Popular',
    rating: 4.8,
    area: 'Hitec City',
    location: '4th Floor, Purva Summit, Kondapur, Whitefields, HITEC City, Hyderabad, Telangana 500081',
    price: '₹8,999',
    period: '/ month',
    priceFormatted: '₹8,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=15272950277111080949',
    images: [
      '/images/hyderabad/f74fd7328603b5.webp',
      '/images/hyderabad/13a4ffb6d77c90.webp',
      '/images/hyderabad/361096f1c52976.webp',
      '/images/hyderabad/c58a8633f76fdb.webp'
    ]
  },
  {
    id: 54,
    name: 'Autonetic Space',
    badge: 'Special Offer',
    rating: 4.5,
    area: 'Hitec City',
    location: 'Hitec City, Hyderabad',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=17.442361,78.374656',
    images: [
      '/images/hyderabad/e7a08d4fe94634.webp',
      '/images/hyderabad/a6cc80d21521b1.webp',
      '/images/hyderabad/bca79ff8df2d28.webp',
      '/images/hyderabad/207fbc06f3eca7.webp'
    ]
  },
  {
    id: 55,
    name: 'WellWork MPM Corporate House',
    badge: 'Popular',
    rating: 4.8,
    area: 'Gachibowli',
    location: '5th Floor, MPM Corporate House, Plot No. 44, Jayabheri Pine Valley, Gachibowli, Hyderabad, Telangana 500032',
    price: '₹11,999',
    period: '/ month',
    priceFormatted: '₹11,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=13292803086606433889',
    images: [
      '/images/hyderabad/08dd5d38d61ba5.webp',
      '/images/hyderabad/8598da2f978065.webp',
      '/images/hyderabad/bd0e6e181e1dca.webp',
      '/images/hyderabad/0d644a3226303f.webp'
    ]
  },
  {
    id: 56,
    name: 'Unispace',
    badge: 'Special Offer',
    rating: 4.2,
    area: 'Gachibowli',
    location: 'Gachibowli, Hyderabad',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=17.436831,78.367207',
    images: [
      '/images/hyderabad/24fe3f37e79a44.webp',
      '/images/hyderabad/d88a779d83ff71.webp',
      '/images/hyderabad/8d82feba0fe6cc.webp',
      '/images/hyderabad/40aa5cec8e5228.webp'
    ]
  },
  {
    id: 57,
    name: 'Work Wild',
    badge: 'Popular',
    rating: 5.0,
    area: 'Gachibowli',
    location: '6th Floor, Navayuga Vizva, Survey No. 4,5,6, 1/E, Rajiv Gandhi Nagar, Gachibowli, Hyderabad, Telangana 500032',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=5107968291087983663',
    images: [
      '/images/hyderabad/dc7db9b6b8b7e9.webp',
      '/images/hyderabad/4003877e2f06fc.webp',
      '/images/hyderabad/09b0f098389c6f.webp',
      '/images/hyderabad/9a0a3b8195b0c1.webp'
    ]
  },
  {
    id: 58,
    name: 'TEC Salarpuria Knowledge City',
    badge: 'Premium',
    rating: 4.6,
    area: 'Hitec City',
    location: 'Level 7-8, Octave Block, Salarpuria Sattva Knowledge City, Hitech City Rd, Rai Durg, Hyderabad, Telangana 500032',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=11726088352723803338',
    images: [
      '/images/hyderabad/761bc02dee873c.webp',
      '/images/hyderabad/3441d14a35970f.webp',
      '/images/hyderabad/aa6a6ce90871b3.webp',
      '/images/hyderabad/98978e5a5f9eec.webp'
    ]
  },
  // CHECK: Maps listing is an IT company office, not tagged as coworking; no badge/rating on your card
  {
    id: 59,
    name: 'Enlume Technologies Pvt.Ltd',
    badge: null,
    rating: null,
    area: 'Nagole',
    location: 'Plot No. 19 & 20, Road No. 1, Shivani Nagar Colony, Vijaya Gardens, Nagole, Hyderabad, Telangana 500068',
    price: '₹10,000',
    period: '/ year',
    priceFormatted: '₹10,000 / year',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=4370628572697052554',
    images: [
      '/images/hyderabad/8d06db5c87bc42.webp',
      '/images/hyderabad/cf9307b38f9bd9.webp',
      '/images/hyderabad/eeb8331e467bd8.webp',
      '/images/hyderabad/5e8a286ccdf38a.webp'
    ]
  },
  {
    id: 60,
    name: 'Lorven Smart spaces',
    badge: 'Popular',
    rating: 4.9,
    area: 'Gachibowli',
    location: '2nd Floor, Vaishnavi\'s Cynosure, Telecom Nagar Extension, Gachibowli, Hyderabad, Telangana 500032',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=10682465508281460252',
    images: [
      '/images/hyderabad/d1c33afa0975d6.webp',
      '/images/hyderabad/8e2da82bf2fe7c.webp',
      '/images/hyderabad/c9f29327a63eff.webp',
      '/images/hyderabad/ed50d3b6c998a3.webp'
    ]
  },
  {
    id: 61,
    name: 'The Hive',
    badge: 'Popular',
    rating: 4.2,
    area: 'Gachibowli',
    location: 'Corporate Capital, next to Sheraton Hyderabad Hotel, Financial District, Nanakramguda, Telangana 500032',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=14195552941024254275',
    images: [
      '/images/hyderabad/b634b086ef7b60.webp',
      '/images/hyderabad/8efd34c5ac7fa7.webp',
      '/images/hyderabad/4b76423d1b24c3.webp',
      '/images/hyderabad/e21be50e43da94.webp'
    ]
  },
  {
    id: 62,
    name: 'CoHive Workspace',
    badge: 'Popular',
    rating: 4.9,
    area: 'Shaikpet',
    location: '2nd Floor, E/10, Aparna Astute, 8-1-293, Old Mumbai Hwy, Shaikpet, Hyderabad, Telangana 500096',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=16991332781816669071',
    images: [
      '/images/hyderabad/e1eb791a115311.webp',
      '/images/hyderabad/3f022ccf217903.webp',
      '/images/hyderabad/a7ac5ad86897f6.webp',
      '/images/hyderabad/8aebfb9b69bf19.webp'
    ]
  },
  {
    id: 63,
    name: 'Matrix IT Hub',
    badge: 'Popular',
    rating: 4.4,
    area: 'Kukatpally',
    location: 'Shanthi Nilayam, MIG 648, near Temple Bus Stop, KPHB Phase 2, Kukatpally, Hyderabad, Telangana 500072',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=12344402414767440633',
    images: [
      '/images/hyderabad/565b5534c54f9c.webp',
      '/images/hyderabad/654c181940de24.webp',
      '/images/hyderabad/0e7833df034468.webp',
      '/images/hyderabad/e2a61253901736.webp'
    ]
  },
  {
    id: 64,
    name: 'Awfis Sarvotham',
    badge: 'Popular',
    rating: 4.3,
    area: 'Hitec City',
    location: 'Sarvotham, Plot No. 12, Deloitte Dr, Phase 2, HITEC City, Hyderabad, Telangana 500081',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=3873141257933285359',
    images: [
      '/images/hyderabad/edc0dd27b129f3.webp',
      '/images/hyderabad/70d6305f902398.webp',
      '/images/hyderabad/f699119a48dd56.webp',
      '/images/hyderabad/21ec74d35b2298.webp'
    ]
  },
  {
    id: 65,
    name: 'Nallas Spark',
    badge: 'Popular',
    rating: 4.8,
    area: 'Banjara Hills',
    location: '8-2-350/3 C/2, Devarkonda Basti Road, Road No. 3, Green Valley, Banjara Hills, Hyderabad, Telangana 500034',
    price: '₹4,999',
    period: '/ month',
    priceFormatted: '₹4,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=1644007677573665895',
    images: [
      '/images/hyderabad/d3613507cd23d9.webp',
      '/images/hyderabad/bffe808153213a.webp',
      '/images/hyderabad/88b8d48b06d9bb.webp',
      '/images/hyderabad/4533c7d85d827b.webp'
    ]
  },
  {
    id: 66,
    name: 'iSprout Sohini Tech Park',
    badge: 'Popular',
    rating: 4.6,
    area: 'Gachibowli',
    location: '8th & 9th Floor, Sohini Tech Park, Survey No. 142, Nanakramguda, Financial District, Hyderabad, Telangana 500032',
    price: '₹9,499',
    period: '/ month',
    priceFormatted: '₹9,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=446747466504548351',
    images: [
      '/images/hyderabad/870fdcc3cbbd24.webp',
      '/images/hyderabad/6b64e679e9eac2.webp',
      '/images/hyderabad/fd3bb982c3e4fd.webp',
      '/images/hyderabad/af843fa3e820d7.webp'
    ]
  },
  {
    id: 67,
    name: 'Awfis Prestige Skytech',
    badge: 'Popular',
    rating: 4.8,
    area: 'Financial District',
    location: '16th Floor, Prestige Skytech, Financial District, Nanakramguda, Hyderabad, Telangana 500032',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=3403082449006230353',
    images: [
      '/images/hyderabad/f465f908501d9c.webp',
      '/images/hyderabad/b69fb75c31cd09.webp',
      '/images/hyderabad/f5f28b63d3cb77.webp',
      '/images/hyderabad/0f8477afcf437f.webp'
    ]
  },
  {
    id: 68,
    name: 'Awfis Laxmi Cyber City',
    badge: 'Premium',
    rating: 4.8,
    area: 'Hitec City',
    location: '7th & 8th Floor, Block C, Laxmi Cyber City, Kondapur, Whitefields, HITEC City, Hyderabad, Telangana 500084',
    price: '₹8,499',
    period: '/ month',
    priceFormatted: '₹8,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=8101034979992877860',
    images: [
      '/images/hyderabad/fd75e342d091ab.webp',
      '/images/hyderabad/bb6418430f895e.webp',
      '/images/hyderabad/1581a87692ee4b.webp',
      '/images/hyderabad/7b9f87a1dddc36.webp'
    ]
  },
  {
    id: 69,
    name: 'Awfis NSL ICON',
    badge: 'Popular',
    rating: 4.4,
    area: 'Banjara Hills',
    location: 'NSL Icon, Road No. 12, Anand Banjara Colony, Banjara Hills, Hyderabad, Telangana 500028',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=18191068146545397652',
    images: [
      '/images/hyderabad/2870baebe35074.webp',
      '/images/hyderabad/7eeab99ba3f75b.webp',
      '/images/hyderabad/d6ea3471c509e2.webp',
      '/images/hyderabad/38c8ab3f1a263b.webp'
    ]
  },
  {
    id: 70,
    name: 'Awfis DSL Abacus IT Park',
    badge: 'Premium',
    rating: 4.9,
    area: 'Uppal',
    location: '7th Floor, DSL Abacus IT Park, Survey Colony, IDA Uppal, Hyderabad, Telangana 500039',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=17726194110001474505',
    images: [
      '/images/hyderabad/b201ded324df71.webp',
      '/images/hyderabad/d448bd0b2df634.webp',
      '/images/hyderabad/9c5556bd5ad09a.webp',
      '/images/hyderabad/331a07d65ec708.webp'
    ]
  },
  {
    id: 71,
    name: 'Awfis Rajapushpa Summit',
    badge: 'Popular',
    rating: 4.7,
    area: 'Gachibowli',
    location: '5th Floor, Rajapushpa Summit, ISB Rd, Financial District, Nanakramguda, Hyderabad, Telangana 500032',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=10774990012639854890',
    images: [
      '/images/hyderabad/4d71a6dcaf8b98.webp',
      '/images/hyderabad/5cf9b3ffc68dfa.webp',
      '/images/hyderabad/c2bba3941e8fd8.webp',
      '/images/hyderabad/d1a056e454af51.webp'
    ]
  },
  {
    id: 72,
    name: 'VCollab Spaces',
    badge: 'Popular',
    rating: 4.9,
    area: 'Madhapur',
    location: '502B, Jain Sadguru Images Capital Park, Capital Park Rd, VIP Hills, Madhapur, Hyderabad, Telangana 500081',
    price: '₹8,499',
    period: '/ month',
    priceFormatted: '₹8,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=9603387333758165177',
    images: [
      '/images/hyderabad/7dea37fcd43f71.webp',
      '/images/hyderabad/eddd7cb6bb857f.webp',
      '/images/hyderabad/260db6caf335ba.webp',
      '/images/hyderabad/6f842dbeda1aad.webp'
    ]
  },
  {
    id: 73,
    name: 'V Quartet',
    badge: 'Popular',
    rating: 5.0,
    area: 'Kukatpally',
    location: '703, 7th Floor, Manjeera Trinity Corporate, eSeva Ln, KPHB Phase 3, Kukatpally, Hyderabad, Telangana 500072',
    price: '₹4,999',
    period: '/ month',
    priceFormatted: '₹4,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=15077627226700183205',
    images: [
      '/images/hyderabad/f0a151c9eac6b4.webp',
      '/images/hyderabad/ed06655cf31386.webp',
      '/images/hyderabad/768da701fc319e.webp',
      '/images/hyderabad/afbdd465851edc.webp'
    ]
  },
  {
    id: 74,
    name: 'Wellwork Space',
    badge: 'Popular',
    rating: 4.5,
    area: 'Ameerpet',
    location: 'WellWork, Plot No. 8-3-323, X Roads, Ameerpet, Yella Reddy Guda, Hyderabad, Telangana 500073',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=12056890681026454876',
    images: [
      '/images/hyderabad/82ec1c4dac63b1.webp',
      '/images/hyderabad/14c7402c60bde9.webp',
      '/images/hyderabad/769afb80a2987d.webp',
      '/images/hyderabad/cc01e9fb2b4d63.webp'
    ]
  },
  {
    id: 75,
    name: 'Awfis N Heights',
    badge: 'Popular',
    rating: 4.3,
    area: 'Hitec City',
    location: 'Level 1, 4 and 6, N-Heights, Plot No. 38, Phase 2, HITEC City, Hyderabad, Telangana 500081',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=15113381347321784602',
    images: [
      '/images/hyderabad/6338a8e14ee621.webp',
      '/images/hyderabad/6c4d2ec86bc701.webp',
      '/images/hyderabad/16842e71c964c2.webp',
      '/images/hyderabad/1c38ce0c2f7869.webp'
    ]
  },
  {
    id: 76,
    name: 'Workwild Innovative',
    badge: 'Popular',
    rating: 4.5,
    area: 'Kondapur',
    location: '2nd Floor, Jyothi Pinnacle, Hitech City Rd, Kondapur, Laxmi Cyber City, Whitefields, Hyderabad, Telangana 500084',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=5716707303385059509',
    images: [
      '/images/hyderabad/c137c9ea0e24d8.webp',
      '/images/hyderabad/8e89482b18bf43.webp',
      '/images/hyderabad/d49a336c7ab4fa.webp',
      '/images/hyderabad/87f4c39e15e595.webp'
    ]
  },
  {
    id: 77,
    name: 'GROWORK Coworking',
    badge: 'Popular',
    rating: 4.3,
    area: 'Financial District',
    location: '4th Floor, ISB Rd, Financial District, Nanakramguda, Hyderabad, Telangana 500032',
    price: '₹8,499',
    period: '/ month',
    priceFormatted: '₹8,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=3747347229323647779',
    images: [
      '/images/hyderabad/9b2e74b9a73ed1.webp',
      '/images/hyderabad/6f133a28620ba3.webp',
      '/images/hyderabad/92a094ed00a204.webp',
      '/images/hyderabad/d69fcc93642c6c.webp'
    ]
  },
  {
    id: 78,
    name: 'Geek Space Business Centre',
    badge: 'Popular',
    rating: 4.0,
    area: 'Kukatpally',
    location: '12th Floor, Manjeera Trinity Corporate, eSeva Ln, JNTU - Hitech City Rd, KPHB Phase 3, Kukatpally, Hyderabad, Telangana 500072',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=13316634591917907032',
    images: [
      '/images/hyderabad/f95628b02f922d.webp',
      '/images/hyderabad/a1f5eabafd299f.webp',
      '/images/hyderabad/9a922050db987b.webp',
      '/images/hyderabad/ca6dab8005354d.webp'
    ]
  },
  // CHECK: matched the main Hive Space listing (name + 4.7 rating match), but Maps places it in Kondapur, not Hitec City
  {
    id: 79,
    name: 'Hive Space Business Centre',
    badge: 'Popular',
    rating: 4.7,
    area: 'Hitec City',
    location: 'G-Floor, Modern Profound Tech Park, Whitefield Rd, Kondapur, Whitefields, Hyderabad, Telangana 500084',
    price: '₹8,999',
    period: '/ month',
    priceFormatted: '₹8,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=4971099867963894381',
    images: [
      '/images/hyderabad/0f8e93f674a525.webp',
      '/images/hyderabad/9b7f04407c554c.webp',
      '/images/hyderabad/4beb7b83922c39.webp',
      '/images/hyderabad/afb5aeaf273657.webp'
    ]
  },
  {
    id: 80,
    name: 'EFC Offices Jayabheri Silicon Towers',
    badge: 'Popular',
    rating: 4.5,
    area: 'Kondapur',
    location: '5th Floor, DHFL VC, Jayabheri Silicon Towers, Hitech City Rd, Kondapur, Kothaguda, Hyderabad, Telangana 500084',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=17528677072460908812',
    images: [
      '/images/hyderabad/1d239be9c5d9bf.webp',
      '/images/hyderabad/97d63d815491c8.webp',
      '/images/hyderabad/0d7a5cf66ae247.webp',
      '/images/hyderabad/150747c903cb46.webp'
    ]
  },
  {
    id: 81,
    name: 'Trendz Durgam Cheruvu',
    badge: 'Popular',
    rating: 4.5,
    area: 'Madhapur',
    location: 'Madhapur, Hyderabad',
    price: '₹8,499',
    period: '/ month',
    priceFormatted: '₹8,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=17.442938,78.388186',
    images: [
      '/images/hyderabad/34e68aba91aeb6.webp',
      '/images/hyderabad/213b284cf19a67.webp',
      '/images/hyderabad/fe198b9b210a0f.webp',
      '/images/hyderabad/7d18e7da2be980.webp'
    ]
  },
  {
    id: 82,
    name: 'Elite Work Hub',
    badge: 'Popular',
    rating: 5.0,
    area: 'Banjara Hills',
    location: 'Level 1, am@10, MB Towers, Road No. 10, Avenue 4, Banjara Hills, Hyderabad, Telangana 500034',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=440019104161154706',
    images: [
      '/images/hyderabad/5c5c0a81e18feb.webp',
      '/images/hyderabad/2b7dfda5c36a9c.webp',
      '/images/hyderabad/3b2ffb8d31b662.webp',
      '/images/hyderabad/35127002a39884.webp'
    ]
  },
  {
    id: 83,
    name: 'Redbrick Offices',
    badge: 'Popular',
    rating: 4.1,
    area: 'Financial District',
    location: 'ICAI Centre of Excellence, 10 & 11, Road No. 2, Financial District, Nanakramguda, Telangana 500032',
    price: '₹14,999',
    period: '/ month',
    priceFormatted: '₹14,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=11857473561098162302',
    images: [
      '/images/hyderabad/5322e8e44d97be.webp',
      '/images/hyderabad/228b80959e090a.webp',
      '/images/hyderabad/210c081706301d.webp',
      '/images/hyderabad/9c1bf4ab7b476c.webp'
    ]
  },
  {
    id: 84,
    name: 'Hive Space 2.0',
    badge: 'Popular',
    rating: 4.5,
    area: 'Hitec City',
    location: 'Ramalayam Rd, Kondapur, Laxmi Cyber City, Whitefields, HITEC City, Hyderabad, Telangana 500084',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=7439448667164796219',
    images: [
      '/images/hyderabad/377f7d780b07af.webp',
      '/images/hyderabad/83d4fdaf7dea43.webp',
      '/images/hyderabad/8ccb90c81dbe16.webp',
      '/images/hyderabad/4dfec8e164df84.webp'
    ]
  },
  {
    id: 85,
    name: 'Regus Phoenix Tech Tower',
    badge: 'Popular',
    rating: 4.0,
    area: 'Uppal',
    location: '3rd Floor, Phoenix Towers, Genpact Rd, Uppal, Hyderabad, Telangana 500039',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=12524914044068216428',
    images: [
      '/images/hyderabad/aa8768850b14a0.webp',
      '/images/hyderabad/1455af0d457e32.webp',
      '/images/hyderabad/91afbcae6a03b8.webp',
      '/images/hyderabad/f745e6577944f0.webp'
    ]
  },
  {
    id: 86,
    name: 'Regus Manjeera Trinity',
    badge: 'Popular',
    rating: 3.9,
    area: 'Kukatpally',
    location: 'Unit No. 810-811, Manjeera Trinity Corporate, Survey No. 1050, JNTU Rd, KPHB Phase 3, Kukatpally, Hyderabad, Telangana 500072',
    price: '₹11,499',
    period: '/ month',
    priceFormatted: '₹11,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=3354306477961076309',
    images: [
      '/images/hyderabad/638a3a8b054d0d.webp',
      '/images/hyderabad/f8d9632b0aa9d5.webp',
      '/images/hyderabad/29f5c402a813f3.webp',
      '/images/hyderabad/ffbf378c2f1486.webp'
    ]
  },
  {
    id: 87,
    name: 'Redbrick Offices Salarpuria',
    badge: 'Popular',
    rating: 4.7,
    area: 'Hitec City',
    location: 'Level 1, Parcel 4, Octave Block, Salarpuria Sattva Knowledge City, Rai Durg, Hyderabad, Telangana 500032',
    price: '₹14,999',
    period: '/ month',
    priceFormatted: '₹14,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=1076700495648742977',
    images: [
      '/images/hyderabad/995c4d0c91986e.webp',
      '/images/hyderabad/8a1252c1dadb6d.webp',
      '/images/hyderabad/c65ea060884759.webp',
      '/images/hyderabad/e00b4854419f37.webp'
    ]
  },
  {
    id: 88,
    name: 'Regus MyScape Weave',
    badge: 'Popular',
    rating: 3.7,
    area: 'Financial District',
    location: 'Road No. 1, behind Continental Hospitals, Financial District, Nanakramguda, Hyderabad, Telangana 500032',
    price: '₹59,999',
    period: '/ month',
    priceFormatted: '₹59,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=14221952262106500160',
    images: [
      '/images/hyderabad/8bd2dc8fea75ae.webp',
      '/images/hyderabad/3bef1f4c64c088.webp',
      '/images/hyderabad/ea1ff9a23b4f03.webp',
      '/images/hyderabad/58af979e87869c.webp'
    ]
  },
  {
    id: 89,
    name: 'Regus Gumidelli Towers',
    badge: 'Popular',
    rating: 3.9,
    area: 'Begumpet',
    location: 'Level 4, Gumidelli Towers 1, Old Airport Rd, Old Patigadda, Prakash Nagar, Begumpet, Hyderabad, Telangana 500016',
    price: '₹16,499',
    period: '/ month',
    priceFormatted: '₹16,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=16472219549808720826',
    images: [
      '/images/hyderabad/33bb9261702578.webp',
      '/images/hyderabad/128ccaf3eae1bf.webp',
      '/images/hyderabad/535f90c1128bc1.webp',
      '/images/hyderabad/921190d032ef5d.webp'
    ]
  },
  {
    id: 90,
    name: 'Regus Acendia Arc',
    badge: 'Premium',
    rating: 4.0,
    area: 'Jubilee Hills',
    location: 'Jubilee Hills, Hyderabad',
    price: '₹59,999',
    period: '/ month',
    priceFormatted: '₹59,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=17.456975,78.370469',
    images: [
      '/images/hyderabad/4ef1d181b01c84.webp',
      '/images/hyderabad/add23335977848.webp',
      '/images/hyderabad/73c9090d3f71f6.webp',
      '/images/hyderabad/b435f4c3197ca7.webp'
    ]
  },
  {
    id: 91,
    name: 'Regus',
    badge: 'Special Offer',
    rating: 3.5,
    area: 'Madhapur',
    location: 'Madhapur, Hyderabad',
    price: '₹59,999',
    period: '/ month',
    priceFormatted: '₹59,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=17.472301,78.410995',
    images: [
      '/images/hyderabad/a088ae29472c3f.webp',
      '/images/hyderabad/7483a94244e300.webp',
      '/images/hyderabad/e70221c2cb4a6f.webp',
      '/images/hyderabad/1b8086e87170c3.webp'
    ]
  },
  {
    id: 92,
    name: 'Spacion Business Centre',
    badge: 'Popular',
    rating: 4.1,
    area: 'Hitec City',
    location: 'Level 1, Spacion Towers, next to The Westin Hotel Road, Vittal Rao Nagar, HITEC City, Hyderabad, Telangana 500081',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=10015576475245174027',
    images: [
      '/images/hyderabad/1a3972ee1eb85d.webp',
      '/images/hyderabad/935fb452c1e5ee.webp',
      '/images/hyderabad/b05c8f4f4d35cf.webp',
      '/images/hyderabad/c22006bc67b7f0.webp'
    ]
  },
  {
    id: 93,
    name: 'Mahaveer Gateway',
    badge: null,
    rating: null,
    area: 'Financial District',
    location: '12th Floor, Mahaveer Gateway, Madhava Reddy Colony, Gachibowli, Hyderabad, Telangana 500032',
    price: '₹9,499',
    period: '/ month',
    priceFormatted: '₹9,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=4041326348622145142',
    images: [
      '/images/hyderabad/802cd4809b913d.webp',
      '/images/hyderabad/d387cd8a82845d.webp',
      '/images/hyderabad/f54d3e33b7f18c.webp',
      '/images/hyderabad/2c23df478fd321.webp'
    ]
  },
  // CHECK: matched via the Vijaya Krishna Towers building in your card photo; Maps calls it the Nanakramguda branch (a separate Gachibowli branch at SNP Towers also exists)
  {
    id: 94,
    name: 'NANOSPACE',
    badge: null,
    rating: null,
    area: 'Gachibowli',
    location: 'Vijaya Krishna Towers, Madhava Reddy Colony, Gachibowli, Hyderabad, Telangana 500032',
    price: '₹10,499',
    period: '/ month',
    priceFormatted: '₹10,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=16653314141068326098',
    images: [
      '/images/hyderabad/98f2b867d55c3a.webp',
      '/images/hyderabad/c5190a54de28be.webp',
      '/images/hyderabad/91164937f81ceb.webp',
      '/images/hyderabad/b39d11ec80bf89.webp'
    ]
  },
  {
    id: 95,
    name: 'Mozaik',
    badge: 'Premium',
    rating: 4.8,
    area: 'Banjara Hills',
    location: 'Banjara Hills, Hyderabad',
    price: '₹8,500',
    period: '/ month',
    priceFormatted: '₹8,500 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=17.416938,78.438721',
    images: [
      '/images/hyderabad/29f17f0adfcc59.webp',
      '/images/hyderabad/5b2011766b15c7.webp',
      '/images/hyderabad/626afae656db75.webp',
      '/images/hyderabad/6cdaadd5cee74c.webp'
    ]
  },
  {
    id: 96,
    name: 'Fartech Solutions',
    badge: 'Special Offer',
    rating: 4.8,
    area: 'Punjagutta',
    location: 'Punjagutta, Hyderabad',
    price: '₹3,999',
    period: '/ Month',
    priceFormatted: '₹3,999 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=17.415768,78.455622',
    images: [
      '/images/hyderabad/aa91636294b302.webp',
      '/images/hyderabad/1885d2131c9444.webp',
      '/images/hyderabad/b7932defd12a9d.webp',
      '/images/hyderabad/703ecf31449a2d.webp'
    ]
  },
  {
    id: 98,
    name: 'D\'Desks Coworking Space',
    badge: 'Popular',
    rating: 4.9,
    area: 'Banjara Hills',
    location: '2nd Floor, Hiline Complex, 205, Road No. 12, Sai Enclave, Banjara Hills, Hyderabad, Telangana 500028',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=5070646769085642220',
    images: [
      '/images/hyderabad/7f3862c1501ee2.webp',
      '/images/hyderabad/6b4bd0bc7c1cc3.webp',
      '/images/hyderabad/6218aed33dbf8d.webp',
      '/images/hyderabad/de435babf9cf3d.webp'
    ]
  },
  {
    id: 99,
    name: 'Cabins 24/7 Coworking Space',
    badge: 'Special Offer',
    rating: 5.0,
    area: 'Kondapur',
    location: 'H. No. 5/497, near Hitec City, Kondapur, Izzathnagar, Hyderabad, Telangana 500084',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=18052466833206104584',
    images: [
      '/images/hyderabad/eecb5bbfdc490e.webp',
      '/images/hyderabad/fe4fdfed241c4c.webp',
      '/images/hyderabad/0f2c2a86e98d75.webp',
      '/images/hyderabad/715f4f50437dc6.webp'
    ]
  },
  {
    id: 100,
    name: 'Deskins',
    badge: 'Popular',
    rating: 4.2,
    area: 'Manikonda',
    location: 'Unit No. 201, MS Bright Plaza, Plot No. 22, Manikonda, Shirdi Sai Nagar, Hyderabad, Telangana 500089',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=135231438643396605',
    images: [
      '/images/hyderabad/082d59a597e0c1.webp',
      '/images/hyderabad/221739e22c7da3.webp',
      '/images/hyderabad/2589db176d6276.webp',
      '/images/hyderabad/93318112754e2d.webp'
    ]
  },
  {
    id: 101,
    name: 'AltF Coworking',
    badge: 'Premium',
    rating: null,
    area: 'Begumpet',
    location: '1-10-176, Begumpet Rd, opp. Hyderabad Public School, Mayur Marg, Begumpet, Hyderabad, Telangana 500016',
    price: '₹11,499',
    period: '/ month',
    priceFormatted: '₹11,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=12972904773020985214',
    images: [
      '/images/hyderabad/fde72ee08d50af.webp',
      '/images/hyderabad/74d58a0f7ff75d.webp',
      '/images/hyderabad/37b51c6ef89db4.webp',
      '/images/hyderabad/52d73d541f168f.webp'
    ]
  },
  {
    id: 102,
    name: 'Cokarma',
    badge: 'Premium',
    rating: 4.7,
    area: 'Jubilee Hills',
    location: '3rd Floor, Alcazar Mall, Plot No. 498, Road No. 36, Venkatagiri, Jubilee Hills, Hyderabad, Telangana 500033',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=9399848080319697880',
    images: [
      '/images/hyderabad/2be2014fcbc511.webp',
      '/images/hyderabad/2b448189321312.webp',
      '/images/hyderabad/d9555200e4e836.webp',
      '/images/hyderabad/5315130d1d7619.webp'
    ]
  },
  {
    id: 103,
    name: 'Padhukas',
    badge: 'Popular',
    rating: 4.6,
    area: 'Banjara Hills',
    location: '2nd Floor, Reliance Humsafar Building, Road No. 11, Mithila Nagar, Banjara Hills, Hyderabad, Telangana 500034',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=14916063250537021204',
    images: [
      '/images/hyderabad/757f847e244aa3.webp',
      '/images/hyderabad/8ebced5f90296d.webp',
      '/images/hyderabad/3ab563e9533872.webp',
      '/images/hyderabad/1bad2587845e77.webp'
    ]
  },
  {
    id: 104,
    name: 'Trilax',
    badge: 'Special Offer',
    rating: 4.6,
    area: 'Madhapur',
    location: 'Madhapur, Hyderabad',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=17.465983,78.372146',
    images: [
      '/images/hyderabad/8bdf8e442987c5.webp',
      '/images/hyderabad/32836e783d31a6.webp',
      '/images/hyderabad/d2a33541d138ba.webp',
      '/images/hyderabad/e66635894dd21a.webp'
    ]
  },
  {
    id: 105,
    name: 'PARTIME CO-WORK',
    badge: 'Special Offer',
    rating: null,
    area: 'Gachibowli',
    location: 'Gachibowli, Hyderabad',
    price: '₹7,499',
    period: '/ month',
    priceFormatted: '₹7,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=17.439968,78.352736',
    images: [
      '/images/hyderabad/3f0392783ae1f3.webp',
      '/images/hyderabad/86631a9c2a4edd.webp',
      '/images/hyderabad/874cd47cacd393.webp',
      '/images/hyderabad/1a1536d1931793.webp'
    ]
  },
  {
    id: 106,
    name: 'Innov8 Sri Harsha Icon',
    badge: null,
    rating: null,
    area: 'Financial District',
    location: 'Sri Harsha Icon, Service Rd, Financial District, Nanakramguda, Hyderabad, Telangana 500032',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=17458006881639416080',
    images: [
      '/images/hyderabad/f5f6d4cc87f20c.webp',
      '/images/hyderabad/d0dffee9085129.webp',
      '/images/hyderabad/5ba80e7aabd927.webp',
      '/images/hyderabad/5f089f7100889f.webp'
    ]
  },
  {
    id: 107,
    name: 'InfySpaces',
    badge: null,
    rating: null,
    area: 'Kukatpally',
    location: '501, 5th Floor, Manjeera Trinity Corporate, beside Lulu Mall, KPHB Phase 3, Kukatpally, Hyderabad, Telangana 500072',
    price: '₹599',
    period: '/ hour',
    priceFormatted: '₹599 / hour',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=14002340093520977404',
    images: [
      '/images/hyderabad/3edb5ac519de5c.webp',
      '/images/hyderabad/635cd361b8e4e8.webp',
      '/images/hyderabad/7c99fd6ea13c93.webp',
      '/images/hyderabad/385694cc359f6f.webp'
    ]
  },
  // Kondapur branch — separate listing from the Gachibowli branch (id 51)
  {
    id: 108,
    name: 'One Day Coworking Labs',
    badge: 'Premium',
    rating: 4.7,
    area: 'Kondapur',
    location: '3rd Floor, Pranava Business Park, beside Harsha Toyota, Kothaguda, Kondapur, Hyderabad, Telangana 500084',
    price: '₹6,499',
    period: '/ month',
    priceFormatted: '₹6,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=18143796176827652229',
    images: [
      '/images/hyderabad/35add851ca43e6.webp',
      '/images/hyderabad/a117535deb32b9.webp',
      '/images/hyderabad/a418cc7a5e7075.webp',
      '/images/hyderabad/21a812581ac862.webp'
    ]
  },
  {
    id: 109,
    name: 'Offix',
    badge: 'Popular',
    rating: 5.0,
    area: 'Madhapur',
    location: '12th Floor, H-Tower, Commerzone Rd, Rai Durg, Madhapur, Hyderabad, Telangana 500032',
    price: '₹18,999',
    period: '/ month',
    priceFormatted: '₹18,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=11177242034783620874',
    images: [
      '/images/hyderabad/2bd8b578612cef.webp',
      '/images/hyderabad/bb7b71bf941ae7.webp',
      '/images/hyderabad/6865d510990200.webp',
      '/images/hyderabad/a8ed2b8987bd08.webp'
    ]
  },
  // NOT_VERIFIED: three Quickstart branches in Gachibowli (Eclipse 4.9 / Orion 4.8 / Nebula 4.8); none shows 4.7 — can't tell which
   {
    id: 110,
    name: 'Quickstart Co-Working Space',
    badge: 'Premium',
    rating: 4.7,
    area: 'Gachibowli',
    location: '8th Floor, Vaishnavi\'s Cynosure, 2-48/5/6, Gachibowli Rd, opp. RTTC, Telecom Nagar, Gachibowli, Hyderabad, Telangana 500032',
    price: '₹8,899',
    period: '/ month',
    priceFormatted: '₹8,899 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=13253402970017859293',
    images: [
      '/images/hyderabad/cb84f6eba6688a.webp',
      '/images/hyderabad/632770fad84f50.webp',
      '/images/hyderabad/ad56f6a5817d20.webp',
      '/images/hyderabad/778124b3e309a6.webp'
    ]
  },
  {
    id: 111,
    name: 'AltF',
    badge: 'Premium',
    rating: 4.8,
    area: 'Financial District',
    location: '9th Floor, Kapil Kavuri Hub, Survey 37, Financial District, Nanakramguda, Telangana 500032',
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=14575195168724923341',
    images: [
      '/images/hyderabad/6a2dc59c7faf30.webp',
      '/images/hyderabad/58077336c41dbe.webp',
      '/images/hyderabad/ed998d6734473c.webp',
      '/images/hyderabad/388e2ad338b007.webp'
    ]
  }
];


export const SPACES_PER_PAGE = 32;

export const paginationData = {
  totalPages: Math.ceil(hyderabadSpaces.length / SPACES_PER_PAGE),
  initialPage: 1
};

export const allHyderabadOfficeCards = hyderabadSpaces;

export const getHyderabadOfficeCardById = (id) => findOfficeBySlug(allHyderabadOfficeCards, id, "hyderabad");
export const getHyderabadOfficeSlug = (space) => officePath(allHyderabadOfficeCards, space, "hyderabad");

export const hyderabadAreas = hyderabadNeighborhoods;
export const areas = hyderabadNeighborhoods;
export const spaces = hyderabadSpaces;
export default { areas: hyderabadNeighborhoods, spaces: hyderabadSpaces };
