/**
 * Made Bali Tours — Site Configuration
 *
 * Edit this file to update the business name, WhatsApp number,
 * tour details, prices, and photo file paths.
 */

const SITE_CONFIG = {
  // Business name displayed in header, hero, and footer
  businessName: "Made Bali Tours",

  // WhatsApp number in international format starting with 62 (digits only, no + or spaces).
  // Example: "6281234567890"
  // Leave empty ("") to show: "Online booking is not active yet"
  whatsappNumber: "",

  // Hero text & optional background photo inside the images/ folder
  heroTitle: "Private day tours in Bali, at your pace",
  heroSubtitle:
    "Explore Ubud, East Bali, and Mount Batur with simple hourly itineraries designed for unhurried private travel.",
  heroImage: "images/hero-bali.jpg",

  // Footer note
  footerLocation: "Bali, Indonesia",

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
  ]
};
