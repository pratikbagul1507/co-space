import { findOfficeBySlug, officePath } from "../../common/slug.js";
/**
 * Ahmedabad Coworking Spaces Matrix Layout Data & Neighborhood Filters
 * All listings (names, addresses, prices, ratings, badges, photos, descriptions, amenities,
 * opening hours and plans) are taken from https://cofynd.com/coworking/ahmedabad
 * (fetched 2026-10-10). Each card keeps its cofynd page in `sourceUrl`.
 * Price = lowest monthly Dedicated Desk / Private Cabin / Office Space plan, as cofynd lists it.
 */

export const ahmedabadNeighborhoods = [
  "SG Highway",
  "Navrangpura",
  "Vastrapur",
  "Prahlad Nagar",
  "Satellite",
  "Ellisbridge",
  "Makarba",
  "Bopal",
  "Thaltej",
  "Sindhu Bhavan Road",
  "Sola",
  "Nikol"
];

// ============================================================================
// Page 1
// ============================================================================
export const ahmedabadOfficeCards = [
  {
    "name": "Awfis Coworking",
    "badge": "Trending",
    "rating": 4.5,
    "area": "SG Highway",
    "location": "Sindhu Bhavan Road, Ahmedabad",
    "price": "₹10,000",
    "period": "/ month",
    "priceFormatted": "₹10,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/7e0343cbd21d6d.webp",
      "/images/ahmedabad/4ca20e8509039a.webp",
      "/images/ahmedabad/2ca17e93af4d08.webp",
      "/images/ahmedabad/03b1a2577da46e.webp",
      "/images/ahmedabad/298077a1685989.webp",
      "/images/ahmedabad/6d13cdd0613905.webp"
    ],
    "address": "Sindhu Bhavan Road, Ahmedabad",
    "landmark": "Thaltej Metro Station",
    "description": "Step into our center, where modern amenities meet sleek design. Here we offer spacious meeting rooms equipped with state-of-the-art infrastructure, perfect for hosting your team meetings and brainstorming sessions. With high-quality video projection and conferencing facilities, collaboration has never been easier. Whether you're planning, strategizing, or mapping out your next big idea, our dynamic work environment is designed to foster teamwork and productivity.",
    "amenities": [
      "Community Events",
      "Printer & Scanner",
      "Refrigerator",
      "Housekeeping",
      "Wi-Fi",
      "Cafe",
      "Coffee & Beverages",
      "24x7 Security",
      "Power Backup",
      "Air-Conditioning",
      "CCTV",
      "Reception",
      "Meeting Rooms",
      "Meeting Room",
      "Video Conferencing Capabilities",
      "Workshops",
      "Parking",
      "Lift",
      "Lounge"
    ],
    "hours": {
      "monday": {
        "from": "08:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "08:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 505,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 10000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 10000,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 849,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 1199,
        "duration": "month"
      }
    ],
    "brandName": "Awfis",
    "latitude": 23.048833673834295,
    "longitude": 72.50869477722225,
    "sourceUrl": "https://cofynd.com/coworking/awfis-space-solutions-sindhu-bhavan-road",
    "cofyndId": "6645f2ef0c3fd2f8ee2b3707",
    "locality": "Sindhu Bhavan Road",
    "id": 1
  },
  {
    "name": "Awfis Coworking",
    "badge": "Premium Space",
    "rating": 4.3,
    "area": "SG Highway",
    "location": "SG Highway, Ahmedabad",
    "price": "₹8,999",
    "period": "/ month",
    "priceFormatted": "₹8,999 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/e25b9276e24109.webp",
      "/images/ahmedabad/772dc33d8fb9aa.webp",
      "/images/ahmedabad/30ef704e36aa4b.webp",
      "/images/ahmedabad/f4cea78119bcd0.webp",
      "/images/ahmedabad/f2ca1209b7c282.webp"
    ],
    "address": "SG Highway, Ahmedabad",
    "landmark": null,
    "description": "Spread across 25,000 sq ft, our latest centre is strategically situated in the heart of Ahmedabad's commercial business district at RE11, Iskon-Ambli Road. With over 500 workstations, 4 meeting rooms and 1 large cafeteria with live food counters, this plush workspace spreads across 2 floors and is located just off S.G. Highway and in close proximity to Karnavati club, Science city, and SP ring road. This centre is easily accessible from all public transport. This centre provides fully functional, tech enabled, new age work environment to suit the needs of startups, freelancers and corporates. The interiors are beautifully done to provide an inspirational and productive work atmosphere. The seating plan includes premium cabins, with pedestal storage, lockers, whiteboards, pinup boards etc. The collaboration zone consists of meeting lounges, meeting pods, sofa seating and provides you with the right activity-based ambience. This centre has a fully functional cafeteria, housekeeping service, dedicated centre manager & parking facility. It is completely secure with entry allowed only through NFC access cards and has CCTV coverage. Our members have access to hi-tech infrastructure like Video Projection, Video Conferencing, High Speed Internet and Laser Printing, complimentary tea/coffee and meeting room credits. Awfis Rewards program offers access to wide range of benefits for our members.",
    "amenities": [
      "Community Events",
      "Printer & Scanner",
      "Refrigerator",
      "Housekeeping",
      "Wi-Fi",
      "Cafe",
      "Coffee & Beverages",
      "24x7 Security",
      "Power Backup",
      "Air-Conditioning",
      "CCTV",
      "Reception",
      "Meeting Room",
      "Meeting Rooms",
      "Video Conferencing Capabilities",
      "Workshops",
      "Lift",
      "Lounge"
    ],
    "hours": {
      "monday": {
        "from": "08:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "08:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 400,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 9000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 9000,
        "duration": "month"
      },
      {
        "title": "Office Space",
        "price": 8999,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 849,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 1199,
        "duration": "month"
      }
    ],
    "brandName": "Awfis",
    "latitude": 23.097626455030905,
    "longitude": 72.53181787633822,
    "sourceUrl": "https://cofynd.com/coworking/awfis-space-solutions-ahmedabad-sg-highway",
    "cofyndId": "6645edc90c3fd2f8ee281299",
    "locality": "SG Highway",
    "id": 2
  },
  {
    "name": "Connekt",
    "badge": null,
    "rating": null,
    "area": "Navrangpura",
    "location": "Memnagar, Ahmedabad",
    "price": "₹9,000",
    "period": "/ month",
    "priceFormatted": "₹9,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/c5a123bbf36b5e.webp",
      "/images/ahmedabad/c2429b42300cca.webp",
      "/images/ahmedabad/0962792505c433.webp",
      "/images/ahmedabad/eac0b48da9b80f.webp",
      "/images/ahmedabad/c83a4daacdb9fd.webp"
    ],
    "address": "Memnagar, Ahmedabad",
    "landmark": null,
    "description": "Connekt Ahmedabad has been designed to cater all types of ventures. It comprises private cabins, hot desks and dedicated desks with all the office essentials. This beautifully designed workspace is equipped with modern amenities such as unlimited beverages, high-speed internet, printer, scanner, photocopy, cafeteria, phone booth, housekeeping service, sufficient air conditioning, event space, conference rooms, maintenance and support etc. It is easily accessible from all the main roads, business centres and metros. The surrounding area is bustled with cinemas, food outlets, banks, cricket grounds, parks, gardens etc. This workspace increases your work productivity and efficiency effortlessly.",
    "amenities": [],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 250,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 7000,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 9000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 10200,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 749,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 899,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 999,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0486846,
    "longitude": 72.52499999999999,
    "sourceUrl": "https://cofynd.com/coworking/connekt-ahmedabad",
    "cofyndId": "5fdb41491be4d8562d3be87d",
    "locality": "Navrangpura",
    "id": 3
  },
  {
    "name": "Incuspaze",
    "badge": null,
    "rating": null,
    "area": "Navrangpura",
    "location": "Vijay Cross Road, Ahmedabad",
    "price": "₹7,500",
    "period": "/ month",
    "priceFormatted": "₹7,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/4b6380a27f0d4b.webp",
      "/images/ahmedabad/8ddd20eea2c39c.webp",
      "/images/ahmedabad/212ae878903f3d.webp",
      "/images/ahmedabad/f71fde7f701940.webp",
      "/images/ahmedabad/875ee53beba95e.webp"
    ],
    "address": "Vijay Cross Road, Ahmedabad",
    "landmark": null,
    "description": "Incuspaze on Vijay Cross Road is a fully-equipped workspace ideal for freelancers, startups and SMEs. It gives you options to work for a day, month or longer periods from Day Passes, Dedicated Desks and Private Cabins. It also offers Virtual Offices for GST registration, business registration and mailing address. There is also a Game area where you can relax after a hard day at work.",
    "amenities": [
      "Air-Conditioning",
      "Bike Parking",
      "Parking"
    ],
    "hours": {
      "monday": {
        "from": "08:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "08:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "08:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      }
    },
    "seats": 300,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 7500,
        "duration": "month"
      },
      {
        "title": "Virtual Office",
        "price": 18000,
        "duration": "year"
      },
      {
        "title": "Private Cabin",
        "price": 9000,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 999,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 1099,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 2499,
        "duration": "month"
      }
    ],
    "brandName": "Incuspaze",
    "latitude": 23.0426736,
    "longitude": 72.5488147,
    "sourceUrl": "https://cofynd.com/coworking/incuspaze-vijay-cross-road",
    "cofyndId": "5f7d4d6e8c4e6961990e6ae6",
    "locality": "Navrangpura",
    "id": 4
  },
  {
    "name": "DevX",
    "badge": null,
    "rating": null,
    "area": "Vastrapur",
    "location": "Vastrapur, Ahmedabad",
    "price": "₹7,500",
    "period": "/ month",
    "priceFormatted": "₹7,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/c5d7f2f0d15c4d.webp",
      "/images/ahmedabad/44616825e2279e.webp",
      "/images/ahmedabad/1cefc4cafba9e3.webp",
      "/images/ahmedabad/f51dae5307b8a9.webp",
      "/images/ahmedabad/79aadcb57fb389.webp"
    ],
    "address": "Vastrapur, Ahmedabad",
    "landmark": null,
    "description": "Welcome to DevX's Ahmedabad working centre, a ready-to-use coworking space. It offers flexi desks, dedicated desks, private cabins, manager cabins, meeting rooms, event rooms, training rooms and conference rooms for various business purposes. This sophisticated and professional coworking space boasts state of the art amenities such as reception, tea & coffee, networking events, parking area, cafeteria, daycare & fitness, security, lounge & games etc. It is located in close proximity to various banks, ATMs, hospitals and bus stations. A plethora of opportunities are waiting for you at Teal Clock House. Book now!",
    "amenities": [],
    "hours": {
      "monday": {
        "from": "12:00 AM",
        "to": "12:00 PM",
        "closed": false,
        "open24": true
      },
      "saturday": {
        "from": "12:00 AM",
        "to": "12:00 PM",
        "closed": false,
        "open24": true
      },
      "sunday": {
        "from": "12:00 AM",
        "to": "12:00 PM",
        "closed": false,
        "open24": true
      }
    },
    "seats": 190,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 6500,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 7500,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 999,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 1099,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 2499,
        "duration": "month"
      }
    ],
    "brandName": "Devx",
    "latitude": 23.030633,
    "longitude": 72.5302038,
    "sourceUrl": "https://cofynd.com/coworking/devx-ahmedabad",
    "cofyndId": "5f7af5758c4e6961990e625d",
    "locality": "Vastrapur",
    "id": 5
  },
  {
    "name": "Opulence",
    "badge": null,
    "rating": null,
    "area": "Vastrapur",
    "location": "Vikram Nagar, Ahmedabad",
    "price": "₹9,500",
    "period": "/ month",
    "priceFormatted": "₹9,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/7c33298a200d58.webp",
      "/images/ahmedabad/0b247ea4aaac59.webp",
      "/images/ahmedabad/747274ca551306.webp",
      "/images/ahmedabad/712d05166a46e1.webp",
      "/images/ahmedabad/b8644b0bb785cd.webp"
    ],
    "address": "Vikram Nagar, Ahmedabad",
    "landmark": null,
    "description": "Opulence Privilon is a 180 seater workspace located on Iscon Cross Road, Ahmedabad, Gujarat. It offers hot desks, dedicated desks, private cabins, manager cabins & day passes with state-of-the-art amenities like spacious rooms, complete CCTV surveillance, centralized air conditioning, huge pantry area, car parking, events space, trained housekeeping, cafeteria, regular sanitization and high-speed internet connection among others. Prominent residential localities, schools, hospitals, grocery stores and recreational spots lie in the vicinity. Located in the western part of the city, the space also offers smooth connectivity with all modes of transport.",
    "amenities": [],
    "hours": {
      "monday": {
        "from": "12:00 AM",
        "to": "12:00 PM",
        "closed": false,
        "open24": true
      },
      "saturday": {
        "from": "12:00 AM",
        "to": "12:00 PM",
        "closed": false,
        "open24": true
      },
      "sunday": {
        "from": "12:00 AM",
        "to": "12:00 PM",
        "closed": false,
        "open24": true
      }
    },
    "seats": 200,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 8500,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 9500,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 10000,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 5499,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 5499,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 5499,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0278725,
    "longitude": 72.5055751,
    "sourceUrl": "https://cofynd.com/coworking/opulence-privilon",
    "cofyndId": "5f7b196a8c4e6961990e64b9",
    "locality": "Vikram Nagar",
    "id": 6
  },
  {
    "name": "312 Sangrilla",
    "badge": null,
    "rating": null,
    "area": "Prahlad Nagar",
    "location": "Shyamal Cross Road, Ahmedabad",
    "price": "₹7,000",
    "period": "/ month",
    "priceFormatted": "₹7,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/ddc74ad45f7b66.webp",
      "/images/ahmedabad/03607c8c58e28d.webp",
      "/images/ahmedabad/e8d02ea35d62dc.webp",
      "/images/ahmedabad/72b0e33427030a.webp",
      "/images/ahmedabad/46eccb84728229.webp"
    ],
    "address": "Shyamal Cross Road, Ahmedabad",
    "landmark": null,
    "description": "312 Sangrilla Complex is ideal for freelancers, startups and small businesses. It offers all flexible seating options equipped with a wide range of office amenities from High-Speed Wifi, Tea, Coffee, Printer, 24 hrs access, Meeting Rooms and Parking Space. Centrally located near Shyamal Cross Road, this space has easy access to all local modes of transport.",
    "amenities": [],
    "hours": {
      "monday": {
        "from": "",
        "to": "",
        "closed": false,
        "open24": true
      },
      "saturday": {
        "from": "",
        "to": "",
        "closed": false,
        "open24": true
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 50,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 15000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 7000,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 999,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 1099,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 2499,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.012023,
    "longitude": 72.528415,
    "sourceUrl": "https://cofynd.com/coworking/312-sangrilla-complex",
    "cofyndId": "5f7b1e5b8c4e6961990e64cc",
    "locality": "Prahlad Nagar",
    "id": 7
  },
  {
    "name": "Miswa Coworking",
    "badge": null,
    "rating": null,
    "area": "Satellite",
    "location": "Ratnanjali Square, Jodhpur, Satellite, Ahmedabad",
    "price": "₹5,000",
    "period": "/ month",
    "priceFormatted": "₹5,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/d50a4d4c955d6d.webp",
      "/images/ahmedabad/03d46c4704899c.webp",
      "/images/ahmedabad/74282046009f61.webp",
      "/images/ahmedabad/7b3ed66a7047e4.webp"
    ],
    "address": "Ratnanjali Square, Jodhpur, Satellite, Ahmedabad",
    "landmark": null,
    "description": "Miswa Coworking is a newly launched shared office space in Jodhpur Satellite, Gandhinagar. It is best in a class flexible workspace, in the heart of Gandhinagar, near Jivraj Park Metro Station. This is a premium coworking space for freelancers, small-scale businesses, and GenZ entrepreneurs with a variety of hot desks & dedicated desks. Miswa Coworking is a flawless option to rent flexible workspace and virtual office space, starting from just INR 4,200/month.\nIn addition, Miswa Coworking - Gandhinagar is equipped with high-end facilities and offers housekeeping assistance, business-grade internet, parking space, bike racks, security staff, and a lot more with the subscription of the desk. Try it out and book your desk in Miswa Coworking - Gandhinagar now with CoFynd with exciting coupons.",
    "amenities": [],
    "hours": {
      "monday": {
        "from": "10:00 AM",
        "to": "10:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "10:00 AM",
        "to": "10:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 9,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 4200,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 5000,
        "duration": "month"
      }
    ],
    "brandName": null,
    "latitude": 23.0144586,
    "longitude": 72.5173852,
    "sourceUrl": "https://cofynd.com/coworking/miswa-coworking-satellite",
    "cofyndId": "64119003c69694731aab96e2",
    "locality": "Satellite",
    "id": 8
  }
];

