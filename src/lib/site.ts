export const site = {
  name: "Dorota Klimowicz",
  role: "Integrative Life & Spiritual Guide",
  practice: "Living from Wholeness",
  tagline: "The Art of Human Connection",
  email: "dorota@livingfromwholeness.ca",
  url: "https://livingfromwholeness.ca",
  // While true, the site asks search engines not to list it and shows a small "private preview" note.
  preview: false,
};

export const nav = [
  { href: "/", label: "Home", note: "The open doorway" },
  { href: "/about", label: "About Dorota", note: "My Life, My Offering", image: "dorota-seated-garden-close.jpg" },
  { href: "/the-practice", label: "The Practice", note: "Living from Wholeness", image: "forest-light.jpg" },
  { href: "/working-together", label: "Working Together", note: "The Art of Accompaniment", image: "dancing-by-pool.jpg" },
  { href: "/leadership", label: "Leadership", note: "Leadership from Wholeness", image: "golden-motion.jpg" },
  { href: "/a-moment-with-dorota", label: "A Moment with Dorota", note: "The creative sanctuary", image: "ivory-rose.jpg" },
  { href: "/the-art-of-living", label: "The Art of Living", note: "Intimate Retreats in Muskoka", image: "leaf-detail.jpg" },
  { href: "/a-constellation-of-gifts", label: "A Constellation of Gifts", note: "An extended global family", image: "living-spiral.jpg" },
  { href: "/connect", label: "Connect", note: "An Invitation to Meet", image: "shoreline.jpg" },
];

// Prices in Canadian dollars.
export const sessions = [
  {
    name: "The First Encounter",
    length: "60 minutes",
    price: "$180",
    text: "A welcoming space to meet, explore what is alive in your life and discover whether this way of working together feels right for you.",
  },
  {
    name: "Individual Guidance",
    length: "60 minutes",
    price: "$200",
    text: "Personal and spiritual companionship for life transitions, meaningful connection, discernment and creative possibility. Each encounter unfolds in response to what you bring.",
  },
  {
    name: "A Deeper Encounter",
    length: "90 minutes",
    price: "$260",
    text: "An extended space for reflection, contemplative practices, creative exploration and practical life guidance, according to your interests and consent.",
  },
];

export const series = [
  { name: "Three encounters", price: "$600", text: "One brief check-in by text or voice note between each pair of sessions." },
  { name: "Six encounters", price: "$1,200", text: "Two brief check-ins between each pair of sessions, plus one additional 30-minute conversation to reflect on what has changed." },
  { name: "Twelve encounters", price: "$2,400", text: "Two brief check-ins between each pair of sessions, one additional 30-minute conversation and a personal audio reflection to keep." },
];

export const immersionRates = [
  ["1 week", "$1,500", "$2,500"],
  ["4 weeks", "$5,000", "$9,000"],
  ["12 weeks", "$14,000", "$25,000"],
  ["24 weeks", "$27,000", "$48,000"],
];

export const retreatPrices = {
  columns: ["3 days / 2 nights", "4 days / 3 nights"],
  rows: [
    { size: "Private retreat — one guest", prices: ["$2,200", "$3,000"] },
    { size: "Two guests", prices: ["$1,700 per person", "$2,300 per person"] },
    { size: "Three guests", prices: ["$1,450 per person", "$1,950 per person"] },
    { size: "Four guests", prices: ["$1,250 per person", "$1,700 per person"] },
  ],
};
