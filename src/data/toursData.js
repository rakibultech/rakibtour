// Single source of truth for tour pricing: `priceBDT` is a plain number (BDT).
// Use `formatBDT()` from `src/utils/priceHelpers.js` wherever a price needs to
// be displayed, so every page always shows the exact same figure.
export const toursData = [
  {
    id: "maldives",
    name: "Maldives Paradise",
    country: "Maldives",
    priceBDT: 132000,
    rating: 4.9,
    days: "5 Days / 4 Nights",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600",
    description:
      "Experience crystal clear waters, overwater bungalows, and pristine beaches in the Maldives.",
    highlights: [
      "Overwater Villa Stay",
      "Sunset Cruise",
      "Snorkeling Trip",
      "Candlelight Dinner",
    ],
  },
  {
    id: "thailand",
    name: "Amazing Thailand",
    country: "Thailand",
    priceBDT: 69000,
    rating: 4.8,
    days: "6 Days / 5 Nights",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600",
    description:
      "Explore Bangkok, Pattaya, and Phuket with this amazing Thailand tour package.",
    highlights: [
      "Grand Palace Visit",
      "Phi Phi Islands",
      "Floating Market",
      "Thai Massage",
    ],
  },
  {
    id: "coxsbazar",
    name: "Cox's Bazar Sea Beach",
    country: "Bangladesh",
    priceBDT: 12999,
    rating: 4.7,
    days: "3 Days / 2 Nights",
    image: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=600",
    description:
      "Visit the world's longest natural sea beach in Cox's Bazar, Bangladesh.",
    highlights: [
      "Himchori",
      "Saint Martin Island",
      "Sunset at Beach",
      "Fresh Seafood",
    ],
  },
  {
    id: "dubai",
    name: "Dubai Luxury Tour",
    country: "UAE",
    priceBDT: 80000,
    rating: 4.9,
    days: "5 Days / 4 Nights",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600",
    description:
      "Experience luxury in Dubai with Burj Khalifa, desert safari, and shopping malls.",
    highlights: ["Burj Khalifa", "Desert Safari", "Dubai Mall", "Dhow Cruise"],
  },
  {
    id: "turkey",
    name: "Turkish Delight",
    country: "Turkey",
    priceBDT: 214000,
    rating: 5.0,
    days: "8 Days / 7 Nights",
    image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=600",
    description:
      "Discover Istanbul, Cappadocia, and Pamukkale on this incredible Turkey journey.",
    highlights: [
      "Hot Air Balloon",
      "Hagia Sophia",
      "Bosphorus Cruise",
      "Turkish Bath",
    ],
  },
  {
    id: "umrah",
    name: "Umrah Package",
    country: "Saudi Arabia",
    priceBDT: 114099,
    rating: 4.9,
    days: "10 Days / 9 Nights",
    image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=600",
    description:
      "Special Umrah package with visa, hotel, and transportation included.",
    highlights: [
      "Makkah Hotel",
      "Madinah Visit",
      "Ziyarat Tours",
      "Rawdah Visit",
    ],
  },
  {
    id: "egypt",
    name: "Egypt Ancient Wonders",
    country: "Egypt",
    priceBDT: 114000,
    rating: 4.8,
    days: "7 Days / 6 Nights",
    image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=600",
    description:
      "Walk like an Egyptian and see the Pyramids, Sphinx, and Nile River.",
    highlights: [
      "Pyramids of Giza",
      "Nile Cruise",
      "Egyptian Museum",
      "Luxor Temple",
    ],
  },
  {
    id: "india",
    name: "Incredible India",
    country: "India",
    priceBDT: 40000,
    rating: 4.7,
    days: "6 Days / 5 Nights",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600",
    description:
      "Visit the Taj Mahal, Jaipur, and Delhi on this cultural India tour.",
    highlights: ["Taj Mahal", "Amber Fort", "Qutub Minar", "Spice Markets"],
  },
  {
    id: "pakistan",
    name: "Pakistan Northern Explorer",
    country: "Pakistan",
    priceBDT: 70000,
    rating: 4.8,
    days: "7 Days / 6 Nights",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
    description:
      "Explore Hunza Valley, Naran, and the beautiful mountains of Northern Pakistan.",
    highlights: ["Hunza Valley", "Attabad Lake", "Fairy Meadows", "Local Food"],
  },
  {
    id: "china",
    name: "China Grand Tour",
    country: "China",
    priceBDT: 150000,
    rating: 4.9,
    days: "9 Days / 8 Nights",
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=600",
    description:
      "Visit the Great Wall, Forbidden City, and Terracotta Warriors in China.",
    highlights: [
      "Great Wall",
      "Forbidden City",
      "Terracotta Warriors",
      "Shanghai Skyline",
    ],
  },
];