// ============================================================================
// Page 1 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const moreAhmedabadOfficeCards = [
  {
    "name": "Samaan Complex",
    "badge": null,
    "rating": null,
    "area": "Satellite",
    "location": "Samaan Complex, Ahmedabad",
    "price": "₹5,000",
    "period": "/ month",
    "priceFormatted": "₹5,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/99bf471d1452aa.webp",
      "/images/ahmedabad/c3397c32789242.webp",
      "/images/ahmedabad/e4afc570bbfffb.webp",
      "/images/ahmedabad/d6ef27cd640263.webp",
      "/images/ahmedabad/584eb0962e019f.webp"
    ],
    "address": "Samaan Complex, Ahmedabad",
    "landmark": null,
    "description": "Samaan Complex is a mind-blowing coworking space located in Ahmedabad's Satellite. This is a small size shared office space with a wide variety of private & managerial cabins. It also offers you access to conference rooms, high-speed WiFi, parking space, wellness rooms, event space, unique common areas, phone booths, printing facilities, etc. This coworking space looks glittering in the evening as the space turns into an exciting night with fav bars & restaurants nearby.\nIn addition to surroundings, it also has flea markets, exhibitions & food festivals in the vicinity which makes it a premier place to work elegantly. Furthermore, Samaan Complex is located in the heart of the city, just off to the Sudarshan Bungalows bus stop & only a 10-minute drive from Vastrapur railway station. Explore it out and book your seats now in Samaan Complex with CoFynd at only INR 5,000.",
    "amenities": [
      "Printer & Scanner",
      "Air-Conditioning",
      "Wi-Fi"
    ],
    "hours": {
      "monday": {
        "from": "10:00 AM",
        "to": "07:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "10:00 AM",
        "to": "07:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 9,
    "plans": [
      {
        "title": "Private Cabin",
        "price": 5000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coliving",
    "latitude": 23.02998685,
    "longitude": 72.526801462,
    "sourceUrl": "https://cofynd.com/coworking/samaan-complex-coworking",
    "cofyndId": "64252ca39bce2737a7a9e78d",
    "locality": "Satellite",
    "id": 9
  },
  {
    "name": "5B Colab",
    "badge": null,
    "rating": null,
    "area": "Ellisbridge",
    "location": "Vishwabharti society, Ahmedabad",
    "price": "₹8,000",
    "period": "/ month",
    "priceFormatted": "₹8,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/7bf35aee05a3c9.webp",
      "/images/ahmedabad/433210d5a2b23a.webp",
      "/images/ahmedabad/cbbbed16226d73.webp",
      "/images/ahmedabad/075426864c30cb.webp",
      "/images/ahmedabad/b2fb36294bce90.webp",
      "/images/ahmedabad/3051b6110bc7bd.webp"
    ],
    "address": "Vishwabharti society, Ahmedabad",
    "landmark": null,
    "description": "5B Colab is a thriving community of freelancers, professionals and small businesses. It offers Day Passes, Hot Desks and Dedicated Desks with a number of amenities like High-Speed Wifi, Printer, Tea, Coffee, Meeting Rooms, Parking Space and various networking opportunities. 5B Colab is the perfect place to grow your business and skills. So, join 5B Colab in Ellisbridge and put your business into the action.",
    "amenities": [],
    "hours": {
      "monday": {
        "from": "10:00 AM",
        "to": "07:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "10:00 AM",
        "to": "07:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 40,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 6500,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 8000,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 999,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 1099,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 2499,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.031569,
    "longitude": 72.559113,
    "sourceUrl": "https://cofynd.com/coworking/5b-colab-ahmedabad",
    "cofyndId": "5f7b040c8c4e6961990e643d",
    "locality": "Ellisbridge",
    "id": 10
  },
  {
    "name": "D9ITHUB",
    "badge": null,
    "rating": null,
    "area": "Ellisbridge",
    "location": "Nehru Nagar, Ahmedabad",
    "price": "₹6,000",
    "period": "/ month",
    "priceFormatted": "₹6,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/34018bdbc01845.webp",
      "/images/ahmedabad/6353f24adcdcbc.webp",
      "/images/ahmedabad/47aa0e85bd170f.webp",
      "/images/ahmedabad/4e6a15aba04cff.webp",
      "/images/ahmedabad/c1567b97a476a2.webp",
      "/images/ahmedabad/d5d3c56646b3a8.webp"
    ],
    "address": "Nehru Nagar, Ahmedabad",
    "landmark": null,
    "description": "D9ithHub is a mind-blowing coworking space located in Nehru Nagar, Ahmedabad. This workspace is offering a wide-range of seating arrangements such as hot desks, dedicated desks, manager cabins, meeting rooms, etc all are budget-friendly. \nThis coworking space offers a wide range of modern amenities such as ample parking space, recreational facilities which include AC, Internet, Atrium Ara, etc along with meeting rooms at ₹4500/- per day for 5-6 people. Reserve this amazing workspace and start your business journey in a collaborative environment with people from all walks of life.",
    "amenities": [
      "Air-Conditioning",
      "Bathroom",
      "Bike Parking",
      "Cupboard",
      "Parking",
      "CCTV",
      "24x7 Security",
      "Power Backup",
      "Reception"
    ],
    "hours": {
      "monday": {
        "from": "09:30 AM",
        "to": "07:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 50,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 5500,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 6000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coliving",
    "latitude": 23.0607859,
    "longitude": 72.5317619,
    "sourceUrl": "https://cofynd.com/coworking/d9ithhub-ahemdabad",
    "cofyndId": "62f0e5479c58b604bf5afd4a",
    "locality": "Nehru Nagar",
    "id": 11
  },
  {
    "name": "Business park",
    "badge": null,
    "rating": null,
    "area": "Makarba",
    "location": "Makarba, Ahmedabad",
    "price": "₹5,000",
    "period": "/ month",
    "priceFormatted": "₹5,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/8f5ca6b0e591b0.webp",
      "/images/ahmedabad/5127c09fe8466d.webp",
      "/images/ahmedabad/f37032fd6e7ace.webp",
      "/images/ahmedabad/86e1c206725827.webp",
      "/images/ahmedabad/e8ac98ce0d565f.webp"
    ],
    "address": "Makarba, Ahmedabad",
    "landmark": null,
    "description": "It’s designed for all working professional who want there own desk for co working space and one boss cabin the location of the following co working space is at a very good location near by sg highway and corporate road, its a good place for all the freelance to work peacefully.",
    "amenities": [
      "Wi-Fi",
      "Coffee & Beverages",
      "Meeting Rooms"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 8,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 5000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 10000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 22.997557830363352,
    "longitude": 72.50263637642918,
    "sourceUrl": "https://cofynd.com/coworking/business-park-makarba-ahmedabad",
    "cofyndId": "6517cef694b30a410b2519dd",
    "locality": "Makarba",
    "id": 12
  },
  {
    "name": "Pravel Coworking",
    "badge": null,
    "rating": null,
    "area": "Bopal",
    "location": "Bopal, Ahmedabad",
    "price": "₹5,000",
    "period": "/ month",
    "priceFormatted": "₹5,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/2fe5a3a3353412.webp",
      "/images/ahmedabad/71df188c4d7cd0.webp",
      "/images/ahmedabad/d194cb43c0d2fe.webp",
      "/images/ahmedabad/b54e3ac6d60c2d.webp",
      "/images/ahmedabad/8d6ba29d3b56e4.webp"
    ],
    "address": "Bopal, Ahmedabad",
    "landmark": "Thaltej Metro Station",
    "description": "Pravel is an extraordinary coworking space located near TRP mall, Bhopal, Ahmedabad. This space is exclusively designed for all working professionals, startups, freelancers, and more. This seems to be a perfect place to collaborate and build new connections with people from different professional backgrounds.\nIt comprises an expansive collection of setting arrangements like dedicated desks, private cabins, and more starting from ₹5000/month. Moreover, the entire workspace is equipped with modern amenities & facilities like high-speed internet, 24*7 power backup, reserved parking space, CCTV surveillance, a cafeteria, air-conditioned work areas, top-class housekeeping services, a lounge, and more. \nThis workspace is close to various locations, such as TRP mall(shopping complex), TRP mall movie theatre, Central Park, H2O cafe, 369 the cafe & restaurant, Saraswati multispecialty hospital, AUROVILLE- All about the food. The nearest railway station to this location is Ambli Road & Goraghuma, both within a 7-10 km of radius. Explore CoFynd to know more about this coworking space and reserve the best suitable space for your business at no brokerage fee.",
    "amenities": [
      "Meeting Rooms",
      "Printer & Scanner",
      "Parking",
      "Bike Parking",
      "Power Backup",
      "Air-Conditioning",
      "Lift",
      "Housekeeping",
      "24x7 Security",
      "Wi-Fi",
      "Gym",
      "Cafe",
      "Game Zone",
      "Cupboard",
      "Reception"
    ],
    "hours": {
      "monday": {
        "from": "10:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "10:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 6,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 5000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 10000,
        "duration": "month"
      }
    ],
    "brandName": null,
    "latitude": 23.0314065,
    "longitude": 72.4709135,
    "sourceUrl": "https://cofynd.com/coworking/pravel-coworking-ahmedabad",
    "cofyndId": "63f70654381a176f650fdc8f",
    "locality": "Bopal",
    "id": 13
  },
  {
    "name": "SoBo Center",
    "badge": null,
    "rating": null,
    "area": "Bopal",
    "location": "South Bopal, Ahmedabad",
    "price": "₹3,500",
    "period": "/ month",
    "priceFormatted": "₹3,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/fa20b98c86bc7b.webp",
      "/images/ahmedabad/e09d338c0664fa.webp",
      "/images/ahmedabad/923e42e43d9b03.webp",
      "/images/ahmedabad/bd7150b7819cf2.webp"
    ],
    "address": "South Bopal, Ahmedabad",
    "landmark": "Thaltej",
    "description": "Well-known Sobo Center South Bopal, well furnished with A C natural air window good sunlight, private washroom, easy approach to Spring Road, parking,24X7 access .restaurants tea coffee easily available in Sobo Center, users friendly property, WIFI, 24X7 power, safe and secure, silent zone, no any disturbance",
    "amenities": [
      "Printer & Scanner",
      "Parking",
      "Bike Parking",
      "Power Backup",
      "Air-Conditioning",
      "Lift",
      "Housekeeping",
      "24x7 Security",
      "Wi-Fi",
      "CCTV",
      "Cafe",
      "Refrigerator",
      "Cupboard"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "11:45 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "10:45 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "09:00 AM",
        "to": "11:45 PM",
        "closed": false,
        "open24": false
      }
    },
    "seats": 5,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 3500,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 15000,
        "duration": "month"
      },
      {
        "title": "Hot Desk",
        "price": 3000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0172232,
    "longitude": 72.4756136,
    "sourceUrl": "https://cofynd.com/coworking/sobo-center-south-bopal-ahmedabad",
    "cofyndId": "65a78783ba0273726c87de0e",
    "locality": "South Bopal",
    "id": 14
  },
  {
    "name": "Karma Workspaces",
    "badge": null,
    "rating": null,
    "area": "Vastrapur",
    "location": "Shivarth THE ACE, Ahmedabad",
    "price": "₹10,500",
    "period": "/ month",
    "priceFormatted": "₹10,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/c6c00fa324d72a.webp",
      "/images/ahmedabad/ce3c5c7e37341e.webp",
      "/images/ahmedabad/61d4a954e80bcb.webp",
      "/images/ahmedabad/25eb9042bb3f8f.webp",
      "/images/ahmedabad/569437e49ee6d5.webp"
    ],
    "address": "Shivarth THE ACE, Ahmedabad",
    "landmark": null,
    "description": "Karma Workspaces is a well-designed and fully-furnished workspace located in Ahmedabad. It provides dedicated desks, hot desks, private cabins and day passes at a competitive price. It comes along with premium amenities such as premium location, ergonomic furniture, captivating client lounge, fast-speed wifi connectivity, high-level security, power backup, beverages, air conditioning, lift, car parking area and much more. The nearest metro station to this well-constructed workspace is Thaltej Metro Station. The railway station is 25 minutes away and S.G. Highway is 1 minute away from this centre. Breathe in the aroma of fresh coffee and stay productive all day long. Hurry up and book now!",
    "amenities": [
      "Air-Conditioning",
      "Bike Parking",
      "Parking"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "07:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "07:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 150,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 7500,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 10500,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 12000,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 999,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 1099,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 2499,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0401975,
    "longitude": 72.503796,
    "sourceUrl": "https://cofynd.com/coworking/karma-workspaces",
    "cofyndId": "5f7d4ea28c4e6961990e6b18",
    "locality": "Vastrapur",
    "id": 15
  },
  {
    "name": "Paragraph",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "S.G. Highway, Ahmedabad",
    "price": "₹15,899",
    "period": "/ month",
    "priceFormatted": "₹15,899 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/4747fd92f2160e.webp",
      "/images/ahmedabad/17b16211ae98ff.webp",
      "/images/ahmedabad/af3f5cf32ee5bf.webp",
      "/images/ahmedabad/8d579e08888ab4.webp",
      "/images/ahmedabad/f7454de76bbc47.webp",
      "/images/ahmedabad/3f9a5266238b75.webp"
    ],
    "address": "S.G. Highway, Ahmedabad",
    "landmark": null,
    "description": "Paragraph Coworking is an iconic workspace located near Novotel hotel, Ahmadabad. It is designed with a classy interior, stylish standing desks, Ergonomic chairs, polished wooden furnishings and more. This elegant workspace offers private cabins for better privacy and focus, hot desks for good links and connection, and dedicated desks for a superior collaborating working environment.\nIt is ideal for new companies, working professionals, freelancers, corporate and large enterprises. Along with this, you also get access to high-quality meeting rooms for team or client meetups on an hourly basis. Come and experience a healthy and encouraging working environment at the Paragraph Coworking. Located in a prime location, it provides easy access to each mode of transport like cabs, auto and bus. Expand your business with us today, do not wait anymore. Book now!",
    "amenities": [],
    "hours": {
      "monday": {
        "from": "12:00 AM",
        "to": "12:00 PM",
        "closed": false,
        "open24": true
      },
      "saturday": {
        "from": "12:00 AM",
        "to": "12:00 PM",
        "closed": false,
        "open24": true
      },
      "sunday": {
        "from": "12:00 AM",
        "to": "12:00 PM",
        "closed": false,
        "open24": true
      }
    },
    "seats": 66,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 15899,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 22000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0230532,
    "longitude": 72.5067671,
    "sourceUrl": "https://cofynd.com/coworking/paragraph",
    "cofyndId": "5f7af3eb8c4e6961990e621a",
    "locality": "SG Highway",
    "id": 16
  }
];

// Content of the "Discover your perfect workspace" banner (title, subtitle, button text, background photo).
export const perfectWorkspaceBanner = {
  "title": "Discover your perfect workspace with Mycoworking",
  "subtitle": "Explore Flexible Coworking Solutions, Premium Amenities, and Prime Locations Across India",
  "ctaText": "Enquire Now",
  "bgImage": "/images/agartala/cd75d854faa96b.webp"
};

