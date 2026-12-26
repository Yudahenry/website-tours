/**
 * Made Bali Tours — Site Configuration
 *
 * Edit this file to update company details, WhatsApp number, tours,
 * services, team members, vehicles, gallery photos, reviews, and FAQs.
 */

const SITE_CONFIG = {
  // Company name displayed across the website
  businessName: "Made Bali Tours",

  // WhatsApp number in international format starting with 62 (digits only, no + or spaces).
  // Example: "6281234567890"
  // Leave empty ("") to show: "Online booking is not active yet"
  whatsappNumber: "",

  // Optional contact details (leave empty if not ready to display yet)
  contactEmail: "",
  officeArea: "Bali, Indonesia",

  // Hero text & background photo inside images/
  heroTitle: "Private day tours in Bali, at your pace",
  heroSubtitle:
    "We are a Bali-based tour agency arranging private day tours, multi-day trips, and transfers with clear hourly itineraries.",
  heroImage: "images/hero-bali.jpg",

  // About Us section
  about: {
    heading: "Your Bali travel team, organized and unhurried",
    description:
      "Made Bali Tours is a local Bali tour agency helping travelers explore Ubud, East Bali, and Mount Batur comfortably. Our team handles itinerary timing, route planning, and pickup coordination so you can enjoy each stop without rushing.",
    teamPhoto: "images/about-team.jpg",
    placeholderColor: "#1f4735"
  },

  // Why Travel With Us (4 key advantages)
  whyUs: [
    {
      title: "Private car",
      description:
        "Travel comfortably in a private, air-conditioned vehicle reserved exclusively for your group."
    },
    {
      title: "Hotel pickup",
      description:
        "We pick you up and drop you off directly at your hotel or villa at the agreed time."
    },
    {
      title: "Flexible plan",
      description:
        "Our hourly itineraries can be adjusted around traffic, weather, and the stops you prefer."
    },
    {
      title: "Direct WhatsApp contact",
      description:
        "Reach us directly on WhatsApp for clear communication, timing updates, and trip questions."
    }
  ],

  // Services offered by the agency
  services: [
    {
      id: "private-day-tour",
      title: "Private Day Tours",
      description:
        "Curated full-day itineraries across Ubud, East Bali, and Mount Batur designed exclusively for your group."
    },
    {
      id: "car-with-driver",
      title: "Car with Driver",
      description:
        "Private air-conditioned vehicle with a local driver for flexible hourly or full-day travel around Bali."
    }
  ],

  // Tour packages
  tours: [
    {
      id: "ubud-culture-day",
      label: "Tour A",
      name: "Ubud Culture Day",
      duration: "About 9 hours",
      difficulty: "Easy walk",
      price: "Price on request",
      image: "images/ubud-1-penglipuran.jpg",
      photos: [
        { src: "images/ubud-1-penglipuran.jpg", caption: "Penglipuran traditional village" },
        { src: "images/ubud-2-tirta-empul.jpg", caption: "Tirta Empul holy water temple" },
        { src: "images/ubud-3-swing.jpg", caption: "Jungle swing above the rice terraces" },
        { src: "images/ubud-4-tegallalang.jpg", caption: "Tegallalang rice terraces" },
        { src: "images/ubud-5-ubud-lunch.jpg", caption: "Lunch stop in Ubud" },
        { src: "images/ubud-6-ubud-market.jpg", caption: "Ubud center & local craft market" }
      ],
      placeholderColor: "#214b37",
      itinerary: [
        { time: "08:30", activity: "Hotel pickup" },
        { time: "10:00", activity: "Penglipuran village" },
        { time: "11:45", activity: "Tirta Empul temple" },
        { time: "13:00", activity: "Lunch" },
        { time: "14:15", activity: "Tegallalang rice terraces" },
        { time: "15:45", activity: "Ubud center" },
        { time: "17:30", activity: "Back at hotel" }
      ]
    },
    {
      id: "east-bali-scenery",
      label: "Tour B",
      name: "East Bali Scenery",
      duration: "About 12 hours",
      difficulty: "Many stairs",
      price: "Price on request",
      image: "images/east-1-lempuyang.jpg",
      photos: [
        { src: "images/east-1-lempuyang.jpg", caption: "Lempuyang Temple (Gates of Heaven)" },
        { src: "images/east-2-tirta-gangga.jpg", caption: "Tirta Gangga royal water garden" },
        { src: "images/east-3-tukad-cepung.jpg", caption: "Tukad Cepung cave waterfall" },
        { src: "images/east-4-waterfall.jpg", caption: "Tukad Cepung waterfall canyon" }
      ],
      placeholderColor: "#1b3f33",
      itinerary: [
        { time: "06:00", activity: "Hotel pickup" },
        { time: "08:30", activity: "Lempuyang Temple" },
        { time: "11:00", activity: "Tirta Gangga" },
        { time: "12:30", activity: "Lunch" },
        { time: "14:30", activity: "Tukad Cepung waterfall" },
        { time: "18:00", activity: "Back at hotel" }
      ]
    },
    {
      id: "mount-batur-sunrise",
      label: "Tour C",
      name: "Mount Batur Sunrise",
      duration: "About 10 hours",
      difficulty: "Moderate to challenging trek",
      price: "Price on request",
      image: "images/batur-1-sunrise.jpg",
      photos: [
        { src: "images/batur-1-sunrise.jpg", caption: "Sunrise viewpoint above the clouds" },
        { src: "images/batur-2-jeep.jpg", caption: "Morning sunrise viewpoint" },
        { src: "images/batur-3-summit.jpg", caption: "Summit ridge overlooking Lake Batur" },
        { src: "images/batur-4-clouds.jpg", caption: "Sea of clouds at dawn" },
        { src: "images/batur-5-hotspring.jpg", caption: "Natural hot spring after the trek" },
        { src: "images/batur-6-lake-pool.jpg", caption: "Hot spring pool overlooking Lake Batur" }
      ],
      placeholderColor: "#2b4d3e",
      itinerary: [
        { time: "02:00", activity: "Hotel pickup" },
        { time: "04:00", activity: "Start trek with a local trekking guide" },
        { time: "06:00", activity: "Sunrise viewpoint" },
        { time: "08:30", activity: "Back at base" },
        { time: "09:00", activity: "Hot spring" },
        { time: "12:00", activity: "Back at hotel" }
      ]
    }
  ],

  // Custom Trip Destinations (grouped by area: Ubud, East Bali, North Bali, South Bali)
  customTripDestinations: [
    // Ubud
    {
      id: "dest-penglipuran",
      name: "Penglipuran Village",
      area: "Ubud",
      durationMinutes: 60,
      durationLabel: "About 1 hour",
      image: "images/ubud-1-penglipuran.jpg",
      placeholderColor: "#214b37"
    },
    {
      id: "dest-tirta-empul",
      name: "Tirta Empul Temple",
      area: "Ubud",
      durationMinutes: 75,
      durationLabel: "About 1 hr 15 min",
      image: "images/ubud-2-tirta-empul.jpg",
      placeholderColor: "#1f4735"
    },
    {
      id: "dest-tegallalang",
      name: "Tegallalang Rice Terraces",
      area: "Ubud",
      durationMinutes: 90,
      durationLabel: "About 1.5 hours",
      image: "images/ubud-4-tegallalang.jpg",
      placeholderColor: "#23533d"
    },
    {
      id: "dest-ubud-center",
      name: "Ubud Center & Art Market",
      area: "Ubud",
      durationMinutes: 90,
      durationLabel: "About 1.5 hours",
      image: "images/ubud-6-ubud-market.jpg",
      placeholderColor: "#2b4d3e"
    },

    // East Bali
    {
      id: "dest-lempuyang",
      name: "Lempuyang Temple",
      area: "East Bali",
      durationMinutes: 120,
      durationLabel: "About 2 hours",
      image: "images/east-1-lempuyang.jpg",
      placeholderColor: "#1b3f33"
    },
    {
      id: "dest-tirta-gangga",
      name: "Tirta Gangga Water Garden",
      area: "East Bali",
      durationMinutes: 75,
      durationLabel: "About 1 hr 15 min",
      image: "images/east-2-tirta-gangga.jpg",
      placeholderColor: "#214b37"
    },
    {
      id: "dest-tukad-cepung",
      name: "Tukad Cepung Waterfall",
      area: "East Bali",
      durationMinutes: 90,
      durationLabel: "About 1.5 hours",
      image: "images/east-3-tukad-cepung.jpg",
      placeholderColor: "#193a2c"
    },

    // North Bali
    {
      id: "dest-batur-viewpoint",
      name: "Kintamani & Mount Batur Viewpoint",
      area: "North Bali",
      durationMinutes: 90,
      durationLabel: "About 1.5 hours",
      image: "images/batur-1-sunrise.jpg",
      placeholderColor: "#2b4d3e"
    },
    {
      id: "dest-batur-hotspring",
      name: "Batur Natural Hot Spring",
      area: "North Bali",
      durationMinutes: 120,
      durationLabel: "About 2 hours",
      image: "images/batur-5-hotspring.jpg",
      placeholderColor: "#1f4735"
    },
    {
      id: "dest-ulun-danu",
      name: "Ulun Danu Beratan Temple",
      area: "North Bali",
      durationMinutes: 75,
      durationLabel: "About 1 hr 15 min",
      image: "images/ulun-danu.jpg",
      placeholderColor: "#163a2a"
    },

    // South Bali
    {
      id: "dest-uluwatu",
      name: "Uluwatu Cliff Temple",
      area: "South Bali",
      durationMinutes: 90,
      durationLabel: "About 1.5 hours",
      image: "images/south-uluwatu.jpg",
      placeholderColor: "#1e4434"
    },
    {
      id: "dest-kecak-uluwatu",
      name: "Kecak Dance Uluwatu",
      area: "South Bali",
      durationMinutes: 75,
      durationLabel: "About 1 hr 15 min",
      image: "images/south-kecak-uluwatu.jpg",
      placeholderColor: "#243b2f"
    },
    {
      id: "dest-padang-beach",
      name: "Padang Padang & Melasti Coast",
      area: "South Bali",
      durationMinutes: 90,
      durationLabel: "About 1.5 hours",
      image: "images/south-coast.jpg",
      placeholderColor: "#26523f"
    },
    {
      id: "dest-tanah-lot",
      name: "Tanah Lot Sea Temple",
      area: "South Bali",
      durationMinutes: 75,
      durationLabel: "About 1 hr 15 min",
      image: "images/south-tanah-lot.jpg",
      placeholderColor: "#1a3c2d"
    }
  ],

  // Our Vehicles (update models, capacities, and photo paths in images/)
  vehicles: [
    {
      name: "Compact MPV",
      capacity: "Up to 4–5 passengers with light luggage",
      notes: "Comfortable choice for couples and small families on day tours.",
      image: "images/vehicle-mpv.jpg",
      placeholderColor: "#214b37"
    },
    {
      name: "Family Van",
      capacity: "Up to 6–7 passengers with luggage",
      notes: "Spacious seating suited for longer East Bali and airport transfers.",
      image: "images/vehicle-van.jpg",
      placeholderColor: "#1b3f33"
    },
    {
      name: "Group Minibus",
      capacity: "Up to 12 passengers",
      notes: "Practical option for larger families or private group trips.",
      image: "images/vehicle-minibus.jpg",
      placeholderColor: "#2b4d3e"
    }
  ],

  // Gallery photos
  gallery: [
    {
      src: "images/hero-bali.jpg",
      caption: "Bali terraced valley at sunrise",
      placeholderColor: "#163a2a"
    },
    {
      src: "images/ubud-culture.jpg",
      caption: "Tegallalang rice terraces, Ubud",
      placeholderColor: "#214b37"
    },
    {
      src: "images/east-bali.jpg",
      caption: "East Bali temple gate and Mount Agung",
      placeholderColor: "#1b3f33"
    },
    {
      src: "images/mount-batur.jpg",
      caption: "Morning view above Mount Batur clouds",
      placeholderColor: "#2b4d3e"
    }
  ],

  // Reviews — keep empty until you have real, verified guest reviews.
  // Example entry format:
  // { author: "Guest Name", trip: "Ubud Culture Day", text: "Real review text here." }
  reviews: [],

  // FAQ items
  faqs: [
    {
      question: "How do we book a tour or service?",
      answer:
        "Choose a tour or fill out the booking form in the Contact section with your preferred date, number of guests, and pickup area. When online booking is active, submitting the form opens WhatsApp with your details ready to send to our team for confirmation."
    },
    {
      question: "How does payment work?",
      answer:
        "We confirm your final price and payment method directly with you before the trip date, based on your selected route, vehicle, and group size. Please note that the Bali foreign tourist levy (IDR 150,000 per person) is separate and not included in the tour price."
    },
    {
      question: "What is your cancellation policy?",
      answer:
        "Plans can change while traveling. Please message our team as early as possible if you need to reschedule or cancel so we can review options for your booking and confirm any applicable terms before your trip."
    },
    {
      question: "How does hotel and airport pickup work?",
      answer:
        "Our driver picks you up directly at your hotel, villa, or airport arrival area at the agreed time. We share driver details before pickup day, and actual travel times may vary depending on local Bali traffic."
    }
  ],

  // Footer note
  footerLocation: "Bali, Indonesia"
};
