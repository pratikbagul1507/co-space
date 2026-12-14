import { findOfficeBySlug, officePath } from '../../common/slug.js';

// Data store for Chennai
export const chennaiAreas = [
  "All",
  "OMR",
  "Guindy",
  "T Nagar",
  "Anna Nagar",
  "Nungambakkam",
  "Velachery",
  "Perungudi"
];

export const chennaiSpaces = [
  // [hidden: photos not available]
  // {
    // id: 1,
    // name: 'Canyon Workspace',
    // badge: 'Premium',
    // rating: 4.6,
    // area: 'Thorapakkam',
    // location: 'A4, Chandrasekaran Avenue, 1st Main Rd, Thoraipakkam, Chennai, Tamil Nadu 600097',
    // price: '₹5,999',
    // period: '/ month',
    // priceFormatted: '₹5,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=3558135789788642058',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: no 'Regus' listing at Express Avenue — matched 'Spaces Express Avenue' (IWG/Regus group, rating 4.4 matches). It's in Royapettah, not Anna Nagar as the card says
  // [hidden: photos not available]
  // {
    // id: 2,
    // name: 'Regus Express Avenue',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Anna Nagar',
    // location: 'EA Chambers, Tower II, Whites Rd, Royapettah, Chennai, Tamil Nadu 600014',
    // price: '₹14,999',
    // period: '/ month',
    // priceFormatted: '₹14,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=134534960508971098',
    // images: ['/images/placeholder.svg']
  // },
  // NOT_VERIFIED: Maps has only one 'Awfis Spero Primus' listing (used for id 13); no separate 'Spero Primus 2'
  {
    id: 3,
    name: 'Awfis Spero Primus 2',
    badge: 'Popular',
    rating: 4.4,
    area: 'Guindy',
    location: 'Guindy, Chennai',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'NOT_VERIFIED',
    images: [
      '/images/chennai/b9ed3cafbc82ce.webp',
      '/images/chennai/aca46404ecfba6.webp',
      '/images/chennai/15c46276280552.webp',
      '/images/chennai/8a27bfdf5ebe69.webp',
      '/images/chennai/67bb182b3a3954.webp'
    ]
  },
  // CHECK: Maps listing 'Regus - Chennai, KRM - Chetpet' (South Tower, KRM Plaza) is in Chetpet and rated 2.3 vs card 4.3
  // [hidden: photos not available]
  // {
    // id: 4,
    // name: 'Regus South Tower',
    // badge: 'Premium',
    // rating: 4.3,
    // area: 'Nungambakkam',
    // location: '8th Floor, South Tower, KRM Plaza, 2 Harrington Rd, Chetpet, Chennai, Tamil Nadu 600031',
    // price: '₹9,999',
    // period: '/ month',
    // priceFormatted: '₹9,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=4599811806175479165',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 5,
    // name: 'IndiQube Palmyra',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Saidapet',
    // location: 'Thiru Vi Ka Industrial Estate, Saidapet, Chennai, Tamil Nadu 600032',
    // price: '₹8,999',
    // period: '/ month',
    // priceFormatted: '₹8,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=15628682792216702229',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 6,
    // name: 'Awfis Sierra',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'OMR',
    // location: 'Plot No. 21, 1st-3rd Floor, Electrical & Electronics Industrial Estate, Perungudi, Chennai, Tamil Nadu 600096',
    // price: '₹8,999',
    // period: '/ month',
    // priceFormatted: '₹8,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2265918611969710263',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 7,
    // name: 'Regus City Centre',
    // badge: 'Premium',
    // rating: 4.2,
    // area: 'Mylapore',
    // location: 'Level 6, CitiCentre, 10/11 Dr Radhakrishnan Salai, Mylapore, Chennai, Tamil Nadu 600004',
    // price: '₹10,999',
    // period: '/ month',
    // priceFormatted: '₹10,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=9171420066733428305',
    // images: ['/images/placeholder.svg']
  // },
  // NOT_VERIFIED: no Awfis listing at Prestige Metropolitan on Maps. Rating 4.3 confirmed on CoFynd
  {
    id: 8,
    name: 'Awfis Prestige Metropolitan',
    badge: 'Popular',
    rating: 4.3,
    area: 'Guindy',
    location: 'Guindy, Chennai',
    price: '₹11,999',
    period: '/ month',
    priceFormatted: '₹11,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'NOT_VERIFIED',
    images: [
      '/images/chennai/dbd45135cc5f16.webp',
      '/images/chennai/3d940bb0696e4e.webp',
      '/images/chennai/c76dabc3d428e4.webp',
      '/images/chennai/41bb6c5351dfe1.webp',
      '/images/chennai/e823ab1d5ab63d.webp',
      '/images/chennai/ecf72f851ac07e.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 9,
    // name: 'Awfis Arihant Technopolis',
    // badge: 'Premium',
    // rating: 4.3,
    // area: 'OMR',
    // location: '7th Floor, Arihant Technopolis, Rajiv Gandhi Salai (OMR), Kottivakkam, Chennai, Tamil Nadu 600096',
    // price: '₹8,499',
    // period: '/ month',
    // priceFormatted: '₹8,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=11373805746367140179',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 10,
    // name: 'Regus Amarasi Towers',
    // badge: 'Popular',
    // rating: 3.8,
    // area: 'Anna Salai',
    // location: '7th Floor, Amarasi Towers, 455 Anna Salai, Teynampet, Chennai, Tamil Nadu 600018',
    // price: '₹11,499',
    // period: '/ month',
    // priceFormatted: '₹11,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=5349641000630920956',
    // images: ['/images/placeholder.svg']
  // },
  // Maps listing: 'Awfis RR Towers'
  // [hidden: photos not available]
  // {
    // id: 11,
    // name: 'Awfis RR Tower IV',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Guindy',
    // location: 'RR Towers, Thiru Vi Ka Industrial Estate, Guindy, Chennai, Tamil Nadu 600032',
    // price: '₹9,999',
    // period: '/ month',
    // priceFormatted: '₹9,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=18162778806645730687',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 12,
    // name: 'The Executive Centre RMZ One Paramount',
    // badge: 'Premium',
    // rating: 5.0,
    // area: 'Porur',
    // location: 'Level 5, Campus 20, One Paramount, 110 Mount Poonamallee Rd, Porur, Chennai, Tamil Nadu 600116',
    // price: '₹9,999',
    // period: '/ month',
    // priceFormatted: '₹9,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=17295276087432763827',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps rating 4.4 vs card 4.3
  // [hidden: photos not available]
  // {
    // id: 13,
    // name: 'Awfis Spero Primus',
    // badge: 'Premium',
    // rating: 4.3,
    // area: 'Guindy',
    // location: 'SP-7A, Ground-2nd Floor, Guindy Industrial Estate, Guindy, Chennai, Tamil Nadu 600032',
    // price: '₹7,999',
    // period: '/ month',
    // priceFormatted: '₹7,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=15549628553298535373',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 14,
    // name: 'Regus Shyamala Tower',
    // badge: 'Popular',
    // rating: 3.5,
    // area: 'Saligramam',
    // location: '3rd Floor, Shyamala Towers, 136 Arcot Rd, Saligramam, Chennai, Tamil Nadu 600092',
    // price: '₹10,999',
    // period: '/ month',
    // priceFormatted: '₹10,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=6768589709105447295',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 15,
    // name: 'Awfis Bascon Futura SV IT Park',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'T. Nagar',
    // location: '7th Floor, Bascon Futura SV IT Park, Venkatanarayana Rd, T. Nagar, Chennai, Tamil Nadu 600017',
    // price: '₹10,999',
    // period: '/ month',
    // priceFormatted: '₹10,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=266603914724462981',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 16,
    // name: 'Regus Olympia Platina',
    // badge: 'Premium',
    // rating: 4.3,
    // area: 'Guindy',
    // location: '9th Floor, Olympia Platina, 33-B South Phase, Guindy Industrial Estate, Guindy, Chennai, Tamil Nadu 600032',
    // price: '₹13,499',
    // period: '/ month',
    // priceFormatted: '₹13,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=6673953060564277745',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps rating 4.0 vs card 3.7
  // [hidden: photos not available]
  // {
    // id: 17,
    // name: 'IndiQube Alpine',
    // badge: 'Popular',
    // rating: 3.7,
    // area: 'Guindy',
    // location: 'Behind Ekkattuthangal Metro Station, SIDCO Industrial Estate, Guindy, Chennai, Tamil Nadu 600032',
    // price: '₹9,999',
    // period: '/ month',
    // priceFormatted: '₹9,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=4094453735640196029',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 18,
    // name: 'Innov8 SKCL Techsquare',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Guindy',
    // location: 'SKCL Techsquare, Lazer St, South Phase, Guindy Industrial Estate, Guindy, Chennai, Tamil Nadu 600032',
    // price: '₹10,499',
    // period: '/ month',
    // priceFormatted: '₹10,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=4217191772929404609',
    // images: ['/images/placeholder.svg']
  // },
  // NOT_VERIFIED: no Awfis listing at KRM Towers/Chetpet on Maps
  {
    id: 19,
    name: 'Awfis KRM Towers',
    badge: 'Popular',
    rating: 4.5,
    area: 'Chetpet',
    location: 'Chetpet, Chennai',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'NOT_VERIFIED',
    images: [
      '/images/chennai/83db616be9c4e3.webp',
      '/images/chennai/aa149a3f629a24.webp',
      '/images/chennai/b363c4436dd3e8.webp',
      '/images/chennai/e7edcf0cb9a4ff.webp',
      '/images/chennai/e5263f27aa18c5.webp'
    ]
  },
  // NOT_VERIFIED: no Awfis listing at Agnitio Park on Maps (only the IT park building itself)
  {
    id: 20,
    name: 'Awfis Agnitio Park',
    badge: 'Premium',
    rating: 5.0,
    area: 'Perungudi',
    location: 'Perungudi, Chennai',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'NOT_VERIFIED',
    images: [
      '/images/chennai/8a32207177a422.webp',
      '/images/chennai/d751cf30d50107.webp',
      '/images/chennai/7c4fd15fb79d15.webp',
      '/images/chennai/4141c998618a36.webp',
      '/images/chennai/4a9f60dca6ba47.webp'
    ]
  },
  // CHECK: matched to 'Innov8 Coworking Space Millenia' (Campus I) via CoFynd's map pin; Maps rating 4.6 vs card 3.7. Images are from CoFynd
  {
    id: 21,
    name: 'Innov8 Millenia Business Park',
    badge: 'Popular',
    rating: 3.7,
    area: 'Perungudi',
    location: 'Millenia Business Park Campus I, 2nd St, Kodandarama Nagar, Perungudi, Chennai, Tamil Nadu 600096',
    price: '₹9,499',
    period: '/ month',
    priceFormatted: '₹9,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=8455788532734170774',
    images: [
      '/images/chennai/af896f0a27058e.webp',
      '/images/chennai/504c17772fc807.webp',
      '/images/chennai/bb5de20204ab8c.webp',
      '/images/chennai/2fb60af1807039.webp',
      '/images/chennai/2a349d5e67af8b.webp',
      '/images/chennai/5431404deef2e1.webp'
    ]
  },
  // NOT_VERIFIED: no Awfis listing at Prestige Polygon on Maps
  {
    id: 22,
    name: 'Awfis Prestige Polygon',
    badge: 'Premium',
    rating: 5.0,
    area: 'Teynampet',
    location: 'Teynampet, Chennai',
    price: '₹10,999',
    period: '/ month',
    priceFormatted: '₹10,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'NOT_VERIFIED',
    images: [
      '/images/chennai/a5291df3dbb239.webp',
      '/images/chennai/a56383cbcf2048.webp',
      '/images/chennai/8ff6996678c71b.webp',
      '/images/chennai/4679a3d16fc885.webp',
      '/images/chennai/4991492f35e315.webp'
    ]
  },
  // Maps listing: 'iSprout Business Centre SMT'
  // [hidden: photos not available]
  // {
    // id: 23,
    // name: 'iSprout SM Tower',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Perungudi',
    // location: 'SM Towers, Seevaram 1st Cross St, OMR, Perungudi, Chennai, Tamil Nadu 600096',
    // price: '₹8,999',
    // period: '/ month',
    // priceFormatted: '₹8,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2445030413891752543',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps rating 4.2 vs card 4.1 (card rating partly cut off in screenshot)
  // [hidden: photos not available]
  // {
    // id: 24,
    // name: 'Awfis Gemini Circle',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Nungambakkam',
    // location: '143/1 Uthamar Gandhi Rd, opp. The Park Hotel, Nungambakkam, Chennai, Tamil Nadu 600006',
    // price: '₹10,999',
    // period: '/ month',
    // priceFormatted: '₹10,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=1550447726656181607',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 25,
    // name: 'IndiQube Viceroy',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Guindy',
    // location: 'Rajbhavan Telephone Exchange, Sardar Patel Rd, Little Mount, Guindy, Chennai, Tamil Nadu 600032',
    // price: '₹9,499',
    // period: '/ month',
    // priceFormatted: '₹9,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=10413449379610503440',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps rating 4.6 vs card 4.5
  // [hidden: photos not available]
  // {
    // id: 26,
    // name: 'Awfis Rajkamal Pinnacle',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Nungambakkam',
    // location: '8th Floor, Rajkamal Pinnacle, 145 Nungambakkam High Rd, Nungambakkam, Chennai, Tamil Nadu 600006',
    // price: '₹10,999',
    // period: '/ month',
    // priceFormatted: '₹10,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2652523349917224567',
    // images: ['/images/placeholder.svg']
  // },
  // Olympia Technology Park branch — not the separate TEC Olympia Teknos listing
  // [hidden: photos not available]
  // {
    // id: 27,
    // name: 'The Executive Centre Olympia Tech Park',
    // badge: 'Premium',
    // rating: 5.0,
    // area: 'Guindy',
    // location: 'Level 5, Fortius Block, Olympia Technology Park, Plot No. 1, SIDCO Industrial Estate, Guindy, Chennai, Tamil Nadu 600032',
    // price: '₹9,999',
    // period: '/ month',
    // priceFormatted: '₹9,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=1518075888796399558',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 28,
    // name: 'IndiQube Excellence',
    // badge: 'Premium',
    // rating: 4.6,
    // area: 'Guindy',
    // location: 'B-20, Guindy Industrial Estate, Guindy, Chennai, Tamil Nadu 600032',
    // price: '₹9,999',
    // period: '/ month',
    // priceFormatted: '₹9,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=7324884912420174143',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps rating 4.7 vs card 5.0
  // [hidden: photos not available]
  // {
    // id: 29,
    // name: 'Awfis Prestige Palladium Bayan',
    // badge: 'Premium',
    // rating: 5.0,
    // area: 'Nungambakkam',
    // location: '8th Floor, Prestige Palladium Bayan, 129-140 Greams Rd, Thousand Lights, Chennai, Tamil Nadu 600006',
    // price: '₹8,999',
    // period: '/ month',
    // priceFormatted: '₹8,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=699675857236984648',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps listing is 'IndiQube Ocean Bay', rating 4.5 vs card 4.6
  // [hidden: photos not available]
  // {
    // id: 30,
    // name: 'IndiQube Ocean',
    // badge: 'Premium',
    // rating: 4.6,
    // area: 'Guindy',
    // location: 'A-19 & 20, Guindy Industrial Estate, Guindy, Chennai, Tamil Nadu 600032',
    // price: '₹8,999',
    // period: '/ month',
    // priceFormatted: '₹8,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=3105383660372210294',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps rating 4.4 vs card 4.3
  // [hidden: photos not available]
  // {
    // id: 31,
    // name: 'The Executive Centre Tamarai Tech Park',
    // badge: 'Premium',
    // rating: 4.3,
    // area: 'Guindy',
    // location: 'Level 5, Tamarai Tech Park, Plot 16-19 & 20-A, Jawaharlal Nehru Salai, Guindy, Chennai, Tamil Nadu 600032',
    // price: '₹9,999',
    // period: '/ month',
    // priceFormatted: '₹9,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=16758147857283565015',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps listing is 'Awfis Omr' (4.2). Rating set to null — it's cut off in your screenshot ('4.')
  // [hidden: photos not available]
  // {
    // id: 32,
    // name: 'Awfis OMR 1',
    // badge: 'Popular',
    // rating: null,
    // area: 'OMR',
    // location: '111 Rajiv Gandhi Salai (OMR), Kottivakkam, Chennai, Tamil Nadu 600096',
    // price: '₹10,999',
    // period: '/ month',
    // priceFormatted: '₹10,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=16440632088378849245',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps rating 4.4 vs card 4.3
  // [hidden: photos not available]
  // {
    // id: 33,
    // name: 'Indiqube Wave',
    // badge: 'Premium',
    // rating: 4.3,
    // area: 'Anna Salai',
    // location: 'South Indian Film Chamber Compound, 606 Anna Salai, Thousand Lights West, Chennai, Tamil Nadu 600006',
    // price: '₹9,499',
    // period: '/ month',
    // priceFormatted: '₹9,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=446135364798574875',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 34,
    // name: 'JSRY Properties',
    // badge: null,
    // rating: null,
    // area: 'Selaiyur',
    // location: '3rd Floor, God\'s Gift Apartment, Plot No. 5, Bharathi Poonga St, Bharathi Nagar, Selaiyur, Tambaram, Tamil Nadu 600073',
    // price: '₹5,999',
    // period: '/ month',
    // priceFormatted: '₹5,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=10051031294903094630',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps listing 'CoFoundry Spaces Private Limited' rated 5.0 vs card 4.5
  // [hidden: photos not available]
  // {
    // id: 35,
    // name: 'Cofoundry Spaces',
    // badge: 'Special Offer',
    // rating: 4.5,
    // area: 'Anna Nagar',
    // location: 'Flat No. 2, Plot No. 1051, Arun Builders, I Block, 35th St, 18th Main Rd, Anna Nagar, Chennai, Tamil Nadu 600040',
    // price: '₹6,499',
    // period: '/ month',
    // priceFormatted: '₹6,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=14745498690602041424',
    // images: ['/images/placeholder.svg']
  // },
  // NOT_VERIFIED: no Awfis listing at TVH Belicia Towers on Maps (only the building itself)
  {
    id: 36,
    name: 'Awfis TVH Beliciaa Towers',
    badge: 'Premium',
    rating: 4.4,
    area: 'MRC Nagar',
    location: 'MRC Nagar, Chennai',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'NOT_VERIFIED',
    images: [
      '/images/chennai/4e97232a4962e0.webp',
      '/images/chennai/86a6212df069fe.webp',
      '/images/chennai/d8d6e060ae1263.webp',
      '/images/chennai/90bc20678f66f6.webp',
      '/images/chennai/5fd54e462f43cc.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 37,
    // name: 'WBB Office',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Anna Salai',
    // location: 'Room No. 1, No. 19, near Little Mount Metro Station, 35 Anna Salai, Nandanam, Chennai, Tamil Nadu 600015',
    // price: '₹5,499',
    // period: '/ month',
    // priceFormatted: '₹5,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=12718018769941246273',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps lists it as a business school, not a coworking space; listing has no photo gallery (Street View only), so images is empty
  {
    id: 38,
    name: 'Institute of Venture Building',
    badge: null,
    rating: null,
    area: 'Royapettah',
    location: '7th Floor, EA Chambers Tower 2, Whites Rd, Royapettah, Chennai, Tamil Nadu 600014',
    price: '₹6,000',
    period: '/ month',
    priceFormatted: '₹6,000 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=17985257852553520496',
    images: [
      '/images/chennai/f6c30b6f65bbf6.webp',
      '/images/chennai/6d6ff69172c972.webp',
      '/images/chennai/7ef89e515365cf.webp',
      '/images/chennai/2447576dda41c9.webp',
      '/images/chennai/c045125dc5e9ff.webp',
      '/images/chennai/ec274962c09b0a.webp',
      '/images/chennai/2460faffdb21c9.webp'
    ]
  },
  // listing has no photo gallery on Maps (Street View only), so images is empty
  {
    id: 39,
    name: 'Covework',
    badge: null,
    rating: null,
    area: 'Perungudi',
    location: '267, 1st Floor, Nehru Nagar 2nd Main Rd, OMR, near Kandanchavadi, Perungudi, Chennai, Tamil Nadu 600041',
    price: '₹5,499',
    period: '/ month',
    priceFormatted: '₹5,499 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=11693922074968415293',
    images: [
      '/images/chennai/972876515b3c76.webp',
      '/images/chennai/8626dac1babc6e.webp',
      '/images/chennai/bb8ae5416e973d.webp',
      '/images/chennai/64d8c01518f555.webp',
      '/images/chennai/889ab30353f76b.webp',
      '/images/chennai/1771f37f594bd1.webp'
    ]
  },
  // Prince Info City branch
  // [hidden: photos not available]
  // {
    // id: 40,
    // name: 'Khalf Coworks',
    // badge: null,
    // rating: null,
    // area: 'Perungudi',
    // location: '9th Floor, Prince Info City I, Rajiv Gandhi Salai (OMR), Perungudi, Chennai, Tamil Nadu 600096',
    // price: '₹8,500',
    // period: '/ month',
    // priceFormatted: '₹8,500 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=12619774279816096019',
    // images: ['/images/placeholder.svg']
  // },
  // Guindy branch
  // [hidden: photos not available]
  // {
    // id: 41,
    // name: 'Khalf Coworks',
    // badge: null,
    // rating: null,
    // area: 'Guindy',
    // location: '2nd Floor, RR Towers, 3 Water Works Rd, Guindy Industrial Estate, Guindy, Chennai, Tamil Nadu 600032',
    // price: '₹11,000',
    // period: '/ month',
    // priceFormatted: '₹11,000 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=10110778258318021904',
    // images: ['/images/placeholder.svg']
  // },
  // Anna Nagar branch
  // [hidden: photos not available]
  // {
    // id: 42,
    // name: 'Khalf Coworks',
    // badge: null,
    // rating: null,
    // area: 'Anna Nagar',
    // location: 'AB 103 & 105, 2nd Floor, 4th Ave, AB Block, Shanthi Colony, Anna Nagar, Chennai, Tamil Nadu 600040',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=157651676984286094',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps listing 'VSion Tech Park Pvt Ltd' rated 4.0 vs card 4.6
  // [hidden: photos not available]
  // {
    // id: 43,
    // name: 'Vsion Co-work',
    // badge: 'Special Offer',
    // rating: 4.6,
    // area: 'Anna Salai',
    // location: '8th Floor, 672/476 Anna Salai, Nandanam, Chennai, Tamil Nadu 600035',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2004078627599769404',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Khalf's only Perungudi listing is Prince Info City — same Maps listing and photos as id 40 (possible duplicate card); Maps rating 5.0 vs card 4.4
  // [hidden: photos not available]
  // {
    // id: 44,
    // name: 'Khalf CoWorks',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Perungudi',
    // location: '9th Floor, Prince Info City I, Rajiv Gandhi Salai (OMR), Perungudi, Chennai, Tamil Nadu 600096',
    // price: '₹8,599',
    // period: '/ month',
    // priceFormatted: '₹8,599 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=12619774279816096019',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 45,
    // name: 'Smartworks Arihant Verge',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Perungudi',
    // location: 'Arihant Verge, Rajiv Gandhi Salai (OMR), Kandhanchavadi, Perungudi, Chennai, Tamil Nadu 600096',
    // price: '₹10,499',
    // period: '/ month',
    // priceFormatted: '₹10,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=1615590578051545362',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps rating 4.6 vs card 4.5
  // [hidden: photos not available]
  // {
    // id: 46,
    // name: 'Cowrks Sterling Technopolis',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Perungudi',
    // location: 'Sterling Technopolis, 4/293 Rajiv Gandhi Salai (OMR), Perungudi, Chennai, Tamil Nadu 600096',
    // price: '₹12,499',
    // period: '/ month',
    // priceFormatted: '₹12,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=13806649900787453288',
    // images: ['/images/placeholder.svg']
  // },
  // name is cut off on your card ('...Palladium Bay...'); completed from the Maps listing
  // [hidden: photos not available]
  // {
    // id: 47,
    // name: 'The Executive Center Prestige Palladium Bayan',
    // badge: 'Premium',
    // rating: 4.6,
    // area: 'Greams Road',
    // location: 'Level 5, Main Block, Prestige Palladium Bayan, 129-140 Greams Rd, Thousand Lights, Chennai, Tamil Nadu 600006',
    // price: '₹9,999',
    // period: '/ month',
    // priceFormatted: '₹9,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=7105170973427899591',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps listing 'IndiQube Rivera' rated 4.0 vs card 4.1
  // [hidden: photos not available]
  // {
    // id: 48,
    // name: 'Indiqube Riveria',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Chetpet',
    // location: 'IndiQube Rivera, VR Ramanathan Rd, Mukta Gardens, Chetpet, Chennai, Tamil Nadu 600031',
    // price: '₹9,499',
    // period: '/ month',
    // priceFormatted: '₹9,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=4865062737535792829',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps rating 4.7 vs card 4.8
  // [hidden: photos not available]
  // {
    // id: 49,
    // name: 'Woco Spaces',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Nungambakkam',
    // location: '4th Floor, Status Quo Building, 11/38 Sterling Rd, Nungambakkam, Chennai, Tamil Nadu 600034',
    // price: '₹7,999',
    // period: '/ month',
    // priceFormatted: '₹7,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2201819185661613100',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 50,
    // name: 'iSprout Business Centre',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Guindy',
    // location: 'Kochar Jade, Block No. 5, Plot SP-22, Ekkatuthangal, SIDCO Industrial Estate, Guindy, Chennai, Tamil Nadu 600032',
    // price: '₹11,999',
    // period: '/ month',
    // priceFormatted: '₹11,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2645721929076551943',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: matched to 'Works 9to9' Nelson Towers via CoFynd's map pin (Maps calls the area Aminjikarai); Maps rating 4.3 vs card 4.2. Images are from CoFynd
  {
    id: 51,
    name: 'Works 9to9',
    badge: 'Premium',
    rating: 4.2,
    area: 'Nungambakkam',
    location: '4th Floor, Wing I, Nelson Towers, 51/117 Nelson Manickam Rd, Aminjikarai, Chennai, Tamil Nadu 600030',
    price: '₹8,499',
    period: '/ Month',
    priceFormatted: '₹8,499 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=10688251906036463493',
    images: [
      '/images/chennai/9b7627332287b1.webp',
      '/images/chennai/156e6c9b2d8338.webp',
      '/images/chennai/f143536041b582.webp',
      '/images/chennai/032e3abf12e692.webp',
      '/images/chennai/fbd61e78389ef1.webp',
      '/images/chennai/284f41a9c168e6.webp',
      '/images/chennai/8c522606c22a51.webp',
      '/images/chennai/3d20330183f62c.webp',
      '/images/chennai/9230d688c3652f.webp',
      '/images/chennai/0cb9f32e733abf.webp'
    ]
  },
  // Maps listing: 'IndiQube Vantage'
  // [hidden: photos not available]
  // {
    // id: 52,
    // name: 'IndiQube Brigade Vantage',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Perungudi',
    // location: '1, OMR Service Rd, Santhosh Nagar, Kandhanchavadi, Perungudi, Chennai, Tamil Nadu 600096',
    // price: '₹9,499',
    // period: '/ month',
    // priceFormatted: '₹9,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=8949702645583263746',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 53,
    // name: 'Smartworks Olympia National Tower',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Guindy',
    // location: 'Block 3, Olympia National Tower, A3 & A4 North Phase, Guindy Industrial Estate, Guindy, Chennai, Tamil Nadu 600032',
    // price: '₹9,499',
    // period: '/ month',
    // priceFormatted: '₹9,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=17001289406457548675',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps rating 4.3 vs card 4.4
  // [hidden: photos not available]
  // {
    // id: 54,
    // name: 'The Hive VR',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Anna Nagar',
    // location: 'L3, VR Chennai, Anna Nagar West, Chennai, Tamil Nadu 600040',
    // price: '₹8,999',
    // period: '/ month',
    // priceFormatted: '₹8,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=6704026323108471534',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 55,
    // name: 'The Executive Zone',
    // badge: 'Premium',
    // rating: 4.6,
    // area: 'Anna Salai',
    // location: 'Shakti Tower 1, 766 Anna Salai, Thousand Lights, Chennai, Tamil Nadu 600002',
    // price: '₹8,999',
    // period: '/ month',
    // priceFormatted: '₹8,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=15679267964629400372',
    // images: ['/images/placeholder.svg']
  // },
  // Maps address is Manapakkam (next to Porur)
  // [hidden: photos not available]
  // {
    // id: 56,
    // name: 'Awfis Centre Point',
    // badge: 'Premium',
    // rating: 4.7,
    // area: 'Porur',
    // location: '8th Floor, Centre Point, 2/4 Mount Poonamallee High Rd, Manapakkam, Chennai, Tamil Nadu 600089',
    // price: '₹8,999',
    // period: '/ month',
    // priceFormatted: '₹8,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=9161454939392733252',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 57,
    // name: 'Crizone Business Centre',
    // badge: 'Popular',
    // rating: 4.7,
    // area: 'Ambattur',
    // location: '64/13 Mounasamy Madam St, Venkatapuram, Ambattur OT, Chennai, Tamil Nadu 600053',
    // price: '₹5,999',
    // period: '/ month',
    // priceFormatted: '₹5,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=15513241477487545037',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: two COWRKS 3B listings on Maps; used 'COWRKS OMR, Millenia Tower 3B' (4.3) — the other is 'COWRKS OMR 3B' (4.7). Card shows 4.0
  // [hidden: photos not available]
  // {
    // id: 58,
    // name: 'COWRKS Millenia Tower 3B',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'OMR',
    // location: 'Campus 3B, Millenia Business Park Phase 2, MGR Main Rd, Kandhanchavadi, Perungudi, Chennai, Tamil Nadu 600096',
    // price: '₹14,999',
    // period: '/ month',
    // priceFormatted: '₹14,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=1468974489004264833',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 59,
    // name: 'Atrium Coworks',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Teynampet',
    // location: '1st Floor, 581 Anna Salai, Teynampet, Chennai, Tamil Nadu 600006',
    // price: '₹8,499',
    // period: '/ month',
    // priceFormatted: '₹8,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=1665677568486422570',
    // images: ['/images/placeholder.svg']
  // },
  // CHECK: Maps listing 'Trend Works - OMR' rated 4.1 vs card 5.0
  // [hidden: photos not available]
  // {
    // id: 60,
    // name: 'Trend Works',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Perungudi',
    // location: '6th Floor, Arihant Technopolis, 4/293 Rajiv Gandhi Salai (OMR), Perungudi, Chennai, Tamil Nadu 600096',
    // price: '₹11,999',
    // period: '/ month',
    // priceFormatted: '₹11,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=3237644788559771319',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 61,
    // name: 'Trend Works Bristol Tower',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Guindy',
    // location: '4th Floor, Plot No. 10, South Phase, Thiru Vi Ka Industrial Estate, Guindy, Chennai, Tamil Nadu 600032',
    // price: '₹11,999',
    // period: '/ month',
    // priceFormatted: '₹11,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=16793295857958806633',
    // images: ['/images/placeholder.svg']
  // },
  // matched to 'Trend Works - Karuna Conclave' — CoFynd lists the same address (AD 45, Shanthi Colony). Maps rating 4.8 vs card 4.9. Images are from CoFynd
  {
    id: 62,
    name: 'Trend Works',
    badge: 'Popular',
    rating: 4.9,
    area: 'Anna Nagar',
    location: '3rd Floor, AD 45, Shanthi Colony, Anna Nagar, Chennai, Tamil Nadu 600040',
    price: '₹11,999',
    period: '/ month',
    priceFormatted: '₹11,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=10152227497421612070',
    images: [
      '/images/chennai/bbebb9580f3ade.webp',
      '/images/chennai/1e244ea4ea51b4.webp',
      '/images/chennai/c8fad6ae72b0ed.webp',
      '/images/chennai/3a7c14f12b5303.webp',
      '/images/chennai/59ae0f5f5b1bc8.webp'
    ]
  },
  // NOT_VERIFIED: no Works 9to9 listing in Ambattur on Maps (only one in Aminjikarai — see id 51)
  {
    id: 63,
    name: 'Works 9to9',
    badge: 'Premium',
    rating: 4.3,
    area: 'Ambattur',
    location: 'Ambattur , Chennai',
    price: '₹7,999',
    period: '/ Month',
    priceFormatted: '₹7,999 / Month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'NOT_VERIFIED',
    images: [
      '/images/chennai/a580cceae2e5bd.webp',
      '/images/chennai/82fd26db0d49f8.webp',
      '/images/chennai/8503507da561ef.webp',
      '/images/chennai/5fe9933e269493.webp',
      '/images/chennai/3c0218edc2bac5.webp',
      '/images/chennai/f1175ba70c1838.webp'
    ]
  }
];

export const allChennaiOfficeCards = chennaiSpaces;

// "Explore Top Coworking Locations" tiles on the detail page: the busiest areas, each with a photo from one of its spaces.
const areaCounts = chennaiSpaces.reduce((counts, card) => {
  if (card.area) counts[card.area] = (counts[card.area] || 0) + 1;
  return counts;
}, {});
export const topChennaiCoworkingLocations = Object.keys(areaCounts)
  .sort((a, b) => areaCounts[b] - areaCounts[a] || a.localeCompare(b))
  .map((area) => ({ area, image: (chennaiSpaces.find((card) => card.area === area && card.images && card.images.length > 0) || {}).images?.[0] || '' }))
  .filter((location) => location.image)
  .slice(0, 10)
  .map((location, index) => ({ id: index + 1, name: location.area, image: location.image, ctaText: 'Explore Spaces' }));

export const getChennaiOfficeCardById = (id) => findOfficeBySlug(allChennaiOfficeCards, id, 'chennai');
export const getChennaiOfficeSlug = (space) => officePath(allChennaiOfficeCards, space, 'chennai');

export const areas = chennaiAreas;
export const spaces = chennaiSpaces;
export default { areas: chennaiAreas, spaces: chennaiSpaces };