// ============================================================================
// Page 1 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const finalAhmedabadOfficeCards = [
  {
    "name": "The Address",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "SG Highway, Ahmedabad",
    "price": "₹9,500",
    "period": "/ month",
    "priceFormatted": "₹9,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/c2a33533bc478d.webp",
      "/images/ahmedabad/e26b260c080871.webp",
      "/images/ahmedabad/f2f53bd254f020.webp",
      "/images/ahmedabad/aba6442ff4b099.webp",
      "/images/ahmedabad/fd86f83bdcccc0.webp"
    ],
    "address": "SG Highway, Ahmedabad",
    "landmark": null,
    "description": "The Address Coworking space is a brilliant and well-managed workspace located in the largest hub of cotton textiles, Ahmedabad. This workspace is exclusively designed with the mesmerizing business class interior, sharp wooden furnishing, comfortable sitting space and more. It offers private cabins, dedicated desks and hot desks for a superior collaborating working environment. Apart from this, the complete workspace is secured with CCTV coverage, entry allowed through access to touch cards, high-speed wifi available, etc.\nThe Address Coworking space is perfect for startups, working professionals, freelancers, corporate and large enterprises. Along with this, you also get access to high-quality meeting rooms with complete facilities for team members like printing facilities. Get ready to amplify your efficiency in a well-furnished space dedicated to proper cleaning, complete sanitized and trained staff and workers.\nMoreover, It offers smooth connectivity to well-known areas of Ahmedabad such as Gandhi Nagar Highway, S.G Road, and so on. If you are looking for a healthy, productive and growing working environment this workplace fits you. Allow us to schedule a free visit today.",
    "amenities": [],
    "hours": {
      "monday": {
        "from": "12:00 AM",
        "to": "12:00 PM",
        "closed": false,
        "open24": true
      },
      "saturday": {
        "from": "12:00 AM",
        "to": "12:00 PM",
        "closed": false,
        "open24": true
      },
      "sunday": {
        "from": "12:00 AM",
        "to": "12:00 PM",
        "closed": false,
        "open24": true
      }
    },
    "seats": 209,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 9500,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 9500,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 10000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0032247,
    "longitude": 72.50141099999999,
    "sourceUrl": "https://cofynd.com/coworking/the-address",
    "cofyndId": "5f7b001f8c4e6961990e63da",
    "locality": "SG Highway",
    "id": 17
  },
  {
    "name": "Incuspaze The First",
    "badge": null,
    "rating": null,
    "area": "Vastrapur",
    "location": "Vastrapur, Ahmedabad",
    "price": "₹6,600",
    "period": "/ month",
    "priceFormatted": "₹6,600 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/3839e2ec2f31a8.webp",
      "/images/ahmedabad/ebd1864910cb61.webp",
      "/images/ahmedabad/49aa9882556980.webp",
      "/images/ahmedabad/eff6d943ed7666.webp",
      "/images/ahmedabad/18ff97f8281dc0.webp"
    ],
    "address": "Vastrapur, Ahmedabad",
    "landmark": null,
    "description": "Located in the largest Hub of textile centres Ahmedabad, Incuspaze - The first is a vibrant Coworking space for all kinds of business. Our modern workspace is equipped with a wonderful business class interior, polished classy furnishing, comfortable chairs and desks etc. This premium and well-designed Coworking space offers furnished dedicated desks, beautiful private cabins and professional manager cabins. Apart from this, the working environment is enthusiastic and smooth to increase your productivity, growth, and efficiency.\nIncuspaze- The First is a great place for startups, entrepreneurs, freelancers and SMEs. Moreover, a wide range of amenities is available such as high-speed wifi, unlimited tea/coffee, scanner, air-conditioning, housekeeping etc. You also get tech-enabled meeting rooms for (4 seaters) and conference rooms for (16 seaters) to conduct seminars, meetings, sessions and more. Incuspaze-The first is near to all major banks, ATMs, restaurants and cafes where coworkers relax and chill after a busy day. If you are looking for a wonderful workplace then connect with us today. Book now!",
    "amenities": [],
    "hours": {
      "monday": {
        "from": "08:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "08:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 600,
    "plans": [
      {
        "title": "Private Cabin",
        "price": 7000,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 6600,
        "duration": "month"
      }
    ],
    "brandName": "Incuspaze",
    "latitude": 23.0294221,
    "longitude": 72.5292601,
    "sourceUrl": "https://cofynd.com/coworking/incuspaze-the-first",
    "cofyndId": "61a9e5661491a66edf577ae5",
    "locality": "Vastrapur",
    "id": 18
  },
  {
    "name": "Opulence",
    "badge": null,
    "rating": null,
    "area": "Vastrapur",
    "location": "Vastrapur, Ahmedabad, Gujarat, 380015, India",
    "price": "₹8,500",
    "period": "/ month",
    "priceFormatted": "₹8,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/bbbef207496bf9.webp",
      "/images/ahmedabad/38ad62a689c866.webp",
      "/images/ahmedabad/d284572e8cc27b.webp",
      "/images/ahmedabad/5fab8e0bd71c63.webp",
      "/images/ahmedabad/8a3ce83a973ac7.webp"
    ],
    "address": "Vastrapur, Ahmedabad, Gujarat, 380015, India",
    "landmark": null,
    "description": "",
    "amenities": [
      "Community Events",
      "Video Conferencing Capabilities",
      "Meeting Room",
      "Printer & Scanner",
      "Parking",
      "Coffee & Beverages",
      "Air-Conditioning",
      "Lift",
      "Housekeeping",
      "24x7 Security",
      "Wi-Fi",
      "Power Backup",
      "CCTV",
      "Reception",
      "Refrigerator",
      "Cupboard",
      "Bike Parking",
      "Cafe"
    ],
    "hours": {
      "monday": {
        "from": "08:00 AM",
        "to": "08:00 AM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 90,
    "plans": [
      {
        "title": "Private Cabin",
        "price": 9500,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 8500,
        "duration": "month"
      },
      {
        "title": "Office Space",
        "price": 9500,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 5499,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 5499,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 5499,
        "duration": "month"
      }
    ],
    "brandName": null,
    "latitude": 23.033863,
    "longitude": 72.585022,
    "sourceUrl": "https://cofynd.com/coworking/opulence",
    "cofyndId": "6378802ab037cc3a5c47fa2d",
    "locality": "Vastrapur",
    "id": 19
  },
  {
    "name": "Connekt",
    "badge": null,
    "rating": null,
    "area": "Ellisbridge",
    "location": "Netaji Rd, Ahmedabad",
    "price": "₹9,000",
    "period": "/ month",
    "priceFormatted": "₹9,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/585a455b65e950.webp",
      "/images/ahmedabad/2e42997b88fa4b.webp",
      "/images/ahmedabad/028ff50c425a41.webp",
      "/images/ahmedabad/d796906dd8aa6c.webp",
      "/images/ahmedabad/a94c8e236b94c1.webp",
      "/images/ahmedabad/90c665cb6ed84c.webp",
      "/images/ahmedabad/ca25ef39396884.webp",
      "/images/ahmedabad/7b5b998f4737bd.webp"
    ],
    "address": "Netaji Rd, Ahmedabad",
    "landmark": null,
    "description": "Connekt is among the top coworking spaces in Ahmedabad. It is a prominently situated workspace, easily accesible by Bus, Taxi, & Metro. This is a premier type of coworking space on the 4th floor of the Achalraj Building at Netaji Road, just opposite the Mayor's Bungalow. It offers you a variety of private cabins that are ideal options for small, medium, and large size enterprises.\nIn addition, along with the workspace, it also provides you with high-speed internet, unlimited beverages, a printing & scanning facility, office supplies, a private phone booth, conference room, meeting room, event space, cafeteria, smart reception desk, mail & courier handling service, etc. This is a perfect workspace that can maximize your productivity and lift your business to the next level.\nAlternatively, the strategic location of this workspace is one of its best features. It is close to Law Garden and only a 10 to 15 minutes walk away from Gandhigram Bus & Metro Station. A top-notch infrastructure surrounds Conneckt, which is suitable for working professionals of every type. Ultimately, it is the perfect property in all aspects, so explore, compare, and book your desk now in Connekt with CoFynd.",
    "amenities": [],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 100,
    "plans": [
      {
        "title": "Private Cabin",
        "price": 9000,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 749,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 899,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 999,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0290152,
    "longitude": 72.5610791,
    "sourceUrl": "https://cofynd.com/coworking/connekt-ellisbridge",
    "cofyndId": "63bfd44ba4524a34aee488cc",
    "locality": "Ellisbridge",
    "id": 20
  },
  {
    "name": "NULL WorkSpace",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "Science City Rd, Sola, Ahmedabad",
    "price": "₹5,000",
    "period": "/ month",
    "priceFormatted": "₹5,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/7dfc30cd3b08d1.webp",
      "/images/ahmedabad/777a4c948c3449.webp",
      "/images/ahmedabad/d58cc3e798da3e.webp",
      "/images/ahmedabad/675a4f4c192818.webp"
    ],
    "address": "Science City Rd, Sola, Ahmedabad",
    "landmark": "Thaltej Metro Station",
    "description": "Null Workspace is a premium coworking space in Ahmedabad. It is a modern and creatively designed shared office space on the outskirts of the city. This workspace is strategically situated at Science City Road near Sola Gam Cross Road Bus Stop. It is only a quick drive away from Sardar Patel Ring Road and Thaltej Metro Station. \nThis is a flawless coworking space that offers you a range of dedicated desks and meeting rooms with several top-notch amenities. It is an ideal space for startups, SMEs, MSMEs, and for every type of business and freelancer. This workspace is perfect to work with concentration and to increase your productivity. It is 24/7 operational and offers you seats at only INR 5500. Try it out and grab your desk now in Null Workspace with CoFynd.",
    "amenities": [
      "Meeting Room",
      "Coffee & Beverages",
      "Parking",
      "Bike Parking",
      "Power Backup",
      "Air-Conditioning",
      "Lift",
      "24x7 Security",
      "Wi-Fi",
      "Housekeeping",
      "CCTV",
      "Cafe",
      "Cupboard"
    ],
    "hours": {
      "monday": {
        "from": "08:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "08:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 6,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 5000,
        "duration": "month"
      }
    ],
    "brandName": null,
    "latitude": 23.07309,
    "longitude": 72.5109884,
    "sourceUrl": "https://cofynd.com/coworking/null-workspace",
    "cofyndId": "63eb802ee3552c2cec079263",
    "locality": "Sola",
    "id": 21
  },
  {
    "name": "Sentient",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "Thaltej, Ahmedabad",
    "price": "₹8,500",
    "period": "/ month",
    "priceFormatted": "₹8,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/6afc501bfd2788.webp",
      "/images/ahmedabad/09595b734dc513.webp",
      "/images/ahmedabad/b626159c502b28.webp",
      "/images/ahmedabad/1685006567e74e.webp"
    ],
    "address": "Thaltej, Ahmedabad",
    "landmark": "Thaltej Gam",
    "description": "Sentient Offices is one of the best coworking spaces in Ahmedabad. It's the perfect workspace with a wide variety of hot desks, dedicated desks, private cabins, managerial cabins, meeting rooms, conference areas, etc.\nThis workspace offers top facilities such as; a smart reception desk, parking, high-speed elevators, a common area, and a relaxation zone for your proper work-life balance. Sentient Offices is located at Maple Country Road, just off Sindhu Bhawan Marg, Thaltej. It is only a short walk from Shaligram Bus Stop and Thaltej Metro Station, and close to several landmarks, such as; Tre-Bistro, Mango Garden, Friends Colony, Shymphony Forest Park, & Vikram Sarabhai Palace. You can book your desk in this exclusive workspace, Sentient Offices at just INR 8,000 with CoFynd.",
    "amenities": [
      "Workshops",
      "Community Events",
      "Video Conferencing Capabilities",
      "Functional Kitchen",
      "Phone Booth/Call Area",
      "Meeting Room",
      "Coffee & Beverages",
      "Meeting Rooms",
      "Printer & Scanner",
      "Parking",
      "Bike Parking",
      "Power Backup",
      "Air-Conditioning",
      "Lift",
      "Housekeeping",
      "24x7 Security",
      "Wi-Fi",
      "CCTV",
      "Refrigerator",
      "Cupboard",
      "Reception"
    ],
    "hours": {
      "monday": {
        "from": "08:00 AM",
        "to": "11:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "08:00 AM",
        "to": "11:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "08:00 AM",
        "to": "06:00 PM",
        "closed": false,
        "open24": false
      }
    },
    "seats": 72,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 8000,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 8500,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 9000,
        "duration": "month"
      }
    ],
    "brandName": null,
    "latitude": 23.045728,
    "longitude": 72.5076604,
    "sourceUrl": "https://cofynd.com/coworking/sentient-offices",
    "cofyndId": "63f75669381a176f6579e10d",
    "locality": "Thaltej",
    "id": 22
  },
  {
    "name": "SR Coworking",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "Thaltej Shilaj Road, Ahmedabad",
    "price": "₹4,500",
    "period": "/ month",
    "priceFormatted": "₹4,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/f8feb47cfa26b2.webp",
      "/images/ahmedabad/68675d801e8d07.webp",
      "/images/ahmedabad/dd9514e0631989.webp",
      "/images/ahmedabad/d5d2c8bae50fc6.webp",
      "/images/ahmedabad/12816cd68d3bb4.webp"
    ],
    "address": "Thaltej Shilaj Road, Ahmedabad",
    "landmark": null,
    "description": "SR Coworking offers Coworking office space in Thaltej Shilaj Road, Ahmedabad. Air conditioning wifi/internet comfy workstations dedicated co working fixed allocated desk onsite lockers cabins access to printer by email/Whatsapp, daily housekeeping/cleaning RO water. Option to rent privet cabin or desk. Lockers available on request.",
    "amenities": [
      "Air-Conditioning",
      "Wi-Fi",
      "Lift",
      "Housekeeping",
      "Parking"
    ],
    "hours": {
      "monday": {
        "from": "10:00 AM",
        "to": "07:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "10:00 AM",
        "to": "07:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 10,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 5000,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 4500,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 13500,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.052700221015005,
    "longitude": 72.48070331095971,
    "sourceUrl": "https://cofynd.com/coworking/sr-coworking-thaltej-shilaj-road-ahmedabad",
    "cofyndId": "6416f5d5c69694731a316b06",
    "locality": "Thaltej",
    "id": 23
  },
  {
    "name": "315 Radhe Fortune",
    "badge": null,
    "rating": null,
    "area": "Navrangpura",
    "location": "Airport - Gandhinagar Road, Ahmedabad",
    "price": "₹10,000",
    "period": "/ month",
    "priceFormatted": "₹10,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/a0fdfad660fc37.webp",
      "/images/ahmedabad/a2a2cd6d15071f.webp",
      "/images/ahmedabad/5c12223a54f83d.webp",
      "/images/ahmedabad/72236f17bf3064.webp",
      "/images/ahmedabad/6f89b833096573.webp",
      "/images/ahmedabad/f9874596cc098f.webp",
      "/images/ahmedabad/42debc5d93e734.webp",
      "/images/ahmedabad/3a4c5770374d89.webp",
      "/images/ahmedabad/a1fcc35273b6a4.webp",
      "/images/ahmedabad/10628ca27efaa3.webp",
      "/images/ahmedabad/49030b87d5dc04.webp",
      "/images/ahmedabad/a3ae9004383f20.webp",
      "/images/ahmedabad/904596c40486d8.webp"
    ],
    "address": "Airport - Gandhinagar Road, Ahmedabad",
    "landmark": null,
    "description": "315, Radhe Fortune is a new ready to use workspace for freelancers, small businesses and individuals located at Apollo Circle 200' Feet Ring Road, Ahmedabad. We offer a facility of 30 seats and a meeting room. We offer spacious desks, air conditioning, housekeeping services and a high-speed internet connection. There are also other facilities provided such as car/bike parking, reception desk and storage spaces. The prime location (Airport - Gandhinagar Road) of our workspace allows to get benefits of smooth connectivity with all modes of transport.",
    "amenities": [
      "Meeting Room",
      "Coffee & Beverages",
      "Printer & Scanner",
      "Parking",
      "Bike Parking",
      "Air-Conditioning",
      "Lift",
      "Housekeeping",
      "24x7 Security",
      "Wi-Fi",
      "CCTV",
      "Refrigerator",
      "Cupboard",
      "Lounge",
      "Reception"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "07:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 30,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 10000,
        "duration": "month"
      }
    ],
    "brandName": null,
    "latitude": 23.097990211,
    "longitude": 72.5455784,
    "sourceUrl": "https://cofynd.com/coworking/315-radhe-fortune",
    "cofyndId": "6443c4eb1dcad0098b11d901",
    "locality": "Navrangpura",
    "id": 24
  }
];

