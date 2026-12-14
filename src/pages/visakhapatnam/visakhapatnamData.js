import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Visakhapatnam (Vizag), ordered area by area.
// Sources: Google Maps first (listing, rating, address, photos), then myHQ for prices and, where Google has
// no genuine photos of a space, myHQ's photos of that same centre.
// Every photo is from that space's own Google Maps listing and was checked visually:
// food, people, logos, promo graphics, 360° panoramas, renders and stock images were removed.
// Closed listings and study halls / reading rooms are excluded. Checked 6 Nov 2026; photo gaps re-checked 12 Nov 2026.

const MAPS = (cid) => `https://maps.google.com/?cid=${cid}`;

export const visakhapatnamCoworking = [

  // ───────────── Dwaraka Nagar ─────────────
  // [hidden: photos not available]
  // {
    // id: 1,
    // name: 'The Coworking Spaces',
    // badge: 'Top Rated',
    // rating: 5.0,
    // area: 'Dwaraka Nagar',
    // location: 'Dwaraka Nagar, Visakhapatnam',
    // address: '3rd Floor, GVK Plaza, Seethammapeta Main Rd, Dwaraka Nagar, 530016, Visakhapatnam, Andhra Pradesh',
    // // 3rd Floor, GVK Plaza, Seethammapeta Main Rd, Dwaraka Nagar, 530016 · 354 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('4832176278054814473'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 2,
    // name: 'iKushal',
    // badge: 'Budget',
    // rating: 4.8,
    // area: 'Dwaraka Nagar',
    // location: 'Dwaraka Nagar, Visakhapatnam',
    // address: '4th Floor, Ganta Arcade, 3rd Lane, Dwaraka Nagar, 530016, Visakhapatnam, Andhra Pradesh',
    // // 4th Floor, Ganta Arcade, 3rd Lane, Dwaraka Nagar, 530016 · 153 Google reviews
    // price: '₹2,999',
    // period: '/ Month',
    // priceFormatted: '₹2,999 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('1004811574437088479'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 3,
    // name: 'NANO SPACE Coworking Centre',
    // badge: 'Top Rated',
    // rating: 4.8,
    // area: 'Dwaraka Nagar',
    // location: 'Dwaraka Nagar, Visakhapatnam',
    // address: '3rd Floor, Sree Sai Plaza, 47-9-13/1, 3rd Lane, Dwaraka Nagar, 530016, Visakhapatnam, Andhra Pradesh',
    // // 3rd Floor, Sree Sai Plaza, 47-9-13/1, 3rd Lane, Dwaraka Nagar, 530016 · 38 Google reviews
    // price: '₹5,500',
    // period: '/ Month',
    // priceFormatted: '₹5,500 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('6121062558608673539'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 4,
    // name: 'MyBranch – Grand Palace',
    // badge: 'Popular',
    // rating: 4.7,
    // area: 'Dwaraka Nagar',
    // location: 'Dwaraka Nagar, Visakhapatnam',
    // address: '5th Floor, Grand Palace, Plot 238 & 239, Dwaraka Nagar, 530016, Visakhapatnam, Andhra Pradesh',
    // // 5th Floor, Grand Palace, Plot 238 & 239, Dwaraka Nagar, 530016 · 16 Google reviews
    // price: '₹6,999',
    // period: '/ Month',
    // priceFormatted: '₹6,999 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('6489665152889893722'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 5,
    // name: 'ThoughtSpace Co-Working Space',
    // badge: 'New',
    // rating: null,
    // area: 'Dwaraka Nagar',
    // location: 'Dwaraka Nagar, Visakhapatnam',
    // address: '701/A, 7th Floor, IT Grand Palace, 1st Lane, Dwaraka Nagar, 530016, Visakhapatnam, Andhra Pradesh',
    // // 701/A, 7th Floor, IT Grand Palace, 1st Lane, Dwaraka Nagar, 530016 · no reviews yet
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('6417012143556401966'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Siripuram / Waltair Uplands / Balaji Nagar ─────────────
  // [hidden: photos not available]
  // {
    // id: 6,
    // name: 'HawkisH Coworking Space',
    // badge: 'Top Rated',
    // rating: 4.8,
    // area: 'Siripuram',
    // location: 'Siripuram, Visakhapatnam',
    // address: '504, 5th Floor, Kotu Empire, VIP Road, Siripuram, 530003, Visakhapatnam, Andhra Pradesh',
    // // 504, 5th Floor, Kotu Empire, VIP Road, Siripuram, 530003 · 124 Google reviews
    // price: '₹5,999',
    // period: '/ Month',
    // priceFormatted: '₹5,999 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('13562824025861499365'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 7,
    // name: 'My First Office',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Siripuram',
    // location: 'Waltair Uplands, Siripuram, Visakhapatnam',
    // address: 'A Square Business Center, Waltair Main Rd, Siripuram, 530003, Visakhapatnam, Andhra Pradesh',
    // // A Square Business Center, Waltair Main Rd, Siripuram, 530003 · 74 Google reviews
    // price: '₹6,500',
    // period: '/ Month',
    // priceFormatted: '₹6,500 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('9726150360365079122'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 8,
    // name: 'Ratan Tata Innovation Hub',
    // badge: 'Top Rated',
    // rating: 4.9,
    // area: 'Siripuram',
    // location: 'Siripuram, Visakhapatnam',
    // address: 'VMRDA The Deck, Siripuram, 530003, Visakhapatnam, Andhra Pradesh',
    // // VMRDA The Deck, Siripuram, 530003 · 18 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('4308914836648401204'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 9,
    // name: 'IndiQube Harbour',
    // badge: 'Premium',
    // rating: 5.0,
    // area: 'Siripuram',
    // location: 'Siripuram, Visakhapatnam',
    // address: 'Siripuram, 530003, Visakhapatnam, Andhra Pradesh',
    // // Siripuram, 530003 · 1 Google review · only one photo published
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('1849069411309133600'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 10,
    // name: 'Orange Business Centre – Siripuram',
    // badge: 'New',
    // rating: null,
    // area: 'Waltair Uplands',
    // location: 'Waltair Uplands, Visakhapatnam',
    // address: 'Near Circuit House, Waltair Uplands, 530003, Visakhapatnam, Andhra Pradesh',
    // // Near Circuit House, Waltair Uplands, 530003 · no reviews yet
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('15715802474786824720'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 11,
    // name: 'Leeway Space',
    // badge: 'New',
    // rating: null,
    // area: 'Balaji Nagar',
    // location: 'Balaji Nagar, Siripuram, Visakhapatnam',
    // address: '4th Floor, Balaji\'s Mangalagiri Chamber, VIP Road, Balaji Nagar, 530003, Visakhapatnam, Andhra Pradesh',
    // // 4th Floor, Balaji's Mangalagiri Chamber, VIP Road, Balaji Nagar, 530003 · no reviews yet · leewayspace.com
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('4329913072720621877'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 12,
    // name: 'Quantum Hub',
    // badge: 'Standard',
    // rating: 4.5,
    // area: 'Balaji Nagar',
    // location: 'Balaji Nagar, Visakhapatnam',
    // address: 'Near Siripuram Circle, Balaji Nagar, 530003, Visakhapatnam, Andhra Pradesh',
    // // Near Siripuram Circle, Balaji Nagar, 530003 · 31 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('1405548473666009023'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Ram Nagar / Waltair Main Road / Nehru Nagar ─────────────
  // [hidden: photos not available]
  // {
    // id: 13,
    // name: 'away.center – Waltair',
    // badge: 'Top Rated',
    // rating: 5.0,
    // area: 'Ram Nagar',
    // location: 'Ram Nagar, Visakhapatnam',
    // address: '4th Floor, RK Estate, Waltair Main Rd, Ram Nagar, 530002, Visakhapatnam, Andhra Pradesh',
    // // 4th Floor, RK Estate, Waltair Main Rd, Ram Nagar, 530002 · 24 Google reviews
    // price: '₹7,500',
    // period: '/ Month',
    // priceFormatted: '₹7,500 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('4575043421176975214'),
    // images: ['/images/placeholder.svg']
  // },
  {
    id: 14,
    name: 'Regus – Naga Chambers',
    badge: 'Premium',
    rating: null,
    area: 'Ram Nagar',
    location: 'Ram Nagar, Visakhapatnam',
    address: '4th Floor, Naga Chambers, Waltair Main Rd, Ram Nagar, 530002, Visakhapatnam, Andhra Pradesh',
    // 4th Floor, Naga Chambers, Waltair Main Rd, Ram Nagar, 530002 · photos from myHQ (Google only has an event photo)
    price: '₹7,490',
    period: '/ Month',
    priceFormatted: '₹7,490 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('4531977555419832985'),
    images: [
      '/images/visakhapatnam/9f53e7929c1af6.webp',
      '/images/visakhapatnam/96d12a3d961048.webp',
      '/images/visakhapatnam/2aa13ffbfdc76a.webp',
      '/images/visakhapatnam/a345f083c049cd.webp',
      '/images/visakhapatnam/f6f7f5882abfd0.webp',
      '/images/visakhapatnam/439b36cc2080f1.webp',
      '/images/visakhapatnam/c48ada6c1c46ec.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 15,
    // name: 'Qubexpro Business Centre',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Ram Nagar',
    // location: 'Ram Nagar, Visakhapatnam',
    // address: '4th Floor, V Mall Lifestyle Building, Ram Nagar, 530002, Visakhapatnam, Andhra Pradesh',
    // // 4th Floor, V Mall Lifestyle Building, Ram Nagar, 530002 · 94 Google reviews · qubexpro.com
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('10434579787925507151'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 16,
    // name: 'Vizag First Office',
    // badge: 'Standard',
    // rating: 3.9,
    // area: 'Nehru Nagar',
    // location: 'Nehru Nagar, Ram Nagar, Visakhapatnam',
    // address: '12-1-22, below SBI, near Hotel Green Park, Nehru Nagar, 530002, Visakhapatnam, Andhra Pradesh',
    // // 12-1-22, below SBI, near Hotel Green Park, Nehru Nagar, 530002 · 12 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('5817092149436264525'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Asilmetta / CBM Compound ─────────────
  // [hidden: photos not available]
  // {
    // id: 17,
    // name: 'Orange Business Centre – Asilmetta',
    // badge: 'Top Rated',
    // rating: 5.0,
    // area: 'Asilmetta',
    // location: 'Asilmetta, Visakhapatnam',
    // address: '3rd Floor, The Land Mark, Sampath Vinayaka Temple Rd, Asilmetta, 530003, Visakhapatnam, Andhra Pradesh',
    // // 3rd Floor, The Land Mark, Sampath Vinayaka Temple Rd, Asilmetta, 530003 · 6 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('7404250728757430359'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 18,
    // name: 'NANO SPACE – Asilmetta',
    // badge: 'Top Rated',
    // rating: 5.0,
    // area: 'Asilmetta',
    // location: 'Asilmetta, Visakhapatnam',
    // address: '2nd Floor, 48-14-31/1, Rama Talkies Rd, Asilmetta, 530016, Visakhapatnam, Andhra Pradesh',
    // // 2nd Floor, 48-14-31/1, Rama Talkies Rd, Asilmetta, 530016 · 44 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('10230224209052995603'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 19,
    // name: 'Nirupam\'s Business Centre',
    // badge: 'Standard',
    // rating: 4.7,
    // area: 'CBM Compound',
    // location: 'CBM Compound, Asilmetta, Visakhapatnam',
    // address: '2nd Floor, VTC Vinayagar Trade Centre, VIP Road, CBM Compound, 530003, Visakhapatnam, Andhra Pradesh',
    // // 2nd Floor, VTC Vinayagar Trade Centre, VIP Road, CBM Compound, 530003 · 26 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('12686490023930297342'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 20,
    // name: 'Servedesk Services',
    // badge: 'Standard',
    // rating: 5.0,
    // area: 'CBM Compound',
    // location: 'CBM Compound, Asilmetta, Visakhapatnam',
    // address: '10-1-38/B, MVR\'s Vinayagar Trade Center, VIP Road, CBM Compound, 530003, Visakhapatnam, Andhra Pradesh',
    // // 10-1-38/B, MVR's Vinayagar Trade Center, VIP Road, CBM Compound, 530003 · 3 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('14395864965167499480'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 21,
    // name: 'Cabinmate Office Space – Asilmetta',
    // badge: 'Standard',
    // rating: 5.0,
    // area: 'Asilmetta',
    // location: 'Asilmetta, Visakhapatnam',
    // address: '1st Floor, ASG Square, 10-51-15, Asilmetta, 530003, Visakhapatnam, Andhra Pradesh',
    // // 1st Floor, ASG Square, 10-51-15, Asilmetta, 530003 · 1 Google review · cabinmate.in
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('17733314007819441478'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Kirlampudi Layout / Beach Road ─────────────
  // [hidden: photos not available]
  // {
    // id: 22,
    // name: 'Orange Business Centre',
    // badge: 'Top Rated',
    // rating: 4.9,
    // area: 'Kirlampudi Layout',
    // location: 'Beach Road, Kirlampudi Layout, Visakhapatnam',
    // address: 'Plot 21, Beach Road, Kirlampudi Layout, 530017, Visakhapatnam, Andhra Pradesh',
    // // Plot 21, Beach Road, Kirlampudi Layout, 530017 · 185 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('13621619324858418859'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Daba Gardens / Maharani Peta / Mahaarajupeta ─────────────
  // [hidden: photos not available]
  // {
    // id: 23,
    // name: 'away.center – Daba Gardens',
    // badge: 'Top Rated',
    // rating: 4.9,
    // area: 'Daba Gardens',
    // location: 'Daba Gardens, Visakhapatnam',
    // address: '3rd Floor, 30-15-35, above IDBI Bank, Daba Gardens, 530020, Visakhapatnam, Andhra Pradesh',
    // // 3rd Floor, 30-15-35, above IDBI Bank, Daba Gardens, 530020 · 45 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('3023174802600959409'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 24,
    // name: 'VJ Spaces',
    // badge: 'Standard',
    // rating: 5.0,
    // area: 'Maharani Peta',
    // location: 'Maharani Peta, Visakhapatnam',
    // address: 'Above Domino\'s, opp. Varun Inox, Maharani Peta, 530002, Visakhapatnam, Andhra Pradesh',
    // // Above Domino's, opp. Varun Inox, Maharani Peta, 530002 · 2 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('16823062548056948244'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 25,
    // name: 'Aura Co-Working Space',
    // badge: 'Standard',
    // rating: 3.0,
    // area: 'Mahaarajupeta',
    // location: 'Mahaarajupeta, Visakhapatnam',
    // address: '30-5-24/3, Krishna Gardens Rd, Mahaarajupeta, 530002, Visakhapatnam, Andhra Pradesh',
    // // 30-5-24/3, Krishna Gardens Rd, Mahaarajupeta, 530002 · 6 Google reviews · auracoworking.com
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('16936473479243129912'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Dondaparthy / Railway New Colony ─────────────
  // [hidden: photos not available]
  // {
    // id: 26,
    // name: 'Shacks WorkSpaces',
    // badge: 'Standard',
    // rating: 5.0,
    // area: 'Dondaparthy',
    // location: 'Dondaparthy, Visakhapatnam',
    // address: '4th Floor, Vijay Sales Building, 46-15-44, Dondaparthy, 530016, Visakhapatnam, Andhra Pradesh',
    // // 4th Floor, Vijay Sales Building, 46-15-44, Dondaparthy, 530016 · 1 Google review · shacksworkspaces.com
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('17794026059958075857'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 27,
    // name: 'WORKS9TO9',
    // badge: 'Standard',
    // rating: 5.0,
    // area: 'Dondaparthy',
    // location: 'Railway New Colony, Dondaparthy, Visakhapatnam',
    // address: 'Railway New Colony, Dondaparthy, 530016, Visakhapatnam, Andhra Pradesh',
    // // Railway New Colony, Dondaparthy, 530016 · 4 Google reviews · works9to9.com
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('18154098217726304087'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Akkayyapalem ─────────────
  {
    id: 28,
    name: 'iKushal – Akkayyapalem',
    badge: 'Standard',
    rating: 5.0,
    area: 'Akkayyapalem',
    location: 'Akkayyapalem, Visakhapatnam',
    address: 'Aruna Inn, Sankara Matam Rd, Lalitha Nagar, Akkayyapalem, 530016, Visakhapatnam, Andhra Pradesh',
    // Aruna Inn, Sankara Matam Rd, Lalitha Nagar, Akkayyapalem, 530016 · 1 Google review · photos from myHQ
    price: '₹5,000',
    period: '/ Month',
    priceFormatted: '₹5,000 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('390214117908857239'),
    images: [
      '/images/visakhapatnam/e6b41e0da44389.webp',
      '/images/visakhapatnam/5330a920863a51.webp',
      '/images/visakhapatnam/869b14efe4cd31.webp',
      '/images/visakhapatnam/a3ab189357e584.webp'
    ]
  },

  // ───────────── Maddilapalem ─────────────
  // [hidden: photos not available]
  // {
    // id: 29,
    // name: 'iSprout Visakhapatnam',
    // badge: 'Premium',
    // rating: 4.7,
    // area: 'Maddilapalem',
    // location: 'Maddilapalem, Visakhapatnam',
    // address: '54-2-44, Ambedkar Colony, Isukathota, Maddilapalem, 530022, Visakhapatnam, Andhra Pradesh',
    // // 54-2-44, Ambedkar Colony, Isukathota, Maddilapalem, 530022 · 3 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('18185864547191802282'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Andhra University ─────────────
  // [hidden: photos not available]
  // {
    // id: 30,
    // name: 'ā hub (AUIC)',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Andhra University',
    // location: 'Andhra University North Campus, Visakhapatnam',
    // address: 'Andhra University Innovation Centre, AU North Campus, 530003, Visakhapatnam, Andhra Pradesh',
    // // Andhra University Innovation Centre, AU North Campus, 530003 · 216 Google reviews · a-hub.co
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('9574775547875172639'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Rushikonda / Yendada ─────────────
  {
    id: 31,
    name: 'HawkisH Pro – Rushikonda',
    badge: 'Standard',
    rating: 3.0,
    area: 'Rushikonda',
    location: 'Rushikonda, Visakhapatnam',
    address: '4th Floor, Glitz Building, GMK AI Nexus, Law College Rd, Rushikonda, 530045, Visakhapatnam, Andhra Pradesh',
    // 4th Floor, Glitz Building, GMK AI Nexus, Law College Rd, Rushikonda, 530045 · 2 Google reviews · interior photos from myHQ, building photos from Google
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: MAPS('12379351314755450097'),
    images: [
      '/images/visakhapatnam/73ae0f0fcd1165.webp',
      '/images/visakhapatnam/b64e335b2e7cb9.webp',
      '/images/visakhapatnam/23cba9f53bbde1.webp',
      '/images/visakhapatnam/5f0963b061bb6f.webp',
      '/images/visakhapatnam/57dd1abff3dccb.webp',
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 32,
    // name: 'CO working spaces PR',
    // badge: 'Standard',
    // rating: 4.0,
    // area: 'Yendada',
    // location: 'Yendada, Visakhapatnam',
    // address: 'MK Gold Coast, opp. KP Icon 308, Yendada, 530045, Visakhapatnam, Andhra Pradesh',
    // // MK Gold Coast, opp. KP Icon 308, Yendada, 530045 · 1 Google review
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('9174576186932497173'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── AMTZ / Nadupuru ─────────────
  // [hidden: photos not available]
  // {
    // id: 33,
    // name: 'iKSANA Workspaces',
    // badge: 'New',
    // rating: null,
    // area: 'AMTZ',
    // location: 'AMTZ Campus, Nadupuru, Visakhapatnam',
    // address: 'World Trade Centre, AP MedTech Zone (AMTZ) Campus, Nadupuru, 530031, Visakhapatnam, Andhra Pradesh',
    // // World Trade Centre, AP MedTech Zone (AMTZ) Campus, Nadupuru, 530031 · no reviews yet
    // price: '₹7,000',
    // period: '/ Month',
    // priceFormatted: '₹7,000 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('4783011570679885943'),
    // images: ['/images/placeholder.svg']
  // }
];

// Operating, but no genuine photos of the space published yet.
export const visakhapatnamCoworkingPendingPhotos = [
  // [hidden: photos not available]
  // {
    // id: 34,
    // name: 'HawkisH Pro – Asilmetta',
    // badge: 'New',
    // rating: null,
    // area: 'Asilmetta',
    // location: 'Asilmetta, Visakhapatnam',
    // // Asilmetta · only 3D renders published, no reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('11521721360044025258'),
    // images: []
  // },
  // [hidden: photos not available]
  // {
    // id: 35,
    // name: 'Coworkoze',
    // badge: 'Standard',
    // rating: null,
    // area: 'Visakhapatnam',
    // location: 'Visakhapatnam',
    // // Only promo graphics and AI-style images published
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('9017925853286028750'),
    // images: []
  // },
  // [hidden: photos not available]
  // {
    // id: 36,
    // name: 'KW Office Space',
    // badge: 'Standard',
    // rating: null,
    // area: 'Visakhapatnam',
    // location: 'Visakhapatnam',
    // // No photos yet
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('2356149487789008737'),
    // images: []
  // },
  // [hidden: photos not available]
  // {
    // id: 37,
    // name: 'Meher Plaza',
    // badge: 'Standard',
    // rating: null,
    // area: 'Visakhapatnam',
    // location: 'Visakhapatnam',
    // // No photos yet
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('15171482918880213350'),
    // images: []
  // },
  // [hidden: photos not available]
  // {
    // id: 38,
    // name: 'Mikro Grafeio (Beyond Workspaces)',
    // badge: 'Standard',
    // rating: null,
    // area: 'MVP Colony',
    // location: 'MVP Colony, Visakhapatnam',
    // // MVP Colony · no photos yet
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('9863358433271997452'),
    // images: []
  // }
];

// Single listing page: the first 8 spaces show on top, the rest fill the sections below (Pune layout).
export const visakhapatnamSpaces = visakhapatnamCoworking;

// True when a space has a real price; 'On Request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const visakhapatnamNeighborhoods = Object.entries(
  visakhapatnamSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const visakhapatnamOfficeCards = visakhapatnamSpaces.slice(0, 8);
export const moreVisakhapatnamOfficeCards = visakhapatnamSpaces.slice(8, 16);
export const finalVisakhapatnamOfficeCards = visakhapatnamSpaces.slice(16, 24);
export const featuredVisakhapatnamOfficeCards = visakhapatnamSpaces.slice(24);

export const visakhapatnamAreas = visakhapatnamNeighborhoods;

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with Mycoworking',
  subtitle: 'Explore Flexible Coworking Solutions, Premium Amenities, and Prime Locations Across India',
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

// ============================================================================
// Visakhapatnam Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allVisakhapatnamOfficeCards = visakhapatnamSpaces;

export const getVisakhapatnamOfficeCardById = (id) => findOfficeBySlug(allVisakhapatnamOfficeCards, id, "visakhapatnam");
export const getVisakhapatnamOfficeSlug = (space) => officePath(allVisakhapatnamOfficeCards, space, "visakhapatnam");

// ============================================================================
// Top Coworking Locations in Visakhapatnam (Explore by Neighborhood)
// One tile for each of the 10 busiest areas, using a photo from a space in that area
// ============================================================================
export const topVisakhapatnamCoworkingLocations = visakhapatnamNeighborhoods.slice(0, 10).map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: visakhapatnamSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
