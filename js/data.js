/* ==========================================================================
   Drashya Travel Catalog & Editorial Content Store
   Centralized static dataset powering Home, Catalog, Package Detail & About
   ========================================================================== */

(function (global) {
  'use strict';

  var packages = [
    {
      id: 'ladakh-high-altitude-passes',
      title: 'Ladakh High-Altitude Passes & Monasteries',
      location: 'Leh, Nubra & Pangong, India',
      region: 'India',
      category: 'Mountains',
      themes: ['Mountains', 'Heritage'],
      duration: '8 Days / 7 Nights',
      durationDays: 8,
      bestQuarters: ['Apr-Jun', 'Jul-Sep'],
      bestSeason: 'May – September',
      maxGuests: '10 Guests',
      pace: 'Measured Acclimatization',
      priceINR: 68500,
      rating: 4.96,
      badge: 'Flagship Expedition',
      featured: true,
      heroImage: 'https://images.unsplash.com/photo-1635255506105-b74adbd94026?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1635255506105-b74adbd94026?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1558187424-f786111643b0?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1643368214091-6af1a029aee0?auto=format&fit=crop&w=1400&q=80'
      ],
      highlights: [
        '48-hour Leh orchard acclimatization at Nimmu Heritage House',
        'Private morning prayer attendance at Thiksey Monastery',
        'Sunset dunes & Bactrian camel trails in Nubra Valley',
        'Glamping overlooking sapphire waters of Pangong Tso',
        'Astrophotography evening under Bortle-1 Himalayan skies'
      ],
      overview:
        'Cross three monumental Himalayan passes without rushing altitude adaptation. This thoughtfully paced circuit weaves centuries-old Ladakhi Buddhist gompas, apricot-orchard heritage stays, and stark salt-lake horizons into an unforgettable high-desert journey.',
      itinerary: [
        {
          day: 'Day 01',
          title: 'Arrival in Leh & Orchard Rest',
          summary: 'Warm apricot-tea welcome at our restored heritage estate. Full afternoon rest, hydration protocol, and gentle courtyard walk for smooth acclimatization.'
        },
        {
          day: 'Day 02',
          title: 'Sham Valley Monasteries & Indus Confluence',
          summary: 'Visit Alchi’s 11th-century murals and Basgo fort ruins, followed by a private river-terrace Ladakhi thukpa lunch overlooking the Zanskar confluence.'
        },
        {
          day: 'Day 03',
          title: 'Dawn Prayers at Thiksey & Hemis',
          summary: 'Arrive before daybreak for resonant horn chants at Thiksey Monastery, then explore Hemis archives and Leh’s artisan textile collectives.'
        },
        {
          day: 'Day 04',
          title: 'Across Khardung La into Nubra Valley',
          summary: 'Ascend one of the world’s highest motorable passes with warm oxygen-backed support vehicles, descending to sand dunes and Diskit’s serene valley.'
        },
        {
          day: 'Day 05',
          title: 'Turtuk Balti Heritage Walk',
          summary: 'Journey toward the frontier village of Turtuk, walking stone irrigation channels and tasting fresh walnut cakes hosted by a local Balti family.'
        },
        {
          day: 'Day 06',
          title: 'Shyok Gorge to Pangong Tso',
          summary: 'Drive the dramatic Shyok riverbed corridor until the first cobalt sliver of Pangong Lake appears between ochre peaks.'
        },
        {
          day: 'Day 07',
          title: 'Pangong Sunrise & Chang La Return',
          summary: 'Watch pink morning light shift the lake from slate to emerald before crossing Chang La pass back to Leh for a celebratory farewell dinner.'
        },
        {
          day: 'Day 08',
          title: 'Leh Morning Departure',
          summary: 'Early-morning airport transfer with curated local sea-buckthorn preserves and handwoven pashmina keepsakes.'
        }
      ],
      inclusions: [
        '7 nights in boutique heritage houses & heated lakefront camps',
        'Private 4x4 SUV with experienced mountain driver & oxygen cylinder',
        'Daily breakfast, artisanal picnic lunches, and Ladakhi farm dinners',
        'Inner Line Permits, monastery entry passes, and local curator guide'
      ],
      exclusions: [
        'Domestic airfare to and from Leh Kushok Bakula Rimpochee Airport',
        'Personal travel insurance covering high-altitude treks',
        'Optional scenic rafting or photography gear rentals'
      ]
    },
    {
      id: 'udaipur-palaces-pichola',
      title: 'Udaipur Palaces & Lake Pichola Sanctuary',
      location: 'Udaipur & Devigarh, Rajasthan',
      region: 'India',
      category: 'Heritage',
      themes: ['Heritage', 'Culinary'],
      duration: '5 Days / 4 Nights',
      durationDays: 5,
      bestQuarters: ['Jan-Mar', 'Oct-Dec'],
      bestSeason: 'October – March',
      maxGuests: '8 Guests',
      pace: 'Leisurely & Cultural',
      priceINR: 54000,
      rating: 4.93,
      badge: 'Royal Heritage',
      featured: true,
      heroImage: 'https://images.unsplash.com/photo-1633702738734-443da2c18f3c?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1633702738734-443da2c18f3c?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1790271973844-77ae24ff8f32?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1575994532957-773da2f83eb1?auto=format&fit=crop&w=1400&q=80'
      ],
      highlights: [
        'Private twilight wooden boat charter across Lake Pichola',
        'Curated architectural walk with an Udaipur conservationist',
        'Mewari royal heirloom kitchen masterclass in a 17th-century haveli',
        'Sunrise yoga & marble courtyard stay in the Aravalli hills'
      ],
      overview:
        'Experience Mewar beyond crowded tourist corridors. Drift past marble water-palaces at dusk, step inside private miniature-painting studios, and dine by lantern light in restored stepwells surrounded by the Aravalli ridges.',
      itinerary: [
        {
          day: 'Day 01',
          title: 'Lakefront Haveli Arrival & Twilight Boat',
          summary: 'Check into an intimate lakeside haveli. As bells echo across Ambrai Ghat, board a private shikara boat for golden-hour views of Jag Mandir.'
        },
        {
          day: 'Day 02',
          title: 'City Palace Archives & Miniature Studio',
          summary: 'Morning architectural exploration focusing on Mewar glass-inlay craftsmanship, followed by an afternoon workshop with a fifth-generation miniature artist.'
        },
        {
          day: 'Day 03',
          title: 'Sajjangarh Ridges & Mewari Culinary Table',
          summary: 'Drive up to Monsoon Palace for panoramic valley vistas, then cook saffron-infused traditional dishes alongside a royal kitchen descendant.'
        },
        {
          day: 'Day 04',
          title: 'Eklingji Temples & Aravalli Fort Sanctuary',
          summary: 'Escape into the quiet countryside to see 8th-century carved stone shrines before unwinding in an atmospheric hill fortress suite.'
        },
        {
          day: 'Day 05',
          title: 'Morning Courtyard Chai & Departure',
          summary: 'Leisurely breakfast overlooking terraced gardens followed by private chauffeured transfer to Udaipur airport.'
        }
      ],
      inclusions: [
        '4 nights across lakeside haveli & Aravalli heritage fort stays',
        'Private wooden boat cruise on Lake Pichola & museum passes',
        'Daily breakfast plus two curated Mewari tasting dinners',
        'Private AC sedan with heritage storyteller throughout'
      ],
      exclusions: [
        'Flights or rail tickets to Udaipur',
        'Spa treatments & boutique gallery purchases',
        'Gratuities and personal beverages'
      ]
    },
    {
      id: 'kerala-backwaters-slow-living',
      title: 'Kerala Backwaters & Spice Coast Slow Living',
      location: 'Kochi, Kumarakom & Marari, India',
      region: 'India',
      category: 'Coastal',
      themes: ['Coastal', 'Culinary'],
      duration: '6 Days / 5 Nights',
      durationDays: 6,
      bestQuarters: ['Jan-Mar', 'Oct-Dec'],
      bestSeason: 'September – March',
      maxGuests: '8 Guests',
      pace: 'Unrushed & Restorative',
      priceINR: 49500,
      rating: 4.91,
      badge: 'Slow Travel Pick',
      featured: true,
      heroImage: 'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1772729315540-415f2db20d98?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1725646840027-e1e3da91c0f4?auto=format&fit=crop&w=1400&q=80'
      ],
      highlights: [
        'Private wooden kettuvallam cruise through quiet Kuttanad canals',
        'Dawn canoe excursion into narrow village lagoons',
        'Fort Kochi colonial spice-route walking tour & art cafés',
        'Ayurvedic consultation & beachfront cottage retreat in Marari'
      ],
      overview:
        'Trade hurried itineraries for lapping lagoon currents and cardamom-scented sea air. Glide aboard a handcrafted bamboo houseboat, dine on toddy-shop catch-of-the-day specialties, and unwind along palm-fringed Arabian Sea sands.',
      itinerary: [
        {
          day: 'Day 01',
          title: 'Fort Kochi Heritage Lane Walk',
          summary: 'Settle into a restored spice-merchant bungalow. Stroll past cantilevered Chinese fishing nets and contemporary galleries at dusk.'
        },
        {
          day: 'Day 02',
          title: 'Spice Markets & Syrian Christian Kitchen',
          summary: 'Explore Mattancherry’s ginger and black-pepper godowns before sharing a seven-course home-cooked lunch with a local culinary host.'
        },
        {
          day: 'Day 03',
          title: 'Embarking Vembanad Backwaters',
          summary: 'Board your private single-deck kettuvallam houseboat. Drift past emerald paddy embankments while your onboard chef prepares fresh karimeen pollichathu.'
        },
        {
          day: 'Day 04',
          title: 'Village Canoes & Kumarakom Bird Sanctuary',
          summary: 'Glide silently through narrow coconut-shaded canals by wooden canoe at sunrise, then check into a lagoon-front eco-retreat.'
        },
        {
          day: 'Day 05',
          title: 'Marari Coastline & Ayurvedic Renewal',
          summary: 'Spend a unscheduled day beside quiet Arabian Sea dunes with an individualized Abhyanga wellness session.'
        },
        {
          day: 'Day 06',
          title: 'Cochin Transfer & Departure',
          summary: 'Morning filter-coffee by the ocean followed by a scenic coastal drive to Cochin International Airport.'
        }
      ],
      inclusions: [
        '5 nights across Fort Kochi boutique stay, private houseboat & Marari villa',
        'All onboard meals on houseboat plus guided spice-route dining',
        'Dawn canoe ride, heritage walking tour, and one Ayurvedic therapy',
        'Private chauffeur transfers throughout Kerala'
      ],
      exclusions: [
        'Airfare to Kochi (COK)',
        'Additional spa therapies or Kathakali backstage bookings',
        'Personal expenses and travel insurance'
      ]
    },
    {
      id: 'spiti-monastery-trail',
      title: 'Spiti Trans-Himalayan Monastery Trail',
      location: 'Shimla, Tabo & Kaza, India',
      region: 'India',
      category: 'Mountains',
      themes: ['Mountains', 'Heritage'],
      duration: '9 Days / 8 Nights',
      durationDays: 9,
      bestQuarters: ['Apr-Jun', 'Jul-Sep'],
      bestSeason: 'June – October',
      maxGuests: '8 Guests',
      pace: 'Expedition & Overland',
      priceINR: 62000,
      rating: 4.94,
      badge: 'High Desert',
      featured: false,
      heroImage: 'https://images.unsplash.com/photo-1737475616882-7e905570ab24?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1737475616882-7e905570ab24?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1620398762817-ff3885718863?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1580389915859-6b30058157d3?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1621617249658-f7541ef42a93?auto=format&fit=crop&w=1400&q=80'
      ],
      highlights: [
        'Gradual Kinnaur-route ascent preventing altitude discomfort',
        '1,000-year-old clay sculptures inside Tabo Monastery',
        'Stay at Langza fossil village & postcard session at Hikkim',
        'Chandratal glacial lake camp under star-strewn skies'
      ],
      overview:
        'Follow the ancient Tibetan trade corridor from cedar-scented Kinnaur orchards into the austere moonscapes of Spiti. Sleep inside traditional mud-brick homestays, fossil villages above 4,400 meters, and lakeside mountain camps.',
      itinerary: [
        {
          day: 'Day 01',
          title: 'Shimla to Sarahan Cedar Ridges',
          summary: 'Leave behind colonial hill-station streets for tranquil apple orchards and Bhimakali Temple overlooking the Sutlej valley.'
        },
        {
          day: 'Day 02',
          title: 'Sangla Valley & Chitkul Frontier',
          summary: 'Trace the Baspa River to India’s last inhabited village near the Tibetan plateau, walking beside snow-melt streams.'
        },
        {
          day: 'Day 03',
          title: 'Kalpa & Kinnaur Kailash Views',
          summary: 'Ascend slowly to Kalpa village with dramatic sunset views over towering granite spires.'
        },
        {
          day: 'Day 04',
          title: 'Nako Lake & Tabo Mud Monastery',
          summary: 'Cross into cold-desert Spiti at Sumdo, visiting Tabo’s ancient UNESCO-recognized fresco halls.'
        },
        {
          day: 'Day 05',
          title: 'Dhankar Cliff Gompa & Pin Valley',
          summary: 'Hike gently to Dhankar’s hanging monastery before exploring the wildflower meadows of Pin Valley National Park.'
        },
        {
          day: 'Day 06',
          title: 'Key Monastery & Kibber Canyon',
          summary: 'Spend the morning photographing Key Gompa perched like a fortress above the Spiti riverbed.'
        },
        {
          day: 'Day 07',
          title: 'High Villages: Langza, Komic & Hikkim',
          summary: 'Send postcards from the world’s highest post office and hunt for marine fossils dating back to the Tethys Sea.'
        },
        {
          day: 'Day 08',
          title: 'Kunzum Pass to Chandratal Lake',
          summary: 'Cross Kunzum La (4,551 m) for an unforgettable evening walk beside the crescent moon lake of Chandratal.'
        },
        {
          day: 'Day 09',
          title: 'Atal Tunnel Descent to Manali',
          summary: 'Return over the rugged Chandra riverbed and pass beneath Rohtang via Atal Tunnel to conclude in Manali.'
        }
      ],
      inclusions: [
        '8 nights across boutique mountain lodges, homestays & luxury tents',
        'Private Innova Crysta / 4x4 SUV suited for mountain roads',
        'Daily breakfast & home-cooked Spitian evening meals',
        'Monastery permits, portable oxygen & local mountain lead'
      ],
      exclusions: [
        'Travel to Chandigarh/Shimla and departure from Kullu/Chandigarh',
        'Personal cold-weather trekking gear',
        'Lunches and personal snacks en route'
      ]
    },
    {
      id: 'andaman-coral-archipelago',
      title: 'Andaman Coral Archipelagos & Havelock Cove',
      location: 'Port Blair, Havelock & Neil Island, India',
      region: 'India',
      category: 'Coastal',
      themes: ['Coastal'],
      duration: '6 Days / 5 Nights',
      durationDays: 6,
      bestQuarters: ['Jan-Mar', 'Oct-Dec'],
      bestSeason: 'November – April',
      maxGuests: '10 Guests',
      pace: 'Island Leisure',
      priceINR: 58000,
      rating: 4.89,
      badge: 'Island Escape',
      featured: false,
      heroImage: 'https://images.unsplash.com/photo-1586359716568-3e1907e4cf9f?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1586359716568-3e1907e4cf9f?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1599325601183-042bed55081c?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1721834058855-b9d0570722b4?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1704314315344-cd10b9779ce6?auto=format&fit=crop&w=1400&q=80'
      ],
      highlights: [
        'Night bioluminescence mangrove kayaking under dark island skies',
        'Certified reef snorkeling at Elephant Beach & Bharatpur',
        'Sunset forest trail emerging onto Radhanagar Beach',
        'Barefoot eco-cottages shaded by towering Padauk rainforest'
      ],
      overview:
        'Leave mainland rhythms behind in the Emerald Isles of the Andaman Sea. Cycle quiet coral roads on Neil Island, glide through glowing mangrove creeks after dark, and wake to crystalline turquoise coves in Havelock.',
      itinerary: [
        {
          day: 'Day 01',
          title: 'Port Blair Heritage & Chidiya Tapu Sunset',
          summary: 'Arrive on South Andaman and settle in before driving to Munda Pahad cliffs for a serene Bay of Bengal sunset.'
        },
        {
          day: 'Day 02',
          title: 'Catamaran to Havelock & Radhanagar Sands',
          summary: 'Sail across open blue water to Swaraj Dweep and walk along powdered white silica beneath emerald rainforest canopies.'
        },
        {
          day: 'Day 03',
          title: 'Coral Reef Snorkeling & Mangrove Kayaks',
          summary: 'Spend the morning swimming over vibrant staghorn corals, followed by a nocturnal kayak excursion illuminated by natural bioluminescence.'
        },
        {
          day: 'Day 04',
          title: 'Neil Island Natural Bridge & Quiet Coves',
          summary: 'Ferry across to laid-back Shaheed Dweep for low-tide coral tidepool walks and uninterrupted cycling paths.'
        },
        {
          day: 'Day 05',
          title: 'Laxmanpur Tidepools & Return to Port Blair',
          summary: 'Relax beside clear shallow waters before taking the afternoon cruise back to South Andaman for a seafood supper.'
        },
        {
          day: 'Day 06',
          title: 'Island Farewell',
          summary: 'Morning harbor coffee and airport drop-off ahead of your mainland flight.'
        }
      ],
      inclusions: [
        '5 nights in sustainable beachfront eco-resorts',
        'Premium high-speed private catamaran ferry tickets across all islands',
        'Guided night kayaking & certified snorkeling session with gear',
        'Daily breakfast and private island transfers'
      ],
      exclusions: [
        'Flights to Port Blair (IXZ)',
        'PADI discover scuba dives (optional add-on)',
        'Lunches and personal beverages'
      ]
    },
    {
      id: 'kyoto-cedar-shrines',
      title: 'Kyoto Cedar Shrines & Bamboo Horizons',
      location: 'Kyoto, Uji & Arashiyama, Japan',
      region: 'International',
      category: 'Heritage',
      themes: ['Heritage', 'Culinary', 'International'],
      duration: '7 Days / 6 Nights',
      durationDays: 7,
      bestQuarters: ['Jan-Mar', 'Apr-Jun', 'Oct-Dec'],
      bestSeason: 'March – May & Oct – Nov',
      maxGuests: '8 Guests',
      pace: 'Mindful & Immersive',
      priceINR: 195000,
      rating: 4.97,
      badge: 'International Hit',
      featured: true,
      heroImage: 'https://images.unsplash.com/photo-1578469645742-46cae010e5d4?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1578469645742-46cae010e5d4?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1503640538573-148065ba4904?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1707474893587-a37a9cf1b555?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1653997412308-308d945f687b?auto=format&fit=crop&w=1400&q=80'
      ],
      highlights: [
        '5:45 AM crowd-free dawn walk through Arashiyama bamboo grove',
        'Private kaiseki dinner & tea ceremony inside a machiya townhouse',
        'Single-cultivar matcha tasting in historic Uji river valley',
        'Overnight cypress-onsen ryokan immersion in Kurama mountains'
      ],
      overview:
        'See Kyoto at hushed hours when moss gardens steam with morning dew and wooden temple gates first open. Designed around early-access walks, artisanal craft ateliers, and serene mountain ryokan hospitality.',
      itinerary: [
        {
          day: 'Day 01',
          title: 'Kansai Arrival & Pontocho Lantern Walk',
          summary: 'Private transfer to your cedar-scented machiya boutique hotel followed by an atmospheric evening stroll beside the Kamo River.'
        },
        {
          day: 'Day 02',
          title: 'Higashiyama Dawns & Zen Dry Gardens',
          summary: 'Beat day-trippers to Kiyomizu’s wooden terrace, then spend the afternoon meditating inside a quiet sub-temple moss garden.'
        },
        {
          day: 'Day 03',
          title: 'Arashiyama Bamboo Mist & Boat Ride',
          summary: 'Step into whispering emerald stalks at sunrise, continuing up the Hozu River canyon to Otagi Nenbutsu-ji’s mossy stone sculptures.'
        },
        {
          day: 'Day 04',
          title: 'Uji Matcha Estates & Fushimi Inari Ridge',
          summary: 'Tour centuries-old shaded tea fields in Uji before ascending the quiet upper forest trails behind Fushimi Inari’s vermilion torii gates.'
        },
        {
          day: 'Day 05',
          title: 'Kurama Cedar Hike & Mountain Ryokan',
          summary: 'Follow sacred cedar-root trails from Kurama to Kibune and unwind in steaming mineral cedar baths overlooking mountain maple canopies.'
        },
        {
          day: 'Day 06',
          title: 'Nishiki Culinary Atelier & Farewell Kaiseki',
          summary: 'Explore knife makers and ceramicists before gathering for an unforgettable multi-course seasonal kaiseki celebration.'
        },
        {
          day: 'Day 07',
          title: 'Shinkansen or Kansai Airport Transfer',
          summary: 'Seamless luggage-forwarded departure to Osaka Kansai Airport or onward Tokyo Shinkansen connection.'
        }
      ],
      inclusions: [
        '5 nights in boutique Kyoto machiya + 1 night in luxury mountain ryokan',
        'Private Japan-based cultural curator & guided artisan studio access',
        'Daily breakfast, Uji tea tasting & two multi-course kaiseki dinners',
        'ICOCA transit passes & baggage forwarding service'
      ],
      exclusions: [
        'International airfare to Osaka (KIX) or Tokyo',
        'Japan tourist visa fees (assistance included)',
        'Personal shopping and optional day trips to Nara'
      ]
    },
    {
      id: 'swiss-alps-zermatt-ridges',
      title: 'Swiss Alps Glacier Express & Zermatt Ridges',
      location: 'Lucerne, Zermatt & St. Moritz, Switzerland',
      region: 'International',
      category: 'Mountains',
      themes: ['Mountains', 'International'],
      duration: '8 Days / 7 Nights',
      durationDays: 8,
      bestQuarters: ['Apr-Jun', 'Jul-Sep', 'Oct-Dec'],
      bestSeason: 'May – October & Dec – Feb',
      maxGuests: '8 Guests',
      pace: 'Scenic Rail & Alpine Walks',
      priceINR: 265000,
      rating: 4.98,
      badge: 'Alpine Luxury',
      featured: true,
      heroImage: 'https://images.unsplash.com/photo-1586752488885-6ce47fdfd874?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1586752488885-6ce47fdfd874?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1666434307943-3190f90888a7?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1764526309474-e4e8d92931cf?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1755617866075-5d0c2939dd44?auto=format&fit=crop&w=1400&q=80'
      ],
      highlights: [
        'First-class panoramic Glacier Express route across 291 bridges',
        'Car-free Zermatt chalet overlooking the Matterhorn silhouette',
        'Gornergrat cogwheel ascent & gentle Stellisee mirror-lake trail',
        'Engadin valley carriage ride & Swiss alpine cheese cellar tasting'
      ],
      overview:
        'Traverse Switzerland’s grandest alpine spine seamlessly by first-class panoramic rail. Wake to rosy alpenglow lighting the Matterhorn from your timber terrace and wander wildflower high-meadow paths above emerald glacial lakes.',
      itinerary: [
        {
          day: 'Day 01',
          title: 'Zurich Arrival & Lake Lucerne Promenade',
          summary: 'Board a sleek lakeside train straight from Zurich to Lucerne for a gentle evening beside the wooden Chapel Bridge.'
        },
        {
          day: 'Day 02',
          title: 'Mount Rigi Paddle-Steamer & Cogwheel',
          summary: 'Cross Lake Lucerne by historic steamer before ascending the Queen of the Mountains for sweeping central Swiss vistas.'
        },
        {
          day: 'Day 03',
          title: 'Scenic Descent into Car-Free Zermatt',
          summary: 'Glide through the Rhône valley and switch to mountain rack-rail up to Zermatt’s pine-framed timber chalets.'
        },
        {
          day: 'Day 04',
          title: 'Gornergrat Dawn & Five Lakes Trail',
          summary: 'Catch the early cogwheel up to 3,089 meters and walk an easy, unforgettable ridge trail reflecting the Matterhorn in mirror lakes.'
        },
        {
          day: 'Day 05',
          title: 'Glacier Express Panorama to St. Moritz',
          summary: 'Spend eight cinematic hours gliding over Landwasser Viaduct and Oberalp Pass with gourmet three-course dining served at your panoramic seat.'
        },
        {
          day: 'Day 06',
          title: 'Engadin Forests & Sils Maria Retreat',
          summary: 'Wander beside glassy Lake Sils through golden larch woods and sample artisanal Engadin nut tarts.'
        },
        {
          day: 'Day 07',
          title: 'Bernina Express Loop & Mountain Spa',
          summary: 'Ride down toward Poschiavo’s alpine switchbacks before an afternoon thermal bath overlooking Engadin peaks.'
        },
        {
          day: 'Day 08',
          title: 'Scenic Rail to Zurich Departure',
          summary: 'Comfortable morning rail transfer straight into Zurich Airport station.'
        }
      ],
      inclusions: [
        '7 nights in 4/5-star boutique alpine chalets & lakeside hotels',
        'Swiss Travel Pass (First Class) + reserved Glacier Express panorama seats',
        'Gornergrat railway, Lake Lucerne steamer & Engadin wellness access',
        'Daily alpine breakfasts & curated cheese/fondue tasting dinner'
      ],
      exclusions: [
        'International flights to Zurich (ZRH)',
        'Schengen visa documentation fees (support dossier provided)',
        'Lunches and optional paragliding in Zermatt'
      ]
    },
    {
      id: 'amalfi-cliffside-villages',
      title: 'Amalfi Coast Cliffside Villages & Sea Villas',
      location: 'Ravello, Positano & Capri, Italy',
      region: 'International',
      category: 'Coastal',
      themes: ['Coastal', 'Culinary', 'International'],
      duration: '7 Days / 6 Nights',
      durationDays: 7,
      bestQuarters: ['Apr-Jun', 'Jul-Sep', 'Oct-Dec'],
      bestSeason: 'May – October',
      maxGuests: '8 Guests',
      pace: 'Sun-Drenched & Culinary',
      priceINR: 228000,
      rating: 4.95,
      badge: 'Mediterranean Gem',
      featured: true,
      heroImage: 'https://images.unsplash.com/photo-1612698093158-e07ac200d44e?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1612698093158-e07ac200d44e?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1782053492036-a235ddc5bb21?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1583844056361-4418a8f2a985?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1781147049036-385ae99b9aaa?auto=format&fit=crop&w=1400&q=80'
      ],
      highlights: [
        'Private wooden gozzo boat charter circling Capri & hidden sea grottos',
        'Cliff-perched lemon grove lunch & handmade pasta class in Ravello',
        'Sentiero degli Dei (Path of the Gods) guided coastal ridge hike',
        'Terraced boutique hotel suites suspended above Positano bay'
      ],
      overview:
        'Skip congested coastal buses and discover Campania by sea and quiet hilltop paths. Stay in historic cliffside Ravello villas, harvest Sfusato lemons above terracotta roofs, and anchor inside turquoise coves off Capri.',
      itinerary: [
        {
          day: 'Day 01',
          title: 'Naples Meet & Cliffside Check-In at Ravello',
          summary: 'Private coastal transfer up winding limestone cliffs to tranquil Ravello. Aperitivo overlooking the Gulf of Salerno.'
        },
        {
          day: 'Day 02',
          title: 'Villa Cimbrone & Terraced Lemon Kitchen',
          summary: 'Wander infinity marble terraces before learning handmade scialatielli pasta beneath fragrant terraced lemon pergolas.'
        },
        {
          day: 'Day 03',
          title: 'Path of the Gods Ridge Walk to Positano',
          summary: 'Hike one of Europe’s most cinematic coastal footpaths high above the Tyrrhenian Sea, descending gently into pastel Positano.'
        },
        {
          day: 'Day 04',
          title: 'Private Gozzo Yacht Around Capri',
          summary: 'Sail aboard a traditional wooden vessel past the Faraglioni stacks, pausing for swims in sapphire limestone coves.'
        },
        {
          day: 'Day 05',
          title: 'Cetara Fishing Harbor & Ceramic Studios',
          summary: 'Visit Vietri sul Mare’s hand-painted ceramic ateliers and dine on fresh anchovy delicacies in quiet Cetara.'
        },
        {
          day: 'Day 06',
          title: 'Amalfi Paper Mills & Farewell Terrace Dinner',
          summary: 'Explore medieval handmade cotton-paper mills in Valle dei Mulini and gather for a candlelit coastal tasting menu.'
        },
        {
          day: 'Day 07',
          title: 'Naples Departure Transfer',
          summary: 'Espresso on your cliff balcony followed by private chauffeur transfer to Naples station or airport.'
        }
      ],
      inclusions: [
        '6 nights in terraced cliffside boutique hotels in Ravello & Positano',
        'Full-day private skipper wooden gozzo boat charter to Capri',
        'Terraced lemon-grove cooking class & guided Path of the Gods trek',
        'Private Mercedes coastal transfers & daily Mediterranean breakfast'
      ],
      exclusions: [
        'International airfare to Naples (NAP) or Rome',
        'Schengen visa charges & city tourist taxes',
        'Personal wine pairings and beach club daybed rentals'
      ]
    },
    {
      id: 'bali-ubud-sea-temples',
      title: 'Bali Ubud Jungles & Uluwatu Sea Temples',
      location: 'Ubud, Sidemen & Uluwatu, Indonesia',
      region: 'International',
      category: 'Coastal',
      themes: ['Coastal', 'Heritage'],
      duration: '7 Days / 6 Nights',
      durationDays: 7,
      bestQuarters: ['Apr-Jun', 'Jul-Sep', 'Oct-Dec'],
      bestSeason: 'April – October',
      maxGuests: '10 Guests',
      pace: 'Tropical & Soulful',
      priceINR: 118000,
      rating: 4.92,
      badge: 'Tropical Retreat',
      featured: false,
      heroImage: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1643346173514-74a489cedccf?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1592364395653-83e648b20cc2?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1628697723581-fd4ec5c38ab0?auto=format&fit=crop&w=1400&q=80'
      ],
      highlights: [
        'Sunrise trek over quiet Sidemen emerald rice valleys below Mt. Agung',
        'Sacred water purification ritual at a secluded Tirta temple',
        'Private bamboo villa overlooking the Ayung rainforest gorge',
        'Indian Ocean clifftop sunset & Kecak fire dance at Uluwatu'
      ],
      overview:
        'Move past crowded beach clubs into Bali’s serene artisan heartland. Begin among misty river canyons and terraced Sidemen valleys before finishing along dramatic southern limestone cliffs meeting the Indian Ocean.',
      itinerary: [
        {
          day: 'Day 01',
          title: 'Denpasar Arrival & Ubud Rainforest Villa',
          summary: 'Transfer north into cool river-gorge jungle canopies, settling in with a warm ginger-lemongrass foot bath.'
        },
        {
          day: 'Day 02',
          title: 'Campuhan Ridge & Balinese Offering Workshop',
          summary: 'Walk golden morning grass ridges and visit a local compound to learn traditional canang sari floral symbolism and cooking.'
        },
        {
          day: 'Day 03',
          title: 'Sidemen Hidden Valley & Sacred Springs',
          summary: 'Escape to lush east Bali rice terraces framed by Mount Agung, followed by an intimate afternoon water blessing ceremony.'
        },
        {
          day: 'Day 04',
          title: 'Volcanic Highlands & Kintamani Coffee Roasters',
          summary: 'Sip single-origin volcanic Arabica overlooking Lake Batur caldera before returning to Ubud for a restorative Balinese massage.'
        },
        {
          day: 'Day 05',
          title: 'Southward to Uluwatu Limestone Cliffs',
          summary: 'Check into a clifftop ocean suite on the Bukit Peninsula and watch twilight waves curl beneath Uluwatu sea temple.'
        },
        {
          day: 'Day 06',
          title: 'Hidden Cove Paddle & Farewell Cliff Supper',
          summary: 'Morning cove swim along quiet coral reefs followed by a barefoot grilled seafood supper above the surf.'
        },
        {
          day: 'Day 07',
          title: 'Ngurah Rai Airport Departure',
          summary: 'Relaxed oceanfront breakfast with private chauffeur transfer to Denpasar airport.'
        }
      ],
      inclusions: [
        '6 nights across jungle river-gorge villa & clifftop Uluwatu boutique resort',
        'Private English-speaking Balinese cultural guide & air-conditioned SUV',
        'Cooking class, water purification ritual & 90-minute spa session',
        'Daily tropical breakfasts & farewell clifftop dinner'
      ],
      exclusions: [
        'Flights to Denpasar (DPS)',
        'Indonesia visa-on-arrival fee',
        'Surfing lessons or personal shopping'
      ]
    }
  ];

  var chronicles = [
    {
      num: '01',
      title: 'Pangong at First Light',
      location: 'Ladakh • 4,225m Elevation',
      description: 'Standing beside glass-still alpine salt water before the winds rise, as Changchenmo peaks ignite in copper light.',
      image: 'https://images.unsplash.com/photo-1635255506105-b74adbd94026?auto=format&fit=crop&w=1000&q=80'
    },
    {
      num: '02',
      title: 'Arashiyama Before Dawn',
      location: 'Kyoto • 5:45 AM Dispatch',
      description: 'Entering emerald bamboo corridors while lantern mist still clings to stone moss, hours before daily crowds arrive.',
      image: 'https://images.unsplash.com/photo-1503640538573-148065ba4904?auto=format&fit=crop&w=1000&q=80'
    },
    {
      num: '03',
      title: 'Lanterns on Vembanad',
      location: 'Kerala • Monsoon Drift',
      description: 'Hand-lashed coir decks gliding past whispering coconut embankments as evening thunder softens over quiet lagoons.',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80'
    },
    {
      num: '04',
      title: 'Glacier Crest Silence',
      location: 'Zermatt • Oberalp Horizon',
      description: 'Watching steel rails wind over stone viaducts into silent snow bowls where every horizon feels timeless.',
      image: 'https://images.unsplash.com/photo-1764526309474-e4e8d92931cf?auto=format&fit=crop&w=1000&q=80'
    },
    {
      num: '05',
      title: 'Terracotta Twilight',
      location: 'Ravello • Tyrrhenian Cliffs',
      description: 'Scent of crushed Amalfi lemons lingering along stone stairways while fishing boats spark across cobalt water.',
      image: 'https://images.unsplash.com/photo-1583844056361-4418a8f2a985?auto=format&fit=crop&w=1000&q=80'
    }
  ];

  var testimonials = [
    {
      quote: '“Drashya built 48 hours of orchard rest into our Ladakh crossing before a single high pass. Zero rushing, extraordinary local hosts, and scenery I still dream about.”',
      name: 'Ananya & Kabir Mehta',
      route: 'Ladakh Expedition • Mumbai'
    },
    {
      quote: '“Our dawn walk through Kyoto’s cedar trails felt like stepping inside a private painting. Every machiya stay and tea curator felt deeply personal.”',
      name: 'Rohan Deshmukh',
      route: 'Kyoto Cedar Shrines • Bengaluru'
    },
    {
      quote: '“No cookie-cutter checklists—just slow mornings on Vembanad lagoons and thoughtful culinary tables we could never have found online.”',
      name: 'Meera & Siddharth Nair',
      route: 'Kerala Slow Living • New Delhi'
    }
  ];

  var curators = [
    {
      name: 'Kavya Sen',
      role: 'Founder & Himalayan Architect',
      bio: 'Twelve winters documenting Trans-Himalayan trade passes and heritage mud architecture across Ladakh and Spiti.',
      image: 'https://images.unsplash.com/photo-1517462964-21fdcec3f25b?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Arjun Kulkarni',
      role: 'Head of Coastal & Maritime Routes',
      bio: 'Former conservation marine researcher designing low-impact island, backwater, and Mediterranean coastal journeys.',
      image: 'https://images.unsplash.com/photo-1655839916318-d2fed1a20089?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Nandini Rao',
      role: 'Heritage & Culinary Curator',
      bio: 'Architectural historian connecting travelers with royal stepwell restorers, craft guilds, and regional heirloom kitchens.',
      image: 'https://images.unsplash.com/photo-1637325262485-5cf1abb98c05?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Devansh Kapoor',
      role: 'International Rail & Alps Specialist',
      bio: 'Precision logistics planner behind Drashya’s panoramic Swiss rail journeys, Kyoto stays, and private charter routes.',
      image: 'https://images.unsplash.com/photo-1597752441702-7ccbf6932e38?auto=format&fit=crop&w=900&q=80'
    }
  ];

  var partners = [
    { name: 'Nimmu House', region: 'Ladakh Heritage' },
    { name: 'RAAS Devigarh', region: 'Aravalli Fortress' },
    { name: 'Spice Coast Cruises', region: 'Kerala Backwaters' },
    { name: 'Hoshinoya Kyoto', region: 'Arashiyama Sanctuary' },
    { name: 'The Cervo', region: 'Zermatt Alpine Lodge' },
    { name: 'Palazzo Avino', region: 'Ravello Cliffside' },
    { name: 'Suryagarh', region: 'Thar Desert' },
    { name: 'Capella Ubud', region: 'Balinese Canopy' }
  ];

  global.DRASHYA_DATA = {
    packages: packages,
    chronicles: chronicles,
    testimonials: testimonials,
    curators: curators,
    partners: partners,
    formatINR: function (amount) {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(amount);
    }
  };
})(window);
