import { findOfficeBySlug, officePath } from '../../common/slug.js';

// All Noida coworking spaces. Every card carries id, name, badge, rating, area, location, price, images, etc.
export const noidaOfficeCards = [
  // [hidden: photos not available]
  // {
    // id: 1,
    // name: 'Workbox',
    // badge: '',
    // rating: null,
    // area: 'Sector 96',
    // location: 'Sector 96, Noida',
    // price: '₹7,499',
    // period: '/ month',
    // priceFormatted: '₹7,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=6497825048180575061',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 2,
    // name: 'BACKSPACE',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=7333449638893815699',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 3,
    // name: 'AltF Joy Tower',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=17134704219138947401',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 4,
    // name: 'Limelight Coworks',
    // badge: '',
    // rating: null,
    // area: 'Sector 127',
    // location: 'Sector 127, Noida',
    // price: '₹6,499',
    // period: '/ Month',
    // priceFormatted: '₹6,499 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=9327804022537462813',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 5,
    // name: 'Superco',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Sector 4',
    // location: 'Sector 4, Greater Noida',
    // price: '₹300',
    // period: '/ hour',
    // priceFormatted: '₹300 / hour',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=7149854329570791114',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 6,
    // name: 'Worcoz A24',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹5,499',
    // period: '/ month',
    // priceFormatted: '₹5,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2801258606987247254',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 7,
    // name: 'Regus Green Boulevard',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹12,499',
    // period: '/ month',
    // priceFormatted: '₹12,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=16399500642265539255',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 8,
    // name: 'Awfis Majestic Omnia',
    // badge: 'Near Metro',
    // rating: 4.0,
    // area: 'Sector 4',
    // location: 'Sector 4, Noida',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2282363462780901904',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 9,
    // name: 'Nukleus',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Sector 142',
    // location: 'Sector 142, Noida',
    // price: '₹6,499',
    // period: '/ month',
    // priceFormatted: '₹6,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=6389556388634462608',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 10,
    // name: '91springboard',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=5038819873067251058',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 11,
    // name: 'Smartworks World Trade Tower',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Sector 16',
    // location: 'Sector 16, Noida',
    // price: '₹7,999',
    // period: '/ month',
    // priceFormatted: '₹7,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=11091553554284956161',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 12,
    // name: 'AltF',
    // badge: 'Premium',
    // rating: 4.8,
    // area: 'Sector 142',
    // location: 'Sector 142, Noida',
    // price: '₹5,999',
    // period: '/ month',
    // priceFormatted: '₹5,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2699411020769895538',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 13,
    // name: 'Awfis Knowledge Boulevard',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=18029115670579868882',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 14,
    // name: 'Akasa Trapezoid IT Park',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹7,499',
    // period: '/ month',
    // priceFormatted: '₹7,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=4639686011133987252',
    // images: ['/images/placeholder.svg']
  // },
  // Photos added 13 Nov 2026 from https://www.coworkingcafe.com/coworking-property/in/up/noida/supremework-coworking-sector-16-126/
  {
    id: 15,
    name: 'SupremeWork',
    badge: 'Premium',
    rating: 4.5,
    area: 'Sector 16',
    location: 'Sector 16, Noida',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: null,
    images: [
      '/images/noida/61c2eda20f04e0.webp',
      '/images/noida/a09d789486d0ab.webp',
      '/images/noida/ab0a9dd9c88383.webp',
      '/images/noida/c0af742f7e2772.webp',
      '/images/noida/6e1cd5d562c225.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 16,
    // name: 'Regus World Trade Tower',
    // badge: 'Premium',
    // rating: 4.3,
    // area: 'Sector 16',
    // location: 'Sector 16, Noida',
    // price: '₹12,999',
    // period: '/ month',
    // priceFormatted: '₹12,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=6836972668310262381',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 17,
    // name: 'Nukleus Bhutani Cyberpark',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹6,499',
    // period: '/ month',
    // priceFormatted: '₹6,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=18182678633391349853',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 18,
    // name: 'Regus Assotech Business Cresterra',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Sector 135',
    // location: 'Sector 135, Noida',
    // price: '₹12,999',
    // period: '/ month',
    // priceFormatted: '₹12,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=4629359163733701764',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 19,
    // name: 'IndiQube Bhutani Cyberpark',
    // badge: 'Premium',
    // rating: 4.6,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹7,999',
    // period: '/ month',
    // priceFormatted: '₹7,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=16069060955668470070',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 20,
    // name: 'Regus Max Towers',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Sector 16',
    // location: 'Sector 16, Noida',
    // price: '₹16,999',
    // period: '/ month',
    // priceFormatted: '₹16,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=3419749645043420571',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 21,
    // name: 'AltF Grovy Optiva',
    // badge: 'Premium',
    // rating: 4.5,
    // area: 'Sector 68',
    // location: 'Sector 68, Noida',
    // price: '₹5,999',
    // period: '/ month',
    // priceFormatted: '₹5,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=1527062355107558247',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 22,
    // name: 'Regus Logix City Center',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Sector 32',
    // location: 'Sector 32, Noida',
    // price: '₹11,999',
    // period: '/ month',
    // priceFormatted: '₹11,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=14325656021897864040',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 23,
    // name: '91Springboard',
    // badge: 'Premium',
    // rating: 4.3,
    // area: 'Sector 2',
    // location: 'Sector 2, Noida',
    // price: '₹7,499',
    // period: '/ month',
    // priceFormatted: '₹7,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=3662961458849445041',
    // images: ['/images/placeholder.svg']
  // },
  // Photos added 13 Nov 2026 from https://www.coworkingcafe.com/coworking-property/in/up/noida/awfis-bhutani-technopark/
  {
    id: 24,
    name: 'Awfis Bhutani Technopark',
    badge: 'Premium',
    rating: 5.0,
    area: 'Sector 127',
    location: 'Sector 127, Noida',
    price: '₹7,999',
    period: '/ month',
    priceFormatted: '₹7,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=12810277232449995846',
    images: [
      '/images/noida/ac33f941f2261e.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 25,
    // name: 'Smartworks Corporate Park',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Sector 125',
    // location: 'Sector 125, Noida',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=4550404541765148195',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 26,
    // name: '91Springboard',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Sector 1',
    // location: 'Sector 1, Noida',
    // price: '₹8,999',
    // period: '/ month',
    // priceFormatted: '₹8,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=7721719209814233526',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 27,
    // name: 'Regus Sovereign Corporate Tower',
    // badge: 'Special Offer',
    // rating: 3.7,
    // area: 'Sector 136',
    // location: 'Sector 136, Noida',
    // price: '₹14,999',
    // period: '/ month',
    // priceFormatted: '₹14,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=9758946750775436429',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 28,
    // name: 'SupremeWork Spring Meadows Business Park',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹5,799',
    // period: '/ month',
    // priceFormatted: '₹5,799 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=10293817156998035907',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 29,
    // name: 'Awfis Bhutani Alphathum',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Sector 90',
    // location: 'Sector 90, Noida',
    // price: '₹7,499',
    // period: '/ month',
    // priceFormatted: '₹7,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=1103776142976001018',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 30,
    // name: 'SupremeWork Logix Park',
    // badge: 'Special Offer',
    // rating: 3.1,
    // area: 'Sector 16',
    // location: 'Sector 16, Noida',
    // price: '₹7,999',
    // period: '/ month',
    // priceFormatted: '₹7,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=13788979476710523939',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 31,
    // name: 'WorkEdge Coworx',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹5,499',
    // period: '/ month',
    // priceFormatted: '₹5,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2624281604684747220',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 32,
    // name: 'Workwings',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=11576920499905668143',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 33,
    // name: 'Awfis Majestic Signia',
    // badge: 'Premium',
    // rating: 4.7,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹7,999',
    // period: '/ month',
    // priceFormatted: '₹7,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=15119876279800274577',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 34,
    // name: 'Ofis Square Iconic Corenthum',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹8,999',
    // period: '/ month',
    // priceFormatted: '₹8,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2731433877623215506',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 35,
    // name: 'Vatika Business Centre',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹12,999',
    // period: '/ month',
    // priceFormatted: '₹12,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=10461180311752664552',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 36,
    // name: 'Worxways',
    // badge: '',
    // rating: null,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹5,500',
    // period: '/ month',
    // priceFormatted: '₹5,500 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=9950897387178352064',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 37,
    // name: 'Incuspaze',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Sector 64',
    // location: 'Sector 64, Noida',
    // price: '₹7,499',
    // period: '/ Month',
    // priceFormatted: '₹7,499 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=17605643744736632436',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 38,
    // name: 'Serenia IHDP Business Park',
    // badge: '',
    // rating: 4.7,
    // area: 'Sector 127',
    // location: 'Sector 127, Noida',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=511125472568401548',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 39,
    // name: 'TigerCubs Incubation',
    // badge: 'Special Offer',
    // rating: 5.0,
    // area: 'Sector 2',
    // location: 'Sector 2, Noida',
    // price: '₹5,499',
    // period: '/ month',
    // priceFormatted: '₹5,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=6870506480286603426',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 40,
    // name: 'Revstart',
    // badge: '',
    // rating: null,
    // area: 'Sec - 125',
    // location: 'Sec - 125, Noida',
    // price: '₹5,000',
    // period: '/ month',
    // priceFormatted: '₹5,000 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=15231822855134857441',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 41,
    // name: 'Usis Biz Park',
    // badge: 'Popular',
    // rating: 4.7,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹5,999',
    // period: '/ month',
    // priceFormatted: '₹5,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=1577536391657812820',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 42,
    // name: 'Etherea',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Sector 90',
    // location: 'Sector 90, Noida',
    // price: '₹8,499',
    // period: '/ month',
    // priceFormatted: '₹8,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=12986363367727717962',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 43,
    // name: 'Let\'s Connect Business Park',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Sector 136',
    // location: 'Sector 136, Noida',
    // price: '₹6,499',
    // period: '/ month',
    // priceFormatted: '₹6,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=17065727386269434451',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 44,
    // name: 'Workspaces by Innova H-57',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹7,499',
    // period: '/ month',
    // priceFormatted: '₹7,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=10298419982885560383',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 45,
    // name: 'Aspirelabs Accelerator',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Sector 1',
    // location: 'Sector 1, Noida',
    // price: '₹7,999',
    // period: '/ Month',
    // priceFormatted: '₹7,999 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=12440644025617445666',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 46,
    // name: 'Worknest',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Sector 3',
    // location: 'Sector 3, Noida',
    // price: '₹8,499',
    // period: '/ month',
    // priceFormatted: '₹8,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2993657821577623825',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 47,
    // name: 'CoWorkZen Bhutani Alphathum',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Sector 90',
    // location: 'Sector 90, Noida',
    // price: '₹5,999',
    // period: '/ month',
    // priceFormatted: '₹5,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=13833517273774651079',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 48,
    // name: 'Incuspaze Corenthum',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=10545171977120299046',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 49,
    // name: 'The Poshmind Spaces Hyde Park Crown',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Sector 78',
    // location: 'Sector 78, Noida',
    // price: '₹6,499',
    // period: '/ month',
    // priceFormatted: '₹6,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=6510949862427838815',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 50,
    // name: 'Incuspaze Fortune One',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Sector 126',
    // location: 'Sector 126, Noida',
    // price: '₹6,499',
    // period: '/ month',
    // priceFormatted: '₹6,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=8707744997479744945',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 51,
    // name: 'Eccopshere',
    // badge: 'Popular',
    // rating: 4.7,
    // area: 'Sector 67',
    // location: 'Sector 67, Noida',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=18110056826746983682',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 52,
    // name: 'Amigo',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Sector 8',
    // location: 'Sector 8, Noida',
    // price: '₹5,999',
    // period: '/ month',
    // priceFormatted: '₹5,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=3394910171844086375',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 53,
    // name: 'Workspaces by Innova A 61',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹7,499',
    // period: '/ month',
    // priceFormatted: '₹7,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=3727837277055924556',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 54,
    // name: 'Co Offiz',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=8772228302065787581',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 55,
    // name: 'Pacepro Co-works',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Sector 8',
    // location: 'Sector 8, Noida',
    // price: '₹5,299',
    // period: '/ month',
    // priceFormatted: '₹5,299 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=8531451022386420461',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 56,
    // name: 'BCogent Coworking i-Thum',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹5,999',
    // period: '/ month',
    // priceFormatted: '₹5,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=17011150840136956930',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 57,
    // name: 'Execube',
    // badge: 'Popular',
    // rating: 4.7,
    // area: 'Sector 4',
    // location: 'Sector 4, Noida',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=3195408705086968929',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 58,
    // name: 'Setu Space',
    // badge: '',
    // rating: null,
    // area: 'Sector-18',
    // location: 'Sector-18, Noida',
    // price: '₹4,999',
    // period: '/ month',
    // priceFormatted: '₹4,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=1619390933480197980',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 59,
    // name: 'The Office Pass',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Sector 3',
    // location: 'Sector 3, Noida',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=12053071757450009186',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 60,
    // name: 'Qbicals',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹6,499',
    // period: '/ month',
    // priceFormatted: '₹6,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2656203795496698434',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 61,
    // name: 'Parexl Workspaces',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹7,499',
    // period: '/ month',
    // priceFormatted: '₹7,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=10687816881711247740',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 62,
    // name: 'Unboxed coworking',
    // badge: 'Popular',
    // rating: null,
    // area: 'Sector 65',
    // location: 'Sector 65, Noid',
    // price: '₹500',
    // period: '/ day',
    // priceFormatted: '₹500 / day',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=6691524411509387052',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 63,
    // name: 'Office On',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Sector 2',
    // location: 'Sector 2, Noida',
    // price: '₹5,499',
    // period: '/ month',
    // priceFormatted: '₹5,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2544041573337421076',
    // images: ['/images/placeholder.svg']
  // },
  // Photos added 13 Nov 2026 from https://www.coworkingcafe.com/coworking-property/in/up/noida/wizworks-ks-corporate-tower
  {
    id: 64,
    name: 'Wizworks KS Corporate Tower',
    badge: 'Popular',
    rating: 4.2,
    area: 'Sector 16',
    location: 'Sector 16, Noida',
    price: '₹9,999',
    period: '/ month',
    priceFormatted: '₹9,999 / month',
    ctaText: 'Get Quote',
    googleMapsUrl: 'https://maps.google.com/?cid=2096928397403875240',
    images: [
      '/images/noida/65b6193667ce11.webp',
      '/images/noida/e66c20618a27e7.webp',
      '/images/noida/5c908fd15c8aa7.webp',
      '/images/noida/d76218ae245697.webp'
    ]
  },
  // [hidden: photos not available]
  // {
    // id: 65,
    // name: 'Sharkspace',
    // badge: 'Popular',
    // rating: 4.7,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹5,499',
    // period: '/ month',
    // priceFormatted: '₹5,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2246047790982294060',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 66,
    // name: 'Workbox',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Sector 96',
    // location: 'Sector 96, Noida',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=6497825048180575061',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 67,
    // name: 'Shahi Cowork',
    // badge: 'Premium',
    // rating: 4.4,
    // area: 'Sector 8',
    // location: 'Sector 8, Noida',
    // price: '₹5,999',
    // period: '/ month',
    // priceFormatted: '₹5,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=17398969607358163299',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 68,
    // name: 'Click Office',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Sector 2',
    // location: 'Sector 2, Noida',
    // price: '₹4,999',
    // period: '/ month',
    // priceFormatted: '₹4,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2708633007078176498',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 69,
    // name: 'WorkNook',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹6,449',
    // period: '/ Month',
    // priceFormatted: '₹6,449 / Month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=16054617381886845487',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 70,
    // name: 'Serv Spaces',
    // badge: 'Popular',
    // rating: 4.1,
    // area: 'Sector 142',
    // location: 'Sector 142, Noida',
    // price: '₹6,499',
    // period: '/ month',
    // priceFormatted: '₹6,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=10304448349838716644',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 71,
    // name: 'Akasa Tapasya Corp Heights',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Sector 126',
    // location: 'Sector 126, Noida',
    // price: '₹7,499',
    // period: '/ month',
    // priceFormatted: '₹7,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=819523155646153060',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 72,
    // name: 'CoWorkZen iThum Tower',
    // badge: 'Popular',
    // rating: 4.9,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹5,999',
    // period: '/ month',
    // priceFormatted: '₹5,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=17614375738707055893',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 73,
    // name: 'Akasa Corenthum',
    // badge: 'Popular',
    // rating: 5.0,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹6,499',
    // period: '/ month',
    // priceFormatted: '₹6,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=9371041114023380762',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 74,
    // name: 'India Accelerator Iconic Corenthum',
    // badge: 'Popular',
    // rating: 4.8,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹8,499',
    // period: '/ month',
    // priceFormatted: '₹8,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=17266180205457593830',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 75,
    // name: 'EFC Sprint Graphix',
    // badge: 'Popular',
    // rating: 4.4,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹7,999',
    // period: '/ month',
    // priceFormatted: '₹7,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=6331053550208009899',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 76,
    // name: 'Innov8 Graphix Tower 2',
    // badge: '',
    // rating: null,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹7,999',
    // period: '/ month',
    // priceFormatted: '₹7,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=14036151075080697895',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 77,
    // name: 'Myworx Zone',
    // badge: 'Popular',
    // rating: 4.0,
    // area: 'Sector 4',
    // location: 'Sector 4, Noida',
    // price: '₹6,499',
    // period: '/ month',
    // priceFormatted: '₹6,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=1668979084603527603',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 78,
    // name: 'Smartworks Logix Cyber Park',
    // badge: 'Popular',
    // rating: 4.3,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=9973679436443067980',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 79,
    // name: 'Tablespaces',
    // badge: '',
    // rating: 3.5,
    // area: 'Sector 94',
    // location: 'Sector 94, Noida',
    // price: '₹25,999',
    // period: '/ month',
    // priceFormatted: '₹25,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=2343439744486042474',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 80,
    // name: 'Let\'s Connect',
    // badge: 'Special Offer',
    // rating: 3.9,
    // area: 'Sector 59',
    // location: 'Sector 59, Noida',
    // price: '₹6,499',
    // period: '/ month',
    // priceFormatted: '₹6,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=12678445405096621593',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 81,
    // name: 'MiQB Executive',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Sector 58',
    // location: 'Sector 58, Noida',
    // price: '₹6,499',
    // period: '/ month',
    // priceFormatted: '₹6,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=18167377721165830116',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 82,
    // name: 'SYNQ WORK',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Sector 16A',
    // location: 'Sector 16A, Noida',
    // price: '₹11,999',
    // period: '/ month',
    // priceFormatted: '₹11,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=9098540273638292801',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 83,
    // name: 'Spacient',
    // badge: '',
    // rating: 5.0,
    // area: 'Sector 16',
    // location: 'Sector 16, Noida',
    // price: '₹7,999',
    // period: '/ month',
    // priceFormatted: '₹7,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=15964233992259948986',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 84,
    // name: 'COWRKS',
    // badge: '',
    // rating: 4.8,
    // area: 'Sector 135',
    // location: 'Sector 135, Noida',
    // price: '₹13,499',
    // period: '/ month',
    // priceFormatted: '₹13,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=12306562017226367098',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 85,
    // name: 'CO OFFIZ',
    // badge: '',
    // rating: 4.7,
    // area: 'Sector 3',
    // location: 'Sector 3, Noida',
    // price: '₹8,999',
    // period: '/ month',
    // priceFormatted: '₹8,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=14122701610901017848',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 86,
    // name: 'Workshala',
    // badge: 'Popular',
    // rating: 4.2,
    // area: 'Sector 3',
    // location: 'Sector 3, Noida',
    // price: '₹5,499',
    // period: '/ month',
    // priceFormatted: '₹5,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=9618413682947116779',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 87,
    // name: 'Classic Converge',
    // badge: '',
    // rating: 5.0,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹8,499',
    // period: '/ month',
    // priceFormatted: '₹8,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=5575382819927191809',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 88,
    // name: 'Bollco Co-working',
    // badge: '',
    // rating: 4.2,
    // area: 'Sector 125',
    // location: 'Sector 125, Noida',
    // price: '₹7,999',
    // period: '/ month',
    // priceFormatted: '₹7,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=5993201844787914294',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 89,
    // name: 'Classic Converge',
    // badge: '',
    // rating: 4.5,
    // area: 'Sector 3',
    // location: 'Sector 3, Noida',
    // price: '₹5,499',
    // period: '/ month',
    // priceFormatted: '₹5,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=1155880413315058679',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 90,
    // name: 'BIZYDESK',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Sector 3',
    // location: 'Sector 3, Noida',
    // price: '₹4,499',
    // period: '/ month',
    // priceFormatted: '₹4,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=18327799262778925783',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 91,
    // name: 'Onward Workspaces',
    // badge: 'Popular',
    // rating: 4.5,
    // area: 'Sector 126',
    // location: 'Sector 126, Noida',
    // price: '₹8,499',
    // period: '/ month',
    // priceFormatted: '₹8,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=12866382019858121052',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 92,
    // name: 'Office Craft Sector 73 Noida',
    // badge: 'Premium',
    // rating: 4.9,
    // area: 'Sector 73',
    // location: 'Sector 73 Noida',
    // price: '',
    // period: '',
    // priceFormatted: '',
    // ctaText: 'Get Quote',
    // googleMapsUrl: null,
    // images: []
  // },
  // [hidden: photos not available]
  // {
    // id: 93,
    // name: 'Table Space DLF Tech Park',
    // badge: '',
    // rating: 4.5,
    // area: 'Sector 143',
    // location: 'Sector 143, Noida',
    // price: '₹29,999',
    // period: '/ month',
    // priceFormatted: '₹29,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=12403400306034305314',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 94,
    // name: 'Nukleus',
    // badge: '',
    // rating: 4.3,
    // area: 'Sector 144',
    // location: 'Sector 144, Noida',
    // price: '₹6,499',
    // period: '/ month',
    // priceFormatted: '₹6,499 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=7137651913352038879',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 95,
    // name: 'Awfis Green Boulevard',
    // badge: '',
    // rating: 4.4,
    // area: 'Sector 62',
    // location: 'Sector 62, Noida',
    // price: '₹10,999',
    // period: '/ month',
    // priceFormatted: '₹10,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=9462880068218831183',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 96,
    // name: 'Workspaces By Innova Pinnacle Tower',
    // badge: '',
    // rating: 4.5,
    // area: 'Sector 142',
    // location: 'Sector 142 Noida',
    // price: '₹7,999',
    // period: '/ month',
    // priceFormatted: '₹7,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=7311207202220185691',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 97,
    // name: 'Nukleus SkymarkOne',
    // badge: '',
    // rating: 4.5,
    // area: 'Sector 98',
    // location: 'Sector 98, Noida',
    // price: '₹9,999',
    // period: '/ month',
    // priceFormatted: '₹9,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=8324274712659491609',
    // images: ['/images/placeholder.svg']
  // },
  // [hidden: photos not available]
  // {
    // id: 98,
    // name: 'Co-offiz',
    // badge: 'Popular',
    // rating: 4.6,
    // area: 'Sector 63',
    // location: 'Sector 63, Noida',
    // price: '₹6,999',
    // period: '/ month',
    // priceFormatted: '₹6,999 / month',
    // ctaText: 'Get Quote',
    // googleMapsUrl: 'https://maps.google.com/?cid=8772228302065787581',
    // images: ['/images/placeholder.svg']
  // }
];

// Area names are written inconsistently in the card data ("Sec - 125", "Sector-18"), so they are normalised to "Sector N" for filtering.
export const normalizeNoidaArea = (area = '') =>
  String(area).trim().replace(/^sec(?:tor)?\s*-?\s*(\d+)$/i, 'Sector $1');

// Filter pills: "All" first, then every area that has spaces, most spaces first.
const areaCounts = noidaOfficeCards.reduce((counts, card) => {
  const area = normalizeNoidaArea(card.area);
  if (area) counts[area] = (counts[area] || 0) + 1;
  return counts;
}, {});
export const noidaAreas = [
  'All',
  ...Object.keys(areaCounts).sort((a, b) => areaCounts[b] - areaCounts[a] || a.localeCompare(b, undefined, { numeric: true }))
];

export const similarNoidaOfficeCards = noidaOfficeCards;
export const allNoidaOfficeCards = noidaOfficeCards;

// Google Maps photo links are served at 1600px; asking for a smaller size keeps the listing light enough that Google does not throttle it.
export const resizeNoidaImage = (url, width = 800, height = 533) =>
  typeof url === 'string' && url.includes('googleusercontent.com')
    ? url.replace(/=w\d+-h\d+-k-no$/, `=w${width}-h${height}-k-no`)
    : url;

// Filter pills (the "All" pill is rendered separately).
export const noidaNeighborhoods = noidaAreas.filter((area) => area !== 'All');

// "Explore Top Coworking Locations" tiles: one per area, with a photo from one of its spaces.
export const topNoidaCoworkingLocations = noidaNeighborhoods.map((area, index) => {
  const withImage = noidaOfficeCards.find((card) => normalizeNoidaArea(card.area) === area && card.images && card.images.length > 0);
  return {
    id: `loc-${index + 1}`,
    name: area,
    title: `Coworking Space in ${area}`,
    image: withImage ? resizeNoidaImage(withImage.images[0], 600, 400) : '',
    ctaText: 'Explore Spaces'
  };
});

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

export const getNoidaOfficeCardById = (id) => findOfficeBySlug(allNoidaOfficeCards, id, 'noida');
export const getNoidaOfficeSlug = (space) => officePath(allNoidaOfficeCards, space, 'noida');
export const noidaSpaces = noidaOfficeCards;
export const areas = noidaAreas;
export const spaces = noidaSpaces;
export default { areas: noidaAreas, spaces: noidaSpaces };