// ✏️ EDIT THIS FILE to customize the whole website. No other code changes needed.
// To use a real photo, add  image: "/photos/your-photo.jpg"  (put files in /public/photos).

export const site = {
  name: "Saffron & Salt",
  tagline: "Wood-fired plates, shared tables.",
  hero: {
    title: "Dinner that takes its time.",
    text: "Seasonal small plates cooked over open fire, with natural wine and a table waiting for you.",
    primary: "Reserve a table",
    secondary: "See the menu",
    image: "/photos/hero.jpeg",
  },
  tonight: {
    title: "Tonight's special",
    name: "Charred leeks, romesco, hazelnut",
    price: 14,
  },
  about: {
    title: "A small kitchen with a big fire.",
    paragraphs: [
      "We opened in 2019 with one wood oven and a short menu. Everything is cooked to order from ingredients bought from farms within 80 miles.",
      "Come with friends, order a few plates, and pass them around. That's the whole idea.",
    ],
    facts: [["2019", "Opened"], ["80 mi", "Farm radius"], ["32", "Seats"]],
  },
  menu: [
    { category: "Starters", items: [
      { name: "Charred leeks", desc: "Romesco, toasted hazelnut, lemon", price: 14, tags: ["V"] },
      { name: "Burrata & blistered tomato", desc: "Basil oil, grilled sourdough", price: 16, tags: ["V"] },
      { name: "Lamb skewers", desc: "Saffron yogurt, pickled onion", price: 18, tags: [] },
      { name: "Smoked aubergine", desc: "Tahini, pomegranate, flatbread", price: 13, tags: ["VG"] },
    ]},
    { category: "Mains", items: [
      { name: "Wood-fired sea bass", desc: "Fennel, citrus salt, salsa verde", price: 29, tags: [] },
      { name: "Slow-cooked short rib", desc: "Creamy polenta, red wine jus", price: 32, tags: [] },
      { name: "Wild mushroom risotto", desc: "Parmesan, thyme, crispy shallots", price: 24, tags: ["V"] },
      { name: "Roast half chicken", desc: "Garlic, preserved lemon, charred greens", price: 27, tags: [] },
    ]},
    { category: "Desserts", items: [
      { name: "Burnt honey tart", desc: "Crème fraîche, sea salt", price: 10, tags: ["V"] },
      { name: "Dark chocolate pot", desc: "Olive oil, flaky salt", price: 9, tags: ["V"] },
      { name: "Poached pear", desc: "Vanilla cream, almond crumb", price: 9, tags: ["VG"] },
    ]},
    { category: "Drinks", items: [
      { name: "House natural wine", desc: "Glass, ask for today's pour", price: 9, tags: [] },
      { name: "Blood orange spritz", desc: "Prosecco, bitter orange, soda", price: 11, tags: [] },
      { name: "Fresh mint lemonade", desc: "Not too sweet", price: 5, tags: ["VG"] },
    ]},
  ],
  legend: "V = vegetarian · VG = vegan. Tell us about any allergies when you order.",
  gallery: [
    { caption: "From the wood oven", image: "/photos/dish1.jpeg" },
    { caption: "Our corner tables", image: "/photos/dish2.jpeg" },
    { caption: "Fresh from the market", image: "/photos/dish3.jpeg" },
    { caption: "Friday night dessert", image: "/photos/dish4.jpeg" },
  ],

  hours: [
    ["Tuesday – Thursday", "5:00 pm – 10:00 pm"],
    ["Friday – Saturday", "5:00 pm – 11:30 pm"],
    ["Sunday", "12:00 pm – 9:00 pm"],
    ["Monday", "Closed"],
  ],
  contact: {
    address: "48 Market Lane, Your City",
    phone: "+1 (555) 014-2290",
    email: "hello@saffronandsalt.example",
  },
  // Where the reservation form should send data. Leave empty to only show the confirmation message.
  // Example with Formspree: "https://formspree.io/f/yourFormId"
  reservationEndpoint: "",
}
