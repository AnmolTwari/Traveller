export interface Batch {
  id: string;
  dateRange: string;
  seatsLeft: number;
  status: 'Filling Fast' | 'Only 2 Seats Left' | 'Only 3 Seats Left' | 'Only 4 Seats Left' | 'Few Seats Left' | 'Available' | 'Batch Full' | string;
}

export interface DayItinerary {
  day: number;
  title: string;
  route: string;
  highlights: string[];
  meals: string;
  stay: string;
  altitude?: string;
  activityLevel: 'Easy' | 'Moderate' | 'Challenging' | 'Relaxed';
  image?: string;
}

export interface Trip {
  id: string;
  title: string;
  tagline: string;
  category: 'Himalayas' | 'Northeast' | 'Coastal' | 'Autumn Special';
  duration: string;
  exLocation: string;
  startingPrice: number;
  originalPrice: number;
  coverImage: string;
  galleryImages: string[];
  urgencyBadge: string;
  rating: number;
  reviewsCount: number;
  groupSize: string;
  batches: Batch[];
  overview: string;
  highlights: string[];
  itinerary: DayItinerary[];
}

export interface Captain {
  id: string;
  name: string;
  role: string;
  experience: string;
  tripsLed: number;
  certifications: string[];
  bio: string;
  image: string;
  instaHandle: string;
  favoriteSpot: string;
}

export interface Review {
  id: string;
  name: string;
  handle: string;
  tripName: string;
  batchDate: string;
  rating: number;
  text: string;
  travelerType: 'Solo Traveler' | 'With Friends' | 'Solo Female Traveler' | 'Couple';
  avatar: string;
  verified: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'Booking & Payments' | 'Solo Travel & Community' | 'Safety & Stays' | 'Gear & Preparation';
}

// ============================================================================
// 🛠️ BRAND CONFIGURATION (Easily customizable for any client pitch)
// ============================================================================
export const BRAND_CONFIG = {
  name: "WanderTribe",
  tagline: "Curated Group Trips & Adventures",
  heroHeadline: "Stop Scrolling. Start Tripping.",
  heroSubtitle: "Curated, safe, small-group departures (12-16 trippers) designed for solo travelers, backpackers, and friends across India's most raw terrains.",
  
  // 📱 CONTACT DETAILS
  phoneDisplay: "+91 98765 43210",
  whatsappNumber: "919876543210", // Clean digits without '+' for wa.me link generation
  email: "hello@wandertribe.co",
  websiteUrl: "https://wandertribe.co",
  supportHours: "9:00 AM – 11:00 PM IST",

  // 📸 SOCIAL MEDIA
  instagramHandle: "@wandertribe.co",
  instagramUrl: "https://instagram.com",

  // 🏷️ COMMUNITY STATS & TOKEN DETAILS
  communityRating: 4.9,
  happyTrippersCount: "1,200+",
  tripsCompleted: "85+",
  advanceAmount: "₹2,000",
  advanceTerms: "Lock your seat with just ₹2,000 advance token. Balance payable 7 days before departure.",
};

