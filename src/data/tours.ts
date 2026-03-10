export const tours = [
  {
    id: 1,
    title: "Essence of Sri Lanka",
    duration: "7 Days",
    price: "From $350",
    category: "Culture",
    image: "https://i.imgur.com/wV11nti.jpeg",
    description: "Experience the cultural triangle and the sacred city of Kandy in this immersive 7-day journey.",
    destinations: ["Sigiriya", "Dambulla", "Kandy", "Nuwara Eliya"],
    highlights: [
      "Climb the iconic Sigiriya Rock Fortress",
      "Explore the ancient Dambulla Cave Temple",
      "Visit the Temple of the Sacred Tooth Relic in Kandy",
      "Enjoy a scenic train ride through the tea country",
      "Experience a traditional cultural dance performance"
    ],
    itinerary: [
      { day: 1, title: "Arrival & Transfer to Sigiriya", description: "Arrive at Bandaranaike International Airport and transfer to Sigiriya. Relax and acclimatize." },
      { day: 2, title: "Sigiriya & Dambulla", description: "Morning climb of Sigiriya Rock Fortress. Afternoon visit to Dambulla Cave Temple." },
      { day: 3, title: "Transfer to Kandy", description: "Travel to Kandy, visiting a spice garden en route. Evening cultural show." },
      { day: 4, title: "Kandy City Tour", description: "Visit the Temple of the Tooth Relic, Peradeniya Botanical Gardens, and Kandy Lake." },
      { day: 5, title: "Train to Nuwara Eliya", description: "Take the famous scenic train ride to Nuwara Eliya. Visit a tea factory and plantation." },
      { day: 6, title: "Nuwara Eliya Exploration", description: "Explore the 'Little England' of Sri Lanka, including Gregory Lake and Victoria Park." },
      { day: 7, title: "Departure", description: "Transfer back to the airport for your departure flight." }
    ]
  },
  {
    id: 2,
    title: "Wildlife & Nature Safari",
    duration: "5 Days",
    price: "From $280",
    category: "Wildlife",
    image: "https://images.unsplash.com/photo-1578507065211-1c4e99a5fd24?auto=format&fit=crop&q=80",
    description: "Get up close with elephants, leopards, and exotic birds in Sri Lanka's best national parks.",
    destinations: ["Yala", "Udawalawe", "Minneriya"],
    highlights: [
      "Jeep safari in Yala National Park to spot leopards",
      "See large herds of elephants in Udawalawe",
      "Bird watching in Bundala National Park",
      "Visit the Elephant Transit Home",
      "Stay in eco-friendly jungle lodges"
    ],
    itinerary: [
      { day: 1, title: "Arrival & Transfer to Udawalawe", description: "Arrive and transfer to Udawalawe. Afternoon visit to the Elephant Transit Home." },
      { day: 2, title: "Udawalawe Safari", description: "Morning jeep safari in Udawalawe National Park. Transfer to Yala in the afternoon." },
      { day: 3, title: "Yala National Park", description: "Full day safari in Yala National Park, famous for its high leopard density." },
      { day: 4, title: "Bundala & South Coast", description: "Morning bird watching in Bundala. Afternoon relaxation on a south coast beach." },
      { day: 5, title: "Departure", description: "Transfer to the airport for departure." }
    ]
  },
  {
    id: 3,
    title: "Coastal Bliss",
    duration: "10 Days",
    price: "From $550",
    category: "Beach",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80",
    description: "Relax on the golden sands of the south coast and enjoy water sports and whale watching.",
    destinations: ["Galle", "Mirissa", "Bentota", "Hikkaduwa"],
    highlights: [
      "Whale and dolphin watching in Mirissa",
      "Explore the historic Galle Fort (UNESCO World Heritage)",
      "Snorkeling and diving in Hikkaduwa",
      "Water sports in Bentota",
      "Relax on pristine, palm-fringed beaches"
    ],
    itinerary: [
      { day: 1, title: "Arrival & Transfer to Bentota", description: "Arrive and transfer to the coastal town of Bentota. Relax by the beach." },
      { day: 2, title: "Bentota Water Sports", description: "Enjoy various water sports on the Madu River and Bentota beach." },
      { day: 3, title: "Transfer to Hikkaduwa", description: "Travel to Hikkaduwa. Afternoon snorkeling at the coral sanctuary." },
      { day: 4, title: "Hikkaduwa Leisure", description: "Free day to relax on the beach or explore the vibrant coastal town." },
      { day: 5, title: "Transfer to Galle", description: "Travel to Galle. Afternoon walking tour of the historic Galle Fort." },
      { day: 6, title: "Galle & Unawatuna", description: "Visit Unawatuna beach and the Japanese Peace Pagoda." },
      { day: 7, title: "Transfer to Mirissa", description: "Travel to Mirissa. Evening relax on the beautiful crescent beach." },
      { day: 8, title: "Whale Watching", description: "Early morning whale and dolphin watching tour. Afternoon leisure." },
      { day: 9, title: "Mirissa Leisure", description: "Free day to enjoy the beach, surf, or visit Secret Beach." },
      { day: 10, title: "Departure", description: "Transfer back to the airport for your departure." }
    ]
  },
  {
    id: 4,
    title: "Hill Country Heritage",
    duration: "6 Days",
    price: "From $320",
    category: "Nature",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80",
    description: "Journey through misty tea plantations, cascading waterfalls, and scenic train rides.",
    destinations: ["Kandy", "Nuwara Eliya", "Ella"],
    highlights: [
      "Scenic train ride from Kandy to Ella",
      "Hike to Little Adam's Peak",
      "Visit the Nine Arch Bridge",
      "Tour a working tea factory and plantation",
      "Explore the Horton Plains National Park"
    ],
    itinerary: [
      { day: 1, title: "Arrival & Transfer to Kandy", description: "Arrive and transfer to Kandy. Evening visit to the Temple of the Tooth." },
      { day: 2, title: "Kandy to Nuwara Eliya", description: "Drive to Nuwara Eliya, visiting Ramboda Falls and a tea factory en route." },
      { day: 3, title: "Horton Plains", description: "Early morning trek in Horton Plains National Park to see World's End." },
      { day: 4, title: "Train to Ella", description: "Take the incredibly scenic train journey from Nanu Oya to Ella." },
      { day: 5, title: "Ella Exploration", description: "Hike Little Adam's Peak and visit the iconic Nine Arch Bridge." },
      { day: 6, title: "Departure", description: "Transfer back to the airport for departure." }
    ]
  },
  {
    id: 5,
    title: "Ultimate Island Explorer",
    duration: "14 Days",
    price: "From $850",
    category: "Adventure",
    image: "https://images.unsplash.com/photo-1588614959060-4d144f28b2ea?auto=format&fit=crop&q=80",
    description: "The complete Sri Lankan experience covering culture, wildlife, beaches, and mountains.",
    destinations: ["Colombo", "Sigiriya", "Kandy", "Ella", "Yala", "Mirissa"],
    highlights: [
      "Comprehensive tour covering all major regions",
      "Cultural triangle exploration",
      "Hill country train ride and hikes",
      "Wildlife safaris in Yala",
      "Beach relaxation on the south coast"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Colombo", description: "Arrive and rest in the capital city. Evening city tour." },
      { day: 2, title: "Transfer to Sigiriya", description: "Drive to the cultural triangle. Visit Pinnawala Elephant Orphanage en route." },
      { day: 3, title: "Sigiriya & Polonnaruwa", description: "Climb Sigiriya Rock and explore the ancient ruins of Polonnaruwa." },
      { day: 4, title: "Dambulla & Kandy", description: "Visit Dambulla Cave Temple and transfer to Kandy. Evening cultural show." },
      { day: 5, title: "Kandy City Tour", description: "Visit the Temple of the Tooth and Peradeniya Botanical Gardens." },
      { day: 6, title: "Train to Nuwara Eliya", description: "Scenic train ride to the tea country. Visit a tea factory." },
      { day: 7, title: "Nuwara Eliya to Ella", description: "Drive to Ella. Hike Little Adam's Peak." },
      { day: 8, title: "Ella Exploration", description: "Visit the Nine Arch Bridge and Ravana Falls." },
      { day: 9, title: "Transfer to Yala", description: "Drive to Yala. Afternoon jeep safari in Yala National Park." },
      { day: 10, title: "Transfer to Mirissa", description: "Travel to the south coast. Relax on the beach." },
      { day: 11, title: "Whale Watching", description: "Morning whale watching tour. Afternoon leisure." },
      { day: 12, title: "Galle Fort", description: "Visit the historic Galle Fort and Unawatuna beach." },
      { day: 13, title: "Bentota", description: "Travel to Bentota for water sports and a river safari." },
      { day: 14, title: "Departure", description: "Transfer to the airport for your flight home." }
    ]
  },
  {
    id: 6,
    title: "Romantic Honeymoon",
    duration: "8 Days",
    price: "From $600",
    category: "Romance",
    image: "https://images.unsplash.com/photo-1625736300986-6e533819204e?auto=format&fit=crop&q=80",
    description: "Create unforgettable memories with luxury stays, private dinners, and scenic views.",
    destinations: ["Bentota", "Galle", "Nuwara Eliya"],
    highlights: [
      "Stay in luxury boutique hotels and resorts",
      "Private candlelit dinners on the beach",
      "Couples spa treatments",
      "Romantic walks in the tea plantations",
      "Sunset cruises"
    ],
    itinerary: [
      { day: 1, title: "Arrival & Transfer to Bentota", description: "Arrive and transfer to a luxury beach resort in Bentota. Welcome dinner." },
      { day: 2, title: "Bentota Leisure", description: "Relax by the pool or beach. Afternoon couples spa treatment." },
      { day: 3, title: "Transfer to Galle", description: "Travel to Galle. Stay in a boutique hotel within the historic fort." },
      { day: 4, title: "Galle Exploration", description: "Romantic walk along the fort walls. Evening sunset cruise." },
      { day: 5, title: "Transfer to Nuwara Eliya", description: "Drive up to the cool climes of Nuwara Eliya. Stay in a colonial-era hotel." },
      { day: 6, title: "Tea Country Romance", description: "Visit a tea estate, enjoy high tea, and stroll through the misty hills." },
      { day: 7, title: "Transfer to Colombo", description: "Travel back to Colombo. Farewell romantic dinner." },
      { day: 8, title: "Departure", description: "Transfer to the airport for your departure." }
    ]
  }
];