// ============================================================================
// Page 1 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 1 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const featuredAhmedabadOfficeCards = [
  {
    "name": "Mahendra Coworking",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "Sola, Ahmedabad",
    "price": "₹6,000",
    "period": "/ month",
    "priceFormatted": "₹6,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/b149adaa60994c.webp",
      "/images/ahmedabad/8b885c7d1fc764.webp",
      "/images/ahmedabad/12872edd0afe33.webp",
      "/images/ahmedabad/8991d61392b4f2.webp",
      "/images/ahmedabad/c9fda43d4b7415.webp"
    ],
    "address": "Sola, Ahmedabad",
    "landmark": null,
    "description": "A fully furnished coworking space that has a large capacity of 100+ seats and is furnished with the newest conveniences. \nMahendra Coworking in Ahmedabad is a fully furnished coworking space that has a large capacity of 100+ seats and is furnished with the newest conveniences. The careful planning of premium infrastructure will thrive innovation and productivity of your business. In addition to that, we offer a range of amenities like Car Parking, Power backup, Air conditioning, WI-FI, 24/7 security, CCTV, Video conferencing capabilities, a meeting room, printer & scanner, refrigerator, reception, and more. It is providing a wide variety of seating options. Visit the cofynd website to have a virtual tour of this space.",
    "amenities": [
      "Meeting Room",
      "Coffee & Beverages",
      "Meeting Rooms",
      "Printer & Scanner",
      "Parking",
      "Bike Parking",
      "Power Backup",
      "Air-Conditioning",
      "Lift",
      "24x7 Security",
      "Cafe",
      "CCTV",
      "Wi-Fi",
      "Reception",
      "Housekeeping"
    ],
    "hours": {
      "monday": {
        "from": "08:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 8,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 5000,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 6000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 12000,
        "duration": "month"
      },
      {
        "title": "Office Space",
        "price": 20000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coliving",
    "latitude": 23.07917868,
    "longitude": 72.501519855,
    "sourceUrl": "https://cofynd.com/coworking/mahendra-coworking",
    "cofyndId": "6450ddb44e19d019be1f0ee7",
    "locality": "Sola",
    "id": 25
  },
  {
    "name": "Karma Workspaces",
    "badge": null,
    "rating": null,
    "area": "Vastrapur",
    "location": "Bodakdev, Ahmedabad",
    "price": "₹10,000",
    "period": "/ month",
    "priceFormatted": "₹10,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/d512e690338a04.webp",
      "/images/ahmedabad/1475ade50b87ad.webp",
      "/images/ahmedabad/1d750d53f0f79b.webp",
      "/images/ahmedabad/a0157d29001365.webp",
      "/images/ahmedabad/b5e6d9a6271b85.webp",
      "/images/ahmedabad/94425bf939af54.webp"
    ],
    "address": "Bodakdev, Ahmedabad",
    "landmark": "thaltej",
    "description": "Imagine yourself in the most comfortable office. Your work station looks dreamy. The staff is hospitable & courteous. The cleanliness, hygiene & safety is remarkable. The ambiance is maintained with eliteness. The administrative tasks of your business are taken care of. The WiFi and networking are really strong. Everything is state-of-the-art and fully automated. And, Your coffee tastes like 'Success'. Now open your eyes and say hello to Karma Workspaces.",
    "amenities": [
      "Game Zone",
      "Workshops",
      "Community Events",
      "Phone Booth/Call Area",
      "Meeting Room",
      "Coffee & Beverages",
      "Meeting Rooms",
      "Printer & Scanner",
      "Parking",
      "Bike Parking",
      "Air-Conditioning",
      "Lift",
      "Housekeeping",
      "Wi-Fi",
      "CCTV",
      "Refrigerator",
      "24x7 Security",
      "Cupboard",
      "Lounge",
      "Reception"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "07:00 AM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 300,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 10000,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 11000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 40000,
        "duration": "month"
      },
      {
        "title": "Office Space",
        "price": 10000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coliving",
    "latitude": 23.040237982819846,
    "longitude": 72.50382269343386,
    "sourceUrl": "https://cofynd.com/coworking/karma-workspaces-ahmedabad",
    "cofyndId": "646b3d766ab83d0f8e2bd683",
    "locality": "Bodakdev",
    "id": 26
  },
  {
    "name": "The Address - Your Destination for Growth",
    "badge": null,
    "rating": null,
    "area": "Satellite",
    "location": "Shyamal Cross Roads, Ahmedabad",
    "price": "₹7,000",
    "period": "/ month",
    "priceFormatted": "₹7,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/59b3e10ae20ceb.webp",
      "/images/ahmedabad/4aa79228742909.webp",
      "/images/ahmedabad/f440d50d71da4c.webp",
      "/images/ahmedabad/9d51389c6b6a3a.webp",
      "/images/ahmedabad/1cd3ea303e7f2d.webp",
      "/images/ahmedabad/8d43bdf6423448.webp",
      "/images/ahmedabad/5dd8876fbd9535.webp",
      "/images/ahmedabad/512369ee01553d.webp",
      "/images/ahmedabad/bd909748f2a09d.webp",
      "/images/ahmedabad/965f31c6c19f3b.webp"
    ],
    "address": "Shyamal Cross Roads, Ahmedabad",
    "landmark": null,
    "description": "The Address is a shared working environment where individuals, freelancers, entrepreneurs, and remote workers from various backgrounds come together to work independently or collaboratively. We aim to provide a flexible and productive alternative to traditional offices or working from home. Here at The Address, you'll find a diverse community of professionals from different industries. We provide an opportunity to connect and collaborate with like-minded professionals creating an environment conducive to building relationships and exploring new business opportunities. At The Address, you are likely to experience a positive and energetic atmosphere that can enhance your work performance. We offer you the workplace where you can seek advice, brainstorm ideas, or collaborate on projects with professionals from different backgrounds, opening doors to new perspectives and learning opportunities. The Address provides a dedicated workspace outside of your home, helping you establish a healthier work-life balance.\nAre you an army of one—or one hundred—looking to share a vibrant work environment with forward-thinking professionals? Then your search ends with our coworking space solution",
    "amenities": [
      "Game Zone",
      "Workshops",
      "Community Events",
      "Video Conferencing Capabilities",
      "Phone Booth/Call Area",
      "Meeting Room",
      "Coffee & Beverages",
      "Parking",
      "Bike Parking",
      "Printer & Scanner",
      "Meeting Rooms",
      "Power Backup",
      "Air-Conditioning",
      "Lift",
      "Housekeeping",
      "24x7 Security",
      "Wi-Fi",
      "CCTV",
      "Gym",
      "Cafe",
      "Refrigerator",
      "Reception",
      "Lounge"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "10:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 500,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 7000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 25000,
        "duration": "month"
      },
      {
        "title": "Virtual Office",
        "price": 45000,
        "duration": "year"
      }
    ],
    "brandName": "the address",
    "latitude": 23.015291695112957,
    "longitude": 72.53097573987985,
    "sourceUrl": "https://cofynd.com/coworking/the-address-your-destination-of-growth",
    "cofyndId": "647db319cbdb225065d05b1f",
    "locality": "Shyamal",
    "id": 27
  },
  {
    "name": "SpxCoworking",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "SG Highway, Ahmedabad",
    "price": "₹3,500",
    "period": "/ month",
    "priceFormatted": "₹3,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/07f230cbd3ced1.webp",
      "/images/ahmedabad/1587bcb05c8933.webp",
      "/images/ahmedabad/49089ec870fdf8.webp",
      "/images/ahmedabad/a1c44183768898.webp"
    ],
    "address": "SG Highway, Ahmedabad",
    "landmark": "Bodakdev",
    "description": "SpxCoworking offers Coworking office space in sg highway ahmedabad. At our co-working space, we prioritize affordability Our community events, workshops, and networking sessions provide ample opportunities to engage with other professionals and expand your horizons. So, why wait? Discover the best co-working place in Bodakdev, Ahmedabad, and experience a flexible, affordable, and inspiring workspace that caters to your professional needs. Contact us today to learn more about our membership options, pricing details, and how we can help you elevate your work environment to new heights.",
    "amenities": [
      "CCTV",
      "Wi-Fi",
      "Air-Conditioning",
      "Parking",
      "Bike Parking",
      "Refrigerator",
      "Reception"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 25,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 5000,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 3500,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0584914,
    "longitude": 72.5174536,
    "sourceUrl": "https://cofynd.com/coworking/spxcoworking-sg-highway-ahmedabad",
    "cofyndId": "64a8f9976dde461b2b14d7f3",
    "locality": "SG Highway",
    "id": 28
  },
  {
    "name": "Dev Co working space",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "Thaltej, Ahmedabad",
    "price": "₹3,000",
    "period": "/ month",
    "priceFormatted": "₹3,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/8fe5314c8a2ca5.webp",
      "/images/ahmedabad/62b0d4f1dc37dd.webp",
      "/images/ahmedabad/7fe44582542c90.webp",
      "/images/ahmedabad/fcfe99d8b1b736.webp",
      "/images/ahmedabad/36136d0d3decc1.webp"
    ],
    "address": "Thaltej, Ahmedabad",
    "landmark": null,
    "description": "\"Dev Coworking Space in Ahmedabad is a vibrant and collaborative environment designed specifically for developers and tech enthusiasts. It offers a dynamic workspace where like-minded professionals can come together to work, network, and collaborate on innovative projects.",
    "amenities": [
      "Phone Booth/Call Area",
      "Printer & Scanner",
      "Parking",
      "Bike Parking",
      "Air-Conditioning",
      "24x7 Security",
      "Wi-Fi",
      "CCTV",
      "Cafe",
      "Cupboard",
      "Reception"
    ],
    "hours": {
      "monday": {
        "from": "01:00 AM",
        "to": "12:45 AM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "01:00 AM",
        "to": "12:45 AM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "01:00 AM",
        "to": "12:45 AM",
        "closed": false,
        "open24": false
      }
    },
    "seats": 30,
    "plans": [
      {
        "title": "Private Cabin",
        "price": 10000,
        "duration": "month"
      },
      {
        "title": "Office Space",
        "price": 3000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0433755,
    "longitude": 72.5121121,
    "sourceUrl": "https://cofynd.com/coworking/dev-co-working-spae-thaltej-ahmedabad",
    "cofyndId": "64b521e3ee4bdc71473a5bc8",
    "locality": "Thaltej",
    "id": 29
  },
  {
    "name": "Luxuria Clubs & Coworks",
    "badge": null,
    "rating": null,
    "area": "Vastrapur",
    "location": "Vastrapur, Ahmedabad",
    "price": "₹5,500",
    "period": "/ month",
    "priceFormatted": "₹5,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/40ccae2d9e97c9.webp",
      "/images/ahmedabad/ad909006e56344.webp",
      "/images/ahmedabad/4767d416eb7d29.webp",
      "/images/ahmedabad/93e7da3c621a6b.webp",
      "/images/ahmedabad/6e1e2e0e8c6f8b.webp",
      "/images/ahmedabad/de9eedefde8397.webp",
      "/images/ahmedabad/ddfa2cb529f9f1.webp",
      "/images/ahmedabad/a2e6f358a69ea3.webp"
    ],
    "address": "Vastrapur, Ahmedabad",
    "landmark": "Halmet Cricle",
    "description": "Luxuria Clubs & Coworks offers Coworking office space in Vastrapur, Ahmedabad . A vibrant co-working and serviced office space having its headquarters in Ahmedabad continuous expansion. We offer flexible work spaces, curated programming and comprehensive business solutions. Our tight-knit member community ranges from freelance consultants, growing SMEs and enterprise businesses across a variety of industries.",
    "amenities": [
      "Video Conferencing Capabilities",
      "Phone Booth/Call Area",
      "Meeting Room",
      "Coffee & Beverages",
      "Meeting Rooms",
      "Printer & Scanner",
      "Parking",
      "Bike Parking",
      "Air-Conditioning",
      "Lift",
      "Housekeeping",
      "24x7 Security",
      "Wi-Fi",
      "CCTV",
      "Gym",
      "Refrigerator",
      "Cupboard",
      "Lounge",
      "Reception",
      "Functional Kitchen",
      "Community Events",
      "Cafe",
      "Workshops"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 160,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 5500,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 5500,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 17500,
        "duration": "month"
      },
      {
        "title": "Virtual Office",
        "price": 30000,
        "duration": "year"
      },
      {
        "title": "Office Space",
        "price": 25000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.040046385632238,
    "longitude": 72.52958637048792,
    "sourceUrl": "https://cofynd.com/coworking/luxuria-clubs-coworks-vastrapur-ahmedabad",
    "cofyndId": "64bd4bbe666dd74f06e41402",
    "locality": "Vastrapur",
    "id": 30
  },
  {
    "name": "MONDEAL SQUARE",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "SG Highway, Ahmedabad",
    "price": "₹5,000",
    "period": "/ month",
    "priceFormatted": "₹5,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/f452dc93ab8281.webp",
      "/images/ahmedabad/5410a0842c45e1.webp",
      "/images/ahmedabad/dfa1665cd6981e.webp",
      "/images/ahmedabad/4b6c89fed433cd.webp",
      "/images/ahmedabad/510771afea45ee.webp",
      "/images/ahmedabad/933db3dd3e4cf2.webp"
    ],
    "address": "SG Highway, Ahmedabad",
    "landmark": null,
    "description": "MONDEAL SQUARE offers Coworking office space in SG Highway, Ahmedabad. Flexible Workspaces: Choose from a variety of work environments, including open desks, private offices. State-of-the-Art Facilities: Enjoy high-speed internet, ergonomic furniture, and modern amenities that enhance your work experience. Our spaces are equipped with the latest technology to ensure seamless operations.",
    "amenities": [
      "Power Backup",
      "Wi-Fi",
      "Parking",
      "Meeting Room",
      "Lift",
      "Reception"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 15,
    "plans": [
      {
        "title": "Private Cabin",
        "price": 5000,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 5000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.012451955270077,
    "longitude": 72.50331636677595,
    "sourceUrl": "https://cofynd.com/coworking/mondeal-square-sg-highway-ahmedabad",
    "cofyndId": "64c7819cafab272f618199b4",
    "locality": "SG Highway",
    "id": 31
  },
  {
    "name": "Krik System Co-Working",
    "badge": null,
    "rating": null,
    "area": "Navrangpura",
    "location": "Nikol, Ahmedabad",
    "price": "₹5,000",
    "period": "/ month",
    "priceFormatted": "₹5,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/4939032660f262.webp",
      "/images/ahmedabad/859d0c0140c37b.webp",
      "/images/ahmedabad/fc697f57408422.webp",
      "/images/ahmedabad/ec5ca6e6663927.webp"
    ],
    "address": "Nikol, Ahmedabad",
    "landmark": "Vastral",
    "description": "Krik System Co-Working offers Coworking office space in SP Ring Road, Odhav, Ahmedabad. Flexible Workspaces: Choose from a variety of work environments, including open desks, private offices. State-of-the-Art Facilities: Enjoy high-speed internet, ergonomic furniture, and modern amenities that enhance your work experience. Our spaces are equipped with the latest technology to ensure seamless operations.",
    "amenities": [
      "Parking",
      "Bike Parking",
      "Air-Conditioning",
      "Lift",
      "Housekeeping",
      "24x7 Security",
      "Wi-Fi"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 8,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 5000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0399426,
    "longitude": 72.4226461,
    "sourceUrl": "https://cofynd.com/coworking/krik-system-co-working-nikol-ahmedabad",
    "cofyndId": "64e09a0ec78e9016fc0f7431",
    "locality": "Nikol",
    "id": 32
  }
];

// Alias of the list above, kept so other files can import either spelling of the name.
export const ahmedabadAreas = ahmedabadNeighborhoods;
export const ahmedabadSpaces = ahmedabadOfficeCards;
export const areas = ahmedabadNeighborhoods;
export const spaces = ahmedabadOfficeCards;

// Content of the "Customized office solutions for your team" banner (title, feature list, button, background photo).
export const customizedOfficeBanner = {
  "title": "Customized office solutions for your team",
  "features": [
    {
      "id": 1,
      "text": "Customized Office Spaces"
    },
    {
      "id": 2,
      "text": "Prime Locations"
    },
    {
      "id": 3,
      "text": "Free Guided Tours"
    },
    {
      "id": 4,
      "text": "Perfect for 50+ Team Size"
    }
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
  totalPages: 3,
  initialPage: 1
};

// ============================================================================
// Page 2
// ============================================================================
export const pageTwoAhmedabadOfficeCards = [
  {
    "name": "URSA Workspaces",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "SBR, Ahmedabad",
    "price": "₹9,500",
    "period": "/ month",
    "priceFormatted": "₹9,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/1a19b75b464a4e.webp",
      "/images/ahmedabad/e55bb26caf81ce.webp",
      "/images/ahmedabad/200dbabb46797e.webp",
      "/images/ahmedabad/b724789e3f5268.webp",
      "/images/ahmedabad/8ff5da45d23d73.webp",
      "/images/ahmedabad/724f6c63a6b822.webp",
      "/images/ahmedabad/49e6fbbc3530fa.webp"
    ],
    "address": "SBR, Ahmedabad",
    "landmark": "Thaltej",
    "description": "Welcome to URSA WORKSPACES LLP Ahmedabad working centre, a ready-to-use coworking space. we offer dedicated desks, private cabins, manager cabins, meeting rooms, and conference room with an interactive whiteboard. This sophisticated and professional coworking space boasts state-of-the-art amenities such as reception, complimentary tea & coffee reliable wi-fi with automation access, parking area, cafeteria, security, lounge & games, etc. It is near banks, ATMs, gym hospitals, restaurants, and bus stations. A plethora of opportunities are waiting for you at Teal Clock House. Book now!",
    "amenities": [
      "Game Zone",
      "Meeting Room",
      "Coffee & Beverages",
      "Functional Kitchen",
      "Wellness Rooms",
      "Meeting Rooms",
      "Printer & Scanner",
      "Parking",
      "Bike Parking",
      "Power Backup",
      "Air-Conditioning",
      "Lift",
      "Housekeeping",
      "24x7 Security",
      "Wi-Fi",
      "CCTV",
      "Cafe",
      "Refrigerator",
      "Lounge",
      "Reception",
      "Cupboard",
      "Phone Booth/Call Area"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "09:00 AM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "09:00 AM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "09:00 AM",
        "to": "09:00 AM",
        "closed": false,
        "open24": false
      }
    },
    "seats": 172,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 9500,
        "duration": "month"
      },
      {
        "title": "Hot Desk",
        "price": 9000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 40000,
        "duration": "month"
      },
      {
        "title": "Office Space",
        "price": 48000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0411675,
    "longitude": 72.4987942,
    "sourceUrl": "https://cofynd.com/coworking/ursa-workspaces-sindhu-bhavan-road-ahmedabad",
    "cofyndId": "64e85200f6bd0b738c49019d",
    "locality": "Sindhu Bhavan Road",
    "id": 33
  },
  {
    "name": "Co-Desk",
    "badge": null,
    "rating": null,
    "area": "Navrangpura",
    "location": "Ashram Road, Ahmedabad",
    "price": "₹4,000",
    "period": "/ month",
    "priceFormatted": "₹4,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/cd724e2494f12f.webp",
      "/images/ahmedabad/3e2044970db2dd.webp",
      "/images/ahmedabad/5f5a255dfafdc7.webp",
      "/images/ahmedabad/5a6b24ad040f98.webp"
    ],
    "address": "Ashram Road, Ahmedabad",
    "landmark": "old high court / Usmanpura",
    "description": "Co-Desk offers Coworking office space in Ashram Road, Ahmedabad. Co-Desk Workplace welcomes inspirational professionals to start, nurture and grow their businesses. From Flexible Seating arrangements to cabins, Co-Desk Workplace provides a facility like Meeting Rooms, Kitchen, High-Speed Wifi and Parking facilities. It is situated in the proximity of Old High Court / Usmanpura Metro Station.",
    "amenities": [
      "Functional Kitchen",
      "Meeting Room",
      "Bike Parking",
      "Housekeeping",
      "Reception",
      "Wi-Fi",
      "24x7 Security",
      "Air-Conditioning",
      "Lift"
    ],
    "hours": {
      "monday": {
        "from": "10:00 AM",
        "to": "07:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "10:00 AM",
        "to": "07:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 40,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 4000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 10000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0446855,
    "longitude": 72.5675787,
    "sourceUrl": "https://cofynd.com/coworking/co-desk-ashram-road-ahmedabad",
    "cofyndId": "6521189ea04c8c0e888a897f",
    "locality": "Ashram Road",
    "id": 34
  },
  {
    "name": "Kolloco",
    "badge": null,
    "rating": null,
    "area": "Navrangpura",
    "location": "Navrangpura, Ahmedabad",
    "price": "₹7,500",
    "period": "/ month",
    "priceFormatted": "₹7,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/73ac1e0e389a00.webp",
      "/images/ahmedabad/d18a805d699a02.webp",
      "/images/ahmedabad/ae77c950b2c7ff.webp",
      "/images/ahmedabad/25832a39d6b359.webp",
      "/images/ahmedabad/bc1a82c64cb9f8.webp"
    ],
    "address": "GCP Business Center, First Floor B Wing, Opp. Memnagar Fire Station, Navrangpura, Ahmedabad, Gujarat 380014",
    "landmark": null,
    "description": "A vibrant and modern coworking space located in the heart of Ahmedabad, India. It is a well-designed and well-equipped workspace that caters to the needs of entrepreneurs, freelancers, startups, and remote workers. It offers a professional workspace, modern amenities, a strong community network, and a conducive environment for productivity and growth",
    "amenities": [
      "Video Conferencing Capabilities",
      "Meeting Room",
      "Coffee & Beverages",
      "Meeting Rooms",
      "Printer & Scanner",
      "Parking",
      "Bike Parking",
      "Power Backup",
      "Air-Conditioning",
      "Lift",
      "Housekeeping",
      "24x7 Security",
      "Wi-Fi",
      "Cafe",
      "Refrigerator",
      "CCTV",
      "Cupboard",
      "Lounge",
      "Reception"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 35,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 6500,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 7500,
        "duration": "month"
      },
      {
        "title": "Office Space",
        "price": 8500,
        "duration": "month"
      }
    ],
    "brandName": null,
    "latitude": 23.045140880701098,
    "longitude": 72.55129349325347,
    "sourceUrl": "https://cofynd.com/coworking/kolloco-navrangpura-ahmedabad",
    "cofyndId": "658571cea64faeebaf35d32d",
    "locality": "Navrangpura",
    "id": 35
  },
  {
    "name": "Ganesh Glory 11",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "Gota, Ahmedabad",
    "price": "₹5,400",
    "period": "/ month",
    "priceFormatted": "₹5,400 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/31177e3b715ba1.webp",
      "/images/ahmedabad/ed0ee8e9b068a4.webp",
      "/images/ahmedabad/447ac203181774.webp",
      "/images/ahmedabad/12a345f7f85e50.webp",
      "/images/ahmedabad/a9f82f1222940d.webp"
    ],
    "address": "Gota, Ahemdabad",
    "landmark": "Near By Bus Stop",
    "description": "\"Explore a collaborative work environment in our vibrant coworking space! Rent out own office space, complete with essential amenities such as electricity, water, high-speed WiFi, a fully-equipped pantry, and access to a conference room for meetings. Enjoy the convenience of shared facilities like a fridge and microwave, while our friendly receptionist ensures a warm welcome for your clients. Elevate your work experience in a professional setting tailored to meet your business needs.\"",
    "amenities": [
      "Video Conferencing Capabilities",
      "Functional Kitchen",
      "Meeting Room",
      "Coffee & Beverages",
      "Printer & Scanner",
      "Parking",
      "Air-Conditioning",
      "Power Backup",
      "Bike Parking",
      "Lift",
      "24x7 Security",
      "Wi-Fi",
      "CCTV",
      "Refrigerator",
      "Reception",
      "Lounge"
    ],
    "hours": {
      "monday": {
        "from": "09:30 AM",
        "to": "06:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:30 AM",
        "to": "06:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "10:00 AM",
        "to": "06:00 AM",
        "closed": false,
        "open24": false
      }
    },
    "seats": 6,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 5400,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.11426092479394,
    "longitude": 72.54033493980245,
    "sourceUrl": "https://cofynd.com/coworking/ganesh-glory-gota-ahemdabad",
    "cofyndId": "659f02cde4ba0019b562c804",
    "locality": "Gota",
    "id": 36
  },
  {
    "name": "BSQUARE FLEXI OFFICES",
    "badge": null,
    "rating": null,
    "area": "Vastrapur",
    "location": "University Area, Ahmedabad",
    "price": "₹8,000",
    "period": "/ month",
    "priceFormatted": "₹8,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/188ac5f4d162ee.webp",
      "/images/ahmedabad/91e3e1fbf331c3.webp",
      "/images/ahmedabad/8369dc23a7d1e9.webp",
      "/images/ahmedabad/bb8389e508a252.webp",
      "/images/ahmedabad/e5e31daf4f3bdf.webp",
      "/images/ahmedabad/5e09d845964a4f.webp",
      "/images/ahmedabad/755ed8e7ab363e.webp"
    ],
    "address": "University Area, Ahmedabad",
    "landmark": "NEHRUNAGAR",
    "description": "BSQUARE is a world-class coworking space in Ahmedabad, Gujarat that provides state-of-the-art coworking space that consist of flexible offices, managed workspaces, coworking space, office spaces and workstations for entrepreneurs, MNCs, startups,big, medium and small companies, freelancers and collaborators. We offer cost-effective workspace solutions on hourly, daily, weekly or contractual basis which fully facilitated with all the necessary amenities, luxury and more.",
    "amenities": [
      "Game Zone",
      "Community Events",
      "Video Conferencing Capabilities",
      "Meeting Room",
      "Coffee & Beverages",
      "Meeting Rooms",
      "Printer & Scanner",
      "Parking",
      "Bike Parking",
      "Power Backup",
      "Air-Conditioning",
      "Lift",
      "Housekeeping",
      "24x7 Security",
      "Wi-Fi",
      "CCTV",
      "Cafe",
      "Refrigerator",
      "Cupboard",
      "Reception",
      "Lounge",
      "Phone Booth/Call Area"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 100,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 8000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 12000,
        "duration": "month"
      },
      {
        "title": "Office Space",
        "price": 12000,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 1999,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 1999,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 1999,
        "duration": "month"
      }
    ],
    "brandName": "bsquare",
    "latitude": 23.028514014313767,
    "longitude": 72.54370281390543,
    "sourceUrl": "https://cofynd.com/coworking/bsquare-flexi-offices-university-area-ahmedabad",
    "cofyndId": "65af6fe8116832b212ded602",
    "locality": "Iim",
    "id": 37
  },
  {
    "name": "BSQUARE CO-WORKS",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "SG Highway, Ahmedabad",
    "price": "₹8,000",
    "period": "/ month",
    "priceFormatted": "₹8,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/149296f48febcb.webp",
      "/images/ahmedabad/24fef3cd1e6766.webp",
      "/images/ahmedabad/e9fccd22635f5e.webp",
      "/images/ahmedabad/a7620e56326f9f.webp",
      "/images/ahmedabad/2f9b7cde571aa2.webp",
      "/images/ahmedabad/a21e76606b87d4.webp",
      "/images/ahmedabad/549be847611f8f.webp",
      "/images/ahmedabad/b322a97b799efa.webp"
    ],
    "address": "BSquare Co-Works corporate House SURFACES PLUS, Nr Avalon Hotel, Mango Garden city Road Off Sindhu bhavan Road, Thaltej, Ahmedabad-380054",
    "landmark": "Thaltej",
    "description": "Welcome to Bsquare Ahmedabad Co-working Centre, a ready-to-use coworking space. It offers flexible desks, dedicated desks, private cabins, manager cabins, meeting rooms, event rooms, training rooms, and conference rooms for various business purposes. This sophisticated and professional coworking space boasts state-of-the-art amenities such as reception, tea & coffee, networking events, parking area, cafeteria, daycare & fitness, security, lounge & games, etc. It is located near various banks, ATMs, hospitals, and bus stations. A plethora of opportunities are waiting for you at Teal Clock House. Book now!",
    "amenities": [
      "Game Zone",
      "Workshops",
      "Community Events",
      "Wellness Rooms",
      "Video Conferencing Capabilities",
      "Meeting Room",
      "Phone Booth/Call Area",
      "Meeting Rooms",
      "Power Backup",
      "24x7 Security",
      "Cupboard",
      "Wi-Fi",
      "Air-Conditioning",
      "Printer & Scanner",
      "Parking",
      "Coffee & Beverages",
      "Functional Kitchen",
      "Bike Parking",
      "Housekeeping",
      "Lift",
      "Gym",
      "Lounge",
      "CCTV",
      "Cafe",
      "Refrigerator",
      "Reception"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 400,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 8000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 12000,
        "duration": "month"
      },
      {
        "title": "Office Space",
        "price": 15000,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 1999,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 1999,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 1999,
        "duration": "month"
      }
    ],
    "brandName": "bsquare",
    "latitude": 23.03252091511003,
    "longitude": 72.54492938261856,
    "sourceUrl": "https://cofynd.com/coworking/bsquare-co-works-sindhu-bhavan-road-ahemdabad",
    "cofyndId": "65af8f20116832b212ecdd06",
    "locality": "SG Highway",
    "id": 38
  },
  {
    "name": "Windson Organic",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "Science City, Ahmedabad",
    "price": "₹7,000",
    "period": "/ month",
    "priceFormatted": "₹7,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/add43e1ad65216.webp",
      "/images/ahmedabad/de51a5af1ff20e.webp",
      "/images/ahmedabad/695478f894cef7.webp",
      "/images/ahmedabad/cbc1bb514a5570.webp"
    ],
    "address": "Science City, Ahmedabad",
    "landmark": null,
    "description": "Unlock your productivity in our professional coworking space tailored for IT and accounting professionals. Limited seats available, offering a dedicated desk in a collaborative environment. Elevate your work experience with modern amenities and network with like-minded individuals. Secure your spot now for a dynamic workspace designed for success. Don't miss out the oppurtunity",
    "amenities": [
      "Printer & Scanner",
      "Air-Conditioning",
      "Lift",
      "Wi-Fi",
      "CCTV",
      "Refrigerator",
      "Meeting Room"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": " ",
        "to": " ",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 6,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 7000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.075360483263726,
    "longitude": 72.51054718354683,
    "sourceUrl": "https://cofynd.com/coworking/windson-organic-pvt-ltd-science-city-ahemdabad",
    "cofyndId": "65bcd390c1bab6b1d2b4a819",
    "locality": "Science City",
    "id": 39
  },
  {
    "name": "RB Coworking Space",
    "badge": null,
    "rating": null,
    "area": "Satellite",
    "location": "Jodhpur Village, Ahmedabad",
    "price": "₹4,500",
    "period": "/ month",
    "priceFormatted": "₹4,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/67a43c4dd3de67.webp",
      "/images/ahmedabad/b9cbf76b736556.webp",
      "/images/ahmedabad/34fd89044bc80d.webp",
      "/images/ahmedabad/018bd298567145.webp"
    ],
    "address": "Jodhpur Village, Ahmedabad",
    "landmark": null,
    "description": "Best coworking space in Ahmedabad with a range of amenities and flexibility to book from 1 day to 12 months. Space is available at the premium location with good connectivity. Newly painted, designed, and luxurious space. We are welcoming corporates and startup enthusiasts to come & work together at RB Coworking.",
    "amenities": [
      "Community Events",
      "Parking",
      "Bike Parking",
      "Power Backup",
      "Lift",
      "Air-Conditioning",
      "24x7 Security",
      "CCTV",
      "Wi-Fi"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      }
    },
    "seats": 16,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 4500,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 12000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0120125,
    "longitude": 72.5231931,
    "sourceUrl": "https://cofynd.com/coworking/rb-coworking-space-jodhpur-village-ahmedabad",
    "cofyndId": "65c20f91517056128f955a7a",
    "locality": "Jodhpur Gam",
    "id": 40
  }
];

