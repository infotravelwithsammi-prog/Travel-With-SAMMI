import {
  BlogArticle,
  DestinationItem,
  SriLankaRegion,
  TourItem,
  TransferRoute,
  VehicleClass,
} from '../types/tourism';

export const GENERATED_IMAGES = {
  sigiriyaHero: '/src/assets/images/hero_sigiriya_sunrise_1796473456976.jpg',
  ellaHighlands: '/src/assets/images/ella_nine_arch_highlands_1796473457781.jpg',
  mirissaCoast: '/src/assets/images/mirissa_south_coast_1796473459391.jpg',
  yalaWildlife: '/src/assets/images/yala_wildlife_safari_1796473459903.jpg',
  galleFort: '/src/assets/images/galle_fort_heritage_1796473459700.jpg',
  kandyLake: '/src/assets/images/kandy_cultural_lake_1796473460506.jpg',
} as const;

export const SRI_LANKA_REGIONS: SriLankaRegion[] = [
  'All Regions',
  'Cultural Triangle',
  'Central Highlands',
  'South Coast',
  'Wildlife & Wilderness',
  'West & Colombo',
  'East Coast',
  'Northern Heritage',
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'sigiriya-dambulla',
    name: 'Sigiriya & Dambulla',
    region: 'Cultural Triangle',
    tagline: 'Ancient rock citadels, frescoed caves, and quiet tank villages',
    elevationOrCoast: 'Dry-zone plains & granite monoliths',
    bestMonthsNote: 'Dry warmth most consistent Jan–Sep; lush green landscapes Oct–Dec',
    summary:
      'Rising dramatically from emerald forest canopy, Sigiriya anchors Sri Lanka’s ancient heartland alongside Pidurangala Rock, the painted cave sanctuaries of Dambulla, and the ruined royal gardens of Polonnaruwa.',
    signatureSights: [
      'Sigiriya Lion Rock & Water Gardens',
      'Pidurangala sunrise lookout',
      'Dambulla Cave Temple complex',
      'Minneriya & Kaudulla dry-zone reservoirs',
    ],
    photoSlotId: 'dest-sigiriya',
    defaultImage: GENERATED_IMAGES.sigiriyaHero,
    imageAlt: 'Sigiriya Lion Rock rising above misty tropical jungle canopy at sunrise in Sri Lanka',
    featuredOnHome: true,
  },
  {
    id: 'ella-nuwara-eliya',
    name: 'Ella & Hill Country',
    region: 'Central Highlands',
    tagline: 'Misty tea ridges, stone railway viaducts, and cloud-forest walks',
    elevationOrCoast: '1,040m – 1,900m cool mountain terrain',
    bestMonthsNote: 'Clear highland mornings typically Dec–Apr and Jul–Aug',
    summary:
      'High above the lowlands, manicured tea estates sweep down toward waterfalls, quiet planter bungalows, and the iconic hill-country rail corridor winding past Demodara’s Nine Arch Bridge.',
    signatureSights: [
      'Nine Arch Bridge & Demodara Loop',
      'Little Adam’s Peak & Ella Rock trails',
      'Horton Plains cloud forest plateau',
      'Working Ceylon tea factories & tastings',
    ],
    photoSlotId: 'dest-ella',
    defaultImage: GENERATED_IMAGES.ellaHighlands,
    imageAlt: 'Historic stone Nine Arch Bridge in Ella surrounded by emerald Sri Lankan tea plantations',
    featuredOnHome: true,
  },
  {
    id: 'galle-fort-heritage',
    name: 'Galle Dutch Fort',
    region: 'South Coast',
    tagline: 'Coral-stone ramparts, coastal breezes, and living maritime history',
    elevationOrCoast: 'Southern coastal headland',
    bestMonthsNote: 'Bright sunny seas generally Nov–Apr',
    summary:
      'Enclosed by 17th-century sea walls, Galle Fort blends Portuguese, Dutch, and Sri Lankan architectural heritage with quiet narrow lanes, independent galleries, spice merchants, and sunset walks along Flag Rock.',
    signatureSights: [
      'Galle Lighthouse & Bastion Walk',
      'Dutch Reformed Church & Maritime Museum',
      'Pedlar Street artisan workshops',
      'Nearby Koggala stilt-fishing & lagoon islands',
    ],
    photoSlotId: 'dest-galle',
    defaultImage: GENERATED_IMAGES.galleFort,
    imageAlt: 'Historic Galle Dutch Fort stone ramparts and lighthouse beside the Indian Ocean',
    featuredOnHome: true,
  },
  {
    id: 'mirissa-tangalle',
    name: 'Mirissa, Weligama & Tangalle',
    region: 'South Coast',
    tagline: 'Palm-fringed bays, reef coves, and unhurried Indian Ocean evenings',
    elevationOrCoast: 'Indian Ocean sandy bays & headlands',
    bestMonthsNote: 'Calm southern waters typically Nov–Apr',
    summary:
      'From beginner-friendly surf breaks in Weligama to the secluded crescent coves of Hiriketiya and Tangalle, the southern shoreline rewards slow coastal days paired with inland cinnamon-estate visits.',
    signatureSights: [
      'Mirissa Coconut Tree Hill & crescent bay',
      'Weligama coastal surf bays',
      'Secluded Tangalle & Rekawa beaches',
      'Handunugoda virgin white tea plantation',
    ],
    photoSlotId: 'dest-mirissa',
    defaultImage: GENERATED_IMAGES.mirissaCoast,
    imageAlt: 'Curving golden beach lined with coconut palms and clear ocean water in Mirissa, Sri Lanka',
    featuredOnHome: true,
  },
  {
    id: 'yala-udawalawe',
    name: 'Yala, Udawalawe & Wilpattu',
    region: 'Wildlife & Wilderness',
    tagline: 'Open dry-zone scrub, tranquil lagoons, and wild elephant corridors',
    elevationOrCoast: 'Lowland national parks & coastal lagoons',
    bestMonthsNote: 'Park access varies by dry season and annual maintenance closures',
    summary:
      'Sri Lanka protects an extraordinary network of wildlife sanctuaries—from Yala’s coastal scrub and rocky outcrops to Udawalawe’s open grasslands and Wilpattu’s tranquil forest-ringed villus.',
    signatureSights: [
      'Yala National Park quieter outer blocks',
      'Udawalawe Elephant Transit Home & park',
      'Wilpattu forest lakes & dry-zone birdlife',
      'Bundala migratory wetland sanctuary',
    ],
    photoSlotId: 'dest-yala',
    defaultImage: GENERATED_IMAGES.yalaWildlife,
    imageAlt: 'Wild Sri Lankan elephants walking beside a calm golden-hour lagoon in Yala National Park',
    featuredOnHome: true,
  },
  {
    id: 'kandy-knuckles',
    name: 'Kandy & Knuckles Range',
    region: 'Central Highlands',
    tagline: 'Sacred lakeside heritage and remote mountain-ridge trekking',
    elevationOrCoast: '500m valley rising to 1,800m misty peaks',
    bestMonthsNote: 'Pleasant year-round; dry mountain trails clearest Feb–Sep',
    summary:
      'The last royal capital of Sri Lanka sits around a serene hillside lake and opens directly onto the UNESCO-listed Knuckles Conservation Forest—home to terraced villages and quiet ridge hikes.',
    signatureSights: [
      'Temple of the Sacred Tooth Relic',
      'Royal Botanical Gardens, Peradeniya',
      'Knuckles Range village & waterfall trails',
      'Traditional Kandyan craft villages',
    ],
    photoSlotId: 'dest-kandy',
    defaultImage: GENERATED_IMAGES.kandyLake,
    imageAlt: 'Dusk reflection of Kandy Lake framed by highland hills and traditional Sri Lankan temple roofs',
    featuredOnHome: true,
  },
  {
    id: 'trincomalee-arugam',
    name: 'Trincomalee, Pasikudah & Arugam Bay',
    region: 'East Coast',
    tagline: 'Wide sunrise bays, shallow reefs, and laid-back coastal rhythm',
    elevationOrCoast: 'Eastern Indian Ocean coastline',
    bestMonthsNote: 'Sunniest east-coast season typically May–Sep',
    summary:
      'When the southwest monsoon arrives, Sri Lanka’s east coast opens in full sunshine—offering tranquil turquoise shallows at Pasikudah, historic clifftop temples in Trincomalee, and point-break surf culture in Arugam Bay.',
    signatureSights: [
      'Koneswaram Clifftop Temple & Fort Frederick',
      'Pigeon Island marine reserve',
      'Pasikudah calm reef bay',
      'Arugam Bay & Kumana wilderness edge',
    ],
    photoSlotId: 'dest-east-coast',
    defaultImage: GENERATED_IMAGES.mirissaCoast,
    imageAlt: 'Sunlit tropical shoreline representing Sri Lanka East Coast bays',
  },
  {
    id: 'jaffna-colombo',
    name: 'Jaffna Peninsula & Colombo',
    region: 'Northern Heritage',
    tagline: 'Palmyra islands, Dravidian temples, and cosmopolitan coastal architecture',
    elevationOrCoast: 'Northern coral islands & western port city',
    bestMonthsNote: 'Bright dry weather across the north most of Jan–Sep',
    summary:
      'Pair Colombo’s Geoffrey Bawa modernist heritage and spice markets with a journey north to Jaffna’s vibrant Nallur temple, Dutch fort ramparts, Delft Island causeways, and distinctive northern cuisine.',
    signatureSights: [
      'Nallur Kandaswamy Kovil & Jaffna Fort',
      'Casuarina Beach & northern island ferries',
      'Colombo architectural & market walks',
      'Negombo coastal lagoon canals',
    ],
    photoSlotId: 'dest-north',
    defaultImage: GENERATED_IMAGES.galleFort,
    imageAlt: 'Coastal heritage fort architecture representing Sri Lanka northern and western maritime cities',
  },
];

