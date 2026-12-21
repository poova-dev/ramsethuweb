export const COMPANY_INFO = {
  brandName: 'Ramsetu.lk',
  tagline: 'The Divine Bridge of Indo Lanka',
  poweredBy: 'Sky Tourism Private Limited',
  motto: 'Travel | Explore | Discover',
  foundedMadurai: 'November 15, 2014',
  expandedSriLanka: '2017',
  directorName: 'Muthuraja Krishnan',
  indiaPhone: '+91 94443 77980',
  indiaPhoneHref: 'tel:+919444377980',
  sriLankaPhone: '+94 701115556',
  sriLankaPhoneHref: 'tel:+94701115556',
  whatsappSriLanka: 'https://wa.me/94701115556',
  whatsappIndia: 'https://wa.me/919444377980',
  email: 'skytourismm@gmail.com',
  facebookUrl: 'https://www.facebook.com/skytourismofficial',
  websites: ['www.ramsetu.lk', 'www.skytourism.in'],
  offices: [
    {
      country: 'India Office (Headquarters)',
      address: '2/748, Pasumpon Nagar, Perungudi, Madurai - 625022, Tamil Nadu',
      phone: '+91 94443 77980',
      phoneHref: 'tel:+919444377980',
    },
    {
      country: 'Sri Lanka Office',
      address: 'Shop No 3, Near Police Canteen, KKS, Jaffna - 40110, Sri Lanka',
      phone: '+94 701115556',
      phoneHref: 'tel:+94701115556',
    },
  ],
  aboutParagraphs: [
    'Founded in Madurai on November 15, 2014, Sky Tourism Private Limited has grown into a trusted Destination Management Company offering memorable travel experiences across India and Sri Lanka. At SKY TOURISM we put our heart and soul into every trip we plan.',
    'In 2017, Sky Tourism expanded its services to Sri Lanka and today is proud to be one of the leading specialists in Sri Lanka Ramayana Tours and pilgrimage travel experiences — curating spiritually enriching journeys to Ram Setu (Talaimannar), Seetha Eliya, Kandy, Sigiriya, and cultural landmarks.',
  ],
};

export const TOUR_PACKAGES = [
  {
    id: 'boating-tour',
    badge: 'Most Popular',
    title: 'Ram Setu Boating Tour',
    subtitle: 'Talaimannar • Mannar, Northern Sri Lanka',
    duration: 'Guided Coastal Excursion',
    priceMain: 'LKR 2,640',
    priceNote: 'Per Person (Boat Operator LKR 2,500 + Wildlife Fee LKR 140)',
    groupPrice: 'LKR 18,480 for 7 Persons (Private Boat)',
    groupNote: 'Boat Operator LKR 17,500 + Wildlife Fee LKR 980',
    image: '/images/poster-boating-tour.jpeg',
    highlights: [
      'Guided Boat Excursion to Ram Setu sandbanks',
      'Rama Setu Darshan & coastal sea views',
      'Rama Setu Aarati (at 7:00 PM)',
      'Holy Dip & Beach Relaxation',
      'Scenic Photography & Nature Experience',
    ],
  },
  {
    id: 'one-day-tour',
    badge: 'Complete Experience',
    title: 'Rama Setu One Day Tour',
    subtitle: '7:00 AM – 7:00 PM • Talaimannar',
    duration: 'Full Day (12 Hours)',
    priceMain: 'Custom Quote',
    priceNote: 'Includes Darshan, Breakfast, Boating, Lunch, Wildlife & Maha Aarati',
    groupPrice: 'Family & Group Departures Daily',
    groupNote: 'Safe & Well Organised Tour with Local Guide',
    image: '/images/poster-one-day-tour.jpeg',
    highlights: [
      'Rama Setu Darshan & Guided Boating (subject to permits)',
      'Traditional Sri Lankan Breakfast & Local Lunch',
      'Wildlife & Birdwatching in Mannar wetlands',
      'Serene Beach Relaxation & Sunset View',
      '7:00 PM Rama Setu Maha Aarati ceremony',
    ],
  },
  {
    id: 'aarati-experience',
    badge: 'Sacred Evening',
    title: 'Ramasetu Aarati Experience',
    subtitle: 'The Divine Spiritual Experience • Talaimannar',
    duration: '1 Hr / 2 Hrs / 3 Hrs / Half Day',
    priceMain: '4 Flexible Tiers',
    priceNote: 'Rama Setu Aarati (1 Hr) • Evening Tour (2 Hrs) • Divine Experience (3 Hrs) • Family Tour (Half Day)',
    groupPrice: 'Includes Vegetarian Prasadam',
    groupNote: 'Traditional Aarati, Devotional Chants & Ram Naam',
    image: '/images/poster-aarati.jpeg',
    highlights: [
      'Traditional Aarati with Devotional Chants',
      'Spiritual Prayers and Ram Naam',
      'Sacred Flower Offering by the coast',
      'Rama Setu Darshan (Coastal View)',
      'Vegetarian Prasadam served to devotees',
    ],
  },
];

