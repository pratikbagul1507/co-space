import { findOfficeBySlug, officePath } from "../../common/slug.js";

// Coworking spaces — Vadodara, ordered area by area.
// Sources: Google Maps first (listing, rating, address, photos), then myHQ, Coworkingers and Regus
// for prices. Every photo belongs to that specific space and was
// checked visually: people, events, promo graphics, logos-only shots and duplicates were removed.
// Closed listings, study halls and non-coworking businesses are excluded. Checked 12 Nov 2026.

const MAPS = (cid) => `https://maps.google.com/?cid=${cid}`;

export const vadodaraCoworking = [
  // ───────────── Alkapuri / Dr Vikram Sarabhai Marg ─────────────
  // [hidden: photos not available]
  // {
    // id: 1,
    // name: 'The Co•Work Capital',
    // badge: 'Top Rated',
    // rating: 4.8,
    // area: 'Alkapuri',
    // location: 'Alkapuri, Vadodara',
    // address: '1001–1005 & 1008, 10th Floor, Ocean, Sarabhai Compound, near Centre Square Mall, Dr Vikram Sarabhai Marg, Vadodara, Gujarat',
    // // 1001–1005 & 1008, 10th Floor, Ocean, Sarabhai Compound, near Centre Square Mall, Dr Vikram Sarabhai Marg · 87 Google reviews
    // price: '₹6,500',
    // period: '/ Month',
    // priceFormatted: '₹6,500 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('4574547750616002825'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 2,
    // name: 'Kplex',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Alkapuri',
    // location: 'Rhino Circle, Alkapuri, Vadodara',
    // address: '1st Floor, Vadodara Hyper Complex, Rhino Circle, Dr Vikram Sarabhai Marg, Alkapuri, 390007, Vadodara, Gujarat',
    // // 1st Floor, Vadodara Hyper Complex, Rhino Circle, Dr Vikram Sarabhai Marg, Alkapuri, 390007 · 273 Google reviews
    // price: '₹6,500',
    // period: '/ Month',
    // priceFormatted: '₹6,500 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('6791594316609081368'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 3,
    // name: 'Coworking 101 – Work Unboxed',
    // badge: 'Standard',
    // rating: 4.7,
    // area: 'Alkapuri',
    // location: 'Jetalpur Road, Alkapuri, Vadodara',
    // address: '101 Deepam Signature, 12 Sudha Nagar Society, Jetalpur Rd, behind Chocolate Room, Alkapuri, 390020, Vadodara, Gujarat',
    // // 101 Deepam Signature, 12 Sudha Nagar Society, Jetalpur Rd, behind Chocolate Room, Alkapuri, 390020 · 10 Google reviews
    // price: '₹7,000',
    // period: '/ Month',
    // priceFormatted: '₹7,000 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('3906473872411983428'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 4,
    // name: 'The Nest Coworking',
    // badge: 'Standard',
    // rating: 5.0,
    // area: 'Alkapuri',
    // location: 'RC Dutt Road, Alkapuri, Vadodara',
    // address: '9th Floor, Windsor Plaza, A-wing, RC Dutt Rd, Vishwas Colony, Alkapuri, Vadodara, Gujarat',
    // // 9th Floor, Windsor Plaza, A-wing, RC Dutt Rd, Vishwas Colony, Alkapuri · 1 Google review
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('8044194789948303365'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Sarabhai Campus / Vadiwadi ─────────────
  // [hidden: photos not available]
  // {
    // id: 5,
    // name: 'DevX',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Vadiwadi',
    // location: 'Notus IT Park, Sarabhai Campus, Vadodara',
    // address: '10th Floor, Notus IT Park, Sarabhai Campus, Vadiwadi, Vadodara, Gujarat',
    // // 10th Floor, Notus IT Park, Sarabhai Campus, Vadiwadi · 101 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('16680577921588745713'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 6,
    // name: 'IA Spaces by India Accelerator',
    // badge: 'Premium',
    // rating: 4.8,
    // area: 'Vadiwadi',
    // location: 'Neptune Trion, Sarabhai Campus, Vadodara',
    // address: '11th Floor, Neptune Trion, Units 1–5, A Block, Sarabhai Campus, Gorwa Rd, Vadodara, Gujarat',
    // // 11th Floor, Neptune Trion, Units 1–5, A Block, Sarabhai Campus, Gorwa Rd · 5 Google reviews
    // price: '₹9,000',
    // period: '/ Month',
    // priceFormatted: '₹9,000 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('5428540376395469185'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 7,
    // name: 'Prabha WorkHub',
    // badge: 'Top Rated',
    // rating: 4.8,
    // area: 'Vadiwadi',
    // location: 'Neptune Edge, Sarabhai Campus, Vadodara',
    // address: '3rd Floor, Neptune Edge, Neptune Campus, 313–321 Dr Vikram Sarabhai Marg, Vadiwadi, Vadodara, Gujarat',
    // // 3rd Floor, Neptune Edge, Neptune Campus, 313–321 Dr Vikram Sarabhai Marg, Vadiwadi · 17 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('13263586438483063613'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 8,
    // name: 'WorkSpaceCo. Beyond',
    // badge: 'New',
    // rating: null,
    // area: 'Vadiwadi',
    // location: 'Neptune Trion, Sarabhai Campus, Vadodara',
    // address: 'Tower C, 7th Floor, Neptune Trion, Neptune Compound, Sarabhai Campus, Dr Vikram Sarabhai Marg, Vadodara, Gujarat',
    // // Tower C, 7th Floor, Neptune Trion, Neptune Compound, Sarabhai Campus, Dr Vikram Sarabhai Marg · no reviews yet
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('9669041266602472934'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Genda Circle / Subhanpura ─────────────
  // [hidden: photos not available]
  // {
    // id: 9,
    // name: 'The Address – East Avenue',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Genda Circle',
    // location: 'Sarabhai Campus, Genda Circle, Vadodara',
    // address: 'Block 4, 73 East Avenue, Sarabhai Campus, Genda Circle, near Bhailal Amin Marg, Subhanpura, 390017, Vadodara, Gujarat',
    // // Block 4, 73 East Avenue, Sarabhai Campus, Genda Circle, near Bhailal Amin Marg, Subhanpura, 390017 · 3 Google reviews
    // price: '₹6,500',
    // period: '/ Month',
    // priceFormatted: '₹6,500 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('15460707506192450561'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 10,
    // name: 'The Address – A2 Building',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Genda Circle',
    // location: 'Sarabhai Campus, Genda Circle, Vadodara',
    // address: '4th Floor, A2 Building, Sarabhai Campus, Genda Circle, near Courtyard Marriott, Subhanpura, Vadodara, Gujarat',
    // // 4th Floor, A2 Building, Sarabhai Campus, Genda Circle, near Courtyard Marriott, Subhanpura · 4 Google reviews
    // price: '₹6,500',
    // period: '/ Month',
    // priceFormatted: '₹6,500 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('1925418791711154605'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 11,
    // name: 'The Address – Shiva',
    // badge: 'New',
    // rating: null,
    // area: 'Genda Circle',
    // location: 'Sarabhai Campus, Genda Circle, Vadodara',
    // address: '4th Floor, Shiva, Sarabhai Campus (Monet Properties), near Isha Hospital, Vadodara, Gujarat',
    // // 4th Floor, Shiva, Sarabhai Campus (Monet Properties), near Isha Hospital · no reviews yet · photos show a fitted-out managed office
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('17584355959421689766'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 12,
    // name: 'Opulence Coworking',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Genda Circle',
    // location: 'East Avenue, Sarabhai Campus, Vadodara',
    // address: '10th Floor, East Avenue, 1A Wing, Sarabhai Campus, Genda Circle, near Bhailal Amin Marg, Subhanpura, Vadodara, Gujarat',
    // // 10th Floor, East Avenue, 1A Wing, Sarabhai Campus, Genda Circle, near Bhailal Amin Marg, Subhanpura · 29 Google reviews
    // price: '₹7,500',
    // period: '/ Month',
    // priceFormatted: '₹7,500 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('2814533467408878020'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 13,
    // name: 'Odyssey Co-working Space',
    // badge: 'Top Rated',
    // rating: 4.9,
    // area: 'Subhanpura',
    // location: 'Ellora Park Road, Subhanpura, Vadodara',
    // address: 'Ellora Park Rd, near Balaji Hospital, Atma Shraddha Society, Subhanpura, 390023, Vadodara, Gujarat',
    // // Ellora Park Rd, near Balaji Hospital, Atma Shraddha Society, Subhanpura, 390023 · 263 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('10016614600030269188'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 14,
    // name: 'Sasvata Spaces',
    // badge: 'Standard',
    // rating: 5.0,
    // area: 'Subhanpura',
    // location: 'Ellora Park, Subhanpura, Vadodara',
    // address: '42/262, Ellora Park Rd, Odhavpura, Ellora Park, Subhanpura, Vadodara, Gujarat',
    // // 42/262, Ellora Park Rd, Odhavpura, Ellora Park, Subhanpura · 2 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('7937795169992844414'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Gorwa ─────────────
  // [hidden: photos not available]
  // {
    // id: 15,
    // name: 'Incuspaze – Alembic City',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Gorwa',
    // location: 'Alembic City, Gorwa, Vadodara',
    // address: '3rd Floor, 1965 Alembic City, Alembic Rd, Gorwa, 390003, Vadodara, Gujarat',
    // // 3rd Floor, 1965 Alembic City, Alembic Rd, Gorwa, 390003 · 209 Google reviews
    // price: '₹6,500',
    // period: '/ Month',
    // priceFormatted: '₹6,500 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('1171575697654550698'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Jetalpur / Anand Nagar ─────────────
  // [hidden: photos not available]
  // {
    // id: 16,
    // name: 'Elevate Workspaces',
    // badge: 'Standard',
    // rating: 5.0,
    // area: 'Jetalpur',
    // location: 'Anand Nagar, Jetalpur, Vadodara',
    // address: '1003, 10th Floor, One Indiabulls Park, near Swami Vivekananda Railway Over Bridge, Anand Nagar, Jetalpur, Vadodara, Gujarat',
    // // 1003, 10th Floor, One Indiabulls Park, near Swami Vivekananda Railway Over Bridge, Anand Nagar, Jetalpur · 1 Google review · only one photo published
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('17645824338879696507'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 17,
    // name: 'Second Office',
    // badge: 'New',
    // rating: null,
    // area: 'Jetalpur',
    // location: 'Anand Nagar, Jetalpur, Vadodara',
    // address: 'A-603, Samanvay Sonorous, near Swami Vivekananda Railway Over Bridge, Jetalpur Rd, Anand Nagar, Vadodara, Gujarat',
    // // A-603, Samanvay Sonorous, near Swami Vivekananda Railway Over Bridge, Jetalpur Rd, Anand Nagar · no reviews yet
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('5540353224980101993'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Tandalja / Vasna Road ─────────────
  // [hidden: photos not available]
  // {
    // id: 18,
    // name: 'iSpaceHub',
    // badge: 'Top Rated',
    // rating: 4.8,
    // area: 'Tandalja',
    // location: 'Vasna Road, Tandalja, Vadodara',
    // address: '601–603, 6th Floor, Aries Galleria, Vasna Rd, near Cafe Coffee Day, Tandalja, 390015, Vadodara, Gujarat',
    // // 601–603, 6th Floor, Aries Galleria, Vasna Rd, near Cafe Coffee Day, Tandalja, 390015 · 137 Google reviews
    // price: '₹6,000',
    // period: '/ Month',
    // priceFormatted: '₹6,000 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('18444559121784419793'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Karelibaug ─────────────
  // [hidden: photos not available]
  // {
    // id: 19,
    // name: 'Vadodara Startup Studio',
    // badge: 'Top Rated',
    // rating: 4.9,
    // area: 'Karelibaug',
    // location: 'VIP Road, Karelibaug, Vadodara',
    // address: 'Above Diva Hospital, near Amitnagar Circle, VIP Rd, Karelibaug, Vadodara, Gujarat',
    // // Above Diva Hospital, near Amitnagar Circle, VIP Rd, Karelibaug · 28 Google reviews
    // price: '₹6,500',
    // period: '/ Month',
    // priceFormatted: '₹6,500 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('1934210710118758472'),
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 20,
    // name: 'LMP Co-working Lounge',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Karelibaug',
    // location: 'Karelibaug, Vadodara',
    // address: '3rd Floor, B Wing, Sun Enclave, opp. Jalaram Mandir, Pratiksha Society, Karelibaug, Vadodara, Gujarat',
    // // 3rd Floor, B Wing, Sun Enclave, opp. Jalaram Mandir, Pratiksha Society, Karelibaug · 49 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('11440960376580070705'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Manjalpur ─────────────
  // [hidden: photos not available]
  // {
    // id: 21,
    // name: 'FLUiD Coworking',
    // badge: 'Top Rated',
    // rating: 5.0,
    // area: 'Manjalpur',
    // location: 'Manjalpur, Vadodara',
    // address: 'Office 415, 4th Floor, Darshnam Hyde Park, near Bahubali Chowk, Shakti Nagar, Manjalpur, Vadodara, Gujarat',
    // // Office 415, 4th Floor, Darshnam Hyde Park, near Bahubali Chowk, Shakti Nagar, Manjalpur · 18 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('5889493701110720357'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Sevasi ─────────────
  // [hidden: photos not available]
  // {
    // id: 22,
    // name: 'Kahaani Coworking Space',
    // badge: 'Top Rated',
    // rating: 4.9,
    // area: 'Sevasi',
    // location: 'Sevasi, Vadodara',
    // address: '501–502, Raama Even, near Sevasi cross road, Vadodara, Gujarat',
    // // 501–502, Raama Even, near Sevasi cross road · 19 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('1670055481996903435'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Mandvi ─────────────
  // [hidden: photos not available]
  // {
    // id: 23,
    // name: 'P3 Workspaces',
    // badge: 'Budget',
    // rating: 4.9,
    // area: 'Mandvi',
    // location: 'Mandvi, Vadodara',
    // address: '2nd Floor, Nazar Baug Palace, 2066 Mandvi Circle, opp. Jamnabai Hospital, Vadodara, Gujarat',
    // // 2nd Floor, Nazar Baug Palace, 2066 Mandvi Circle, opp. Jamnabai Hospital · 11 Google reviews
    // price: '₹5,000',
    // period: '/ Month',
    // priceFormatted: '₹5,000 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('15252119197116314521'),
    // images: ['/images/placeholder.svg']
  // },

  // ───────────── Nizampura ─────────────
  // [hidden: photos not available]
  // {
    // id: 24,
    // name: 'The Workspace',
    // badge: 'Standard',
    // rating: 5.0,
    // area: 'Nizampura',
    // location: 'Nizampura, Vadodara',
    // address: '310, Aditviya Complex, Passport Office Complex, above HDFC Bank, Nizampura Char Rasta, 390002, Vadodara, Gujarat',
    // // 310, Aditviya Complex, Passport Office Complex, above HDFC Bank, Nizampura Char Rasta, 390002 · 2 Google reviews
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('8755340376685551560'),
    // images: ['/images/placeholder.svg']
  // }
];

// Operating, but no genuine photos of the space published yet.
export const vadodaraCoworkingPendingPhotos = [
  // [hidden: photos not available]
  // {
    // id: 25,
    // name: 'Regus – The Baroda Crossway',
    // badge: 'Premium',
    // rating: null,
    // area: 'Akota',
    // location: 'Dandia Bazaar Road, Akota, Vadodara',
    // // The Baroda Crossway, Jail Rd / Dandia Bazaar Rd, 390001 · no reviews · only generic Regus marketing images published
    // price: '₹8,490',
    // period: '/ Month',
    // priceFormatted: '₹8,490 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('5409527409170724547'),
    // images: []
  // },
  // [hidden: photos not available]
  // {
    // id: 26,
    // name: 'HQ – Elite Elegance',
    // badge: 'Premium',
    // rating: 5.0,
    // area: 'Gotri',
    // location: 'Gotri–Sevasi Road, Gotri, Vadodara',
    // // 7th Floor, Elite Elegance, Gotri–Sevasi Rd, near Lotus Elite, Gotri, 390021 · 2 Google reviews · only generic HQ/Regus marketing images published
    // price: '₹8,090',
    // period: '/ Month',
    // priceFormatted: '₹8,090 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('11794537108340521656'),
    // images: []
  // },
  // [hidden: photos not available]
  // {
    // id: 27,
    // name: 'The Address – Notus Pride IT Park',
    // badge: 'New',
    // rating: 5.0,
    // area: 'Genda Circle',
    // location: 'Sarabhai Campus, Genda Circle, Vadodara',
    // // 5th Floor, Notus Pride IT Park, Sarabhai Campus, Genda Circle, Subhanpura · 1 Google review · no photos yet
    // price: '₹6,500',
    // period: '/ Month',
    // priceFormatted: '₹6,500 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('8925407476092520158'),
    // images: []
  // },
  // [hidden: photos not available]
  // {
    // id: 28,
    // name: 'WorkSphere',
    // badge: 'New',
    // rating: 5.0,
    // area: 'Old Padra Road',
    // location: 'Old Padra Road, Vadodara',
    // // 2nd Floor, Shree Jal Building, 301 Old Padra Rd, opp. Collector's Office, near Malhar Point · 1 Google review · only logo graphics published
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('3254288574602357391'),
    // images: []
  // },
  // [hidden: photos not available]
  // {
    // id: 29,
    // name: 'InfuseHQ Workspaces',
    // badge: 'New',
    // rating: 5.0,
    // area: 'Karelibaug',
    // location: 'Karelibaug, Vadodara',
    // // 2nd Floor, Sandesh Bhavan, VUDA Circle, opp. Ratri Bazaar, Karelibaug · 1 Google review · no photos yet
    // price: 'On Request',
    // period: '/ Month',
    // priceFormatted: 'Price on Request',
    // ctaText: 'Get Quote',
    // googleMapsUrl: MAPS('10499590118319384694'),
    // images: []
  // }
];

// Single listing page: the first 8 spaces show on top, the rest fill the sections below (Pune layout).
export const vadodaraSpaces = vadodaraCoworking;

// True when a space has a real price; 'On Request' / empty / null show "Price on request" instead.
export const hasListedPrice = (space) => /\d/.test(String(space?.price ?? ''));

// Area filter pills, built from the areas present in the listings above (most spaces first).
export const vadodaraNeighborhoods = Object.entries(
  vadodaraSpaces.reduce((counts, space) => ({ ...counts, [space.area]: (counts[space.area] || 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1])
  .map(([area]) => area);

export const vadodaraOfficeCards = vadodaraSpaces.slice(0, 8);
export const moreVadodaraOfficeCards = vadodaraSpaces.slice(8, 16);
export const finalVadodaraOfficeCards = vadodaraSpaces.slice(16, 24);
export const featuredVadodaraOfficeCards = vadodaraSpaces.slice(24);

export const vadodaraAreas = vadodaraNeighborhoods;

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
// Vadodara Office Cards Aggregator & Lookup Helper
// ============================================================================
export const allVadodaraOfficeCards = vadodaraSpaces;

export const getVadodaraOfficeCardById = (id) => findOfficeBySlug(allVadodaraOfficeCards, id, "vadodara");
export const getVadodaraOfficeSlug = (space) => officePath(allVadodaraOfficeCards, space, "vadodara");

// ============================================================================
// Top Coworking Locations in Vadodara (Explore by Neighborhood)
// One tile for each of the busiest areas (up to 10), using a photo from a space in that area
// ============================================================================
export const topVadodaraCoworkingLocations = vadodaraNeighborhoods.slice(0, 10).map((area) => ({
  id: `loc-${area.toLowerCase().replace(/\s+/g, '-')}`,
  name: area,
  title: `Coworking Space in ${area}`,
  image: vadodaraSpaces.find((space) => space.area === area).images[0],
  ctaText: 'Explore Spaces'
}));