export const TOURS: TourItem[] = [
  // DAY TOURS
  {
    id: 'dt-sigiriya-backroads',
    slug: 'sigiriya-pidurangala-village-day-tour',
    category: 'day-tour',
    title: 'Sigiriya, Pidurangala & Dry-Zone Backroads',
    subtitle: 'Early-morning rock ascent paired with quiet reservoir tracks and Dambulla caves',
    region: 'Cultural Triangle',
    durationLabel: '1 Day (Approx. 9–10 Hours)',
    durationBucket: '1-day',
    pace: 'Moderate',
    departureBase: 'Sigiriya, Dambulla, Habarana, or Kandy',
    bestSeasonNote: 'Year-round; early morning start recommended for cooler climbing light',
    photoSlotId: 'tour-dt-sigiriya',
    defaultImage: GENERATED_IMAGES.sigiriyaHero,
    imageAlt: 'Sigiriya Lion Rock surrounded by morning mist and emerald forest canopy',
    overview:
      'Step away from rushed coach schedules with an early ascent timed for soft morning light, followed by scenic backroad drives through paddy fields and a peaceful afternoon visit to Dambulla’s cave sanctuaries.',
    highlights: [
      'Early-start ascent of Sigiriya Rock Fortress or Pidurangala sunrise ridge',
      'Walk through the 5th-century symmetrical water and boulder gardens',
      'Scenic countryside route past rural reservoirs (wewas) and spice plots',
      'Guided exploration of the painted Dambulla Cave Temple complex',
    ],
    itinerary: [
      {
        dayLabel: 'Morning',
        title: 'Early Arrival at Sigiriya or Pidurangala',
        summary:
          'Depart before peak midday warmth to explore the terraced gardens, mirror wall, and summit ruins at an unhurried pace.',
      },
      {
        dayLabel: 'Midday',
        title: 'Rural Backroads & Home-Style Lunch Stop',
        summary:
          'Travel along quiet village lanes overlooking dry-zone lakes, with time for a traditional Sri Lankan rice-and-curry lunch.',
      },
      {
        dayLabel: 'Afternoon',
        title: 'Dambulla Royal Rock Temple',
        summary:
          'Ascend the gentle rock slope to view five historic sanctuaries adorned with centuries-old murals before returning to your hotel.',
      },
    ],
    includedGuidance: [
      'Private air-conditioned vehicle with English-speaking chauffeur-guide',
      'Flexible departure timing tailored to your hotel location',
      'Bottled drinking water during road transfers',
      'Parking, highway tolls, and route logistics',
    ],
    excludedGuidance: [
      'Site entrance tickets (can be arranged or paid directly as preferred)',
      'Meals and personal expenses unless requested in your quote',
      'Optional licensed site specialist guide upon request',
    ],
    pricingLabel: 'Price on Request',
    availabilityLabel: 'Check Availability',
    featured: true,
  },
  {
    id: 'dt-ella-tea-trails',
    slug: 'ella-highlands-tea-bridge-day-tour',
    category: 'day-tour',
    title: 'Ella Ridge Trails, Nine Arch Bridge & Tea Estate',
    subtitle: 'Highland viewpoints, railway architecture, and working hill-country tea craftsmanship',
    region: 'Central Highlands',
    durationLabel: '1 Day (Approx. 7–8 Hours)',
    durationBucket: '1-day',
    pace: 'Moderate',
    departureBase: 'Ella, Bandarawela, or Haputale',
    bestSeasonNote: 'Clear highland views best early morning; light rain jacket advised',
    photoSlotId: 'tour-dt-ella',
    defaultImage: GENERATED_IMAGES.ellaHighlands,
    imageAlt: 'Nine Arch Bridge nestled within green highland tea fields in Ella',
    overview:
      'Experience the best of Sri Lanka’s Uva highlands in a relaxed full-day circuit blending scenic ridge walks, heritage railway architecture, and an authentic visit to an operating tea estate.',
    highlights: [
      'Morning ridge walk along Little Adam’s Peak overlooking Ella Gap',
      'Visit Nine Arch Bridge timed around scheduled highland train crossings',
      'Private walk through working tea fields and factory leaf-processing tour',
      'Scenic drive to Ravana Falls or quieter Haputale lookout points',
    ],
    itinerary: [
      {
        dayLabel: 'Morning',
        title: 'Little Adam’s Peak & Nine Arch Bridge',
        summary:
          'Follow gentle tea-estate footpaths to panoramic viewpoints before descending toward the stone viaduct of Demodara.',
      },
      {
        dayLabel: 'Midday',
        title: 'Working Tea Factory & Estate Tasting',
        summary:
          'Learn how hand-plucked highland tea leaves are withered, rolled, and graded, followed by a freshly brewed tasting.',
      },
      {
        dayLabel: 'Afternoon',
        title: 'Hillside Lookouts & Return',
        summary:
          'Pause at scenic valley viewpoints and waterfalls with flexible stops for photography along the ridge roads.',
      },
    ],
    includedGuidance: [
      'Private highland vehicle and experienced hill-country driver-guide',
      'Flexible pacing for photography and tea-estate walks',
      'Pickup and drop-off at your Ella or Haputale accommodation',
    ],
    excludedGuidance: [
      'Factory entry fees and optional train tickets',
      'Lunch and personal refreshments',
    ],
    pricingLabel: 'Price on Request',
    availabilityLabel: 'Check Availability',
    featured: true,
  },
  {
    id: 'dt-galle-coastal-heritage',
    slug: 'galle-fort-cinnamon-lagoon-day-tour',
    category: 'day-tour',
    title: 'Galle Fort Heritage Walk & Southern Cinnamon Country',
    subtitle: 'Coastal fortifications paired with inland spice groves and quiet lagoon waters',
    region: 'South Coast',
    durationLabel: '1 Day (Approx. 7 Hours)',
    durationBucket: '1-day',
    pace: 'Relaxed',
    departureBase: 'Galle, Unawatuna, Weligama, Mirissa, or Bentota',
    bestSeasonNote: 'Ideal year-round; late afternoon rampart light is especially scenic',
    photoSlotId: 'tour-dt-galle',
    defaultImage: GENERATED_IMAGES.galleFort,
    imageAlt: 'Galle Fort bastion and white lighthouse overlooking the southern coast',
    overview:
      'Go beyond a quick photo stop by pairing an in-depth architectural walk through Galle Fort with a visit to family-run cinnamon gardens and serene coastal waterways.',
    highlights: [
      'Guided walking circuit of Galle Fort ramparts, bastions, and historic lanes',
      'Inland visit to a traditional Ceylon cinnamon peeling demonstration',
      'Quiet boat excursion across Koggala or Madu mangrove channels',
      'Unrushed sunset vantage along Flag Rock or Utrecht Bastion',
    ],
    itinerary: [
      {
        dayLabel: 'Morning',
        title: 'Inland Spice & Cinnamon Gardens',
        summary:
          'Explore rural southern plantations to see how authentic Ceylon cinnamon quills are harvested and dried.',
      },
      {
        dayLabel: 'Midday',
        title: 'Lagoon Waterways & Coastal Lunch Break',
        summary:
          'Drift through calm mangrove islands watching coastal birdlife before heading into Galle.',
      },
      {
        dayLabel: 'Afternoon',
        title: 'Galle Dutch Fort Walking Exploration',
        summary:
          'Stroll shaded colonial streets, artisan bookshops, and ocean-facing ramparts as the evening breeze arrives.',
      },
    ],
    includedGuidance: [
      'Private air-conditioned coastal transfer and driver-guide',
      'Curated walking route inside Galle Fort',
      'Hotel pickup and drop-off along the southern coast',
    ],
    excludedGuidance: [
      'Optional lagoon boat charter and museum entries',
      'Lunch, café stops, and personal purchases',
    ],
    pricingLabel: 'Price on Request',
    availabilityLabel: 'Check Availability',
  },
  {
    id: 'dt-kandy-sacred-highlands',
    slug: 'kandy-heritage-peradeniya-day-tour',
    category: 'day-tour',
    title: 'Kandy Royal Heritage, Botanical Gardens & Artisan Hills',
    subtitle: 'Lakefront temple traditions, century-old royal gardens, and hillside craft studios',
    region: 'Central Highlands',
    durationLabel: '1 Day (Approx. 8 Hours)',
    durationBucket: '1-day',
    pace: 'Relaxed',
    departureBase: 'Kandy, Colombo, or Negombo',
    bestSeasonNote: 'Accessible year-round',
    photoSlotId: 'tour-dt-kandy',
    defaultImage: GENERATED_IMAGES.kandyLake,
    imageAlt: 'Kandy Lake and sacred temple architecture glowing at dusk',
    overview:
      'Discover the living cultural capital of Sri Lanka through quiet morning temple ceremonies, sweeping avenue trees at Peradeniya Botanical Gardens, and traditional brass and woodcraft villages.',
    highlights: [
      'Visit the Temple of the Sacred Tooth Relic beside Kandy Lake',
      'Walk among giant bamboo groves and orchid houses at Peradeniya',
      'Explore lesser-visited historic shrines at Gadaladeniya and Embekke',
      'Scenic upper-lake viewpoint overlooking the Kandyan valley',
    ],
    itinerary: [
      {
        dayLabel: 'Morning',
        title: 'Peradeniya Royal Botanical Gardens',
        summary:
          'Wander expansive river-loop botanical grounds before midday heat builds.',
      },
      {
        dayLabel: 'Midday',
        title: 'Three-Temple Loop or Local Artisan Villages',
        summary:
          'Visit medieval carved timber pillars at Embekke Devalaya and rural Kandyan workshops.',
      },
      {
        dayLabel: 'Late Afternoon',
        title: 'Kandy Lake & Temple of the Tooth',
        summary:
          'Conclude beside the peaceful lakefront with time for evening drum offerings at the temple.',
      },
    ],
    includedGuidance: [
      'Private vehicle and knowledgeable chauffeur-guide',
      'Flexible routing based on your arrival point',
      'Dress-code and cultural etiquette guidance',
    ],
    excludedGuidance: [
      'Garden and temple admission tickets',
      'Meals and optional cultural dance tickets',
    ],
    pricingLabel: 'Price on Request',
    availabilityLabel: 'Check Availability',
  },
  {
    id: 'dt-yala-udawalawe-safari',
    slug: 'yala-udawalawe-private-wildlife-day-safari',
    category: 'day-tour',
    title: 'Private Yala or Udawalawe Wildlife Day Safari',
    subtitle: 'Responsible dawn or full-day 4x4 wilderness tracking away from crowded junctions',
    region: 'Wildlife & Wilderness',
    durationLabel: 'Half-Day or Full-Day',
    durationBucket: 'half-day',
    pace: 'Relaxed',
    departureBase: 'Tissamaharama, Yala, Udawalawe, Ella, or Tangalle',
    bestSeasonNote: 'Route matched to seasonal park conditions and quietest entrance gates',
    photoSlotId: 'tour-dt-yala',
    defaultImage: GENERATED_IMAGES.yalaWildlife,
    imageAlt: 'Wild Asian elephants beside a golden-hour waterhole in Yala National Park',
    overview:
      'Explore Sri Lanka’s premier dry-zone national parks in a private open-sided 4x4 safari jeep with a patient tracker focused on ethical viewing distances, birdlife, elephants, and quiet lagoon trails.',
    highlights: [
      'Private 4x4 safari vehicle (never shared with unfamiliar groups)',
      'Early dawn gate entry for prime wildlife movement and golden light',
      'Focus on unhurried observation of elephants, crocodiles, deer, and raptors',
      'Option to select quieter Yala outer blocks or open Udawalawe plains',
    ],
    itinerary: [
      {
        dayLabel: 'Dawn',
        title: 'Gate Entry & Morning Game Drive',
        summary:
          'Enter at first light when temperatures are cool and wildlife gathers near dry-zone waterholes.',
      },
      {
        dayLabel: 'Mid-Morning',
        title: 'Lagoon & Woodland Tracks',
        summary:
          'Follow lesser-traveled sandy tracks with a scenic rest stop inside designated park picnic grounds.',
      },
      {
        dayLabel: 'Return',
        title: 'Drop-off or Onward Private Transfer',
        summary:
          'Return to your lodge or seamlessly connect with your private chauffeur for onward coastal or highland travel.',
      },
    ],
    includedGuidance: [
      'Private 4x4 safari jeep with experienced wildlife driver',
      'Coordination of gate timing and hotel pickup',
      'Ethical wildlife-viewing route prioritization',
    ],
    excludedGuidance: [
      'Department of Wildlife Conservation park entrance permits (quoted transparently per group size)',
      'Breakfast or picnic pack unless requested',
    ],
    pricingLabel: 'Price on Request',
    availabilityLabel: 'Check Availability',
    featured: true,
  },

  // ROUND TOURS
  {
    id: 'rt-classic-island-loop',
    slug: 'classic-sri-lanka-island-loop-10-days',
    category: 'round-tour',
    title: 'Classic Sri Lanka: Ancient Kingdoms, Tea Hills & South Coast',
    subtitle: 'A balanced all-island circuit linking cultural heritage, highland rail, wildlife, and ocean rest',
    region: 'Cultural Triangle',
    durationLabel: '10 Days / 9 Nights',
    durationBucket: '6-plus-days',
    pace: 'Moderate',
    departureBase: 'Bandaranaike International Airport (CMB) or Colombo',
    bestSeasonNote: 'Adaptable year-round (South Coast Nov–Apr or East Coast swap May–Sep)',
    photoSlotId: 'tour-rt-classic',
    defaultImage: GENERATED_IMAGES.sigiriyaHero,
    imageAlt: 'Sunrise over Sigiriya Lion Rock marking the start of the Classic Sri Lanka round tour',
    overview:
      'Designed for first-time visitors who want depth without rushing, this 10-day private round tour links the Cultural Triangle, Kandy, Ella’s misty tea valleys, a private safari, and unhurried days along the coast.',
    highlights: [
      'Two nights in the Cultural Triangle covering Sigiriya, Polonnaruwa, and Dambulla',
      'Kandy lakeside heritage and scenic hill-country train segment to Ella',
      'Private 4x4 wildlife drive in Udawalawe or Yala National Park',
      'Relaxing coastal finale around Galle Fort and Mirissa or Tangalle',
    ],
    itinerary: [
      {
        dayLabel: 'Days 1–3',
        title: 'Arrival & Cultural Triangle Discovery',
        summary:
          'Private airport welcome and transfer to the Cultural Triangle for Sigiriya Rock, rural village walks, Dambulla caves, and ancient Polonnaruwa.',
        overnightNote: 'Sigiriya / Habarana area',
      },
      {
        dayLabel: 'Days 4–5',
        title: 'Kandy Royal Capital & Spice Foothills',
        summary:
          'Travel south through Matale spice hills into Kandy for Peradeniya Gardens, lakeside evening walks, and the Temple of the Sacred Tooth.',
        overnightNote: 'Kandy',
      },
      {
        dayLabel: 'Days 6–7',
        title: 'Tea Country Rail & Ella Highlands',
        summary:
          'Journey across emerald tea estates to Ella for Nine Arch Bridge, Little Adam’s Peak, and working Ceylon tea factory tastings.',
        overnightNote: 'Ella / Haputale',
      },
      {
        dayLabel: 'Day 8',
        title: 'Southern Wilderness Safari',
        summary:
          'Descend from the mountains into dry-zone parkland for a private dawn or afternoon 4x4 safari.',
        overnightNote: 'Yala / Udawalawe border',
      },
      {
        dayLabel: 'Days 9–10',
        title: 'Galle Fort & Indian Ocean Coastline',
        summary:
          'Unwind by the sea, stroll Galle’s historic ramparts, and conclude with a comfortable expressway transfer to Colombo or CMB airport.',
        overnightNote: 'South Coast',
      },
    ],
    includedGuidance: [
      'Dedicated private vehicle and English-speaking chauffeur-guide throughout',
      'Custom hotel curation across boutique, 4-star, or luxury tiers upon request',
      'Flexible daily schedule with built-in unhurried rest windows',
      'Airport meet-and-greet plus highway tolls and fuel',
    ],
    excludedGuidance: [
      'International flights and Sri Lanka ETA / visa fees',
      'Site tickets and optional activities (itemized clearly in your bespoke proposal)',
      'Travel insurance and personal spending',
    ],
    pricingLabel: 'Price on Request',
    availabilityLabel: 'Check Availability',
    featured: true,
  },
  {
    id: 'rt-highlands-wildlife-coast',
    slug: 'highlands-wildlife-south-coast-7-days',
    category: 'round-tour',
    title: 'Tea Country, Wilderness & Southern Shores',
    subtitle: 'A compact one-week private journey from misty ridges to palm-lined bays',
    region: 'Central Highlands',
    durationLabel: '7 Days / 6 Nights',
    durationBucket: '6-plus-days',
    pace: 'Moderate',
    departureBase: 'Colombo, Negombo, or CMB Airport',
    bestSeasonNote: 'Especially rewarding Nov–Apr for southern beaches',
    photoSlotId: 'tour-rt-highlands',
    defaultImage: GENERATED_IMAGES.ellaHighlands,
    imageAlt: 'Misty tea ridges and Nine Arch Bridge in Sri Lanka Central Highlands',
    overview:
      'Ideal for a week-long escape, this focused route skips long northern transfers to concentrate on Sri Lanka’s highland tea trails, a dedicated wildlife park stay, and Galle’s historic southern shore.',
    highlights: [
      'Kandy lakeside temple visit and scenic mountain ascent into tea country',
      'Two unhurried nights in Ella or Hatton tea hills',
      'Private 4x4 wildlife exploration in Udawalawe or Yala',
      'Two coastal nights near Mirissa or Galle Fort with flexible departure',
    ],
    itinerary: [
      {
        dayLabel: 'Day 1',
        title: 'Arrival & Transfer to Kandy',
        summary:
          'Scenic drive from the west coast into the central hills with an evening stroll around Kandy Lake.',
        overnightNote: 'Kandy',
      },
      {
        dayLabel: 'Days 2–3',
        title: 'Hill Country Tea Trails & Nine Arch Bridge',
        summary:
          'Ride the highland railway (subject to rail release) while your chauffeur brings your luggage ahead to Ella.',
        overnightNote: 'Ella',
      },
      {
        dayLabel: 'Day 4',
        title: 'Wilderness Lodge & Afternoon Safari',
        summary:
          'Head down from Ella Gap to the southern plains for an unhurried afternoon game drive.',
        overnightNote: 'Udawalawe / Tissamaharama',
      },
      {
        dayLabel: 'Days 5–7',
        title: 'South Coast Relaxation & Galle Fort',
        summary:
          'Enjoy calm ocean mornings, explore Galle Fort’s bastions, and return via the Southern Expressway.',
        overnightNote: 'Mirissa / Galle Coast',
      },
    ],
    includedGuidance: [
      'Private touring vehicle with dedicated chauffeur-guide',
      'Luggage transfer support during scenic rail segments',
      'Tailored accommodation recommendations matched to your budget',
    ],
    excludedGuidance: [
      'Flights, visas, entrance tickets, and unscheduled personal meals',
    ],
    pricingLabel: 'Price on Request',
    availabilityLabel: 'Check Availability',
    featured: true,
  },
  {
    id: 'rt-beyond-the-trail-14',
    slug: 'beyond-the-tourist-trail-all-island-14-days',
    category: 'round-tour',
    title: 'Beyond the Tourist Trail: North to South Grand Odyssey',
    subtitle: 'An immersive two-week expedition reaching Jaffna, Knuckles Range, East Coast, and Yala',
    region: 'Northern Heritage',
    durationLabel: '14 Days / 13 Nights',
    durationBucket: '6-plus-days',
    pace: 'Active',
    departureBase: 'Bandaranaike International Airport (CMB)',
    bestSeasonNote: 'Tailored across dry seasons; East Coast coastal stretch shines May–Sep',
    photoSlotId: 'tour-rt-grand',
    defaultImage: GENERATED_IMAGES.mirissaCoast,
    imageAlt: 'Quiet sunlit Sri Lankan bay along the Grand All-Island Odyssey',
    overview:
      'Built for curious travelers seeking Sri Lanka’s full geographic and cultural diversity—combining Wilpattu’s forest lakes, Jaffna’s northern islands, the east coast, Knuckles mountain villages, and the historic south.',
    highlights: [
      'Wilpattu National Park wilderness tracks and ancient Anuradhapura',
      'Two days discovering Jaffna Peninsula temples, forts, and northern cuisine',
      'East Coast serenity in Trincomalee or Pasikudah before climbing to Knuckles',
      'Highland tea trails followed by Galle Fort’s maritime heritage',
    ],
    itinerary: [
      {
        dayLabel: 'Days 1–3',
        title: 'Wilpattu Wilderness & Ancient Anuradhapura',
        summary:
          'Begin along the quieter northwest corridor with forest-lake wildlife tracking and sacred stupa ruins.',
        overnightNote: 'Wilpattu & Anuradhapura',
      },
      {
        dayLabel: 'Days 4–6',
        title: 'Jaffna Peninsula & Northern Islands',
        summary:
          'Cross Elephant Pass to explore Nallur Kovil, Jaffna Fort, palmyra groves, and coastal island communities.',
        overnightNote: 'Jaffna',
      },
      {
        dayLabel: 'Days 7–9',
        title: 'East Coast Bays & Cultural Triangle',
        summary:
          'Pause along tranquil eastern beaches before heading inland to Sigiriya and the remote Knuckles foothills.',
        overnightNote: 'Trincomalee & Sigiriya',
      },
      {
        dayLabel: 'Days 10–14',
        title: 'Central Highlands, South Coast & Colombo',
        summary:
          'Cross cool mountain estates into the southern hills, stroll Galle Fort, and depart from Colombo.',
        overnightNote: 'Hill Country & Galle',
      },
    ],
    includedGuidance: [
      'Full 14-day private vehicle, fuel, and bilingual/English-speaking chauffeur-guide',
      'Regional route optimization to avoid long back-to-back driving days',
      'Bespoke lodge and boutique stay curation on request',
    ],
    excludedGuidance: [
      'International airfare, visas, park permits, and personal expenses',
    ],
    pricingLabel: 'Price on Request',
    availabilityLabel: 'Check Availability',
  },
  {
    id: 'rt-cultural-short-break',
    slug: 'cultural-triangle-kandy-short-break-4-days',
    category: 'round-tour',
    title: 'Cultural Triangle & Kandy Short Escape',
    subtitle: 'Four focused days through Sri Lanka’s ancient kingdoms and central hillside capital',
    region: 'Cultural Triangle',
    durationLabel: '4 Days / 3 Nights',
    durationBucket: '2-5-days',
    pace: 'Moderate',
    departureBase: 'Colombo, Negombo, or CMB Airport',
    bestSeasonNote: 'Year-round accessibility',
    photoSlotId: 'tour-rt-cultural-4d',
    defaultImage: GENERATED_IMAGES.kandyLake,
    imageAlt: 'Kandy Lake glowing at twilight during the Cultural Triangle and Kandy short break',
    overview:
      'Perfect for travelers with limited time or adding an inland cultural chapter before a beach stay, covering Sigiriya, Polonnaruwa, Dambulla, and Kandy seamlessly.',
    highlights: [
      'Sigiriya Rock Fortress sunrise climb and village lunch',
      'Cycling or private vehicle circuit through medieval Polonnaruwa',
      'Dambulla Cave Temple and Matale spice hill drive',
      'Kandy Lake, Temple of the Sacred Tooth, and Peradeniya Gardens',
    ],
    itinerary: [
      {
        dayLabel: 'Day 1',
        title: 'Arrival & Transfer to Cultural Triangle',
        summary:
          'Travel northeast from the coast into dry-zone forest country with a relaxing evening at your lodge.',
        overnightNote: 'Sigiriya / Dambulla',
      },
      {
        dayLabel: 'Day 2',
        title: 'Sigiriya Fortress & Ancient Polonnaruwa',
        summary:
          'Climb Sigiriya early and spend the afternoon exploring sculpted royal ruins in Polonnaruwa.',
        overnightNote: 'Sigiriya / Dambulla',
      },
      {
        dayLabel: 'Day 3',
        title: 'Dambulla Caves to Kandy',
        summary:
          'Visit Dambulla’s cave murals before ascending into Kandy for evening lakeside temple ambience.',
        overnightNote: 'Kandy',
      },
      {
        dayLabel: 'Day 4',
        title: 'Botanical Gardens & Return Transfer',
        summary:
          'Morning visit to Peradeniya Royal Botanical Gardens followed by onward coastal or airport drop-off.',
      },
    ],
    includedGuidance: [
      'Private air-conditioned transport with chauffeur-guide for all 4 days',
      'Customizable drop-off in Colombo, Negombo, airport, or southern beach resort',
    ],
    excludedGuidance: [
      'Accommodation (can be packaged on request), monument entries, and meals',
    ],
    pricingLabel: 'Price on Request',
    availabilityLabel: 'Check Availability',
  },

  // CURATED EXPERIENCES
  {
    id: 'exp-knuckles-village-trek',
    slug: 'knuckles-mountain-range-guided-trek',
    category: 'experience',
    title: 'Knuckles Conservation Forest & Terraced Village Trek',
    subtitle: 'Full-day guided mountain hike through cloud forest, streams, and secluded rice terraces',
    region: 'Central Highlands',
    durationLabel: '1 Day (Approx. 6–7 Hours)',
    durationBucket: '1-day',
    pace: 'Active',
    departureBase: 'Kandy or Matale',
    bestSeasonNote: 'Trails driest Feb–Apr and Jul–Sep; leech socks provided seasonally',
    photoSlotId: 'exp-knuckles',
    defaultImage: GENERATED_IMAGES.ellaHighlands,
    imageAlt: 'Misty emerald highland ridges representing the Knuckles Conservation Forest trek',
    overview:
      'Step far off the highway into the UNESCO-recognized Knuckles Mountain Range with a local naturalist guide, crossing cardamom-scented forest paths and sharing a simple village meal.',
    highlights: [
      'Guided trail matched to your preferred walking distance and elevation',
      'Panoramic ridge viewpoints over terraced highland valleys',
      'Quiet mountain streams and endemic highland birdlife',
      'Authentic village hospitality in a remote foothills community',
    ],
    itinerary: [
      {
        dayLabel: 'Morning',
        title: 'Trailhead Arrival & Ridge Walk',
        summary:
          'Meet your local mountain guide and set out across grassland ridges and shaded forest trails.',
      },
      {
        dayLabel: 'Midday',
        title: 'Village Rest & Freshly Cooked Lunch',
        summary:
          'Pause at a rural mountain home overlooking terraced fields for a traditional highland meal.',
      },
      {
        dayLabel: 'Afternoon',
        title: 'Waterfall Loop & Return',
        summary:
          'Complete a scenic descent back to your waiting transfer vehicle.',
      },
    ],
    includedGuidance: [
      'Experienced local Knuckles trekking guide',
      'Private road transfers from Kandy or nearby lodges',
      'Route pacing adjusted for your group’s comfort',
    ],
    excludedGuidance: [
      'Forest conservation permit fees and personal trekking footwear',
    ],
    pricingLabel: 'Price on Request',
    availabilityLabel: 'Check Availability',
    featured: true,
  },
  {
    id: 'exp-ceylon-culinary-kitchen',
    slug: 'traditional-sri-lankan-village-cooking-experience',
    category: 'experience',
    title: 'Market-to-Clay-Pot Sri Lankan Culinary Experience',
    subtitle: 'Hands-on spice grinding, local market walk, and slow-cooked curries with a local host',
    region: 'South Coast',
    durationLabel: 'Half-Day (Approx. 4 Hours)',
    durationBucket: 'half-day',
    pace: 'Relaxed',
    departureBase: 'Galle, Kandy, Sigiriya, or Ella',
    bestSeasonNote: 'Available year-round; adaptable for vegetarian and vegan preferences',
    photoSlotId: 'exp-culinary',
    defaultImage: GENERATED_IMAGES.galleFort,
    imageAlt: 'Historic coastal town atmosphere surrounding our Sri Lankan culinary workshops',
    overview:
      'Discover the soul of Sri Lankan cuisine by selecting fresh greens, jackfruit, and whole spices at a neighborhood market before cooking over clay pots with fresh coconut milk.',
    highlights: [
      'Guided morning walk through a lively regional produce market',
      'Hands-on preparation of 5–6 seasonal Sri Lankan curries and sambols',
      'Learn traditional spice roasting, coconut scraping, and clay-pot techniques',
      'Sit down together for a relaxed home-style feast',
    ],
    itinerary: [
      {
        dayLabel: 'Hour 1',
        title: 'Local Market Ingredient Walk',
        summary:
          'Explore fresh tropical vegetables, curry leaves, pandan, and freshly ground local spices.',
      },
      {
        dayLabel: 'Hours 2–3',
        title: 'Interactive Clay-Pot Cooking',
        summary:
          'Prepare dhal, seasonal vegetable curries, coconut pol sambol, and crisp papadam step by step.',
      },
      {
        dayLabel: 'Hour 4',
        title: 'Shared Meal & Recipe Notes',
        summary:
          'Enjoy everything you prepared and leave with practical spice-pairing notes for home.',
      },
    ],
    includedGuidance: [
      'Private host kitchen session and all cooking ingredients',
      'Dietary accommodations (vegetarian, vegan, mild spice levels)',
    ],
    excludedGuidance: [
      'Optional chauffeur transfer from distant resorts (easily added on request)',
    ],
    pricingLabel: 'Price on Request',
    availabilityLabel: 'Check Availability',
  },
  {
    id: 'exp-scenic-highland-rail',
    slug: 'kandy-to-ella-scenic-train-curated-support',
    category: 'experience',
    title: 'Curated Hill-Country Scenic Rail & Luggage Transfer',
    subtitle: 'Ride the iconic blue highland train hands-free while your private chauffeur meets you ahead',
    region: 'Central Highlands',
    durationLabel: 'Half-Day to 1 Day',
    durationBucket: 'half-day',
    pace: 'Relaxed',
    departureBase: 'Kandy, Nanu Oya, Hatton, or Ella',
    bestSeasonNote: 'Advance planning recommended for reserved observation or first/second-class seats',
    photoSlotId: 'exp-rail',
    defaultImage: GENERATED_IMAGES.ellaHighlands,
    imageAlt: 'Scenic railway crossing the Nine Arch Bridge through green Sri Lankan hills',
    overview:
      'Skip the stress of hauling suitcases onto mountain platforms. We plan the most photogenic stretch—typically Nanu Oya or Hatton to Ella—while your private driver transports your bags directly to your destination station.',
    highlights: [
      'Curated selection of the most scenic mountain segment without 7-hour rail fatigue',
      'Seamless door-to-station drop-off and arrival pickup with your luggage',
      'Guidance on seat-release windows and best panoramic viewing sides',
      'Optional tea-estate or waterfall stops before boarding',
    ],
    itinerary: [
      {
        dayLabel: 'Before Boarding',
        title: 'Station Drop-Off & Luggage Handoff',
        summary:
          'Your chauffeur assists you onto the right platform while safely transporting your main luggage by road.',
      },
      {
        dayLabel: 'On Board',
        title: 'Cloud Forests, Tunnels & Tea Valleys',
        summary:
          'Wind through Pattipola summit, Haputale ridges, and Demodara’s curved stone viaducts.',
      },
      {
        dayLabel: 'Arrival',
        title: 'Station Welcome & Hotel Transfer',
        summary:
          'Step off the train to meet your driver waiting outside the station for immediate hotel transfer.',
      },
    ],
    includedGuidance: [
      'Private chauffeur station drop-off, luggage transport, and arrival pickup',
      'Schedule planning around Sri Lanka Railways timetables',
    ],
    excludedGuidance: [
      'Official Sri Lanka Railways seat tickets (subject to railway release windows; confirmed upon enquiry)',
    ],
    pricingLabel: 'Price on Request',
    availabilityLabel: 'Check Availability',
  },
  {
    id: 'exp-coastal-marine-trail',
    slug: 'south-coast-lagoon-reef-sunset-experience',
    category: 'experience',
    title: 'Southern Reef Coves, Lagoon Mangroves & Sunset Trail',
    subtitle: 'Unhurried ocean mornings, quiet reef coves, and ecological mangrove exploration',
    region: 'South Coast',
    durationLabel: 'Half-Day (Approx. 4–5 Hours)',
    durationBucket: 'half-day',
    pace: 'Relaxed',
    departureBase: 'Mirissa, Weligama, Tangalle, or Galle',
    bestSeasonNote: 'Calmest ocean clarity typically Nov–Apr',
    photoSlotId: 'exp-marine',
    defaultImage: GENERATED_IMAGES.mirissaCoast,
    imageAlt: 'Clear turquoise Indian Ocean bay lined with palms in southern Sri Lanka',
    overview:
      'Balance inland touring with a restorative coastal half-day pairing tranquil mangrove kayaking or boat cruising with hidden southern coves and golden-hour headland walks.',
    highlights: [
      'Quiet mangrove channels rich in coastal kingfishers and monitor lizards',
      'Curated reef-sheltered swimming coves away from noisy main strips',
      'Flexible sunset vantage along southern rocky headlands',
    ],
    itinerary: [
      {
        dayLabel: 'Part 1',
        title: 'Mangrove Lagoon Exploration',
        summary:
          'Explore peaceful southern waterways guided by local boatmen familiar with seasonal birdlife.',
      },
      {
        dayLabel: 'Part 2',
        title: 'Sheltered Cove & Coastal Pause',
        summary:
          'Unwind along calm sandy coves with fresh king coconut stops along the coastal road.',
      },
    ],
    includedGuidance: [
      'Private coastal transfers and local activity coordination',
      'Safety-first selection of calm seasonal water spots',
    ],
    excludedGuidance: [
      'Optional boat/kayak rental fees and refreshments',
    ],
    pricingLabel: 'Price on Request',
    availabilityLabel: 'Check Availability',
  },
];