export const ONE_DAY_ITINERARY = [
  { time: '7:00 AM', title: 'Arrival at Talaimannar', desc: 'Welcome & tour briefing by Sky Tourism team' },
  { time: '7:30 AM', title: 'Rama Setu Darshan', desc: 'View the legendary bridge of Indo-Lanka' },
  { time: '9:30 AM', title: 'Breakfast', desc: 'Traditional Sri Lankan breakfast' },
  { time: '10:30 AM', title: 'Rama Setu Boating', desc: 'Guided boat tour to sandbanks (subject to permits)' },
  { time: '1:00 PM', title: 'Lunch', desc: 'Delicious local cuisine' },
  { time: '2:00 PM', title: 'Wildlife & Nature Experience', desc: 'Coastal scenery & Mannar birdwatching' },
  { time: '4:30 PM', title: 'Beach Relaxation', desc: 'Enjoy the serene Talaimannar beach' },
  { time: '5:00 PM', title: 'Rama Setu Sunset View', desc: 'Golden hour beauty over the Indian Ocean' },
  { time: '7:00 PM', title: 'Rama Setu Maha Aarati', desc: 'A divine evening prayer ceremony with devotional chants', featured: true },
];

export const AARATI_TIERS = [
  { name: 'Rama Setu Aarati', duration: '1 Hour', desc: 'Sacred evening Aarati, Ram Naam chants & Prasadam' },
  { name: 'Spiritual Evening Tour', duration: '2 Hours', desc: 'Coastal Darshan, sunset prayers & Maha Aarati' },
  { name: 'Divine Rama Setu Experience', duration: '3 Hours', desc: 'Guided heritage walk, flower offering & Maha Aarati' },
  { name: 'Family Spiritual Tour', duration: 'Half Day', desc: 'Complete family pilgrimage with beach visit & Prasadam' },
];

