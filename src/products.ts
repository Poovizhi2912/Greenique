import monsteraDeliciosa from "./assets/images/monstera-deliciosa.png";
import fiddleLeafFig from "./assets/images/fiddle-leaf-fig.png";
import sageRibbedPot from "./assets/images/sage-ribbed-pot.png";
import lotusBonsai from "./assets/images/lotus-bonsai.png";
import peaceLily from "./assets/images/peace-lily.png";
import spiderPlant from "./assets/images/spider-plant.png";
import snakePlant from "./assets/images/snake-plant.png";
import pothosRepotting from "./assets/images/pothos-repotting.png";
import whiteVasePlant from "./assets/images/white-vase-plant.jpeg";
import windowsillVase from "./assets/images/windowsill-vase-plant.jpeg";
import ledgeVase from "./assets/images/ledge-vase-plant.jpeg";
import counterBowl from "./assets/images/counter-bowl-plant.jpeg";
import bluePot from "./assets/images/blue-pot-plant.jpeg";
import woodenTable from "./assets/images/wooden-table-plant.jpeg";
import pottedWooden from "./assets/images/potted-wooden-plant.jpeg";
import philodendronBeige from "./assets/images/philodendron-beige.jpg";
import monsteraMinimalist from "./assets/images/monstera-minimalist.jpg";
import philodendronVecteezy from "./assets/images/vecteezy_philodendron-plant-on-beige-background_51251383 (1).jpg";
import homePlantIllustration from "./assets/images/vecteezy_home-plant-in-flower-pot-isolated-illustration_24399382.jpg";

export type ProductCategory =
  | "all"
  | "indoor-plants"
  | "accessories"
  | "seeds"
  | "gardening-tools";

export interface ShopProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, "all">;
  categoryLabel: string;
  image: string;
  price: number;
}

export const CATEGORY_META: {
  slug: ProductCategory;
  name: string;
}[] = [
  { slug: "all", name: "All Products" },
  { slug: "indoor-plants", name: "Indoor Plants" },
  { slug: "accessories", name: "Accessories" },
  { slug: "seeds", name: "Seeds" },
  { slug: "gardening-tools", name: "Gardening Tools" },
];

export const PRODUCTS: ShopProduct[] = [
  {
    id: "monstera-deliciosa",
    name: "Monstera Deliciosa",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: monsteraDeliciosa,
    price: 42,
  },
  {
    id: "fiddle-leaf-fig",
    name: "Fiddle Leaf Fig",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: fiddleLeafFig,
    price: 54,
  },
  {
    id: "peace-lily",
    name: "Peace Lily",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: peaceLily,
    price: 38,
  },
  {
    id: "snake-plant",
    name: "Snake Plant",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: snakePlant,
    price: 32,
  },
  {
    id: "spider-plant",
    name: "Spider Plant",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: spiderPlant,
    price: 28,
  },
  {
    id: "studio-plant-duo",
    name: "Studio Plant Duo Set",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: whiteVasePlant,
    price: 64,
  },
  {
    id: "windowsill-greenery",
    name: "Windowsill Greenery",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: windowsillVase,
    price: 52,
  },
  {
    id: "ledge-greenery",
    name: "Ledge Greenery",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: ledgeVase,
    price: 46,
  },
  {
    id: "philodendron-beige",
    name: "Philodendron Beige",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: philodendronBeige,
    price: 45,
  },
  {
    id: "monstera-minimalist",
    name: "Monstera Minimalist",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: monsteraMinimalist,
    price: 48,
  },
  {
    id: "philodendron-classic",
    name: "Philodendron Classic",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: philodendronVecteezy,
    price: 41,
  },
  {
    id: "home-potted-plant",
    name: "Home Potted Plant",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: homePlantIllustration,
    price: 35,
  },
  {
    id: "wooden-table-duo",
    name: "Wooden Table Duo",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: woodenTable,
    price: 58,
  },
  {
    id: "potted-wooden-accent",
    name: "Potted Wooden Accent",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: pottedWooden,
    price: 44,
  },
  {
    id: "sage-ribbed-planter",
    name: "Sage Ribbed Planter",
    category: "accessories",
    categoryLabel: "Accessories",
    image: sageRibbedPot,
    price: 24,
  },
  {
    id: "counter-bowl-planter",
    name: "Counter Bowl Planter",
    category: "accessories",
    categoryLabel: "Accessories",
    image: counterBowl,
    price: 26,
  },
  {
    id: "ceramic-blue-pot",
    name: "Ceramic Blue Pot",
    category: "accessories",
    categoryLabel: "Accessories",
    image: bluePot,
    price: 22,
  },
  {
    id: "heirloom-herb-seeds",
    name: "Heirloom Herb Seed Kit",
    category: "seeds",
    categoryLabel: "Seeds",
    image: lotusBonsai,
    price: 18.5,
  },
  {
    id: "gooseneck-watering-set",
    name: "Gooseneck Watering Can",
    category: "gardening-tools",
    categoryLabel: "Gardening Tools",
    image: pothosRepotting,
    price: 34,
  },
];

export function getCategoryCounts(): Record<ProductCategory, number> {
  const counts: Record<ProductCategory, number> = {
    all: PRODUCTS.length,
    "indoor-plants": 0,
    accessories: 0,
    seeds: 0,
    "gardening-tools": 0,
  };

  for (const product of PRODUCTS) {
    counts[product.category] += 1;
  }

  return counts;
}

export function filterProductsByCategory(category: ProductCategory): ShopProduct[] {
  if (category === "all") {
    return PRODUCTS;
  }
  return PRODUCTS.filter((p) => p.category === category);
}