export const TRANSFER_ROUTES: TransferRoute[] = [
  {
    id: 'tr-cmb-sigiriya',
    origin: 'Bandaranaike Intl. Airport (CMB) / Negombo',
    destination: 'Sigiriya / Habarana / Dambulla',
    regionCorridor: 'Cultural Triangle',
    estimatedDriveTime: '3.5 – 4 hours',
    distanceKm: 155,
    optionalStops: ['Pinnawala viewpoints', 'Kurunegala coconut groves', 'Dambulla Cave Temple'],
    routeNotes: 'Direct highway and dry-zone corridor with refreshment stops on request.',
  },
  {
    id: 'tr-cmb-kandy',
    origin: 'Bandaranaike Intl. Airport (CMB) / Colombo',
    destination: 'Kandy',
    regionCorridor: 'Central Highlands',
    estimatedDriveTime: '3 – 3.5 hours',
    distanceKm: 115,
    optionalStops: ['Central Expressway scenic rest', 'Peradeniya Royal Botanical Gardens'],
    routeNotes: 'Smooth ascent into the central hills; ideal first transfer after landing.',
  },
  {
    id: 'tr-cmb-galle',
    origin: 'Bandaranaike Intl. Airport (CMB) / Colombo',
    destination: 'Galle / Unawatuna / Mirissa',
    regionCorridor: 'South Coast',
    estimatedDriveTime: '2.5 – 3 hours',
    distanceKm: 150,
    optionalStops: ['Madu River estuary', 'Kosgoda coastal viewpoints', 'Galle Fort sunset stop'],
    routeNotes: 'Fast Southern Expressway route delivering comfortable direct coastal transfers.',
  },
  {
    id: 'tr-kandy-ella',
    origin: 'Kandy',
    destination: 'Nuwara Eliya / Hatton / Ella',
    regionCorridor: 'Central Highlands',
    estimatedDriveTime: '4 – 5 hours',
    distanceKm: 138,
    optionalStops: ['Ramboda Falls', 'Working Ceylon tea estate', 'Gregory Lake viewpoint'],
    routeNotes: 'Winding tea-country drive; can be paired with luggage transfer for rail riders.',
  },
  {
    id: 'tr-ella-yala-south',
    origin: 'Ella / Haputale',
    destination: 'Yala / Udawalawe / Tangalle / Mirissa',
    regionCorridor: 'Wildlife & Wilderness',
    estimatedDriveTime: '2.5 – 4 hours',
    distanceKm: 120,
    optionalStops: ['Ravana Falls', 'Buduruwagala ancient rock statues', 'Udawalawe Elephant Transit Home'],
    routeNotes: 'Dramatic descent from Ella Gap to the sunlit southern plains and beaches.',
  },
  {
    id: 'tr-sigiriya-trinco',
    origin: 'Sigiriya / Habarana',
    destination: 'Trincomalee / Nilaveli / Pasikudah',
    regionCorridor: 'East Coast',
    estimatedDriveTime: '2 – 2.5 hours',
    distanceKm: 98,
    optionalStops: ['Kaudulla road wildlife corridor', 'Kanniya springs'],
    routeNotes: 'Quiet forest-lined road connecting the Cultural Triangle to Sri Lanka’s East Coast.',
  },
  {
    id: 'tr-anuradhapura-jaffna',
    origin: 'Anuradhapura / Sigiriya',
    destination: 'Jaffna Peninsula',
    regionCorridor: 'Northern Heritage',
    estimatedDriveTime: '3.5 – 4.5 hours',
    distanceKm: 195,
    optionalStops: ['Elephant Pass causeway', 'Northern palmyra roadside markets'],
    routeNotes: 'Smooth A9 highway north with experienced multi-day chauffeur options.',
  },
];

