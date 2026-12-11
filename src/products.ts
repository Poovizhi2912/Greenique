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
import counterBowl from "./assets/images/indoorPlants/counter-bowl-plant.jpeg";
import bluePot from "./assets/images/indoorPlants/blue-pot-plant.jpeg";
import ledgeVase from "./assets/images/indoorPlants/ledge-vase-plant.jpeg";
import minimalistOakStand from "./assets/images/indoorPlants/minimalist-oak-plant-stand.jpg";
import monsteraMinimalist from "./assets/images/indoorPlants/monstera-minimalist.jpg";
import monsteraTwoToneV1 from "./assets/images/indoorPlants/monstera-two-tone-pot-variant-1.jpg";
import monsteraTwoToneV2 from "./assets/images/indoorPlants/monstera-two-tone-pot-variant-2.jpg";
import monsteraTwoToneV3 from "./assets/images/indoorPlants/monstera-two-tone-pot-variant-3.jpg";
import monsteraTwoTone from "./assets/images/indoorPlants/monstera-two-tone-pot.jpg";
import redAglaonema from "./assets/images/indoorPlants/red-aglaonema-indoor-plant.jpg";
import succulentWhitePot from "./assets/images/indoorPlants/succulent-white-ribbed-pot-table.jpg";
import floweringWhitePot from "./assets/images/indoorPlants/flowering-plant-white-ribbed-pot.jpg";
import philodendronBeigeStudio from "./assets/images/indoorPlants/philodendron-beige-studio.jpg";
import philodendronBeige from "./assets/images/indoorPlants/philodendron-beige.jpg";
import pottedPlantOnTable from "./assets/images/indoorPlants/potted-plant-on-table.jpg";
import pottedWooden from "./assets/images/indoorPlants/potted-wooden-plant.jpeg";
import whiteVasePlant from "./assets/images/indoorPlants/white-vase-plant.jpeg";
import windowsillVase from "./assets/images/indoorPlants/windowsill-vase-plant.jpeg";
import woodenTable from "./assets/images/indoorPlants/wooden-table-plant.jpeg";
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

export const PRODUCTS: ShopProduct[] = [
  {
    id: "monstera-deliciosa",
    name: "Monstera Deliciosa",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: monsteraTwoTone,
    price: 42,
  },
  {
    id: "monstera-two-tone-sage",
    name: "Monstera Two-Tone Pot",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: monsteraTwoToneV1,
    price: 44,
  },
  {
    id: "monstera-two-tone-cream",
    name: "Monstera Cream Accent",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: monsteraTwoToneV2,
    price: 46,
  },
  {
    id: "monstera-two-tone-classic",
    name: "Monstera Classic Pot",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: monsteraTwoToneV3,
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
    id: "fiddle-leaf-fig",
    name: "Fiddle Leaf Fig",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: woodenTable,
    price: 54,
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
    id: "potted-wooden-accent",
    name: "Potted Wooden Accent",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: pottedWooden,
    price: 44,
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
    id: "philodendron-studio",
    name: "Philodendron Studio",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: philodendronBeigeStudio,
    price: 41,
  },
  {
    id: "red-aglaonema",
    name: "Red Aglaonema",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: redAglaonema,
    price: 36,
  },
  {
    id: "succulent-white-ribbed-pot",
    name: "Succulent in White Ribbed Pot",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: succulentWhitePot,
    price: 28,
  },
  {
    id: "flowering-white-ribbed-pot",
    name: "Flowering Indoor Plant",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: floweringWhitePot,
    price: 32,
  },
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
    id: "counter-bowl-planter",
    name: "Counter Bowl Planter",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: counterBowl,
    price: 26,
  },
  {
    id: "ceramic-blue-pot",
    name: "Ceramic Blue Pot",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: bluePot,
    price: 22,
  },
  {
    id: "potted-plant-table",
    name: "Tabletop Potted Plant",
    category: "indoor-plants",
    categoryLabel: "Indoor Plants",
    image: pottedPlantOnTable,
    price: 38,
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
  {
    id: "oak-plant-stand",
    name: "Minimalist Oak Plant Stand",
    category: "gardening-tools",
    categoryLabel: "Gardening Tools",
    image: minimalistOakStand,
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