// ============================================================================
// Page 2 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoMoreAhmedabadOfficeCards = [
  {
    "name": "BSQUARE  BUSINESS CENTER",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "S.G.Highway, Ahmedabad",
    "price": "₹8,500",
    "period": "/ month",
    "priceFormatted": "₹8,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/3c0aec9ac72326.webp",
      "/images/ahmedabad/464499b8ec2a30.webp",
      "/images/ahmedabad/b9088c169e0449.webp",
      "/images/ahmedabad/32e5d554bd508b.webp",
      "/images/ahmedabad/69ebf1efbb3f35.webp",
      "/images/ahmedabad/5691cec915f171.webp",
      "/images/ahmedabad/815fd0602374d2.webp"
    ],
    "address": "S.G.Highway, Ahmedabad",
    "landmark": "THALTEJ",
    "description": "BSQUARE is a world-class coworking space in Ahmedabad, Gujarat that provides state-of-the-art coworking space that consist of flexible offices, managed workspaces, coworking space, office spaces and workstations for entrepreneurs, MNCs, startups,big, medium and small companies, freelancers and collaborators.\nIt is the perfect hub for those who want to leave a mark in different industries with their entrepreneurial skills and inspire the world with their work. Our coworking spaces are located in the heart of Ahmedabad and cater to the hard-working entrepreneurial lot of the city.",
    "amenities": [
      "Game Zone",
      "Video Conferencing Capabilities",
      "Workshops",
      "Phone Booth/Call Area",
      "Meeting Rooms",
      "Power Backup",
      "24x7 Security",
      "Cupboard",
      "Lounge",
      "Wi-Fi",
      "Air-Conditioning",
      "Printer & Scanner",
      "Meeting Room",
      "Coffee & Beverages",
      "Functional Kitchen",
      "Parking",
      "Bike Parking",
      "Housekeeping",
      "Gym",
      "CCTV",
      "Lift",
      "Cafe",
      "Refrigerator",
      "Reception",
      "Community Events"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 250,
    "plans": [
      {
        "title": "Office Space",
        "price": 16000,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 8500,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 13000,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 1999,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 1999,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 1999,
        "duration": "month"
      }
    ],
    "brandName": "bsquare",
    "latitude": 23.034887687502316,
    "longitude": 72.5028914764001,
    "sourceUrl": "https://cofynd.com/coworking/bsquare-business-center-sg-highway-ahemdabad",
    "cofyndId": "65c9ccc73075b87d9ec37b9a",
    "locality": "SG Highway",
    "id": 41
  },
  {
    "name": "IIMA Ventures",
    "badge": null,
    "rating": null,
    "area": "Vastrapur",
    "location": "Vastrapur, Ahmedabad",
    "price": "₹7,000",
    "period": "/ month",
    "priceFormatted": "₹7,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/4e7889c912d115.webp",
      "/images/ahmedabad/6cf3e0def1ede7.webp",
      "/images/ahmedabad/3ec9c2d32cb91c.webp",
      "/images/ahmedabad/140b25fde380b4.webp",
      "/images/ahmedabad/ca59d282edca18.webp"
    ],
    "address": "Vastrapur, Ahmedabad",
    "landmark": null,
    "description": "We offer various facilities to startups and supporting communities as a one-stop solution. This includes holding meetings, hosting conferences, organizing networking events, brainstorming sessions, and more. We back fearless entrepreneurs building disruptive solutions with everything they need on their journey to success, including community of like-minded individuals and state-of-the-art infrastructure.",
    "amenities": [
      "Parking",
      "Power Backup",
      "Air-Conditioning",
      "Lift",
      "Wi-Fi",
      "24x7 Security",
      "Housekeeping",
      "Cafe",
      "Refrigerator",
      "CCTV",
      "Cupboard",
      "Lounge",
      "Reception",
      "Printer & Scanner",
      "Meeting Rooms",
      "Coffee & Beverages",
      "Meeting Room",
      "Phone Booth/Call Area",
      "Video Conferencing Capabilities",
      "Community Events",
      "Workshops"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 100,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 7000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 8000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.034628585593943,
    "longitude": 72.53288898369401,
    "sourceUrl": "https://cofynd.com/coworking/iima-ventures-vastrapur-ahmedabad",
    "cofyndId": "65ddc4386685b28cbbba1114",
    "locality": "Vastrapur",
    "id": 42
  },
  {
    "name": "SOD",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "SG Highway, Ahmedabad",
    "price": "₹7,000",
    "period": "/ month",
    "priceFormatted": "₹7,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/a0af26a3fcb746.webp",
      "/images/ahmedabad/7659c118dc7a27.webp",
      "/images/ahmedabad/1f2bd33d3e3598.webp",
      "/images/ahmedabad/fd2a3d439034ad.webp",
      "/images/ahmedabad/5206c4ae6ea7d9.webp",
      "/images/ahmedabad/705aeeabf5483e.webp"
    ],
    "address": "SG Highway, Ahmedabad",
    "landmark": "THALTEJ",
    "description": "We've got a great office space available for rent! It's in a fantastic spot right by SG Highway, near Palladium Mall. You can hop off the metro and be there in just 5 minutes. The space has everything you need: a cozy cabin with a table and three chairs, a water dispenser to keep you hydrated, and some handy storage cupboards. Plus, it's on the second floor with a nice view overlooking SG Highway.",
    "amenities": [
      "Parking"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 2,
    "plans": [
      {
        "title": "Private Cabin",
        "price": 7000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0584914,
    "longitude": 72.5174536,
    "sourceUrl": "https://cofynd.com/coworking/sod-sg-highway-ahmedabad",
    "cofyndId": "65f57ad05eeb421385bcecb3",
    "locality": "SG Highway",
    "id": 43
  },
  {
    "name": "Incuspaze - The Link",
    "badge": null,
    "rating": null,
    "area": "Navrangpura",
    "location": "Navrangpura, Ahmedabad",
    "price": "₹7,000",
    "period": "/ month",
    "priceFormatted": "₹7,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/27e3e8a8303e6c.webp",
      "/images/ahmedabad/7000936cbe1fd2.webp",
      "/images/ahmedabad/91f615df399276.webp",
      "/images/ahmedabad/2d1766a3ac9790.webp",
      "/images/ahmedabad/9f79c41a97a604.webp"
    ],
    "address": "Navrangpura, Ahmedabad",
    "landmark": "NA",
    "description": "Incuspaze - The Link is a big office space that's perfect for businesses that want flexibility and innovation. They have different types of offices you can choose from and really nice facilities. It's not just about working, it's about being part of a community where you can meet other professionals and work together. It's a great place to make your work experience better.",
    "amenities": [
      "Community Events",
      "Printer & Scanner",
      "Housekeeping",
      "Wi-Fi",
      "Cafe",
      "Coffee & Beverages",
      "Power Backup",
      "Game Zone",
      "Air-Conditioning",
      "CCTV",
      "Reception",
      "Meeting Rooms",
      "Lift",
      "Lounge",
      "Parking"
    ],
    "hours": {
      "monday": {
        "from": "08:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "08:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 276,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 7000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 7500,
        "duration": "month"
      },
      {
        "title": "Virtual Office",
        "price": 18000,
        "duration": "year"
      },
      {
        "title": "Office Space",
        "price": 7500,
        "duration": "month"
      }
    ],
    "brandName": "Incuspaze",
    "latitude": 23.0426377,
    "longitude": 72.5487903,
    "sourceUrl": "https://cofynd.com/coworking/incuspaze-the-link-navrangpura-ahmedabad",
    "cofyndId": "66126b125eeb421385835ae9",
    "locality": "Navrangpura",
    "id": 44
  },
  {
    "name": "Incuspaze Coworking - Shilp Zaveri",
    "badge": null,
    "rating": null,
    "area": "Satellite",
    "location": "Shilp Zaveri, Ahmedabad",
    "price": "₹7,500",
    "period": "/ month",
    "priceFormatted": "₹7,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/8702d7ec23c9b0.webp",
      "/images/ahmedabad/cc301ad3de15f8.webp",
      "/images/ahmedabad/fa77e720c9ecc9.webp",
      "/images/ahmedabad/e1cbc59af6daed.webp",
      "/images/ahmedabad/c86fd544046516.webp",
      "/images/ahmedabad/aa7761c2ca9c76.webp"
    ],
    "address": "Shilp Zaveri, Ahmedabad",
    "landmark": "Shyamal Cross",
    "description": "Welcome to our expansive managed office destination, tailored for enterprises seeking innovation and flexibility. From customizable office suites to premium amenities, we offer the scale and sophistication your company deserves. Join our vibrant community of professionals and unlock new opportunities for growth and collaboration. Elevate your workspace experience with us today.",
    "amenities": [
      "Housekeeping",
      "Wi-Fi",
      "Cafe",
      "Coffee & Beverages",
      "Power Backup",
      "Game Zone",
      "Air-Conditioning",
      "CCTV",
      "Reception",
      "Meeting Rooms",
      "Parking",
      "Lift",
      "Lounge"
    ],
    "hours": {
      "monday": {
        "from": "08:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "08:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 881,
    "plans": [
      {
        "title": "Office Space",
        "price": 7500,
        "duration": "month"
      }
    ],
    "brandName": "Incuspaze",
    "latitude": 23.01529180804676,
    "longitude": 72.5309922998388,
    "sourceUrl": "https://cofynd.com/coworking/incuspaze-shilp-zaveri-ahmedabad",
    "cofyndId": "6613d6a65eeb421385de69c9",
    "locality": "Shilp Zaveri",
    "id": 45
  },
  {
    "name": "Incuspaze - Krish Cubicals",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "Sindhu Bhavan Marg, Ahmedabad",
    "price": "₹7,500",
    "period": "/ month",
    "priceFormatted": "₹7,500 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/e16af849390c92.webp",
      "/images/ahmedabad/eaa8ed0871122f.webp",
      "/images/ahmedabad/65819525dccb0d.webp",
      "/images/ahmedabad/819d809272a155.webp",
      "/images/ahmedabad/f0fb7d31aa2bb5.webp",
      "/images/ahmedabad/783980fd3dc373.webp"
    ],
    "address": "Sindhu Bhavan Marg, Ahmedabad",
    "landmark": "Sindhu Bhavan",
    "description": "Welcome to Incuspaze - Krish Cubicals, where we offer a comprehensive office solution ideal for businesses looking for innovation and flexibility. Our office suites are fully customizable, and we provide premium amenities to ensure your company operates at its best. Join our lively community of professionals to discover new avenues for growth and collaboration. Elevate your workspace experience with us today!",
    "amenities": [
      "Housekeeping",
      "Wi-Fi",
      "Cafe",
      "Coffee & Beverages",
      "Power Backup",
      "Air-Conditioning",
      "CCTV",
      "Reception",
      "Parking",
      "Lift",
      "Lounge"
    ],
    "hours": {
      "monday": {
        "from": "08:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "08:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 750,
    "plans": [
      {
        "title": "Office Space",
        "price": 7500,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 7500,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 7500,
        "duration": "month"
      }
    ],
    "brandName": "Incuspaze",
    "latitude": 23.0489289,
    "longitude": 72.5087729,
    "sourceUrl": "https://cofynd.com/coworking/incuspaze-krish-cubicals-sindhu-bhavan-road-ahmedabad",
    "cofyndId": "66167a705eeb4213858ed137",
    "locality": "Sindhu Bhavan Road",
    "id": 46
  },
  {
    "name": "Crazy Plant Lady Coworking",
    "badge": null,
    "rating": null,
    "area": "Navrangpura",
    "location": "Naranpura, Ahmedabad",
    "price": "₹3,400",
    "period": "/ month",
    "priceFormatted": "₹3,400 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/9e9e5d70ce3d10.webp",
      "/images/ahmedabad/ab8d2be6763ae5.webp",
      "/images/ahmedabad/18858ad93c67ce.webp",
      "/images/ahmedabad/1bdb48ab7eb9c6.webp",
      "/images/ahmedabad/d83011e6491376.webp",
      "/images/ahmedabad/7b5fa3e75a7c9d.webp",
      "/images/ahmedabad/d2eb3dcd0e42f3.webp"
    ],
    "address": "Naranpura, Ahmedabad",
    "landmark": null,
    "description": "This is an organic, minimalist co-working space set inside an old Ahmedabad bungalow of two floors and terrace. The co-working space is divided into 6 seats with dedicated sockets for each. Spaces are dedicated to the cafe operations and hence good food is always available. It is a calm atmosphere.",
    "amenities": [
      "Community Events",
      "Printer & Scanner",
      "Refrigerator",
      "Housekeeping",
      "Wi-Fi",
      "Cafe",
      "Coffee & Beverages",
      "24x7 Security",
      "Air-Conditioning",
      "CCTV"
    ],
    "hours": {
      "monday": {
        "from": "12:00 PM",
        "to": "11:30 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "12:00 PM",
        "to": "03:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 6,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 3400,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.06739750533545,
    "longitude": 72.56164130713366,
    "sourceUrl": "https://cofynd.com/coworking/crazy-plant-lady-co-working-space-naranpura-ahmedabad",
    "cofyndId": "6638f4b49347033da2bb382b",
    "locality": "Naranpura",
    "id": 47
  },
  {
    "name": "Co working at Shilp Corporate Park",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "SG Highway, Ahmedabad",
    "price": "₹6,000",
    "period": "/ month",
    "priceFormatted": "₹6,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/fd774e0093fc01.webp",
      "/images/ahmedabad/852142acacf7b2.webp",
      "/images/ahmedabad/781e46070d67b3.webp",
      "/images/ahmedabad/3af04d3f8ea057.webp",
      "/images/ahmedabad/d2230097333bbd.webp",
      "/images/ahmedabad/b7a046f2ed4271.webp",
      "/images/ahmedabad/2a77fd98c3230d.webp",
      "/images/ahmedabad/4c3f547dfca5ee.webp"
    ],
    "address": "SG Highway, Ahmedabad",
    "landmark": "Thaltej Metro station",
    "description": "The space is exclusively designed for counseling business or anything related to customer support. There is a dedicated cabin and 3 seats for work. The space is fully furnished with lounge area, reception, functional kitchen, common washroom. Fully air conditioned. Premium area of Ahmedabad with excellent view from the office.",
    "amenities": [
      "Printer & Scanner",
      "Refrigerator",
      "Housekeeping",
      "Wi-Fi",
      "Power Backup",
      "Air-Conditioning",
      "CCTV",
      "Reception",
      "Meeting Rooms",
      "Video Conferencing Capabilities",
      "Lift"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 4,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 6000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 15000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0338739,
    "longitude": 72.504656,
    "sourceUrl": "https://cofynd.com/coworking/co-working-at-shilp-corporate-park-sg-highway-ahmedabad",
    "cofyndId": "6640c26b0c3fd2f8ee2ab78c",
    "locality": "SG Highway",
    "id": 48
  }
];

// ============================================================================
// Page 2 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoFinalAhmedabadOfficeCards = [
  {
    "name": "Titanium One",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "SG Highway, Ahmedabad",
    "price": "₹8,000",
    "period": "/ month",
    "priceFormatted": "₹8,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/cb8ae66c0aec46.webp",
      "/images/ahmedabad/c46a40dd3d75a6.webp",
      "/images/ahmedabad/154b6d660aa406.webp",
      "/images/ahmedabad/d8e2fdd0553de3.webp"
    ],
    "address": "SG Highway, Ahmedabad",
    "landmark": null,
    "description": "A proper corporate co-working space located at one of the most premium places in Ahmedabad with a scenic view as a backdrop. We offer a smooth working atmosphere with an amazing set of people around to work with. We are pretty much flexible in everything. Looking forward to working with independent professionals and like minded people.",
    "amenities": [
      "Community Events",
      "Printer & Scanner",
      "Cupboard",
      "Refrigerator",
      "Phone Booth/Call Area",
      "Housekeeping",
      "Wi-Fi",
      "Cafe",
      "Power Backup",
      "Wellness Rooms",
      "Coffee & Beverages",
      "24x7 Security",
      "Air-Conditioning",
      "CCTV",
      "Gym",
      "Reception",
      "Meeting Room",
      "Functional Kitchen",
      "Video Conferencing Capabilities",
      "Parking",
      "Lift",
      "Lounge"
    ],
    "hours": {
      "monday": {
        "from": "10:30 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "10:30 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 4,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 8000,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 8000,
        "duration": "month"
      },
      {
        "title": "Office Space",
        "price": 8000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0371407,
    "longitude": 72.5104074,
    "sourceUrl": "https://cofynd.com/coworking/titanium-one-sg-higway-ahmedabad",
    "cofyndId": "6647424c0c3fd2f8eea6fb14",
    "locality": "SG Highway",
    "id": 49
  },
  {
    "name": "GANESH GLORY 11",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "SG Highway, Ahmedabad",
    "price": "₹18,000",
    "period": "/ month",
    "priceFormatted": "₹18,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/cef782fd897fd3.webp",
      "/images/ahmedabad/d527dd77634cb5.webp",
      "/images/ahmedabad/0bd58f2139f921.webp",
      "/images/ahmedabad/a961335e07c10d.webp"
    ],
    "address": "SG Highway, Ahmedabad",
    "landmark": null,
    "description": "Our workspace features 9 workstations and a special cabin for the boss. You can start working here without spending any money upfront - it's that easy! Plus, it's cost-effective, so it won't strain your budget. You can change the size of your space whenever you need to - whether you're growing or scaling down. You'll also get to meet other people and businesses here, which could lead to new opportunities for you. It's perfect for small to medium-sized teams who enjoy working together. Come join us and see your business thrive in a space designed just for you!",
    "amenities": [
      "Housekeeping",
      "Wi-Fi",
      "24x7 Security",
      "Air-Conditioning",
      "Functional Kitchen",
      "Lift"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 9,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 5000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 18000,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.1142521,
    "longitude": 72.540331,
    "sourceUrl": "https://cofynd.com/coworking/ganesh-glory-11-sg-highway-ahmedabad",
    "cofyndId": "664ae7760127b15624788685",
    "locality": "SG Highway",
    "id": 50
  },
  {
    "name": "Sspacia - Mercado",
    "badge": null,
    "rating": null,
    "area": "Navrangpura",
    "location": "C.G Road Ahmedabad",
    "price": "₹8,000",
    "period": "/ month",
    "priceFormatted": "₹8,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/6697e9bd6c1586.webp",
      "/images/ahmedabad/99341a7db85229.webp",
      "/images/ahmedabad/2f459d32193d67.webp",
      "/images/ahmedabad/176975e42dc156.webp",
      "/images/ahmedabad/a9be8abd51cb9d.webp",
      "/images/ahmedabad/3facf50a2c7516.webp",
      "/images/ahmedabad/00febc64f61f26.webp",
      "/images/ahmedabad/d001366f7436a1.webp",
      "/images/ahmedabad/a16f82b4d99c16.webp",
      "/images/ahmedabad/aefd833f373ff6.webp",
      "/images/ahmedabad/30f49e2fe676f7.webp",
      "/images/ahmedabad/4157770890459e.webp"
    ],
    "address": "C.G Road Ahmedabad",
    "landmark": "Gandhigram",
    "description": "Sspacia Mercado Coworking Space in Ahmedabad offers comfortable furniture and various workspace options like desks, cabins, meeting rooms, and virtual offices. You can rent for a day, a week, or a month without any big deposits. Our space is lively and vibrant, creating a productive atmosphere. Whether you're freelancing, starting a business, or running a startup, we make it easy to get started hassle-free.",
    "amenities": [
      "Community Events",
      "Printer & Scanner",
      "Cupboard",
      "Refrigerator",
      "Phone Booth/Call Area",
      "Housekeeping",
      "Wi-Fi",
      "Cafe",
      "Coffee & Beverages",
      "Power Backup",
      "24x7 Security",
      "Air-Conditioning",
      "CCTV",
      "Reception",
      "Meeting Rooms",
      "Meeting Room",
      "Functional Kitchen",
      "Video Conferencing Capabilities",
      "Workshops",
      "Lift",
      "Lounge"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "09:00 AM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "09:00 AM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "09:00 AM",
        "to": "09:00 AM",
        "closed": false,
        "open24": false
      }
    },
    "seats": 200,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 8000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 17000,
        "duration": "month"
      },
      {
        "title": "Virtual Office",
        "price": 24000,
        "duration": "year"
      },
      {
        "title": "Office Space",
        "price": 26000,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 1249,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 1419,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 1589,
        "duration": "month"
      }
    ],
    "brandName": "sspacia",
    "latitude": 23.02824838853248,
    "longitude": 72.55781630859602,
    "sourceUrl": "https://cofynd.com/coworking/sspacia-mercado-cg-road-ahmedabad",
    "cofyndId": "6655c97625a76984edc1ff1f",
    "locality": "Cg Road",
    "id": 51
  },
  {
    "name": "SSPACIA’s Premier House",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "SG Highway, Ahmedabad",
    "price": "₹9,499",
    "period": "/ month",
    "priceFormatted": "₹9,499 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/9ceda88c9be5e0.webp",
      "/images/ahmedabad/e2e9a8b01e6718.webp",
      "/images/ahmedabad/aeb222cfdc4aa3.webp",
      "/images/ahmedabad/6f9f25bd182b6e.webp",
      "/images/ahmedabad/f29e66813fcc33.webp",
      "/images/ahmedabad/08246b252404db.webp",
      "/images/ahmedabad/8bc380e78e6a32.webp",
      "/images/ahmedabad/20d65b4ed494ed.webp",
      "/images/ahmedabad/112c7d84089012.webp"
    ],
    "address": "SG Highway, Ahmedabad",
    "landmark": "Thaltej Metro Station",
    "description": "Sspacia Premier House Coworking Space in Ahmedabad has comfy furniture and many options for where you can work - like flexi desks, fixed desks, cabins, meeting rooms, and virtual offices. You can rent a space for just a day, a week, or a month without paying big deposits. The atmosphere is lively and helps you get your work done. It's perfect for freelancers, entrepreneurs, and startups who want a hassle-free workplace.",
    "amenities": [
      "Community Events",
      "Printer & Scanner",
      "Cupboard",
      "Refrigerator",
      "Phone Booth/Call Area",
      "Housekeeping",
      "Wi-Fi",
      "Coffee & Beverages",
      "Power Backup",
      "24x7 Security",
      "Air-Conditioning",
      "CCTV",
      "Reception",
      "Meeting Rooms",
      "Meeting Room",
      "Functional Kitchen",
      "Workshops",
      "Video Conferencing Capabilities",
      "Lounge",
      "Parking"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "09:00 AM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "09:00 AM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "09:00 AM",
        "to": "09:00 AM",
        "closed": false,
        "open24": false
      }
    },
    "seats": 300,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 9499,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 17000,
        "duration": "month"
      },
      {
        "title": "Virtual Office",
        "price": 24000,
        "duration": "year"
      },
      {
        "title": "Office Space",
        "price": 26000,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 1249,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 1419,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 1589,
        "duration": "month"
      }
    ],
    "brandName": "sspacia",
    "latitude": 23.04492056226675,
    "longitude": 72.51567542208909,
    "sourceUrl": "https://cofynd.com/coworking/sspacia-premier-house-sg-highway-ahmedabad",
    "cofyndId": "6655cefd25a76984edc6ed88",
    "locality": "SG Highway",
    "id": 52
  },
  {
    "name": "Sspacia",
    "badge": null,
    "rating": null,
    "area": "Navrangpura",
    "location": "Navrangpura, Ahmedabad",
    "price": "₹7,000",
    "period": "/ month",
    "priceFormatted": "₹7,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/8bd9709a6d8645.webp",
      "/images/ahmedabad/459cfbb6535838.webp",
      "/images/ahmedabad/81a6f4d619d8a4.webp",
      "/images/ahmedabad/7670a25344dead.webp",
      "/images/ahmedabad/29b85d73c15f0a.webp",
      "/images/ahmedabad/fb76f4b20fef99.webp",
      "/images/ahmedabad/89f381479f8315.webp",
      "/images/ahmedabad/3d587bb6eaa903.webp",
      "/images/ahmedabad/6a1ce37fe7c805.webp"
    ],
    "address": "Navrangpura, Ahmedabad",
    "landmark": "Gandhigram",
    "description": "Sspacia Coworking Space in Ahmedabad provides the finest ergonomic furnishing. We offer flexi desks, fixed desks, executive cabins, private cabins, meetings rooms & virtual offices including a one-day pass, weekly pass and monthly rent. Our Coworking Space in Ahmedabad is quirky, vibrant and fosters a productive work environment. So, whether you are a freelancer, entrepreneur or startup, find a hassle-free process to get started in minutes without any heavy deposits.",
    "amenities": [
      "Community Events",
      "Printer & Scanner",
      "Refrigerator",
      "Phone Booth/Call Area",
      "Housekeeping",
      "Wi-Fi",
      "Coffee & Beverages",
      "Power Backup",
      "24x7 Security",
      "Air-Conditioning",
      "CCTV",
      "Reception",
      "Meeting Rooms",
      "Meeting Room",
      "Video Conferencing Capabilities",
      "Workshops",
      "Lounge"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "09:00 AM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "09:00 AM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "09:00 AM",
        "to": "09:00 AM",
        "closed": false,
        "open24": false
      }
    },
    "seats": 200,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 7000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 14000,
        "duration": "month"
      },
      {
        "title": "Virtual Office",
        "price": 24000,
        "duration": "year"
      },
      {
        "title": "Business Address",
        "price": 1249,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 1419,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 1589,
        "duration": "month"
      }
    ],
    "brandName": "sspacia",
    "latitude": 23.035099543866494,
    "longitude": 72.56107533558217,
    "sourceUrl": "https://cofynd.com/coworking/sspacia-navrangpura-ahmedabad",
    "cofyndId": "6655d07025a76984edc7c9d4",
    "locality": "Navrangpura",
    "id": 53
  },
  {
    "name": "Uncubate Coworking",
    "badge": "Special Offer",
    "rating": 4.5,
    "area": "Navrangpura",
    "location": "Navrangpura, Ahmedabad",
    "price": "₹2,589",
    "period": "/ month",
    "priceFormatted": "₹2,589 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/2280f24873b09d.webp",
      "/images/ahmedabad/47c9afb358c88a.webp",
      "/images/ahmedabad/0d3961a8ce690b.webp",
      "/images/ahmedabad/1b8b7167e75fd1.webp",
      "/images/ahmedabad/aba5e6bc62ef1f.webp",
      "/images/ahmedabad/d56984158c93ed.webp",
      "/images/ahmedabad/6046f2ce75cad9.webp"
    ],
    "address": "Navrangpura, Ahmedabad",
    "landmark": "Commerce Six Metro Station",
    "description": "Uncubate Coworking located in Navrangpura, Ahemdabad, is a vibrant and dynamic workspace designed for entrepreneurs, startups, freelancers, and businesses looking for a productive and inspiring environment. We believe that workspaces should go beyond just desks and chairs-they should foster collaboration, creativity, and growth. Located in the heart of Ahmedabad, this space offers flexible seating options, private cabins, meeting rooms, and a range of premium amenities, including high-speed internet, ergonomic seating, printing services, and unlimited tea or coffee.",
    "amenities": [
      "Community Events",
      "Printer & Scanner",
      "Cupboard",
      "Phone Booth/Call Area",
      "Housekeeping",
      "Wi-Fi",
      "Coffee & Beverages",
      "Air-Conditioning",
      "CCTV",
      "Meeting Rooms",
      "Video Conferencing Capabilities",
      "Lift",
      "Meeting Room",
      "Refrigerator",
      "Workshops"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 200,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 8999,
        "duration": "Month"
      },
      {
        "title": "Private Cabin",
        "price": 10999,
        "duration": "Month"
      },
      {
        "title": "Virtual Office",
        "price": 24999,
        "duration": "Year"
      },
      {
        "title": "Business Address",
        "price": 2589,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 2669,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 2749,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0417069,
    "longitude": 72.5518686,
    "sourceUrl": "https://cofynd.com/coworking/uncubate-coworking-navrangpura-ahmedabad",
    "cofyndId": "666c1a45ad47fd730e812a4f",
    "locality": "Navrangpura",
    "id": 54
  },
  {
    "name": "Opulence co-working spaces",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "Sindhu Bhavan Road, Ahmedabad",
    "price": "₹9,000",
    "period": "/ month",
    "priceFormatted": "₹9,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/a55de1dcbf73dc.webp",
      "/images/ahmedabad/b73ab853f8c26e.webp",
      "/images/ahmedabad/e96439df01cdeb.webp",
      "/images/ahmedabad/b5234f5f5d32d6.webp",
      "/images/ahmedabad/20459651c11c84.webp",
      "/images/ahmedabad/5aab0b4d91c216.webp",
      "/images/ahmedabad/e617b8de388d64.webp"
    ],
    "address": "Sindhu Bhavan Road, Ahmedabad",
    "landmark": null,
    "description": "Welcome to our state-of-the-art coworking space in the heart of SBR. Designed to foster creativity and productivity, our facility offers a dynamic work environment with all the amenities you need to thrive. We Provide a fully Furnished Workstation, Private Offices and Meeting Room, Recreational Facilities, Events and Networking and much more",
    "amenities": [
      "Printer & Scanner",
      "Cupboard",
      "Refrigerator",
      "Housekeeping",
      "Wi-Fi",
      "Cafe",
      "Coffee & Beverages",
      "Power Backup",
      "CCTV",
      "Air-Conditioning",
      "24x7 Security",
      "Reception",
      "Meeting Rooms",
      "Parking",
      "Lift",
      "Lounge"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "09:00 AM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "09:00 AM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "09:00 AM",
        "to": "09:00 AM",
        "closed": false,
        "open24": false
      }
    },
    "seats": 38,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 9000,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 5499,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 5499,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 5499,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0414785,
    "longitude": 72.5006748,
    "sourceUrl": "https://cofynd.com/coworking/opulence-co-working-spaces-sindhu-bhavan-road-ahmedabad",
    "cofyndId": "667bf21be49edbdc9383ef04",
    "locality": "Sindhu Bhavan Road",
    "id": 55
  },
  {
    "name": "The Map Stores",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "Jagatpur Road, Ahmedabad",
    "price": "₹6,000",
    "period": "/ month",
    "priceFormatted": "₹6,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/66dd1c366d3700.webp",
      "/images/ahmedabad/122e196e5ac2e9.webp",
      "/images/ahmedabad/e9256080211e4f.webp",
      "/images/ahmedabad/819f9f914e28d9.webp",
      "/images/ahmedabad/c83432e5b1f046.webp",
      "/images/ahmedabad/def035dcc62c65.webp",
      "/images/ahmedabad/800a1ec9507260.webp",
      "/images/ahmedabad/15ecbe31b3b33d.webp",
      "/images/ahmedabad/a32fae9e1d5e0b.webp"
    ],
    "address": "Jagatpur Road, Ahmedabad",
    "landmark": "S G highway",
    "description": "Looking for a professional workspace in the heart of Ahmedabad? We're offering shared desks at our modern office in The Money Plant Highstreet. Enjoy a vibrant, collaborative environment with high-speed internet, comfortable furniture, and professional amenities. Perfect for freelancers, startups, or small teams. Flexible lease terms available. Contact us today to schedule a viewing!",
    "amenities": [
      "Refrigerator",
      "Wi-Fi",
      "Power Backup",
      "Air-Conditioning",
      "CCTV",
      "Reception",
      "Meeting Room",
      "Parking",
      "Lift"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "07:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "06:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 10,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 6000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 15000,
        "duration": "month"
      },
      {
        "title": "Hot Desk",
        "price": 8500,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.1142668,
    "longitude": 72.5386955,
    "sourceUrl": "https://cofynd.com/coworking/the-map-stores-jagatpur-ahmedabad",
    "cofyndId": "66a9e1aff3917cb1c887f422",
    "locality": "Jagatpur",
    "id": 56
  }
];

