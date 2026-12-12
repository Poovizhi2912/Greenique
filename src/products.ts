import taperedBeigePot from "./assets/images/accessories/tapered-beige-ceramic-pot.png";
import creamPotDarkRim from "./assets/images/accessories/cream-ceramic-pot-dark-rim.png";
import honeycombCeramicPot from "./assets/images/accessories/honeycomb-pattern-ceramic-pot.png";
import beigePlanterSaucer from "./assets/images/accessories/beige-planter-with-saucer.png";
import ribbedWhitewashPlanter from "./assets/images/accessories/ribbed-whitewash-ceramic-planter.png";
import classicTerracottaPot from "./assets/images/accessories/classic-terracotta-pot.png";
import oatmealSpeckledPot from "./assets/images/accessories/oatmeal-speckled-ceramic-pot.png";
import embossedLacePlanter from "./assets/images/accessories/embossed-lace-ceramic-planter.png";
import ribbedBeigePot from "./assets/images/accessories/ribbed-beige-ceramic-pot.png";
import sageRoundPot from "./assets/images/accessories/sage-round-ceramic-pot.png";
import beigeRoundPlanter from "./assets/images/accessories/beige-round-ceramic-planter.png";
import aglaonemaSeeds from "./assets/images/seeds/aglaonema.png";
import anthuriumSeeds from "./assets/images/seeds/anthurium.png";
import calatheaSeeds from "./assets/images/seeds/calathea.png";
import chineseMoneyPlantSeeds from "./assets/images/seeds/chinese_money_plant.png";
import ficusLyrataSeeds from "./assets/images/seeds/ficus_lyrata.png";
import indoorFernSeeds from "./assets/images/seeds/indoor_fern.png";
import marantaSeeds from "./assets/images/seeds/maranta.png";
import monsteraDeliciosaSeeds from "./assets/images/seeds/monstera_deliciosa.png";
import parlorPalmSeeds from "./assets/images/seeds/parlor_palm.png";
import peperomiaSeeds from "./assets/images/seeds/peperomia.png";
import philodendronSeeds from "./assets/images/seeds/philodendron.png";
import pothosSeeds from "./assets/images/seeds/pothos.png";
import snakePlantSeeds from "./assets/images/seeds/snake_plant.png";
import syngoniumSeeds from "./assets/images/seeds/syngonium.png";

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

const indoorPlantImageModules = import.meta.glob<string>(
  "./assets/images/indoorPlants/*",
  { eager: true, query: "?url", import: "default" },
);

function indoorPlantUrl(filename: string): string {
  const path = `./assets/images/indoorPlants/${filename}`;
  const url = indoorPlantImageModules[path];
  if (!url) {
    throw new Error(`Indoor plant image not found: ${filename}`);
  }
  return url;
}