export const ACTIVE_TRIPS: Trip[] = [
  {
    id: "spiti-valley-4x4",
    title: "Spiti Valley 4x4 Expedition",
    tagline: "Traverse the Cold Desert, Highest Villages & Chandratal Lake",
    category: "Himalayas",
    duration: "7D / 6N",
    exLocation: "Ex-Delhi",
    startingPrice: 17999,
    originalPrice: 21999,
    coverImage: "/spiti-cover.jpg",
    galleryImages: [
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80"
    ],
    urgencyBadge: "⚡ Only 3 Seats Left",
    rating: 4.96,
    reviewsCount: 142,
    groupSize: "12-14 Trippers",
    batches: [
      { id: "spiti-b1", dateRange: "15th Sep - 21st Sep", seatsLeft: 3, status: "Only 3 Seats Left" },
      { id: "spiti-b2", dateRange: "29th Sep - 05th Oct", seatsLeft: 5, status: "Filling Fast" },
      { id: "spiti-b3", dateRange: "13th Oct - 19th Oct", seatsLeft: 2, status: "Only 2 Seats Left" },
      { id: "spiti-b4", dateRange: "27th Oct - 02nd Nov", seatsLeft: 6, status: "Available" },
    ],
    overview: "Buckle up for the ultimate Himalayan road adventure. Experience rugged high-altitude passes, 1,000-year-old cliffside monasteries, Asia's highest suspension bridge, the world's highest post office, and camp under the Milky Way by the turquoise waters of Chandratal Lake.",
    highlights: [
      "Rugged 4x4 / Tempo Traveler ride via Kunzum Pass & Atal Tunnel",
      "Postcard drop from Hikkim (World's Highest Post Office at 14,567 ft)",
      "High Alpine Camping under starry skies at Chandratal Lake",
      "Chicham Bridge & Key Monastery sunrise meditation",
      "Fossil hunting in Langza beneath the Buddha statue",
      "Curated bonfire nights & local Spitian homestay cuisine"
    ],
    itinerary: [
      {
        day: 1,
        title: "Departure from Delhi & Scenic Drive to Narkanda",
        route: "Delhi -> Chandigarh -> Shimla -> Narkanda (420 km)",
        highlights: ["Overnight highway road-trip vibes", "Pine forest transition", "Himalayan sunset overlooking Apple orchards"],
        meals: "Dinner Included",
        stay: "Cozy Himalayan Wood Cottage in Narkanda",
        altitude: "8,884 ft",
        activityLevel: "Relaxed",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 2,
        title: "Into the Kinnaur Valley & India's Last Village (Chitkul)",
        route: "Narkanda -> Rampur -> Sangla -> Chitkul (180 km)",
        highlights: ["Cliff-hanging Kinnaur roads & river gorge", "Baspa riverbank walk", "Chitkul village exploration ('Hindustan Ka Aakhri Dhaba')"],
        meals: "Breakfast + Dinner Included",
        stay: "Riverside Swiss Alpine Tents / Wooden Cottages",
        altitude: "11,320 ft",
        activityLevel: "Moderate",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 3,
        title: "Entering the Trans-Himalayan Moonscape to Kaza",
        route: "Chitkul -> Kalpa -> Nako Lake -> Gue Mummy -> Kaza (220 km)",
        highlights: ["Sacred Nako Lake & 500-year-old naturally preserved Gue Mummy", "Drastic shift into barren moonscape topography", "Arrival at Kaza market"],
        meals: "Breakfast + Dinner Included",
        stay: "Boutique Homestay / Hotel in Kaza",
        altitude: "12,470 ft",
        activityLevel: "Moderate",
        image: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 4,
        title: "Iconic Key Monastery, Kibber & Chicham Suspension Bridge",
        route: "Kaza -> Key Gompa -> Kibber -> Chicham Bridge -> Kaza (60 km)",
        highlights: ["1,000-year-old Key Monastery chanting session", "Chicham Bridge (Asia's highest suspension bridge at 13,596 ft)", "Snow leopard sanctuary viewpoints in Kibber"],
        meals: "Breakfast + Dinner Included",
        stay: "Boutique Homestay in Kaza",
        altitude: "13,596 ft",
        activityLevel: "Moderate",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 5,
        title: "Highest Post Office (Hikkim), Komic & Langza Fossil Village",
        route: "Kaza -> Hikkim -> Komic -> Langza -> Kaza (70 km)",
        highlights: ["Mail handwritten postcards from Hikkim (14,567 ft)", "Komic: World's highest village connected by motorable road", "Gigantic Buddha Statue & ancient marine fossils in Langza", "Stargazing and astrophotography session"],
        meals: "Breakfast + Dinner Included",
        stay: "Boutique Homestay in Kaza",
        altitude: "14,567 ft",
        activityLevel: "Moderate",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 6,
        title: "Kunzum La Pass & Magical Chandratal Moon Lake",
        route: "Kaza -> Losar -> Kunzum Pass (14,931 ft) -> Chandratal (100 km)",
        highlights: ["Kunzum Mata temple circumambulation", "2 km trek to the crescent-shaped turquoise Chandratal Lake", "Bonfire under millions of stars & Milky Way photography"],
        meals: "Breakfast + Hot Camp Dinner Included",
        stay: "Luxury Glamping Tents at Chandratal Base",
        altitude: "14,100 ft",
        activityLevel: "Challenging",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 7,
        title: "Batal, Rohtang / Atal Tunnel to Manali & Return to Delhi",
        route: "Chandratal -> Batal (Chacha-Chachi Dhaba) -> Atal Tunnel -> Manali -> Delhi",
        highlights: ["Water stream crossings on rugged offroad trail", "Celebratory team lunch in Old Manali", "Overnight return transit to Delhi with unforgettable memories"],
        meals: "Breakfast Included",
        stay: "Overnight Comfort Travel to Delhi",
        altitude: "6,726 ft -> 700 ft",
        activityLevel: "Relaxed",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    id: "meghalaya-caves-waterfalls",
    title: "Meghalaya: Waterfalls, Living Roots & Caving",
    tagline: "Abode of Clouds, Crystal Clear Rivers & Subterranean Caves",
    category: "Northeast",
    duration: "6D / 5N",
    exLocation: "Ex-Guwahati",
    startingPrice: 16499,
    originalPrice: 19999,
    coverImage: "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518457607834-6e8d80c183c5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
    ],
    urgencyBadge: "🔥 Batch 1 Sold Out",
    rating: 4.98,
    reviewsCount: 118,
    groupSize: "12-15 Trippers",
    batches: [
      { id: "meg-b1", dateRange: "22nd Sep - 27th Sep", seatsLeft: 4, status: "Only 4 Seats Left" },
      { id: "meg-b2", dateRange: "06th Oct - 11th Oct", seatsLeft: 6, status: "Filling Fast" },
      { id: "meg-b3", dateRange: "20th Oct - 25th Oct", seatsLeft: 3, status: "Only 3 Seats Left" },
      { id: "meg-b4", dateRange: "03rd Nov - 08th Nov", seatsLeft: 8, status: "Available" },
    ],
    overview: "Explore India's rainforest playground. Trek 3,500 stone steps to the miraculous Double Decker Living Root Bridge, swim in emerald natural plunge pools at Rainbow Falls, kayak on the crystal-clear glass waters of Dawki, and crawl through prehistoric limestone caves with expert captains.",
    highlights: [
      "Trek to Double Decker Living Root Bridge & Rainbow Falls in Nongriat",
      "Boating on glass-like transparent waters of Umngot River (Dawki)",
      "Cliff jumping & natural lagoon swimming at Krang Shuri Falls",
      "Spelunking through ancient limestone caves in Mawsmai / Arwah",
      "Stargazing & riverside glamping at Shnongpdeng village",
      "Wei Sawdong 3-tier waterfall hike & Nohkalikai viewpoint"
    ],
    itinerary: [
      {
        day: 1,
        title: "Guwahati Arrival & Picturesque Drive to Shillong",
        route: "Guwahati Airport -> Umiam Lake -> Shillong (120 km)",
        highlights: ["Meet & greet the tribe at Guwahati Airport", "Water sports stop at scenic Umiam Lake", "Café hopping & live music evening at Police Bazaar"],
        meals: "Dinner Included",
        stay: "Boutique Heritage Hotel in Shillong",
        altitude: "4,908 ft",
        activityLevel: "Relaxed",
        image: "https://images.unsplash.com/photo-1518457607834-6e8d80c183c5?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 2,
        title: "Cherrapunji Waterfalls & Mysterious Arwah Caves",
        route: "Shillong -> Wei Sawdong -> Nohkalikai -> Cherrapunji (70 km)",
        highlights: ["Wei Sawdong 3-tier jade waterfall trek", "Nohkalikai Falls (India's tallest plunge waterfall)", "Arwah cave exploration with real prehistoric marine fossils"],
        meals: "Breakfast + Dinner Included",
        stay: "Cliffside Resort / Homestay in Cherrapunji (Sohra)",
        altitude: "4,869 ft",
        activityLevel: "Moderate",
        image: "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 3,
        title: "Double Decker Living Root Bridge & Rainbow Falls Trek",
        route: "Cherrapunji -> Tyrna -> Nongriat -> Rainbow Falls (Full Day Trek)",
        highlights: ["Descending 3,500 ancient stone steps deep into lush rainforest", "Marvel at centuries-old bio-engineered Living Root Bridges", "Natural fish pedicure in jungle streams and swim at turquoise Rainbow Falls pool"],
        meals: "Breakfast + Traditional Dinner Included",
        stay: "Eco Village Homestay in Nongriat / Cherrapunji",
        altitude: "2,200 ft",
        activityLevel: "Challenging",
        image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 4,
        title: "Asia's Cleanest Village & Dawki Crystal Waters",
        route: "Cherrapunji -> Mawlynnong -> Shnongpdeng / Dawki (95 km)",
        highlights: ["Mawlynnong Village heritage walk & treehouse viewpoint into Bangladesh plains", "Boat ride on transparent Umngot River where boats appear to float on air", "Riverside bonfire & beach camping by the river"],
        meals: "Breakfast + Camp Dinner Included",
        stay: "Riverside Swiss Tents at Shnongpdeng",
        altitude: "1,200 ft",
        activityLevel: "Moderate",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 5,
        title: "Krang Shuri Turquoise Waterfalls & Cliff Diving",
        route: "Shnongpdeng -> Jowai (Krang Shuri) -> Shillong (110 km)",
        highlights: ["Cliff jumping & swimming with life jackets in Krang Shuri turquoise lagoon", "Explore Laitlum Canyons ('The End of the World')", "Farewell tribe party & acoustic night in Shillong"],
        meals: "Breakfast + Dinner Included",
        stay: "Boutique Hotel in Shillong",
        altitude: "4,908 ft",
        activityLevel: "Moderate",
        image: "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 6,
        title: "Return to Guwahati Airport & Goodbyes",
        route: "Shillong -> Guwahati Airport (120 km)",
        highlights: ["Scenic morning drive", "Group photo sessions & souvenir shopping", "Airport drop with lifetime friendships"],
        meals: "Breakfast Included",
        stay: "Departure Day",
        altitude: "180 ft",
        activityLevel: "Relaxed",
        image: "https://images.unsplash.com/photo-1518457607834-6e8d80c183c5?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    id: "goa-monsoon-secret-waterfalls",
    title: "Goa Monsoon & Secret Trails Escape",
    tagline: "Lush Western Ghats, Hidden Lagoons & Sunset Sundowners",
    category: "Coastal",
    duration: "4D / 3N",
    exLocation: "Ex-Goa Airport / Thivim",
    startingPrice: 11999,
    originalPrice: 14999,
    coverImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80"
    ],
    urgencyBadge: "⚡ Only 2 Seats Left",
    rating: 4.92,
    reviewsCount: 96,
    groupSize: "10-14 Trippers",
    batches: [
      { id: "goa-b1", dateRange: "18th Sep - 21st Sep", seatsLeft: 2, status: "Only 2 Seats Left" },
      { id: "goa-b2", dateRange: "02nd Oct - 05th Oct", seatsLeft: 4, status: "Filling Fast" },
      { id: "goa-b3", dateRange: "16th Oct - 19th Oct", seatsLeft: 5, status: "Available" },
      { id: "goa-b4", dateRange: "30th Oct - 02nd Nov", seatsLeft: 6, status: "Available" },
    ],
    overview: "Forget overcrowded party beaches. Experience raw, mystical Goa as we explore lush Western Ghats rainforest trails, secluded multi-tier jungle waterfalls, kayaking in serene mangrove backwaters, private pool villa stays, and golden hour cliff sundowners.",
    highlights: [
      "Stay in an exclusive Private Heritage Pool Villa in North/South Goa",
      "Hike to hidden emerald rainforest waterfalls with zero tourists",
      "Mangrove kayaking & backwater stand-up paddleboarding session",
      "Fontainhas Latin Quarter colorful heritage photowalk",
      "Private cliffside sunset picnic & beach bonfire jam",
      "Authentic coastal Goan seafood & spice plantation organic lunch"
    ],
    itinerary: [
      {
        day: 1,
        title: "Tribe Check-in, Pool Party & Vagator Cliff Sundowner",
        route: "Goa Airport/Station -> Private Villa -> Vagator Beach",
        highlights: ["Welcome cocktails at private pool villa", "Ice-breaking tribe games", "Sunset drinks overlooking Chapora fort cliff & dinner"],
        meals: "Welcome Drinks & Gourmet Dinner Included",
        stay: "Exclusive Private Pool Heritage Villa",
        activityLevel: "Relaxed",
        image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 2,
        title: "Jungle Trek to Hidden Waterfalls & Spice Plantation",
        route: "Villa -> Western Ghats Foothills -> Netravali -> Villa",
        highlights: ["Lush jungle trek crossing small crystal streams", "Swim under uncrowded cascading natural waterfall", "Authentic traditional Goan banana-leaf feast at spice plantation"],
        meals: "Breakfast + Traditional Goan Lunch Included",
        stay: "Exclusive Private Pool Heritage Villa",
        activityLevel: "Moderate",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 3,
        title: "Mangrove Kayaking, Secret Blue Lagoon & Beach Bonfire",
        route: "Villa -> Mandovi / Sal Backwaters -> Secluded Beach",
        highlights: ["Morning peaceful kayak through bird-rich mangrove tunnels", "Cliff jumping in freshwater emerald quarry lagoon", "Night beach bonfire with acoustic music and stargazing"],
        meals: "Breakfast + BBQ Dinner Included",
        stay: "Exclusive Private Pool Heritage Villa",
        activityLevel: "Moderate",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 4,
        title: "Fontainhas Latin Quarter Walk & Airport Drop",
        route: "Villa -> Panjim Latin Quarter -> Airport Drop",
        highlights: ["Vibrant Portuguese heritage architecture photography walk", "Artisanal bakery visit for Bebinca & pastéis de nata", "Warm hug goodbyes & airport transfers"],
        meals: "Breakfast Included",
        stay: "Departure Day",
        activityLevel: "Relaxed",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    id: "kashmir-autumn-golden-valleys",
    title: "Kashmir: Autumn Gold & Secret Valleys",
    tagline: "Chinar Golden Trails, Alpine Meadows & Houseboat Stargazing",
    category: "Autumn Special",
    duration: "6D / 5N",
    exLocation: "Ex-Srinagar",
    startingPrice: 19999,
    originalPrice: 24500,
    coverImage: "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
    ],
    urgencyBadge: "🍂 Autumn Special",
    rating: 4.95,
    reviewsCount: 88,
    groupSize: "12-14 Trippers",
    batches: [
      { id: "kas-b1", dateRange: "10th Oct - 15th Oct", seatsLeft: 4, status: "Only 4 Seats Left" },
      { id: "kas-b2", dateRange: "24th Oct - 29th Oct", seatsLeft: 3, status: "Only 3 Seats Left" },
      { id: "kas-b3", dateRange: "07th Nov - 12th Nov", seatsLeft: 5, status: "Filling Fast" },
    ],
    overview: "Witness paradise bathed in fiery crimson and gold. Experience luxury Dal Lake wooden houseboats, shikara rides at dawn, the offbeat pine paradise of Doodhpathri, pony rides through Pahalgam's Betaab Valley, and high mountain views from Gulmarg.",
    highlights: [
      "Stay in heritage luxury cedar wood Houseboat on Nigeen / Dal Lake",
      "Doodhpathri offbeat meadow exploration ('Valley of Milk')",
      "Shikara ride at sunrise through floating vegetable markets",
      "Gulmarg Gondola ride to Apharwat Peak snowline",
      "Aru & Betaab Valley autumn photography trails in Pahalgam",
      "Authentic Kashmiri Wazwan and hot saffron Kahwa by the fire"
    ],
    itinerary: [
      {
        day: 1,
        title: "Srinagar Arrival & Romantic Sunset Shikara Ride",
        route: "Srinagar Airport -> Dal Lake Heritage Houseboat",
        highlights: ["Traditional Kashmiri welcome with hot saffron Kahwa", "Sunset Shikara ride through floating lotus gardens", "Candlelight dinner on hand-carved cedar houseboat"],
        meals: "Dinner Included",
        stay: "Luxury Heritage Houseboat on Dal/Nigeen Lake",
        activityLevel: "Relaxed",
        image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 2,
        title: "The Untouched Meadow of Doodhpathri",
        route: "Srinagar -> Doodhpathri -> Srinagar (90 km)",
        highlights: ["Explore raw pine forests and roaring Shaliganga river", "Horse riding through golden autumn pastures", "Evening walk through Mughal Gardens (Nishat & Shalimar) under Chinar trees"],
        meals: "Breakfast + Dinner Included",
        stay: "Boutique Hotel in Srinagar",
        activityLevel: "Moderate",
        image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 3,
        title: "Gulmarg Gondola & Apharwat Peak Panorama",
        route: "Srinagar -> Gulmarg -> Srinagar (100 km)",
        highlights: ["Gondola cable car ride reaching 13,780 ft altitude", "Snow play & panoramic view of Nanga Parbat peak", "Tribe hot chocolate session at world's highest golf course café"],
        meals: "Breakfast + Dinner Included",
        stay: "Boutique Hotel in Srinagar",
        activityLevel: "Moderate",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 4,
        title: "Pahalgam Pine Valleys, Aru & Betaab Trails",
        route: "Srinagar -> Pampore Saffron Fields -> Pahalgam (95 km)",
        highlights: ["Smell pure purple saffron blossoms at Pampore fields", "Lidder river rafting / trout spotting", "Betaab Valley & Aru village exploration amidst amber maple foliage"],
        meals: "Breakfast + Dinner Included",
        stay: "Riverside Alpine Resort in Pahalgam",
        activityLevel: "Moderate",
        image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 5,
        title: "Baisaran Valley ('Mini Switzerland') & Night Bonfire",
        route: "Pahalgam -> Baisaran Meadow -> Srinagar (95 km)",
        highlights: ["Pony trek through dense deodar forests to Baisaran meadow", "Return to Srinagar for Kashmiri handicraft & pashmina shopping", "Traditional Wazwan feast & musical tribe farewell night"],
        meals: "Breakfast + Wazwan Dinner Included",
        stay: "Boutique Hotel in Srinagar",
        activityLevel: "Moderate",
        image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80"
      },
      {
        day: 6,
        title: "Morning Floating Market & Airport Farewell",
        route: "Srinagar Houseboat -> Airport Drop",
        highlights: ["Optional 5:30 AM sunrise Shikara to Dal lake floating vegetable market", "Farewell group photos & airport drops"],
        meals: "Breakfast Included",
        stay: "Departure Day",
        activityLevel: "Relaxed",
        image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=800&q=80"
      }
    ]
  }
];

export const INCLUSIONS_AND_EXCLUSIONS = {
  inclusions: [
    {
      title: "All Internal Transfers & Expeditions",
      desc: "Sanitized Tempo Traveler / Dedicated 4x4 Gypsy throughout the trip with experienced mountain drivers.",
      icon: "Car"
    },
    {
      title: "Handpicked Stays & Swiss Camps",
      desc: "Double/Triple sharing in verified boutique cottages, luxury alpine glamping tents & verified homestays.",
      icon: "Building"
    },
    {
      title: "Wholesome Meals (Breakfast + Dinner)",
      desc: "Daily delicious hot breakfast & gourmet dinners prepared fresh with local ingredients.",
      icon: "Utensils"
    },
    {
      title: "Certified Wilderness Trek Captains",
      desc: "Passionate trip leaders certified in Wilderness First Aid (WFA) & High-Altitude emergency management.",
      icon: "ShieldCheck"
    },
    {
      title: "Emergency Oxygen & 24/7 Medical Kit",
      desc: "High altitude oxygen cylinders, digital pulse oximeter, and comprehensive first-aid inventory onboard.",
      icon: "HeartPulse"
    },
    {
      title: "All Permits, Tolls & Environmental Taxes",
      desc: "Inner Line Permits, green taxes, driver allowances, fuel, and state border entry fees covered.",
      icon: "FileCheck"
    },
    {
      title: "Curated Community Vibe & Bonfire Nights",
      desc: "Acoustic music sessions, icebreakers, stargazing, and lifelong connections with like-minded trippers.",
      icon: "Flame"
    },
    {
      title: "HD Trip Photography & Drone Moments",
      desc: "High-resolution photos and Instagram reel shots captured by team captains for your feed.",
      icon: "Camera"
    }
  ],
  exclusions: [
    {
      title: "Airfare / Train Tickets to Starting Hub",
      desc: "Flights or train transit from your hometown to Delhi / Guwahati / Goa / Srinagar.",
      icon: "PlaneTakeoff"
    },
    {
      title: "Lunches & Personal Food Cravings",
      desc: "Lunches during highway road trips, personal snacks, and specialty café orders.",
      icon: "Coffee"
    },
    {
      title: "Optional Adventure Activities",
      desc: "Personal rental gear, paragliding, river rafting, scuba diving, or pony charges.",
      icon: "Compass"
    },
    {
      title: "Unforeseen Weather Delays & 5% GST",
      desc: "Any emergency road blockage, landslides, medical evacuation insurance or Government GST (5%).",
      icon: "AlertCircle"
    }
  ]
};

export const CAPTAINS: Captain[] = [
  {
    id: "captain-kabir",
    name: "Kabir Sharma",
    role: "Lead Himalayan Expeditionist",
    experience: "7+ Years | 85+ High-Altitude Trips",
    tripsLed: 85,
    certifications: ["WFR (Wilderness First Responder)", "NIM Basic Mountaineering", "BMC Certified"],
    bio: "Ex-corporate techie turned full-time mountain shepherd. Kabir has crossed Rohtang and Kunzum passes over 80 times and knows every hidden café, star-trail spot, and local story in Spiti and Ladakh.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    instaHandle: "@kabir_ontrails",
    favoriteSpot: "Chandratal Lake ridge under 3:00 AM Milky Way"
  },
  {
    id: "captain-ananya",
    name: "Ananya Roy",
    role: "Northeast & Rainforest Lead",
    experience: "5+ Years | 60+ Expeditions",
    tripsLed: 60,
    certifications: ["Wilderness Advanced First Aid (WAFA)", "Solo Female Travel Safety Lead", "Caving Guide"],
    bio: "Passionate photographer, wildlife lover, and champion for solo female travelers. Ananya ensures that every first-time solo tripper feels like family from minute one, with maximum safety and zero awkwardness.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
    instaHandle: "@ananya_wanders",
    favoriteSpot: "Rainbow Falls natural pool, Nongriat"
  },
  {
    id: "captain-sid",
    name: "Siddharth Verma",
    role: "Coastal Trails & Adventure Captain",
    experience: "6+ Years | 70+ Coastal & Ghats Trips",
    tripsLed: 70,
    certifications: ["PADI Rescue Diver", "Wilderness First Aid", "Kayak & Surf Instructor"],
    bio: "Master of offbeat trails, secret jungle lagoons, and guitar bonfire jams. Sid curates experiences that reveal the soul of destinations far beyond the mainstream tourist trails.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    instaHandle: "@sid_outside",
    favoriteSpot: "Hidden Netravali waterfall quarry at golden hour"
  }
];

export const SAFETY_PROTOCOLS = [
  {
    title: "100% Solo Female Friendly",
    description: "Dedicated female room sharing, pre-vetted co-travelers, certified female-lead safety champions, and a strict zero-tolerance code of conduct.",
    badge: "Solo Women Approved"
  },
  {
    title: "Wilderness First-Aid & Oxygen Onboard",
    description: "Every trip carries emergency medical supplies, pulse oximeters, and high-altitude oxygen cylinders with captains trained in first response.",
    badge: "Medical Readiness"
  },
  {
    title: "Vetted Small Groups (12-16 Cap)",
    description: "We intentionally cap our departures to 12-16 people to preserve real community intimacy, prevent herd mentality, and ensure personalized attention.",
    badge: "Small Cohort Policy"
  },
  {
    title: "24x7 Operations Support Dispatch",
    description: "Real-time itinerary tracking from our central HQ with local standby rescue and vehicle backup in every destination corridor.",
    badge: "24/7 Central SOS"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Pooja Deshmukh",
    handle: "@pooja_travels",
    tripName: "Spiti Valley 4x4 Expedition",
    batchDate: "Batch 15-21 Aug",
    rating: 5,
    travelerType: "Solo Female Traveler",
    text: "As a first-time solo female traveler, I was super anxious before booking. But from the moment Captain Kabir welcomed us in Delhi, I felt 100% safe and welcomed. The group vibe was magical — we laughed till 2 AM under the Chandratal stars. Booking my 2nd trip to Meghalaya already!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    verified: true
  },
  {
    id: "rev-2",
    name: "Rohan & Devansh",
    handle: "@rohan_vlogs",
    tripName: "Meghalaya: Waterfalls & Caves",
    batchDate: "Batch 05-10 Jul",
    rating: 5,
    travelerType: "With Friends",
    text: "Trek to Rainbow Falls was mind-blowing! Captain Ananya had every single detail planned to perfection — the secret local bamboo restaurants, clean village homestays, and crystal clear water spots. Zero commercial tourist nonsense. 10/10 community!",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    verified: true
  },
  {
    id: "rev-3",
    name: "Tanvi Mathur",
    handle: "@tanvi_stories",
    tripName: "Goa Monsoon & Secret Trails",
    batchDate: "Batch 12-15 Jun",
    rating: 5,
    travelerType: "Solo Traveler",
    text: "Came alone without knowing a single soul, left with 13 best friends! The private heritage pool villa was ultra-luxe and the secret waterfall hike felt like Jurassic Park. No endless DM back-and-forth — booked in 2 minutes on WhatsApp with the ₹2,000 token.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    verified: true
  },
  {
    id: "rev-4",
    name: "Aman Chopra",
    handle: "@aman_explorer",
    tripName: "Spiti Valley 4x4 Expedition",
    batchDate: "Batch 01-07 Sep",
    rating: 5,
    travelerType: "Solo Traveler",
    text: "This travel community has set the benchmark for group travel across India. Experienced mountain drivers, spotless boutique stays in remote villages, and captains who genuinely care about safety and high-altitude acclimatization. Cannot recommend them enough.",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80",
    verified: true
  }
];

export const FAQS: FAQ[] = [
  {
    id: "faq-1",
    question: "I'm traveling solo. Will I feel awkward or left out?",
    answer: "Almost 70% of our travelers join as solo explorers! From day one, our trip captains run fun icebreakers and group activities so nobody feels like a stranger. By day two, the entire batch feels like an old gang of friends.",
    category: "Solo Travel & Community"
  },
  {
    id: "faq-2",
    question: "How are rooms allocated for solo travelers?",
    answer: "Solo travelers are paired with fellow solo trippers of the same gender on a twin or triple-sharing basis in verified, premium stays. If you prefer a private room to yourself, single-occupancy upgrades can be arranged on request for a small supplement.",
    category: "Solo Travel & Community"
  },
  {
    id: "faq-3",
    question: "What is the booking token and payment policy?",
    answer: "You only need ₹2,000 per person advance token to instantly reserve and lock your seat in any upcoming batch. The remaining balance is payable 7 days before the trip departure date after you receive your batch group invite.",
    category: "Booking & Payments"
  },
  {
    id: "faq-4",
    question: "What is your refund / cancellation policy?",
    answer: "We offer maximum flexibility. If you cancel more than 15 days before departure, 100% of your advance can be converted into a Trip Credit voucher valid for 1 full year on any future expedition across India. No questions asked.",
    category: "Booking & Payments"
  },
  {
    id: "faq-5",
    question: "What is the typical age group on these trips?",
    answer: "Our trips are curated primarily for young professionals, backpackers, college graduates, and creative souls aged between 18 to 35 who love adventure, nature, photography, and good vibes.",
    category: "Solo Travel & Community"
  },
  {
    id: "faq-6",
    question: "Do you help with flight or train bookings to the start city?",
    answer: "Yes! Once you initiate a chat with us on WhatsApp, our captain will share the recommended flight/train timings and pickup hub locations so you can synchronize your arrival seamlessly with the group.",
    category: "Gear & Preparation"
  }
];

/**
 * Generates an URL-encoded WhatsApp booking/inquiry link
 */
export function generateWhatsAppLink({
  tripTitle,
  batchDate,
  guestsCount = 1,
  userNote = ""
}: {
  tripTitle?: string;
  batchDate?: string;
  guestsCount?: number;
  userNote?: string;
}): string {
  let message = `Hey Captain! 👋 I'm interested in joining the *${BRAND_CONFIG.name}* community!\n\n`;

  if (tripTitle) {
    message += `🏔️ *Trip:* ${tripTitle}\n`;
  }
  if (batchDate) {
    message += `📅 *Selected Batch:* ${batchDate}\n`;
  }
  if (guestsCount) {
    message += `👥 *Number of Travelers:* ${guestsCount} ${guestsCount === 1 ? 'person (Solo)' : 'people'}\n`;
  }
  if (userNote) {
    message += `💬 *Note / Question:* ${userNote}\n`;
  }

  message += `\nPlease share the detailed PDF itinerary, seat availability, and steps to lock my seat with the ₹2,000 advance! 🎒✨`;

  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