// ============================================================================
// Page 2 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 2 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageTwoFeaturedAhmedabadOfficeCards = [
  {
    "name": "Kasturi Pride Co-Working",
    "badge": null,
    "rating": null,
    "area": "Navrangpura",
    "location": "Nikol, Ahmedabad",
    "price": "₹2,999",
    "period": "/ month",
    "priceFormatted": "₹2,999 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/012250121ec283.webp",
      "/images/ahmedabad/c62063a6bcba14.webp",
      "/images/ahmedabad/a86c0ef56fb625.webp",
      "/images/ahmedabad/5e71c9fb8f4dc4.webp",
      "/images/ahmedabad/5288b4b87506ad.webp"
    ],
    "address": "Nikol, Ahmedabad",
    "landmark": "Vastral",
    "description": "Welcome to our Kasturi Pride coworking space, where creativity and productivity meet in a dynamic, professional environment. Located in the heart of Ahmedabad, our facility offers an array of flexible workspaces designed to cater to the needs of freelancers, startups, and established businesses alike.\nFeatures and Amenities:\nFlexible Workspaces: Choose from hot desks, dedicated desks, and private offices to fit your unique work style and needs.\nHigh-Speed Internet: Stay connected with our reliable and ultra-fast Wi-Fi, ensuring seamless communication and productivity.\nMeeting Rooms: Reserve our fully-equipped meeting rooms with advanced AV technology for presentations, client meetings, and team collaborations.\nComfortable Lounge Areas: Take a break in our stylish lounge areas, perfect for casual meetings or relaxing between tasks.\nProfessional Support Services: Benefit from on-site support services including reception, mail handling, and administrative assistance.\nKitchen and Refreshments: Enjoy complimentary coffee, tea, and snacks in our well-stocked kitchen area.\nCommunity Events: Engage with a diverse network of professionals through our regular events, workshops, and networking opportunities.\nParking and Accessibility: Convenient parking options and easy access to public transportation make commuting hassle-free.\nOur coworking space is more than just a place to work; it's a community designed to inspire and support your professional growth. Whether you're a solo entrepreneur or part of a larger team, you'll find the perfect environment to thrive and achieve your goals.\nSchedule a Tour Today!\nDiscover how our coworking space can elevate your work experience. Contact us to schedule a tour and see firsthand what makes our space the ideal choice for your business needs.",
    "amenities": [
      "Wi-Fi",
      "CCTV",
      "Meeting Rooms",
      "Workshops",
      "Parking",
      "Lift",
      "Reception",
      "Air-Conditioning"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 15,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 2999,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0450753,
    "longitude": 72.680076,
    "sourceUrl": "https://cofynd.com/coworking/kasturi-pride-co-working-nikol-ahmedabad",
    "cofyndId": "66ac43b7f3917cb1c8c001c3",
    "locality": "Nikol",
    "id": 57
  },
  {
    "name": "WhatsBetter",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "SG Highway, Ahmedabad",
    "price": "₹5,999",
    "period": "/ month",
    "priceFormatted": "₹5,999 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/3dcd364142ff72.webp",
      "/images/ahmedabad/c97f99ca8c280a.webp",
      "/images/ahmedabad/6e6c032d412c52.webp",
      "/images/ahmedabad/60e84593c0100a.webp",
      "/images/ahmedabad/af588c2b929754.webp"
    ],
    "address": "SG Highway, Ahmedabad",
    "landmark": null,
    "description": "This is a small, fully furnished office is ideal for an individual or a team of 4 to 6 people. It feels like your own personal space and includes everything, like an electricity bill and maintenance, so you can focus on your work without any worries and get a hassle-free work experience.",
    "amenities": [
      "Refrigerator",
      "Wi-Fi",
      "24x7 Security",
      "Air-Conditioning",
      "CCTV",
      "Lift",
      "Parking"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 6,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 5999,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0974291,
    "longitude": 72.5314531,
    "sourceUrl": "https://cofynd.com/coworking/whatsbetter-sg-highway-ahmedabad ",
    "cofyndId": "66b70d78ed89a2a30fdf0600",
    "locality": "SG Highway",
    "id": 58
  },
  {
    "name": "Agile Labs Coworking",
    "badge": null,
    "rating": null,
    "area": "Navrangpura",
    "location": "Navrangpura, Ahmedabad",
    "price": "₹6,499",
    "period": "/ month",
    "priceFormatted": "₹6,499 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/4d12025d831552.webp",
      "/images/ahmedabad/74ef796e1a772e.webp",
      "/images/ahmedabad/206246adac7869.webp",
      "/images/ahmedabad/960871b2f5dbcf.webp",
      "/images/ahmedabad/86f6069cf9f01d.webp",
      "/images/ahmedabad/fe5d7c4ef8336d.webp",
      "/images/ahmedabad/7a0e7331c8e781.webp",
      "/images/ahmedabad/ed381f69614938.webp",
      "/images/ahmedabad/73c240c0178966.webp",
      "/images/ahmedabad/d454541fbdf860.webp",
      "/images/ahmedabad/df5d336d276ba6.webp"
    ],
    "address": "Navrangpura, Ahmedabad",
    "landmark": null,
    "description": "AgileLabs, your ultimate workspace destination in Ahmedabad! Located conveniently in the city's heart, right in front of the Navrangpura fire station, Agilelabs offers a blend of convenience, comfort, and community for professionals and businesses.\nAt Agilelabs, we understand the value of a flexible and dedicated workspace. Whether you need a private cabin for focused work, a meeting room for collaboration, or a comfortable desk to call your own, we have you covered.\nWe are committed to providing high-quality services at affordable prices, making it easier than ever for both new and established businesses to secure a professional and inviting workspace.",
    "amenities": [
      "Printer & Scanner",
      "Cupboard",
      "Refrigerator",
      "Phone Booth/Call Area",
      "Housekeeping",
      "Wi-Fi",
      "Coffee & Beverages",
      "Power Backup",
      "24x7 Security",
      "Air-Conditioning",
      "CCTV",
      "Reception",
      "Meeting Rooms",
      "Meeting Room",
      "Functional Kitchen",
      "Video Conferencing Capabilities",
      "Parking",
      "Lift",
      "Lounge"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 50,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 6000,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 6499,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 19999,
        "duration": "month"
      },
      {
        "title": "Office Space",
        "price": 35000,
        "duration": "month"
      },
      {
        "title": "Training Room",
        "price": 499,
        "duration": "hour"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.045174486754178,
    "longitude": 72.5514402947856,
    "sourceUrl": "https://cofynd.com/coworking/agile-labs-coworking-navrangpura-ahmedabad",
    "cofyndId": "66e4277ef6c0478e73a01237",
    "locality": "Navrangpura",
    "id": 59
  },
  {
    "name": "VistaWork",
    "badge": null,
    "rating": null,
    "area": "SG Highway",
    "location": "Ambli, Ahmedabad",
    "price": "₹8,999",
    "period": "/ month",
    "priceFormatted": "₹8,999 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/8e2bc44c327952.webp",
      "/images/ahmedabad/92775a147b5f9f.webp",
      "/images/ahmedabad/a27aad974da626.webp",
      "/images/ahmedabad/aac388ae8a6714.webp",
      "/images/ahmedabad/1ff2bb0910f106.webp",
      "/images/ahmedabad/f2b9e78c7aa0df.webp",
      "/images/ahmedabad/3834b38044e86b.webp",
      "/images/ahmedabad/910841bc35eb77.webp",
      "/images/ahmedabad/0ad36e81aa4717.webp"
    ],
    "address": "Ambli, Ahmedabad",
    "landmark": "Bopal Approach BRTS",
    "description": "Discover a dynamic and inspiring coworking space in Ahmedabad at Vista Work, where you can Work, Chill, and Collaborate. Located in the heart of the city, Vista Work is the only shared workspace in Ahmedabad that offers breathtaking panoramic views, allowing you to work in a setting filled with natural light and stunning vistas. Our spacious rooftop cafe provides the perfect spot to take a break, unwind, or hold informal meetings, making it an ideal shared office space in Ahmedabad. Whether you're looking for a shared workspace near me or a private cabin cafe in Ahmedabad, Vista Work offers a vibrant environment to enhance your productivity and creativity.",
    "amenities": [
      "Community Events",
      "Printer & Scanner",
      "Cupboard",
      "Refrigerator",
      "Phone Booth/Call Area",
      "Housekeeping",
      "Wi-Fi",
      "Cafe",
      "Coffee & Beverages",
      "Power Backup",
      "24x7 Security",
      "Air-Conditioning",
      "CCTV",
      "Reception",
      "Meeting Rooms",
      "Meeting Room",
      "Functional Kitchen",
      "Video Conferencing Capabilities",
      "Workshops",
      "Parking",
      "Lift",
      "Lounge"
    ],
    "hours": {
      "monday": {
        "from": "12:00 AM",
        "to": "12:00 AM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "12:00 AM",
        "to": "12:00 AM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 70,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 8999,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 9999,
        "duration": "month"
      },
      {
        "title": "Virtual Office",
        "price": 29999,
        "duration": "year"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.026487552418576,
    "longitude": 72.48002218179035,
    "sourceUrl": "https://cofynd.com/coworking/vistawork-ambli-ahmedabad",
    "cofyndId": "67515d2131ce8dfbd8a7d1f9",
    "locality": "Iscon-Ambli Road",
    "id": 60
  },
  {
    "name": "SSPACIA- Agarwal Complex",
    "badge": null,
    "rating": null,
    "area": "Navrangpura",
    "location": "Navrangpura, Ahmedabad",
    "price": "₹10,000",
    "period": "/ month",
    "priceFormatted": "₹10,000 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/1641c161591f65.webp",
      "/images/ahmedabad/4980490422e0df.webp",
      "/images/ahmedabad/c4b5453f49a68a.webp",
      "/images/ahmedabad/f6718f94b00543.webp",
      "/images/ahmedabad/d2fa5bc95f9b1a.webp",
      "/images/ahmedabad/4b512456e6ff53.webp",
      "/images/ahmedabad/465480e2b09d53.webp",
      "/images/ahmedabad/53b9075301bf86.webp",
      "/images/ahmedabad/deb7bf27216ba9.webp",
      "/images/ahmedabad/b5e7d548013d0b.webp",
      "/images/ahmedabad/4249ef4f0cbc4a.webp"
    ],
    "address": "Navrangpura, Ahmedabad",
    "landmark": "Navrangpura",
    "description": "This office space, is a vibrant ecosystem space that offers all types of seating- Day Pass, Dedicated Desks, Office Suites, and Floating Desks. The complete workspace is fully decorated and friendly which attracts the eyes of Professionals, Startups, Entrepreneurs, and SME’s. While working at Easy Office, you can make the network, get evolution programs, aux programs, and all amenities of the office.",
    "amenities": [
      "Community Events",
      "Printer & Scanner",
      "Housekeeping",
      "Wi-Fi",
      "Wellness Rooms",
      "Game Zone",
      "24x7 Security",
      "Air-Conditioning",
      "CCTV",
      "Reception",
      "Meeting Rooms",
      "Meeting Room",
      "Functional Kitchen",
      "Parking",
      "Lift",
      "Lounge"
    ],
    "hours": {
      "monday": {
        "from": "12:00 AM",
        "to": "11:30 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "12:00 AM",
        "to": "11:30 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "12:00 AM",
        "to": "11:30 PM",
        "closed": false,
        "open24": false
      }
    },
    "seats": 30,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 10000,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 14000,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 1249,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 1419,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 1589,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.035168657477517,
    "longitude": 72.56173515897396,
    "sourceUrl": "https://cofynd.com/coworking/sspacia-agarwal-complex-navrangpura-ahmedabad",
    "cofyndId": "675d113031ce8dfbd87b75ac",
    "locality": "Navrangpura",
    "id": 61
  },
  {
    "name": "Uncubate Coworking",
    "badge": "Premium",
    "rating": 4.8,
    "area": "SG Highway",
    "location": "SG Highway, Ahmedabad",
    "price": "₹2,589",
    "period": "/ month",
    "priceFormatted": "₹2,589 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/00cba17ff5e2a8.webp",
      "/images/ahmedabad/d9842a522b7759.webp",
      "/images/ahmedabad/a0c81fc0e69208.webp",
      "/images/ahmedabad/f5aefeaf1edbc1.webp",
      "/images/ahmedabad/6ffd493993631d.webp",
      "/images/ahmedabad/e4dd25cdea1605.webp"
    ],
    "address": "SG Highway, Ahmedabad",
    "landmark": null,
    "description": "Uncubate Coworking, located on SG Highway in Ahmedabad, offers a vibrant and collaborative workspace tailored for freelancers, startups, and established businesses. Known for its lively atmosphere and work-friendly environment, Uncubate provides a range of workspace solutions, including flexible desks, dedicated desks, private cabins, meeting rooms, and conference facilities. The space is designed to foster productivity and networking, making it an ideal choice for professionals seeking a dynamic work setting.",
    "amenities": [],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "09:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": null,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 8999,
        "duration": "Month"
      },
      {
        "title": "Private Cabin",
        "price": 8999,
        "duration": "Month"
      },
      {
        "title": "Virtual Office",
        "price": 17999,
        "duration": "Year"
      },
      {
        "title": "Business Address",
        "price": 2589,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 2669,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 2749,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 22.9929931,
    "longitude": 72.4989465,
    "sourceUrl": "https://cofynd.com/coworking/uncubate-coworking-sg-highway-ahmedabad",
    "cofyndId": "67e13a79864c9c6e840ebf2d",
    "locality": "SG Highway",
    "id": 62
  },
  {
    "name": "Kendra Coworking",
    "badge": null,
    "rating": 4.6,
    "area": "Navrangpura",
    "location": "Memnagar, Ahmedabad",
    "price": "₹5,999",
    "period": "/ month",
    "priceFormatted": "₹5,999 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/9b8efc7da34151.webp",
      "/images/ahmedabad/0cb257deb6af2e.webp",
      "/images/ahmedabad/384f1d332b8b64.webp",
      "/images/ahmedabad/0ae785f8ebe1f5.webp",
      "/images/ahmedabad/d973fd3f12c77f.webp",
      "/images/ahmedabad/71946848844866.webp"
    ],
    "address": "Memnagar, Ahmedabad",
    "landmark": null,
    "description": "Kendra Coworking Space located in the vibrant neighbourhood of Memnagar, Ahmedabad, Kendra Coworking Space offers a contemporary and flexible workspace solution tailored for freelancers, startups, and established businesses. Situated near Kaizen Hospital on the 132ft Ring Road, this coworking space provides excellent connectivity and accessibility.",
    "amenities": [],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": null,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 5999,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 8499,
        "duration": "month"
      }
    ],
    "brandName": null,
    "latitude": 23.0473271,
    "longitude": 72.5439911,
    "sourceUrl": "https://cofynd.com/coworking/kendra-coworking-memnagar-ahmedabad",
    "cofyndId": "68245af11f0ddb0a76d9e4a2",
    "locality": "Navrangpura",
    "id": 63
  },
  {
    "name": "Sweet Spot Spaces",
    "badge": null,
    "rating": null,
    "area": "Navrangpura",
    "location": "Navrangpura, Ahmedabad",
    "price": "₹8,999",
    "period": "/ month",
    "priceFormatted": "₹8,999 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/9fb1486d93bb95.webp",
      "/images/ahmedabad/7ffdb507f64e06.webp",
      "/images/ahmedabad/f427f72bd6036b.webp",
      "/images/ahmedabad/5806983a33f90b.webp",
      "/images/ahmedabad/2374e262811a73.webp",
      "/images/ahmedabad/65cc3dadbb3172.webp",
      "/images/ahmedabad/4277abf9dc46bd.webp",
      "/images/ahmedabad/41027bbd88779a.webp",
      "/images/ahmedabad/f49667b697ab68.webp"
    ],
    "address": "Navrangpura, Ahmedabad",
    "landmark": null,
    "description": "Sweet Spot Spaces premium coworking space located in the heart of Navrangpura, Ahmedabad, Sweet Spot Spaces offers a dynamic and flexible coworking environment tailored for startups, freelancers, and established enterprises. The workspace is designed to foster innovation and collaboration, providing members with access to modern amenities and a vibrant community of professionals.",
    "amenities": [],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": null,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 8999,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 9999,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 1549,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 1639,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 1729,
        "duration": "month"
      }
    ],
    "brandName": null,
    "latitude": 23.0460819,
    "longitude": 72.5592222,
    "sourceUrl": "https://cofynd.com/coworking/sweet-spot-spaces-navrangpura-ahmedabad",
    "cofyndId": "6826d89dae725308632d8c08",
    "locality": "Navrangpura",
    "id": 64
  }
];

