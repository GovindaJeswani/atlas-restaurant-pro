import { RestaurantInfo, MenuCategory, Testimonial, GalleryImage } from "@/types";

export const restaurantInfo: RestaurantInfo = {
  name: "La Maison",
  tagline: "Where Every Meal Tells a Story",
  description:
    "A culinary journey through the finest flavors of French and Mediterranean cuisine, crafted with passion and served with elegance since 1998.",
  address: "42 Rue de la Paix, Downtown District, New York, NY 10001",
  phone: "+1 (555) 123-4567",
  email: "hello@lamaison.com",
  whatsapp: "+15551234567",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878428698!3d40.74076794379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzI2LjgiTiA3NMKwMDAnMDguMyJX!5e0!3m2!1sen!2sus!4v1234567890",
  socialLinks: [
    { platform: "Instagram", url: "https://instagram.com/lamaison", icon: "instagram" },
    { platform: "Facebook", url: "https://facebook.com/lamaison", icon: "facebook" },
    { platform: "Twitter", url: "https://twitter.com/lamaison", icon: "twitter" },
    { platform: "TripAdvisor", url: "https://tripadvisor.com/lamaison", icon: "star" },
  ],
  hours: [
    { day: "Monday", open: "11:00 AM", close: "10:00 PM" },
    { day: "Tuesday", open: "11:00 AM", close: "10:00 PM" },
    { day: "Wednesday", open: "11:00 AM", close: "10:00 PM" },
    { day: "Thursday", open: "11:00 AM", close: "11:00 PM" },
    { day: "Friday", open: "11:00 AM", close: "11:30 PM" },
    { day: "Saturday", open: "10:00 AM", close: "11:30 PM" },
    { day: "Sunday", open: "10:00 AM", close: "9:00 PM" },
  ],
};

export const menuCategories: MenuCategory[] = [
  {
    id: "starters",
    name: "Starters",
    description: "Begin your culinary journey",
    items: [
      {
        id: "s1",
        name: "French Onion Soup",
        description: "Classic caramelized onion broth with gruyère crouton",
        price: 14,
        category: "starters",
        isPopular: true,
      },
      {
        id: "s2",
        name: "Tuna Tartare",
        description: "Fresh yellowfin tuna, avocado, sesame, citrus ponzu",
        price: 18,
        category: "starters",
      },
      {
        id: "s3",
        name: "Burrata Caprese",
        description: "Creamy burrata, heirloom tomatoes, basil, aged balsamic",
        price: 16,
        category: "starters",
        isVegetarian: true,
      },
      {
        id: "s4",
        name: "Escargots de Bourgogne",
        description: "Burgundy snails, garlic herb butter, toasted brioche",
        price: 17,
        category: "starters",
      },
    ],
  },
  {
    id: "mains",
    name: "Main Course",
    description: "Signature dishes crafted with care",
    items: [
      {
        id: "m1",
        name: "Pan-Seared Duck Breast",
        description: "Cherry gastrique, roasted root vegetables, potato gratin",
        price: 38,
        category: "mains",
        isPopular: true,
      },
      {
        id: "m2",
        name: "Grilled Branzino",
        description: "Mediterranean sea bass, lemon caper sauce, asparagus",
        price: 34,
        category: "mains",
      },
      {
        id: "m3",
        name: "Filet Mignon",
        description: "8oz prime beef tenderloin, truffle jus, pommes purée",
        price: 48,
        category: "mains",
        isPopular: true,
      },
      {
        id: "m4",
        name: "Wild Mushroom Risotto",
        description: "Arborio rice, porcini, truffle oil, aged parmesan",
        price: 28,
        category: "mains",
        isVegetarian: true,
      },
      {
        id: "m5",
        name: "Rack of Lamb",
        description: "Herb-crusted New Zealand lamb, ratatouille, rosemary jus",
        price: 44,
        category: "mains",
        isSpicy: true,
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    description: "Sweet endings to remember",
    items: [
      {
        id: "d1",
        name: "Crème Brûlée",
        description: "Tahitian vanilla bean custard, caramelized sugar",
        price: 12,
        category: "desserts",
        isPopular: true,
      },
      {
        id: "d2",
        name: "Chocolate Fondant",
        description: "Warm dark chocolate cake, vanilla ice cream, raspberry coulis",
        price: 14,
        category: "desserts",
      },
      {
        id: "d3",
        name: "Tarte Tatin",
        description: "Caramelized apple tart, crème fraîche, calvados",
        price: 13,
        category: "desserts",
        isVegetarian: true,
      },
    ],
  },
  {
    id: "drinks",
    name: "Beverages",
    description: "Curated selection of fine drinks",
    items: [
      {
        id: "dr1",
        name: "Signature Cocktails",
        description: "Ask your server about our rotating seasonal cocktails",
        price: 16,
        category: "drinks",
      },
      {
        id: "dr2",
        name: "Wine by the Glass",
        description: "Selection of premium French and Italian wines",
        price: 14,
        category: "drinks",
      },
      {
        id: "dr3",
        name: "Craft Mocktails",
        description: "Artisanal non-alcoholic creations with fresh ingredients",
        price: 10,
        category: "drinks",
      },
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sarah Mitchell",
    role: "Food Critic, NY Times",
    content:
      "La Maison delivers an unforgettable dining experience. The attention to detail in every dish is remarkable, and the ambiance transports you straight to Paris.",
    rating: 5,
    date: "2024-11-15",
  },
  {
    id: "t2",
    name: "James Rodriguez",
    role: "Regular Guest",
    content:
      "We've celebrated every anniversary here for the past 5 years. The staff remembers our names, and the food never disappoints. It truly feels like a second home.",
    rating: 5,
    date: "2024-10-22",
  },
  {
    id: "t3",
    name: "Emily Chen",
    role: "Food Blogger",
    content:
      "The duck breast is perfection on a plate. Paired with their wine selection, it's an experience that rivals anything I've had in France. A must-visit.",
    rating: 5,
    date: "2024-12-03",
  },
  {
    id: "t4",
    name: "Michael Thompson",
    role: "Business Executive",
    content:
      "Perfect for client dinners. The private dining room, exceptional service, and world-class cuisine make every meeting feel special.",
    rating: 4,
    date: "2024-09-18",
  },
];

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: "/images/gallery-1.jpg", alt: "Elegant dining room with warm lighting", category: "interior" },
  { id: "g2", src: "/images/gallery-2.jpg", alt: "Signature duck breast dish", category: "food" },
  { id: "g3", src: "/images/gallery-3.jpg", alt: "Chef preparing fresh pasta", category: "kitchen" },
  { id: "g4", src: "/images/gallery-4.jpg", alt: "Outdoor terrace seating", category: "interior" },
  { id: "g5", src: "/images/gallery-5.jpg", alt: "Artfully plated dessert", category: "food" },
  { id: "g6", src: "/images/gallery-6.jpg", alt: "Bar area with craft cocktails", category: "interior" },
  { id: "g7", src: "/images/gallery-7.jpg", alt: "Fresh seafood platter", category: "food" },
  { id: "g8", src: "/images/gallery-8.jpg", alt: "Private dining setup", category: "interior" },
];