export const PARTNER_HOTELS = [
  { name: 'Adam’s Palm Resort', location: 'Talaimannar', price: '₹1,829', tag: 'Closest to Talaimannar', image: '/images/hotel-adams-palm.jpeg' },
  { name: 'The Palmyrah Garden & Resort', location: 'Mannar', price: '₹2,190', tag: 'Holiday Rental • Pool', image: '/images/hotel-palmyrah-garden.jpeg' },
  { name: 'Mannar Coccos Garden', location: 'Near Mannar Dutch Fort', price: '₹2,445', tag: 'Comfort Stay', image: '/images/hotel-mannar-coccos.jpeg' },
  { name: 'Oasis Wings Hotel', location: 'Nanattan, Mannar', price: '₹3,383', tag: 'Garden View', image: '/images/hotel-oasis-wings.jpeg' },
  { name: 'Athi Hotel', location: 'Eluthoor, Mannar', price: '₹3,476', tag: 'Central Mannar', image: '/images/hotel-athi.jpeg' },
  { name: 'Hotel Agape', location: 'Mannar Town', price: '₹4,601', tag: 'Group Friendly', image: '/images/hotel-agape.jpeg' },
  { name: 'The Palmyrah House', location: 'Vayapuram, Mannar', price: '₹16,471', tag: 'Luxury Eco-Lodge', image: '/images/hotel-palmyrah-house.jpeg' },
  { name: 'The Sanctum Accommodation', location: 'Talaimannar Old Lighthouse', price: 'On Request', tag: 'Heritage Coast', image: '/images/hotel-sanctum.jpeg' },
  { name: 'Pesalai Beach View Hotel', location: 'Pesalai Beach, Mannar', price: 'On Request', tag: 'Oceanfront', image: '/images/hotel-pesalai-beach.jpeg' },
  { name: 'Seabreeze Hotel - Mannar', location: 'Selvanagar, Mannar', price: 'On Request', tag: 'Swimming Pool', image: '/images/hotel-seabreeze.jpeg' },
  { name: 'Ahash Hotel Mannar', location: 'Selvanagar, Mannar', price: 'On Request', tag: 'Panoramic Terrace', image: '/images/hotel-ahash.jpeg' },
  { name: 'Hotel John Mary', location: 'Pesalai, Mannar', price: 'On Request', tag: 'Pilgrim Stay', image: '/images/hotel-john-mary.jpeg' },
  { name: 'Mannar Heritage Resorts', location: 'Selvanagar, Mannar', price: 'On Request', tag: 'Resort Stay', image: '/images/hotel-mannar-heritage.jpeg' },
];

export const GALLERY_ITEMS = [
  {
    title: 'Rama Setu Boating Excursion',
    location: 'Talaimannar Sandbanks',
    category: 'Boating',
    image: '/images/gallery-boating-excursion.jpeg',
  },
  {
    title: 'Sacred Holy Dip at Rama Setu',
    location: 'Talaimannar Coast',
    category: 'Pilgrimage',
    image: '/images/gallery-holy-dip.jpeg',
  },
  {
    title: 'Evening Maha Aarati Ceremony',
    location: 'Rama Setu Coastal Ghat',
    category: 'Aarati',
    image: '/images/gallery-evening-aarati.jpeg',
  },
  {
    title: 'Historic Talaimannar Pier',
    location: 'Indo-Lanka Rail & Sea Point',
    category: 'Heritage',
    image: '/images/gallery-talaimannar-pier.jpeg',
  },
  {
    title: 'Adam’s Bridge Group Tour',
    location: 'Talaimannar Village',
    category: 'Pilgrims',
    image: '/images/gallery-adams-bridge-group.jpeg',
  },
  {
    title: 'Seetha Eliya Ramayana Shrine',
    location: 'Nuwara Eliya, Sri Lanka',
    category: 'Ramayana Trail',
    image: '/images/gallery-seetha-eliya.jpeg',
  },
  {
    title: 'Seetha Amman Temple',
    location: 'Seetha Eliya, Sri Lanka',
    category: 'Ramayana Trail',
    image: '/images/gallery-seetha-amman-temple.jpeg',
  },
  {
    title: 'Mannar Wetland Birdwatching',
    location: 'Mannar Coastal Sanctuary',
    category: 'Wildlife',
    image: '/images/gallery-mannar-birdwatching.jpeg',
  },
];

export const SRI_LANKA_TRAIL_SPOTS = [
  'Rama Setu (Talaimannar)',
  'Seetha Amman Temple (Seetha Eliya)',
  'Kandy Temple of the Tooth',
  'Sigiriya Rock Fortress',
  'Nine Arch Bridge (Ella)',
  'Tea Country (Nuwara Eliya)',
  'Pinnawala Elephant Orphanage',
  'Galle Dutch Fort',
];
