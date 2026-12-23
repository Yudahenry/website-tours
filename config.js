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

  // Why Travel With Us (3 key advantages — keep factual, no unverified claims)
  whyUs: [
    {
      title: "Dedicated local team",
      description:
        "From route planning to hotel pickup, our coordinators and drivers work together to keep every trip clear and on schedule."
    },
    {
      title: "Flexible private itineraries",
      description:
        "We travel at your pace with clear hourly plans that can be adjusted around traffic, weather, and the stops you prefer."
    },
    {
      title: "Transparent communication",
      description:
        "We share practical details upfront—including the Bali foreign tourist levy and temple dress code—with no surprise terms."
    }
  ],

  // Our Team (update names, roles, languages, and photos anytime)
  team: [
    {
      name: "Made",
      role: "Founder & Operations Lead",
      languages: "English, Indonesian, Balinese",
      image: "images/team-1.jpg",
      placeholderColor: "#214b37"
    },
    {
      name: "Putu",
      role: "Tour Coordinator",
      languages: "English, Indonesian",
      image: "images/team-2.jpg",
      placeholderColor: "#1b3f33"
    },
    {
      name: "Komang",
      role: "Private Driver & Guest Support",
      languages: "English, Indonesian",
      image: "images/team-3.jpg",
      placeholderColor: "#2b4d3e"
    }
  ],

  // Services offered by the agency
  services: [
    {
      id: "private-day-tour",
      title: "Private Day Tour",
      description:
        "Curated full-day itineraries across Ubud, East Bali, and Mount Batur designed exclusively for your group."
    },
    {
      id: "multi-day-package",
      title: "Multi-Day Package",
      description:
        "Connected day-by-day Bali routes covering temples, highlands, waterfalls, and coastal areas at a relaxed pace."
    },
    {
      id: "airport-transfer",
      title: "Airport Transfer",
      description:
        "Direct pickup and drop-off between Ngurah Rai International Airport and your hotel or villa in Bali."
    },
    {
      id: "car-with-driver",
      title: "Car with Driver",
      description:
        "Private air-conditioned vehicle with an experienced local driver for flexible hourly or full-day travel."
    },
    {
      id: "custom-trip",
      title: "Custom Trip",
      description:
        "Tell us the places you want to visit and our team will help arrange a practical, time-balanced itinerary."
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
      image: "images/ubud-culture.jpg",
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
      image: "images/east-bali.jpg",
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
      image: "images/mount-batur.jpg",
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
