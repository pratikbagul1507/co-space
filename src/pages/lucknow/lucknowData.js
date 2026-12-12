import { findOfficeBySlug, officePath } from "../../common/slug.js";
// Data store for Lucknow
export const lucknowAreas = [
  "All",
  "Gomti Nagar",
  "Hazratganj",
  "Aliganj",
  "Indira Nagar",
  "Vibhuti Khand",
  "Mahanagar"
];

export const lucknowSpaces = [
  // Lucknow coworking spaces — updated 2026-10-30
// googleMapsUrl = listing CID (or Cofynd's coordinates pin where there is no Maps listing).
// images = first 4 photos from each space's Cofynd listing (img.cofynd.com). The Google Maps thumbnails used before were tiny
// (w203) and blocked/throttled by Google when loaded in the browser, so they showed as broken images.
  {
    id: 1,
    name: 'Incuspaze - Experio',
    badge: null,
    rating: null,
    area: 'Lucknow',
    location: 'Experio 2nd Floor, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=12421532574842286685',
    images: [
      '/images/lucknow/eee87cc19f716a.webp',
      '/images/lucknow/a41e55c982241f.webp',
      '/images/lucknow/afa7b6238b6924.webp',
      '/images/lucknow/b1a4a55623fc41.webp'
    ]
  },
  // Maps listing: 'Incuspaze - Rohtas Summit'
  {
    id: 2,
    name: 'Incuspaze Summit',
    badge: 'Premium',
    rating: 4.6,
    area: 'Gomti Nagar',
    location: '11th Floor, Rohtas Summit, NH 27, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=13992632530940576967',
    images: [
      '/images/lucknow/b09df57a5cf283.webp',
      '/images/lucknow/88769a50aa60ed.webp',
      '/images/lucknow/6cbe91bba4e64f.webp',
      '/images/lucknow/8a5b06bcbdfab0.webp'
    ]
  },
  {
    id: 3,
    name: 'Smart Work Offices',
    badge: 'Popular',
    rating: 4.0,
    area: 'Sector 5E',
    location: 'Sector 5E, Lucknow',
    price: '₹2,999',
    period: '/ month',
    priceFormatted: '₹2,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=26.780245,80.948008',
    images: [
      '/images/lucknow/cd5e0e11baa8b4.webp',
      '/images/lucknow/068da3a382e71b.webp',
      '/images/lucknow/c02d90fefab98c.webp',
      '/images/lucknow/967fa669d1bcd1.webp'
    ]
  },
  {
    id: 4,
    name: 'Millennial Worx',
    badge: null,
    rating: null,
    area: 'Gopal Nagar',
    location: '38/26 KHA, Meera Bai Marg, opp. Gauri Apartment, near Dainik Jagran Circle, Civil Lines, Lucknow, Uttar Pradesh 226001',
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=16896229098215972244',
    images: [
      '/images/lucknow/f377295177addd.webp',
      '/images/lucknow/0a4ca7d7c63156.webp',
      '/images/lucknow/4ccb769c8098b9.webp',
      '/images/lucknow/7de850b31cc91b.webp'
    ]
  },
  // CHECK: Incuspaze's only Summit Building listing is 'Incuspaze - Rohtas Summit' — same Maps listing and photos as id 2 (possible duplicate card)
  {
    id: 5,
    name: 'Incuspaze',
    badge: null,
    rating: null,
    area: 'Gomti Nagar',
    location: '11th Floor, Rohtas Summit, NH 27, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹7,500',
    period: '/ month',
    priceFormatted: '₹7,500 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=13992632530940576967',
    images: [
      '/images/lucknow/945cd133805840.webp',
      '/images/lucknow/82ebd76ff7f85b.webp',
      '/images/lucknow/f8827d687722c5.webp',
      '/images/lucknow/e1d5a22dc5b20b.webp'
    ]
  },
  {
    id: 6,
    name: 'Cubispace',
    badge: 'Popular',
    rating: 4.5,
    area: 'Gomti Nagar',
    location: 'Gomti Nagar, Lucknow',
    price: '₹3,499',
    period: '/ month',
    priceFormatted: '₹3,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=26.911650,80.944694',
    images: [
      '/images/lucknow/733d92583d91b0.webp',
      '/images/lucknow/2fce75b6d5c3ba.webp',
      '/images/lucknow/3797904919307d.webp',
      '/images/lucknow/8928d832b2a4d6.webp'
    ]
  },
  // CHECK: Maps listing 'Knovatik Coworking Space' shows 4.1 vs card 5.0 (card rating kept)
  {
    id: 7,
    name: 'Knovatik',
    badge: 'Popular',
    rating: 5.0,
    area: 'Gomti Nagar',
    location: 'Unit No. 410C & 411B/D, 4th Floor, Levana Cyber Heights, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=10770233861675185758',
    images: [
      '/images/lucknow/b9b474704ddff5.webp',
      '/images/lucknow/0845a49367da97.webp',
      '/images/lucknow/d22a612ddab385.webp',
      '/images/lucknow/ee06b5de055154.webp'
    ]
  },
  {
    id: 8,
    name: 'Qospace',
    badge: 'Popular',
    rating: 3.3,
    area: 'Butler Colony',
    location: 'Butler Colony, Lucknow',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=26.853280,80.956511',
    images: [
      '/images/lucknow/f621736c66858b.webp',
      '/images/lucknow/618eb37cd32300.webp',
      '/images/lucknow/33385075731850.webp',
      '/images/lucknow/79b2497a67bc89.webp'
    ]
  },
  {
    id: 9,
    name: 'Ecork Coworking',
    badge: 'Popular',
    rating: 4.9,
    area: 'Indira Nagar',
    location: 'Indira Nagar Rd, B Block, Indira Nagar, Lucknow, Uttar Pradesh 226016',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=12926445779279199484',
    images: [
      '/images/lucknow/8be985079712fd.webp',
      '/images/lucknow/c2ab0ae6fc4f5d.webp',
      '/images/lucknow/ec53fb67c5b72e.webp',
      '/images/lucknow/3f2e61ee6ed425.webp'
    ]
  },
  // CHECK: price/period kept exactly as card shows ('₹∞ /') — looks like a missing price on your site
  {
    id: 10,
    name: 'MyBranch',
    badge: 'Popular',
    rating: 5.0,
    area: 'Hazratganj',
    location: 'Office No. 6, Ground Floor, Saran Chambers-1, 5 Park Rd, Hazratganj, Lucknow, Uttar Pradesh 226001',
    price: '₹∞',
    period: '/',
    priceFormatted: '₹∞ /',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=2524525224176723102',
    images: [
      '/images/lucknow/b376222ecd085f.webp',
      '/images/lucknow/4a4f477b0a8dc0.webp',
      '/images/lucknow/46c53c2f992987.webp',
      '/images/lucknow/4e6520a9fb0cd1.webp'
    ]
  },
  {
    id: 11,
    name: 'Awfis Fun Republic',
    badge: 'Premium',
    rating: 4.8,
    area: 'Gomti Nagar',
    location: '5th Floor, Fun Republic Mall, Lohia Path, Nehru Enclave, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹8,999',
    period: '/ month',
    priceFormatted: '₹8,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=12800037632051235809',
    images: [
      '/images/lucknow/6aa52ce1bf07a1.webp',
      '/images/lucknow/2c1879be739455.webp',
      '/images/lucknow/9a31fa98f9e0d8.webp',
      '/images/lucknow/5dce515bafab4b.webp'
    ]
  },
  {
    id: 12,
    name: 'Regus Levana Cyber Heights',
    badge: 'Premium',
    rating: 4.6,
    area: 'Gomti Nagar',
    location: '10th Floor, Levana Cyber Heights, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹11,999',
    period: '/ month',
    priceFormatted: '₹11,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=16659749582013621256',
    images: [
      '/images/lucknow/6d67cd5d35a2de.webp',
      '/images/lucknow/eb680961f7c109.webp',
      '/images/lucknow/c0dfb692abf955.webp',
      '/images/lucknow/9c4ff9cddbf204.webp'
    ]
  },
  {
    id: 13,
    name: 'Incuspaze - Shalimar Iridium',
    badge: null,
    rating: null,
    area: 'Gomti Nagar',
    location: 'Mandi Parishad Rd, opp. Indira Gandhi Pratishthan, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹7,000',
    period: '/ month',
    priceFormatted: '₹7,000 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=15425458077152932991',
    images: [
      '/images/lucknow/f6a987deeeb196.webp',
      '/images/lucknow/635854507bd375.webp',
      '/images/lucknow/f4f2a4b545fd23.webp',
      '/images/lucknow/4dc471eba364b6.webp'
    ]
  },
  {
    id: 14,
    name: 'Incuspaze Eldeco',
    badge: 'Premium',
    rating: 5.0,
    area: 'Gomti Nagar',
    location: '5th Floor, Eldeco Corporate Chambers 2, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=6104388721701487576',
    images: [
      '/images/lucknow/39211a3cecc0e4.webp',
      '/images/lucknow/93a1262e6e6021.webp',
      '/images/lucknow/c283557aba434c.webp',
      '/images/lucknow/df9d2f3b0cd2e7.webp'
    ]
  },
  {
    id: 15,
    name: 'Vision Spaces',
    badge: 'Popular',
    rating: 5.0,
    area: 'Gomti Nagar',
    location: '4th Floor, BBD Viraj Tower, Amar Shaheed Path, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=7095761864028767937',
    images: [
      '/images/lucknow/da1a76ae3a60b4.webp',
      '/images/lucknow/10837aa9794384.webp',
      '/images/lucknow/860736db0dd71f.webp',
      '/images/lucknow/b2ec7025ee19a4.webp'
    ]
  },
  {
    id: 16,
    name: 'Incuspaze BBD Viraj Tower',
    badge: 'Premium',
    rating: 4.8,
    area: 'Gomti Nagar',
    location: '8th Floor, BBD Viraj Tower, Amar Shaheed Path, Vikrant Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹4,999',
    period: '/ month',
    priceFormatted: '₹4,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=16239298187310230355',
    images: [
      '/images/lucknow/80ed5983d26111.webp',
      '/images/lucknow/c69f9468d873b5.webp',
      '/images/lucknow/f774bb99af8960.webp',
      '/images/lucknow/b34a95b5b8e805.webp'
    ]
  },
  {
    id: 17,
    name: 'WorkMire',
    badge: 'Popular',
    rating: 4.8,
    area: 'Gomti Nagar',
    location: 'Unit No. 325, Experio, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=12603718058566775542',
    images: [
      '/images/lucknow/2c3ac8e6abb7e8.webp',
      '/images/lucknow/ed942dc4cc3d67.webp',
      '/images/lucknow/4fbe30ebd2cd04.webp',
      '/images/lucknow/be35ef9f8d584b.webp'
    ]
  },
  // CHECK: Maps listing isn't categorised as coworking and has no photos (Street View only); images are from Cofynd
  {
    id: 18,
    name: 'RSA Shine & Associates',
    badge: null,
    rating: null,
    area: 'Indira Nagar',
    location: 'D-1312, Sector 19, Indira Nagar, Lucknow, Uttar Pradesh 226016',
    price: '₹8,000',
    period: '/ month',
    priceFormatted: '₹8,000 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=7093311503537046284',
    images: [
      '/images/lucknow/77a89beb541b66.webp',
      '/images/lucknow/35b0a160cd3317.webp',
      '/images/lucknow/8bc29bf82cd4a0.webp',
      '/images/lucknow/5db57ce952b15e.webp'
    ]
  },
  {
    id: 19,
    name: 'City Bazaar Media Pvt Ltd.',
    badge: null,
    rating: null,
    area: 'Gomti Nagar',
    location: 'Gomti Nagar, Lucknow',
    price: '₹5,000',
    period: '/ month',
    priceFormatted: '₹5,000 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=26.922111,80.965084',
    images: [
      '/images/lucknow/6b5e15216e23bf.webp',
      '/images/lucknow/9738bacf776af2.webp',
      '/images/lucknow/7ba74aa50b2cd9.webp',
      '/images/lucknow/69229da8389805.webp'
    ]
  },
  {
    id: 20,
    name: 'IPM',
    badge: null,
    rating: null,
    area: 'Gomti Nagar',
    location: 'Gomti Nagar, Lucknow',
    price: '₹80,000',
    period: '/ month',
    priceFormatted: '₹80,000 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://www.google.com/maps?q=26.851329,80.983564',
    images: [
      '/images/lucknow/eff6d2ee9ef9da.webp',
      '/images/lucknow/81b85b02fd1ae4.webp',
      '/images/lucknow/d79b421604f278.webp',
      '/images/lucknow/f43749b57e5683.webp'
    ]
  },
  // CHECK: Maps listing 'Neohub - Levana - Co-Working Spaces'; a second NeoHub Cyber Heights listing exists, and a recent review says this location closed
  {
    id: 21,
    name: 'NeoHub Levana',
    badge: 'Popular',
    rating: 5.0,
    area: 'Vibhuti Khand',
    location: 'TC-212, 2nd Floor, Levana Cyber Heights, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹5,499',
    period: '/ month',
    priceFormatted: '₹5,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=6891141167012323112',
    images: [
      '/images/lucknow/2104559cd37515.webp',
      '/images/lucknow/c97da4f4346ce8.webp',
      '/images/lucknow/a17a9523a51e87.webp',
      '/images/lucknow/51915b8818a10f.webp'
    ]
  },
  {
    id: 22,
    name: 'Alliance',
    badge: null,
    rating: null,
    area: 'Vibhuti Khand',
    location: 'Shree Prakvin Tower D3, 31F, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹4,000',
    period: '/ month',
    priceFormatted: '₹4,000 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=6710352506596890844',
    images: [
      '/images/lucknow/4ad7b0d7cba11b.webp',
      '/images/lucknow/08f7a01ff5d9a6.webp',
      '/images/lucknow/08d3160183b79b.webp',
      '/images/lucknow/211efc3f3ea008.webp'
    ]
  },
  {
    id: 23,
    name: 'Summit Space',
    badge: 'Popular',
    rating: 4.4,
    area: 'Gomti Nagar',
    location: '11th Floor, Summit Building, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹6,999',
    period: '/ month',
    priceFormatted: '₹6,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=10768808879565453308',
    images: [
      '/images/lucknow/86cb5e93b51e08.webp',
      '/images/lucknow/106e19fe9a82c4.webp',
      '/images/lucknow/7e562c9563b3a9.webp',
      '/images/lucknow/4ef545ed4cf04d.webp'
    ]
  },
  // Gomti Nagar branch — separate listing from the Hazratganj branch (id 10)
  {
    id: 24,
    name: 'MyBranch',
    badge: 'Popular',
    rating: 4.9,
    area: 'Gomti Nagar',
    location: 'Office No. 508 & 509, 5th Floor, Shalimar Titanium Corporate Park, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=13140610684463150963',
    images: [
      '/images/lucknow/29dadff790d226.webp',
      '/images/lucknow/2954872804f81d.webp',
      '/images/lucknow/845607a8486f7b.webp',
      '/images/lucknow/feacd50cdbeffe.webp'
    ]
  },
  {
    id: 25,
    name: 'Boxally',
    badge: 'Popular',
    rating: 4.8,
    area: 'Gomti Nagar',
    location: '3rd Floor, TC-14, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=2421043184693087851',
    images: [
      '/images/lucknow/4b169882d5097a.webp',
      '/images/lucknow/7af777d5853634.webp',
      '/images/lucknow/275cf35e9bf681.webp',
      '/images/lucknow/f0a2eed6684240.webp'
    ]
  },
  {
    id: 26,
    name: 'My Place',
    badge: null,
    rating: 4.3,
    area: 'Butler Colony',
    location: '5, Jopling Rd, near Dainik Jagran Chauraha, Hazratganj, Lucknow, Uttar Pradesh 226001',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=11452483427697945889',
    images: [
      '/images/lucknow/764556b26b0847.webp',
      '/images/lucknow/dfd7237025b96b.webp',
      '/images/lucknow/7062a8fb306f92.webp',
      '/images/lucknow/87fcf048220c63.webp'
    ]
  },
  {
    id: 27,
    name: 'The Co-Workers',
    badge: 'Popular',
    rating: 4.8,
    area: 'Gomti Nagar',
    location: 'Vikas Khand 5, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=12870695672317808092',
    images: [
      '/images/lucknow/9b42e825610801.webp',
      '/images/lucknow/5a02ef2958c75d.webp',
      '/images/lucknow/f815182f424ed8.webp',
      '/images/lucknow/08d8f9f26b12ed.webp'
    ]
  },
  {
    id: 28,
    name: 'Incuspaze Levana Cyber Heights',
    badge: 'Premium',
    rating: 4.8,
    area: 'Gomti Nagar',
    location: '214, 2nd Floor, Levana Cyber Heights, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    price: '₹5,999',
    period: '/ month',
    priceFormatted: '₹5,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=8199006420060542034',
    images: [
      '/images/lucknow/e6cbfc4409ebd1.webp',
      '/images/lucknow/7f038c8fad5c0e.webp',
      '/images/lucknow/f2e2746e9a9022.webp',
      '/images/lucknow/47457c4908ce25.webp'
    ]
  }
];