export const VEHICLE_CLASSES: VehicleClass[] = [
  {
    id: 'veh-sedan',
    name: 'Air-Conditioned Sedan',
    passengerCapacity: '1 – 2 Travelers',
    luggageGuidance: 'Up to 2 medium suitcases + 2 cabin bags',
    idealFor: 'Solo travelers and couples on airport or point-to-point transfers',
    comfortNotes: ['Dedicated English-speaking driver', 'Dual-zone air conditioning', 'Bottled water & flexible rest stops'],
  },
  {
    id: 'veh-suv',
    name: 'Comfort SUV / Crossover',
    passengerCapacity: '2 – 3 Travelers',
    luggageGuidance: 'Up to 3 large suitcases + cabin luggage',
    idealFor: 'Highland mountain roads, national park border tracks, and extra legroom',
    comfortNotes: ['Higher viewing clearance for tea hills', 'Smooth suspension on rural backroads', 'Charging ports & generous cabin space'],
  },
  {
    id: 'veh-van',
    name: 'High-Roof Touring Van / Mini-Coach',
    passengerCapacity: '4 – 8+ Travelers',
    luggageGuidance: 'Spacious rear compartment for full family or group luggage',
    idealFor: 'Families, photography teams, and small private groups touring the whole island',
    comfortNotes: ['Individual reclining seats & wide panoramic windows', 'Dedicated rear luggage bay', 'Chauffeur-guide trained for multi-day circuits'],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-monsoon-seasons',
    slug: 'understanding-sri-lanka-two-monsoon-seasons',
    title: 'Understanding Sri Lanka’s Two Monsoons: Where to Go Any Month',
    category: 'Planning Guide',
    readTime: '5 min read',
    seasonFocus: 'All-Year Planning',
    excerpt:
      'Because Sri Lanka experiences two distinct monsoon cycles, sunny coastal weather and highland trails exist somewhere on the island in every season.',
    photoSlotId: 'blog-monsoons',
    defaultImage: GENERATED_IMAGES.mirissaCoast,
    imageAlt: 'Sunlit Sri Lankan bay illustrating seasonal coastal planning',
    sections: [
      {
        heading: 'Southwest & Hill Country Dry Season (December to April)',
        body: 'During the northern winter months, the southwest coast—including Bentota, Galle, Weligama, Mirissa, and Tangalle—enjoys bright skies and calm seas. The Central Highlands around Kandy, Nuwara Eliya, and Ella also see their clearest crisp mornings, making this the classic window for a west-to-south circuit.',
      },
      {
        heading: 'East Coast & Northern Sunshine (May to September)',
        body: 'As southwest showers reach the western beaches, Sri Lanka’s East Coast opens into clear blue weather. Trincomalee, Nilaveli, Pasikudah, and Arugam Bay become ideal coastal bases, pairing effortlessly with the dry-zone Cultural Triangle (Sigiriya, Polonnaruwa, Anuradhapura) and Jaffna.',
      },
      {
        heading: 'Inter-Monsoon Shoulder Months (October & November)',
        body: 'Inter-monsoon months bring dramatic skies, lush emerald tea estates, and quieter heritage sites. Short afternoon tropical showers often leave bright mornings intact—rewarding flexible, privately paced itineraries.',
      },
    ],
  },
  {
    id: 'blog-highland-train-guide',
    slug: 'kandy-to-ella-train-route-practical-guide',
    title: 'The Kandy-to-Ella Railway: Choosing the Most Scenic Segment',
    category: 'Scenic Routes',
    readTime: '4 min read',
    seasonFocus: 'Central Highlands',
    excerpt:
      'You don’t need to spend seven hours on a crowded rail carriage to experience Sri Lanka’s mountain railway—here is how to pair the best scenic leg with private road support.',
    photoSlotId: 'blog-train',
    defaultImage: GENERATED_IMAGES.ellaHighlands,
    imageAlt: 'Highland railway curving across Nine Arch Bridge in Ella',
    sections: [
      {
        heading: 'Why Nanu Oya or Hatton to Ella Shines',
        body: 'The full journey from Kandy to Ella lasts roughly six to seven hours. While the entire corridor is atmospheric, the highest-altitude scenery—cloud forests, Pattipola summit, Haputale’s dramatic ridge drop-offs, and Nine Arch Bridge—concentrates between Hatton/Nanu Oya and Ella (about 2.5 to 3.5 hours).',
      },
      {
        heading: 'Traveling Hands-Free with Luggage Support',
        body: 'When traveling on a private round tour, your chauffeur-guide drops you at the departure station, carries your suitcases safely over the mountain pass by car, and welcomes you at Ella station—giving you the joy of the train without luggage stress.',
      },
    ],
  },
  {
    id: 'blog-ethical-wildlife',
    slug: 'responsible-safari-etiquette-sri-lanka-parks',
    title: 'Choosing the Right National Park: Yala, Udawalawe, Minneriya & Wilpattu',
    category: 'Wildlife & Nature',
    readTime: '6 min read',
    seasonFocus: 'Wildlife & Wilderness',
    excerpt:
      'Each Sri Lankan national park has a distinct landscape and rhythm. Learn how to match your itinerary with quieter blocks and respectful wildlife observation.',
    photoSlotId: 'blog-wildlife',
    defaultImage: GENERATED_IMAGES.yalaWildlife,
    imageAlt: 'Wild elephant herd crossing beside a calm lagoon in Sri Lanka',
    sections: [
      {
        heading: 'Matching Park Character to Your Interests',
        body: 'Udawalawe offers open reservoir grasslands ideal for relaxed Asian elephant sightings. Wilpattu’s ancient forest-ringed natural lakes (villus) provide one of the quietest, most atmospheric safari settings on the island. Yala combines dramatic coastal scrub, rocky outcrops, and high biodiversity—best experienced with early gate entry or quieter outer blocks.',
      },
      {
        heading: 'Patience Over Speed on Safari Tracks',
        body: 'A rewarding safari relies on unhurried pacing: cutting engines near drinking elephants, keeping respectful distance, and giving birds, deer, and dry-zone flora equal attention alongside elusive predators.',
      },
    ],
  },
  {
    id: 'blog-cultural-triangle-pacing',
    slug: 'beyond-sigiriya-exploring-cultural-triangle-slowly',
    title: 'Beyond Sigiriya: Exploring Sri Lanka’s Ancient Kingdoms Without Rushing',
    category: 'Cultural Notes',
    readTime: '5 min read',
    seasonFocus: 'Cultural Triangle',
    excerpt:
      'How to balance early-morning rock climbs with Polonnaruwa’s shaded ruins, Dambulla’s cave sanctuaries, and quiet dry-zone tank villages.',
    photoSlotId: 'blog-cultural',
    defaultImage: GENERATED_IMAGES.sigiriyaHero,
    imageAlt: 'Morning mist drifting around Sigiriya Lion Rock in the Cultural Triangle',
    sections: [
      {
        heading: 'Timing Your Climbs for Dawn Light',
        body: 'Starting at first light transforms both Sigiriya and neighboring Pidurangala Rock. Not only are temperatures far gentler before 9:00 AM, but drifting mist across the surrounding dry-zone canopy reveals the true scale of ancient royal engineering.',
      },
      {
        heading: 'Pairing Monuments with Rural Life',
        body: 'Between UNESCO sites, leave afternoon space for slow country lanes along ancient irrigation reservoirs (wewas), cycling past lotus ponds, and sharing a freshly prepared home-style rice-and-curry lunch.',
      },
    ],
  },
];

export const PLANNER_INTERESTS = [
  'Ancient Heritage & Culture',
  'Misty Tea Hills & Scenic Rail',
  'Wildlife & National Parks',
  'Beaches & Coastal Relaxation',
  'Off-the-Beaten-Path Hiking',
  'Sri Lankan Cuisine & Spices',
  'Photography & Architecture',
  'Slow Family-Friendly Pacing',
] as const;