const INDOOR_PLANT_CATALOG: {
  filename: string;
  id: string;
  name: string;
  price: number;
}[] = [
  {
    filename: "monstera-two-tone-pot.jpg",
    id: "monstera-deliciosa",
    name: "Monstera Deliciosa",
    price: 42,
  },
  {
    filename: "monstera-two-tone-pot-variant-1.jpg",
    id: "monstera-two-tone-sage",
    name: "Monstera Two-Tone Pot",
    price: 44,
  },
  {
    filename: "monstera-two-tone-pot-variant-2.jpg",
    id: "monstera-two-tone-cream",
    name: "Monstera Cream Accent",
    price: 46,
  },
  {
    filename: "monstera-two-tone-pot-variant-3.jpg",
    id: "monstera-two-tone-classic",
    name: "Monstera Classic Pot",
    price: 45,
  },
  {
    filename: "monstera-minimalist.jpg",
    id: "monstera-minimalist",
    name: "Monstera Minimalist",
    price: 48,
  },
  {
    filename: "terracotta-plant-on-table-alt.jpg",
    id: "fiddle-leaf-fig",
    name: "Fiddle Leaf Fig",
    price: 54,
  },
  {
    filename: "white-vase-marble-countertop.jpg",
    id: "studio-plant-duo",
    name: "White Vase Marble Countertop",
    price: 64,
  },
  {
    filename: "yellow-room-potted-plant.jpg",
    id: "windowsill-greenery",
    name: "Yellow Room Potted Plant",
    price: 52,
  },
  {
    filename: "plant-vase-wall-shadow.jpg",
    id: "ledge-greenery",
    name: "Plant in Vase with Wall Shadow",
    price: 46,
  },
  {
    filename: "potted-flowers-wooden-table.jpg",
    id: "potted-wooden-accent",
    name: "Potted Flowers on Wooden Table",
    price: 44,
  },
  {
    filename: "houseplant-straw-pot-wall.jpg",
    id: "philodendron-beige",
    name: "Houseplant in Straw Pot",
    price: 45,
  },
  {
    filename: "philodendron-beige-studio.jpg",
    id: "philodendron-studio",
    name: "Philodendron Studio",
    price: 41,
  },
  {
    filename: "philodendron-beige.jpg",
    id: "philodendron-beige-classic",
    name: "Philodendron Beige",
    price: 43,
  },
  {
    filename: "red-aglaonema-indoor-plant.jpg",
    id: "red-aglaonema",
    name: "Red Aglaonema",
    price: 36,
  },
  {
    filename: "succulent-white-ribbed-pot-table.jpg",
    id: "succulent-white-ribbed-pot",
    name: "Succulent in White Ribbed Pot",
    price: 28,
  },
  {
    filename: "flowering-plant-white-ribbed-pot.jpg",
    id: "flowering-white-ribbed-pot",
    name: "Flowering Indoor Plant",
    price: 32,
  },
  {
    filename: "potted-palm-white-vase-marble.jpeg",
    id: "potted-palm-white-vase",
    name: "Potted Palm in White Vase",
    price: 58,
  },
  {
    filename: "terracotta-plant-on-table.jpg",
    id: "terracotta-plant-on-table",
    name: "Terracotta Plant on Table",
    price: 38,
  },
  {
    filename: "dining-table-potted-plant.jpg",
    id: "dining-table-potted-plant",
    name: "Dining Table Potted Plant",
    price: 40,
  },
  {
    filename: "potted-plant-on-table.jpg",
    id: "tabletop-potted-plant",
    name: "Tabletop Potted Plant",
    price: 38,
  },
  {
    filename: "potted-wooden-plant.jpeg",
    id: "potted-wooden-display",
    name: "Potted Wooden Display",
    price: 44,
  },
  {
    filename: "wooden-table-plant.jpeg",
    id: "wooden-table-plant",
    name: "Wooden Table Plant",
    price: 50,
  },
  {
    filename: "white-vase-plant.jpeg",
    id: "studio-white-vase-plant",
    name: "Studio White Vase Plant",
    price: 62,
  },
  {
    filename: "windowsill-vase-plant.jpeg",
    id: "windowsill-vase-plant",
    name: "Windowsill Vase Plant",
    price: 48,
  },
  {
    filename: "ledge-vase-plant.jpeg",
    id: "ledge-vase-plant",
    name: "Ledge Vase Plant",
    price: 46,
  },
  {
    filename: "counter-bowl-plant.jpeg",
    id: "counter-bowl-planter",
    name: "Counter Bowl Planter",
    price: 26,
  },
  {
    filename: "blue-pot-plant.jpeg",
    id: "ceramic-blue-pot-plant",
    name: "Ceramic Blue Pot Plant",
    price: 32,
  },
  {
    filename: "variety-of-plants.jpeg",
    id: "curated-plant-variety",
    name: "Curated Plant Variety Set",
    price: 72,
  },
  {
    filename: "minimalist-oak-plant-stand.jpg",
    id: "minimalist-oak-plant-stand",
    name: "Minimalist Oak Plant Stand",
    price: 34,
  },
];

const INDOOR_PLANT_PRODUCTS: ShopProduct[] = INDOOR_PLANT_CATALOG.map((plant) => ({
  id: plant.id,
  name: plant.name,
  category: "indoor-plants",
  categoryLabel: "Indoor Plants",
  image: indoorPlantUrl(plant.filename),
  price: plant.price,
}));

const gardeningToolImageModules = import.meta.glob<string>(
  "./assets/images/gardeningTools/*.png",
  { eager: true, query: "?url", import: "default" },
);