// Detail-page lookups (used by LucknowOfficeDetail and the root-level office route in App.jsx)
export const allLucknowOfficeCards = lucknowSpaces;
export const getLucknowOfficeCardById = (id) => findOfficeBySlug(allLucknowOfficeCards, id, "lucknow");
export const getLucknowOfficeSlug = (space) => officePath(allLucknowOfficeCards, space, "lucknow");

// Placeholder tiles (shared CoFynd stock images) - swap for Lucknow-specific photos when available.
// Only areas that have at least one listed space.
const sampleLocationImages = {
  'Gomti Nagar': '/images/bangalore/2ae1f5dc426921.webp',
  'Hazratganj': '/images/bangalore/0b593da45a0ec7.webp',
  'Indira Nagar': '/images/bangalore/f94af735ba9cd1.webp',
  'Vibhuti Khand': '/images/bangalore/5c93620676e961.webp',
  'Butler Colony': '/images/bangalore/a9f636568db97a.webp',
  'Sector 5E': '/images/bangalore/6d01593a30e2da.webp',
  'Gopal Nagar': '/images/bangalore/873f9ab731b8ab.webp'
};

export const topLucknowCoworkingLocations = Object.entries(sampleLocationImages).map(([name, image]) => ({
  id: `loc-${name.toLowerCase().replace(/\s+/g, '-')}`,
  name,
  title: `Coworking Space in ${name}`,
  image,
  ctaText: 'Explore Spaces'
}));

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with Mycoworking',
  subtitle: 'Explore Flexible Coworking Solutions, Premium Amenities, and Prime Locations Across Lucknow',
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

export const SPACES_PER_PAGE = 32;

export const paginationData = {
  totalPages: Math.ceil(lucknowSpaces.length / SPACES_PER_PAGE),
  initialPage: 1
};

export const areas = lucknowAreas;
export const spaces = lucknowSpaces;
export default { areas: lucknowAreas, spaces: lucknowSpaces };
