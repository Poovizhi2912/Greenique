import repotHero from "../assets/images/indoorPlants/potted-wooden-plant.jpeg";
import herbHero from "../assets/images/indoorPlants/windowsill-vase-plant.jpeg";
import scheduleHero from "../assets/images/indoorPlants/monstera-minimalist.jpg";
import sageRibbedPot from "../assets/images/accessories/ribbed-beige-ceramic-pot.png";
import wateringCanImg from "../assets/images/indoorPlants/minimalist-oak-plant-stand.jpg";

export interface BlogToolProduct {
  cartId: string;
  name: string;
  subtitle: string;
  sku: string;
  priceUsd: number;
  image: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  readTimeMin: number;
  author: string;
  authorRole: string;
  published: string;
  featured?: boolean;
  heroImage: string;
  intro: string;
  sections: BlogSection[];
  proTip?: string;
  relatedToolIds?: string[];
}

export const BLOG_TOOLS: Record<string, BlogToolProduct> = {
  "sage-ribbed-pot": {
    cartId: "sage-ribbed-pot",
    name: "Sage Ribbed Pot",
    subtitle: "Accessories · Ceramic planter",
    sku: "GS-POT-11",
    priceUsd: 24,
    image: sageRibbedPot,
  },
  "gooseneck-watering-can": {
    cartId: "gooseneck-watering-can",
    name: "Watering Can",
    subtitle: "Gardening · Gooseneck spout",
    sku: "GS-GAR-03",
    priceUsd: 34,
    image: wateringCanImg,
  },
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "repotting-guide",
    slug: "repotting-guide",
    title: "How to Repot Indoor Plants Without Root Shock",
    excerpt:
      "Refresh tired indoor plants with breathable pots, roomier mix, and a calm hand-off from old soil to new.",
    readTimeMin: 5,
    author: "Maya Lin",
    authorRole: "Botanical Editor",
    published: "December 2026",
    featured: true,
    heroImage: repotHero,
    intro:
      "When roots start circling a pot or water runs straight through, it is time to repot. Done gently, the move fuels spring growth without the wilted drama of root shock.",
    sections: [
      {
        heading: "1. Spot the signs your plant needs room",
        paragraphs: [
          "Lift the nursery pot—if roots poke through drainage holes or crest above the soil line, your plant is asking for space.",
          "Slow spring growth, soil that never stays moist, and cracked dry pots are other quiet SOS signals.",
        ],
      },
      {
        heading: "2. Pick a pot just 2 inches wider",
        paragraphs: [
          "Upsize gradually so roots can explore without sitting in soggy, unused soil.",
          "Prioritize drainage holes, a breathable material like ceramic or terracotta, and a matching saucer for indoor shelves.",
        ],
      },
      {
        heading: "3. Loosen circling roots & backfill gently",
        paragraphs: [
          "Tease tight roots with your fingers, trimming only mushy bits with sterilized snips.",
          "Set the plant at the same depth as before, fill with fresh mix, and water lightly to settle—skip heavy feeding for two weeks.",
        ],
      },
    ],
    proTip:
      "Water thoroughly 24 hours before repotting. Hydrated roots flex instead of snapping, cutting transplant stress dramatically.",
    relatedToolIds: ["sage-ribbed-pot", "gooseneck-watering-can"],
  },
  {
    id: "windowsill-herbs",
    slug: "windowsill-herbs",
    title: "Starting a Windowsill Herb Garden from Heirloom Seeds",
    excerpt:
      "Turn a sunny sill into a pinch-fresh kitchen garden with basil, mint, and rosemary starts.",
    readTimeMin: 6,
    author: "Arjun Mehta",
    authorRole: "Seed Curator",
    published: "November 2026",
    heroImage: herbHero,
    intro:
      "Heirloom herbs bring deeper aroma and steadier germination when you give them bright light and warm, airy soil.",
    sections: [
      {
        heading: "1. Sow shallow in seed-starting mix",
        paragraphs: [
          "Press seeds onto moist mix and barely cover—light helps basil and rosemary sprout faster.",
        ],
      },
      {
        heading: "2. Rotate pots daily for even growth",
        paragraphs: [
          "A quarter turn each morning keeps stems upright instead of leaning toward the glass.",
        ],
      },
    ],
    relatedToolIds: ["gooseneck-watering-can"],
  },
  {
    id: "monstera-fiddle-schedule",
    slug: "monstera-fiddle-schedule",
    title: "Monstera & Fiddle Leaf Care Schedules",
    excerpt:
      "Pair watering rhythm and humidity boosts so statement leaves stay split and glossy.",
    readTimeMin: 4,
    author: "Maya Lin",
    authorRole: "Botanical Editor",
    published: "October 2026",
    heroImage: scheduleHero,
    intro:
      "Big-leaf tropicals hate guesswork. A simple weekly rhythm beats reactive watering every time.",
    sections: [
      {
        heading: "1. Check soil depth, not the calendar",
        paragraphs: [
          "Probe the top 2–3 cm. Water Monstera when dry; Fiddle Leaf when the top inch is crisp.",
        ],
      },
      {
        heading: "2. Humidity pulses twice a week",
        paragraphs: [
          "Mist in the morning or run a pebble tray—pair with grow lights in dim flats.",
        ],
      },
    ],
    relatedToolIds: ["sage-ribbed-pot"],
  },
];

export function getBlogPost(id: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.id === id);
}