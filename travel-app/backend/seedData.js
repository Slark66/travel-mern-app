const Tour = require("./models/Tour");

const tours = [
  {
    title: "Paris City of Love",
    city: "Paris",
    country: "France",
    address: "Eiffel Tower, Champ de Mars, Paris",
    distance: 550,
    photo: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800",
    desc: "Experience the romance of Paris with visits to the Eiffel Tower, Louvre Museum, and charming Montmartre. Enjoy world-class cuisine and art in the City of Light.",
    price: 1299,
    maxGroupSize: 15,
    featured: true,
    avgRating: 4.8,
  },
  {
    title: "Great Wall of China Trek",
    city: "Beijing",
    country: "China",
    address: "Mutianyu Section, Great Wall, Beijing",
    distance: 1200,
    photo: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800",
    desc: "Walk along one of the world's greatest wonders. This guided trek takes you through the most scenic sections of the Great Wall with breathtaking mountain views.",
    price: 1599,
    maxGroupSize: 20,
    featured: true,
    avgRating: 4.9,
  },
  {
    title: "Japan Cherry Blossom Tour",
    city: "Kyoto",
    country: "Japan",
    address: "Maruyama Park, Kyoto, Japan",
    distance: 2800,
    photo: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
    desc: "Witness Japan's magical cherry blossom season. Visit ancient temples, traditional tea houses, and iconic shrines surrounded by stunning pink blooms.",
    price: 2199,
    maxGroupSize: 12,
    featured: true,
    avgRating: 4.7,
  },
  {
    title: "Santorini Sunset Escape",
    city: "Santorini",
    country: "Greece",
    address: "Oia Village, Santorini, Greece",
    distance: 430,
    photo: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800",
    desc: "Discover the white-washed villages, volcanic beaches, and legendary sunsets of Santorini. Cruise the caldera and taste world-famous local wines.",
    price: 1899,
    maxGroupSize: 10,
    featured: true,
    avgRating: 4.9,
  },
  {
    title: "Machu Picchu Adventure",
    city: "Cusco",
    country: "Peru",
    address: "Machu Picchu, Aguas Calientes, Peru",
    distance: 3500,
    photo: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800",
    desc: "Trek to the legendary lost city of the Incas through the Sacred Valley. This unforgettable adventure combines history, culture, and breathtaking Andean landscapes.",
    price: 2499,
    maxGroupSize: 8,
    featured: false,
    avgRating: 4.8,
  },
  {
    title: "Safari in Serengeti",
    city: "Serengeti",
    country: "Tanzania",
    address: "Serengeti National Park, Tanzania",
    distance: 4200,
    photo: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800",
    desc: "Witness the Great Migration and encounter Africa's Big Five on this luxury safari. Stay in premium tented camps under a canopy of stars in the Serengeti.",
    price: 3299,
    maxGroupSize: 6,
    featured: false,
    avgRating: 5.0,
  },
  {
    title: "Maldives Paradise Retreat",
    city: "Malé",
    country: "Maldives",
    address: "North Malé Atoll, Maldives",
    distance: 1900,
    photo: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    desc: "Escape to an overwater villa surrounded by crystal-clear turquoise lagoons. Snorkel with manta rays, dive into vibrant coral reefs, and unwind in paradise.",
    price: 3999,
    maxGroupSize: 4,
    featured: false,
    avgRating: 4.9,
  },
  {
    title: "New York City Explorer",
    city: "New York",
    country: "USA",
    address: "Times Square, Manhattan, New York",
    distance: 200,
    photo: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800",
    desc: "Explore the city that never sleeps. Visit Times Square, Central Park, the Statue of Liberty, world-class museums, and Broadway shows in the greatest city on Earth.",
    price: 1499,
    maxGroupSize: 25,
    featured: false,
    avgRating: 4.6,
  },
];

const seedData = async () => {
  try {
    const count = await Tour.countDocuments();
    if (count === 0) {
      await Tour.insertMany(tours);
      console.log("✅ Tours seeded successfully");
    }
  } catch (err) {
    console.error("Seed error:", err.message);
  }
};

module.exports = seedData;