function gardeningToolUrl(filename: string): string {
  const path = `./assets/images/gardeningTools/${filename}`;
  const url = gardeningToolImageModules[path];
  if (!url) {
    throw new Error(`Gardening tool image not found: ${filename}`);
  }
  return url;
}

function gardeningToolId(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const GARDENING_TOOL_CATALOG: { filename: string; name: string; price: number }[] = [
  { filename: "Geared Hand Lopping Shears.png", name: "Geared Hand Lopping Shears", price: 45 },
  {
    filename: "Rocking Fulcrum Dandelion Weeder.png",
    name: "Rocking Fulcrum Dandelion Weeder",
    price: 22,
  },
  { filename: "Heavy-Duty Potting Soil Scoop.png", name: "Heavy-Duty Potting Soil Scoop", price: 18 },
  {
    filename: "Three-Tine Hand Weeding Fork-steel.png",
    name: "Three-Tine Hand Weeding Fork (Steel)",
    price: 24,
  },
  {
    filename: "Three-Tine Hand Weeding Fork.png",
    name: "Three-Tine Hand Weeding Fork",
    price: 20,
  },
  {
    filename: "Graduated Transplanter Trowel.png",
    name: "Graduated Transplanter Trowel",
    price: 16,
  },
  { filename: "Ergonomic Bypass Pruner.png", name: "Ergonomic Bypass Pruner", price: 28 },
  { filename: "Weed Grubber.png", name: "Weed Grubber", price: 14 },
  { filename: "Needle-Nose Trimming Snips.png", name: "Needle-Nose Trimming Snips", price: 12 },
  {
    filename: "Fulcrum Weeder  Weed Puller.png",
    name: "Fulcrum Weeder Weed Puller",
    price: 26,
  },
  { filename: "Folding Pruning Hand Saw.png", name: "Folding Pruning Hand Saw", price: 32 },
  { filename: "Dial Soil Thermometer.png", name: "Dial Soil Thermometer", price: 19 },
  {
    filename: "Self-Watering Glass Bulb Spike.png",
    name: "Self-Watering Glass Bulb Spike",
    price: 15,
  },
  { filename: "Analog Soil Moisture Meter.png", name: "Analog Soil Moisture Meter", price: 24 },
  { filename: "Copper Watering Wand.png", name: "Copper Watering Wand", price: 34 },
  { filename: "Riddle.png", name: "Garden Riddle", price: 22 },
  {
    filename: "Stainless Steel Potting Soil Scoop.png",
    name: "Stainless Steel Potting Soil Scoop",
    price: 20,
  },
  { filename: "Dibble.png", name: "Dibble", price: 11 },
  {
    filename: "Leather & Canvas Gardening Gloves.png",
    name: "Leather & Canvas Gardening Gloves",
    price: 26,
  },
  {
    filename: "Graduated Hand Transplanter.png",
    name: "Graduated Hand Transplanter",
    price: 17,
  },
  {
    filename: "Three-Prong Hand Cultivator.png",
    name: "Three-Prong Hand Cultivator",
    price: 18,
  },
  { filename: "Bypass Pruning Shears.png", name: "Bypass Pruning Shears", price: 27 },
  { filename: "Spray Bottle.png", name: "Spray Bottle", price: 9 },
  {
    filename: "Stainless Steel Garden Hand Trowel.png",
    name: "Stainless Steel Garden Hand Trowel",
    price: 19,
  },
];

const GARDENING_TOOL_PRODUCTS: ShopProduct[] = GARDENING_TOOL_CATALOG.map((tool) => ({
  id: gardeningToolId(tool.name),
  name: tool.name,
  category: "gardening-tools",
  categoryLabel: "Gardening Tools",
  image: gardeningToolUrl(tool.filename),
  price: tool.price,
}));

export const PRODUCTS: ShopProduct[] = [
  ...INDOOR_PLANT_PRODUCTS,
  {
    id: "tapered-beige-ceramic-pot",
    name: "Tapered Beige Ceramic Pot",
    category: "accessories",
    categoryLabel: "Accessories",
    image: taperedBeigePot,
    price: 24,
  },
  {
    id: "cream-ceramic-pot-dark-rim",
    name: "Cream Ceramic Pot",
    category: "accessories",
    categoryLabel: "Accessories",
    image: creamPotDarkRim,
    price: 22,
  },
  {
    id: "honeycomb-pattern-ceramic-pot",
    name: "Honeycomb Pattern Pot",
    category: "accessories",
    categoryLabel: "Accessories",
    image: honeycombCeramicPot,
    price: 28,
  },
  {
    id: "beige-planter-with-saucer",
    name: "Beige Planter with Saucer",
    category: "accessories",
    categoryLabel: "Accessories",
    image: beigePlanterSaucer,
    price: 26,
  },
  {
    id: "ribbed-whitewash-ceramic-planter",
    name: "Ribbed Whitewash Planter",
    category: "accessories",
    categoryLabel: "Accessories",
    image: ribbedWhitewashPlanter,
    price: 30,
  },
  {
    id: "classic-terracotta-pot",
    name: "Classic Terracotta Pot",
    category: "accessories",
    categoryLabel: "Accessories",
    image: classicTerracottaPot,
    price: 18,
  },
  {
    id: "oatmeal-speckled-ceramic-pot",
    name: "Oatmeal Speckled Pot",
    category: "accessories",
    categoryLabel: "Accessories",
    image: oatmealSpeckledPot,
    price: 23,
  },
  {
    id: "embossed-lace-ceramic-planter",
    name: "Embossed Lace Planter",
    category: "accessories",
    categoryLabel: "Accessories",
    image: embossedLacePlanter,
    price: 32,
  },
  {
    id: "ribbed-beige-ceramic-pot",
    name: "Ribbed Beige Ceramic Pot",
    category: "accessories",
    categoryLabel: "Accessories",
    image: ribbedBeigePot,
    price: 24,
  },
  {
    id: "sage-round-ceramic-pot",
    name: "Sage Round Ceramic Pot",
    category: "accessories",
    categoryLabel: "Accessories",
    image: sageRoundPot,
    price: 27,
  },
  {
    id: "beige-round-ceramic-planter",
    name: "Beige Round Planter",
    category: "accessories",
    categoryLabel: "Accessories",
    image: beigeRoundPlanter,
    price: 25,
  },
  {
    id: "seeds-monstera-deliciosa",
    name: "Monstera Deliciosa Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    image: monsteraDeliciosaSeeds,
    price: 19.5,
  },
  {
    id: "seeds-ficus-lyrata",
    name: "Ficus Lyrata Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    image: ficusLyrataSeeds,
    price: 18.5,
  },
  {
    id: "seeds-snake-plant",
    name: "Snake Plant Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    image: snakePlantSeeds,
    price: 16,
  },
  {
    id: "seeds-philodendron",
    name: "Philodendron Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    image: philodendronSeeds,
    price: 17.5,
  },
  {
    id: "seeds-pothos",
    name: "Pothos Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    image: pothosSeeds,
    price: 15.5,
  },
  {
    id: "seeds-anthurium",
    name: "Anthurium Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    image: anthuriumSeeds,
    price: 20,
  },
  {
    id: "seeds-aglaonema",
    name: "Aglaonema Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    image: aglaonemaSeeds,
    price: 17,
  },
  {
    id: "seeds-calathea",
    name: "Calathea Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    image: calatheaSeeds,
    price: 18,
  },
  {
    id: "seeds-maranta",
    name: "Maranta Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    image: marantaSeeds,
    price: 16.5,
  },
  {
    id: "seeds-syngonium",
    name: "Syngonium Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    image: syngoniumSeeds,
    price: 16,
  },
  {
    id: "seeds-peperomia",
    name: "Peperomia Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    image: peperomiaSeeds,
    price: 15,
  },
  {
    id: "seeds-parlor-palm",
    name: "Parlor Palm Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    image: parlorPalmSeeds,
    price: 19,
  },
  {
    id: "seeds-indoor-fern",
    name: "Indoor Fern Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    image: indoorFernSeeds,
    price: 14.5,
  },
  {
    id: "seeds-chinese-money-plant",
    name: "Chinese Money Plant Seeds",
    category: "seeds",
    categoryLabel: "Seeds",
    image: chineseMoneyPlantSeeds,
    price: 17.5,
  },
  ...GARDENING_TOOL_PRODUCTS,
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