// ============================================================================
// Page 3
// ============================================================================
export const pageThreeAhmedabadOfficeCards = [
  {
    "name": "Opulence Navratna Corporate Park",
    "badge": null,
    "rating": 4.4,
    "area": "SG Highway",
    "location": "Ashok Vatika, Ahmedabad",
    "price": "₹7,999",
    "period": "/ month",
    "priceFormatted": "₹7,999 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/7c7c97290c51a8.webp",
      "/images/ahmedabad/907ffbf2d89b72.webp",
      "/images/ahmedabad/474db2b0f4acbb.webp",
      "/images/ahmedabad/6b348769b29512.webp",
      "/images/ahmedabad/66f571c17b914a.webp"
    ],
    "address": "Ashok Vatika, Ahmedabad",
    "landmark": null,
    "description": "Opulence Coworking at Navratna Corporate Park, Ahmedabad. It is located on the Navratna Corporate Park in Ashok Vatika, Ahmedabad, Opulence Coworking offers premium managed office solutions tailored for startups, SMEs, and enterprise teams. With over 60,000 sq. ft. of thoughtfully designed workspace, Opulence provides a blend of flexibility, functionality, and community.",
    "amenities": [],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": null,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 7999,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 9999,
        "duration": "month"
      },
      {
        "title": "Business Address",
        "price": 5499,
        "duration": "month"
      },
      {
        "title": "GST Registration",
        "price": 5499,
        "duration": "month"
      },
      {
        "title": "Company Registration",
        "price": 5499,
        "duration": "month"
      }
    ],
    "brandName": null,
    "latitude": 23.049347,
    "longitude": 72.4874556,
    "sourceUrl": "https://cofynd.com/coworking/opulence-navratna-corporate-park",
    "cofyndId": "682dcb0e2de5ca1155b4e38f",
    "locality": "SG Highway",
    "id": 65
  },
  {
    "name": "Station27 coworking hub",
    "badge": null,
    "rating": 5,
    "area": "Vastrapur",
    "location": "Vastrapur, Ahmedabad",
    "price": "₹9,999",
    "period": "/ month",
    "priceFormatted": "₹9,999 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/d63d0e0a50f46b.webp",
      "/images/ahmedabad/41a4a0bc034ca7.webp",
      "/images/ahmedabad/5c192ca1bf2360.webp",
      "/images/ahmedabad/33aab0a097a8f1.webp",
      "/images/ahmedabad/639e5af8dbb313.webp"
    ],
    "address": "Vastrapur, Ahmedabad",
    "landmark": null,
    "description": "Station27 Coworking Hub dynamic workspace in Vastrapur. Station27 Coworking Hub offers a vibrant and flexible workspace tailored for freelancers, startups, and established businesses. Situated on the 4th floor of the Amrapali Lakeview Building, this coworking space provides a conducive environment for productivity and collaboration.",
    "amenities": [],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": null,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 9999,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 10499,
        "duration": "month"
      }
    ],
    "brandName": null,
    "latitude": 23.0397094,
    "longitude": 72.5296868,
    "sourceUrl": "https://cofynd.com/coworking/station27-coworking-hub-vastrapur-ahmedabad",
    "cofyndId": "68301d282de5ca1155500483",
    "locality": "Vastrapur",
    "id": 66
  },
  {
    "name": "Solitaire Connect",
    "badge": "Popular",
    "rating": 4.8,
    "area": "SG Highway",
    "location": "SG Highway Ahmedabad",
    "price": "₹1,999",
    "period": "/ month",
    "priceFormatted": "₹1,999 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/da39e168312cb0.webp",
      "/images/ahmedabad/5f094d736d3f3f.webp",
      "/images/ahmedabad/e1f23125d76160.webp",
      "/images/ahmedabad/564c662ff71d90.webp",
      "/images/ahmedabad/43673d3119bb3c.webp"
    ],
    "address": "SG Highway Ahmedabad",
    "landmark": null,
    "description": "Premium fully furnished coworking office space available on SG Highway, Ahmedabad. The workspace offers 98 seats, including 64 workstations, L-type workstations, MD Cabin, Director Cabin, 6-seater conference room, server room, separate male and female washrooms, and a pantry-cum-breakout area. An ideal setup for startups, SMEs, and growing enterprises seeking a professional and productive work environment in a prime business location.",
    "amenities": [
      "Community Events",
      "Printer & Scanner",
      "Cupboard",
      "Refrigerator",
      "Housekeeping",
      "Wi-Fi",
      "Cafe",
      "Coffee & Beverages",
      "Wellness Rooms",
      "Game Zone",
      "24x7 Security",
      "Power Backup",
      "Air-Conditioning",
      "CCTV",
      "Reception",
      "Meeting Room",
      "Meeting Rooms",
      "Workshops",
      "Parking",
      "Video Conferencing Capabilities",
      "Lift",
      "Lounge"
    ],
    "hours": {
      "monday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "08:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 98,
    "plans": [
      {
        "title": "Dedicated Desk",
        "price": 9499,
        "duration": "month"
      },
      {
        "title": "Private Cabin",
        "price": 1999,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.0974407,
    "longitude": 72.528883,
    "sourceUrl": "https://cofynd.com/coworking/solitaire-connect-sg-highway-ahmedabad",
    "cofyndId": "6a102f0e36b501c3d9dadce0",
    "locality": "SG Highway",
    "id": 67
  },
  {
    "name": "Prodesk",
    "badge": "Popular",
    "rating": 4.8,
    "area": "SG Highway",
    "location": "Chandkheda Ahmedabad",
    "price": "₹7,699",
    "period": "/ month",
    "priceFormatted": "₹7,699 / month",
    "ctaText": "Get Quote",
    "images": [
      "/images/ahmedabad/30c6082d8bccb2.webp",
      "/images/ahmedabad/a71a8337a6f9a9.webp",
      "/images/ahmedabad/684c3d4462521f.webp",
      "/images/ahmedabad/8d9a7d8ea9beae.webp"
    ],
    "address": "Chandkheda Ahmedabad",
    "landmark": null,
    "description": "Prodesk Chandkheda Ahmedabad is a premium coworking space designed for startups, freelancers, and businesses. It offers flexible workstations, private cabins, meeting rooms, high-speed internet, power backup, and professional amenities. With a productive and collaborative work environment, Prodesk provides a cost-effective workspace solution for networking, innovation, and business growth.",
    "amenities": [
      "Community Events",
      "Cupboard",
      "Phone Booth/Call Area",
      "Housekeeping",
      "Refrigerator",
      "Wi-Fi",
      "Power Backup",
      "Air-Conditioning",
      "CCTV",
      "Reception",
      "Meeting Rooms",
      "Meeting Room",
      "Workshops",
      "Parking",
      "Lift"
    ],
    "hours": {
      "monday": {
        "from": "07:00 AM",
        "to": "07:00 PM",
        "closed": false,
        "open24": false
      },
      "saturday": {
        "from": "09:00 AM",
        "to": "04:00 PM",
        "closed": false,
        "open24": false
      },
      "sunday": {
        "from": "",
        "to": "",
        "closed": true,
        "open24": false
      }
    },
    "seats": 73,
    "plans": [
      {
        "title": "Hot Desk",
        "price": 8999,
        "duration": "month"
      },
      {
        "title": "Dedicated Desk",
        "price": 7699,
        "duration": "month"
      }
    ],
    "brandName": "Other Coworking",
    "latitude": 23.1124947,
    "longitude": 72.5818106,
    "sourceUrl": "https://cofynd.com/coworking/prodesk-chandkheda-ahmedabad",
    "cofyndId": "6a15c022186b2f52d52a157d",
    "locality": "Chandkheda",
    "id": 68
  }
];

// ============================================================================
// Page 3 cards - second grid ("Additional coworking spaces", below the top grid).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeMoreAhmedabadOfficeCards = [];

// ============================================================================
// Page 3 cards - third grid ("Spotlight coworking spaces", below the "Discover your perfect workspace" banner).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeFinalAhmedabadOfficeCards = [];

// ============================================================================
// Page 3 cards - fourth grid ("Featured coworking spaces", below the "Customized office solutions" banner).
// Shown when pagination button 3 is active; each card holds name, badge, rating, area, location, price and photos.
// ============================================================================
export const pageThreeFeaturedAhmedabadOfficeCards = [];

// ============================================================================
// Page 4
// ============================================================================
export const pageFourAhmedabadOfficeCards = [];

// Every listing, once (used for lookups below)
const ahmedabadCardPool = [
  ...ahmedabadOfficeCards,
  ...moreAhmedabadOfficeCards,
  ...finalAhmedabadOfficeCards,
  ...featuredAhmedabadOfficeCards,
  ...pageTwoAhmedabadOfficeCards,
  ...pageTwoMoreAhmedabadOfficeCards,
  ...pageTwoFinalAhmedabadOfficeCards,
  ...pageTwoFeaturedAhmedabadOfficeCards,
  ...pageThreeAhmedabadOfficeCards,
  ...pageThreeMoreAhmedabadOfficeCards,
  ...pageThreeFinalAhmedabadOfficeCards,
  ...pageThreeFeaturedAhmedabadOfficeCards,
  ...pageFourAhmedabadOfficeCards
];
// Helper: turns a list of card ids into the matching card objects from the pool.
const cardsByIds = (ids) => ids.map((id) => ahmedabadCardPool.find((card) => card.id === id)).filter(Boolean);

// ============================================================================
// Extra cards per area (12 each): the nearest other Ahmedabad listings from cofynd,
// shown together with the area's own cards when that area filter is selected
// ============================================================================
export const areaExtraOfficeCards = {
  // Extra cards for the "SG Highway" filter
  "SG Highway": cardsByIds([]),
  // Extra cards for the "Navrangpura" filter
  "Navrangpura": cardsByIds([10,20]),
  // Extra cards for the "Vastrapur" filter
  "Vastrapur": cardsByIds([38,9,45,27,44,4]),
  // Extra cards for the "Prahlad Nagar" filter
  "Prahlad Nagar": cardsByIds([12,17,62,31,8,40,16,6,27,45,14,60,48,41]),
  // Extra cards for the "Satellite" filter
  "Satellite": cardsByIds([6,16,48,41,49,15,26,31,55,33,29,22,52]),
  // Extra cards for the "Ellisbridge" filter
  "Ellisbridge": cardsByIds([51,61,53,19,34,64,54,37,38,44,4,59,35,63,42]),
  // Extra cards for the "Makarba" filter
  "Makarba": cardsByIds([62,17,31,8,40,16,7,27,45,6,14,60,48,41]),
  // Extra cards for the "Bopal" filter
  "Bopal": cardsByIds([60,65,23,33,41,31,6,55,48,16,15,26,17,49])
};

// ============================================================================
// Similar spaces (top rated listings)
// ============================================================================
export const similarAhmedabadOfficeCards = cardsByIds([1,2,54,62,63,65,66,67,68]);

// Aggregator & lookup helper
export const allAhmedabadOfficeCards = ahmedabadCardPool;

/**
 * Find an Ahmedabad office card by slug or id across all pagination pages
 */
export const getAhmedabadOfficeCardById = (id) => findOfficeBySlug(allAhmedabadOfficeCards, id, "ahmedabad");
/**
 * Build the URL slug / path of a Ahmedabad card (e.g. "/name-area-ahmedabad").
 */
export const getAhmedabadOfficeSlug = (space) => officePath(allAhmedabadOfficeCards, space, "ahmedabad");

// Top Coworking Locations in Ahmedabad (Explore by Neighborhood) - location photos from cofynd
export const topAhmedabadCoworkingLocations = [
  // 1. SG Highway
  {
    "id": "loc-sg-highway",
    "name": "SG Highway",
    "title": "Coworking Space in SG Highway",
    "image": "/images/ahmedabad/7e77f3cd227ee0.webp",
    "ctaText": "Explore Spaces"
  },
  // 2. Navrangpura
  {
    "id": "loc-navrangpura",
    "name": "Navrangpura",
    "title": "Coworking Space in Navrangpura",
    "image": "/images/ahmedabad/fa3a8ebdcc2153.webp",
    "ctaText": "Explore Spaces"
  },
  // 3. Vastrapur
  {
    "id": "loc-vastrapur",
    "name": "Vastrapur",
    "title": "Coworking Space in Vastrapur",
    "image": "/images/ahmedabad/4c0f9d9b152e62.webp",
    "ctaText": "Explore Spaces"
  },
  // 4. Prahlad Nagar
  {
    "id": "loc-prahlad-nagar",
    "name": "Prahlad Nagar",
    "title": "Coworking Space in Prahlad Nagar",
    "image": "/images/ahmedabad/43484fe5cef36f.webp",
    "ctaText": "Explore Spaces"
  },
  // 5. Satellite
  {
    "id": "loc-satellite",
    "name": "Satellite",
    "title": "Coworking Space in Satellite",
    "image": "/images/ahmedabad/252dc04e57cbe4.webp",
    "ctaText": "Explore Spaces"
  },
  // 6. Ellisbridge
  {
    "id": "loc-ellisbridge",
    "name": "Ellisbridge",
    "title": "Coworking Space in Ellisbridge",
    "image": "/images/ahmedabad/da41afc7e47efd.webp",
    "ctaText": "Explore Spaces"
  },
  // 7. Makarba
  {
    "id": "loc-makarba",
    "name": "Makarba",
    "title": "Coworking Space in Makarba",
    "image": "/images/ahmedabad/8f5ca6b0e591b0.webp",
    "ctaText": "Explore Spaces"
  },
  // 8. Bopal
  {
    "id": "loc-bopal",
    "name": "Bopal",
    "title": "Coworking Space in Bopal",
    "image": "/images/ahmedabad/c14e8aad34d0df.webp",
    "ctaText": "Explore Spaces"
  }
];
