import sageRibbedPot from "../assets/images/accessories/ribbed-beige-ceramic-pot.png";
import beigePlanter from "../assets/images/accessories/beige-planter-with-saucer.png";
import wateringCanImg from "../assets/images/indoorPlants/minimalist-oak-plant-stand.jpg";
export type PlantCareSymptomId = "yellowing" | "crispy" | "drooping" | "slow-growth";

export interface CareEssentialProduct {
  cartId: string;
  name: string;
  subtitle: string;
  sku: string;
  priceUsd: number;
  image: string;
  blurb: string;
}

export interface PlantCareGuide {
  profileKey: string;
  tagline: string;
  careTips: string[];
  species: {
    light: string;
    watering: string;
    humidity: string;
    level: "Easy" | "Moderate" | "Beginner";
  };
  suggestedSymptom: PlantCareSymptomId;
  essentials: CareEssentialProduct[];
}

export interface PlantCareFocus {
  id: string;
  name: string;
  image: string;
}

const CARE_CATALOG = {
  wateringCan: {
    cartId: "gooseneck-watering-can",
    name: "Gooseneck Watering Can",
    subtitle: "Gardening · Matte Forest Green (1L)",
    sku: "GS-GAR-03",
    priceUsd: 34,
    image: wateringCanImg,
    blurb: "Precision soil-level watering",
  },
  sagePot: {
    cartId: "sage-ribbed-pot",
    name: "Sage Ribbed Ceramic Pot",
    subtitle: "Accessories · Drainage hole & saucer",
    sku: "GS-POT-11",
    priceUsd: 24,
    image: sageRibbedPot,
    blurb: "Breathable ceramic with saucer",
  },
  saucerPlanter: {
    cartId: "beige-planter-saucer",
    name: "Beige Planter with Saucer",
    subtitle: "Accessories · Indoor planter set",
    sku: "GS-POT-07",
    priceUsd: 22,
    image: beigePlanter,
    blurb: "Catch runoff and protect surfaces",
  },
} as const satisfies Record<string, CareEssentialProduct>;

const GUIDE_TEMPLATES: Record<string, Omit<PlantCareGuide, "profileKey">> = {
  "tropical-climber": {
    tagline: "Bold foliage that loves bright, indirect light and steady humidity.",
    careTips: [
      "Place 1–2 m from an east or north window; avoid harsh midday sun on leaves.",
      "Water when the top 2–3 cm of soil is dry — typically every 7–10 days.",
      "Mist leaves or use a pebble tray; aim for 50–60% humidity in dry months.",
      "Feed with diluted liquid fertilizer monthly during spring and summer.",
    ],
    species: {
      light: "Bright indirect",
      watering: "Every 7–10 days",
      humidity: "50–60%",
      level: "Easy",
    },
    suggestedSymptom: "drooping",
    essentials: [CARE_CATALOG.wateringCan, CARE_CATALOG.sagePot],
  },
  "low-water": {
    tagline: "Forgiving growers that prefer to dry out between drinks.",
    careTips: [
      "Bright indirect to moderate light; snake plants tolerate lower light than most.",
      "Let soil dry completely — water every 2–3 weeks in winter, weekly in summer heat.",
      "Use a pot with drainage; never leave the roots sitting in water.",
      "Wipe leaves occasionally and skip fertilizer in winter.",
    ],
    species: {
      light: "Moderate to bright indirect",
      watering: "Every 2–3 weeks",
      humidity: "30–50%",
      level: "Beginner",
    },
    suggestedSymptom: "crispy",
    essentials: [CARE_CATALOG.saucerPlanter, CARE_CATALOG.sagePot],
  },
  "succulent": {
    tagline: "Desert-style care — lots of light, little water.",
    careTips: [
      "Give 4–6 hours of bright light daily; a sunny sill works well.",
      "Water deeply only when soil is fully dry — about every 10–14 days.",
      "Use gritty, fast-draining mix; terracotta helps prevent rot.",
      "Hold fertilizer through winter; light feed once in spring.",
    ],
    species: {
      light: "Bright direct to indirect",
      watering: "Every 10–14 days",
      humidity: "Low (30–40%)",
      level: "Beginner",
    },
    suggestedSymptom: "crispy",
    essentials: [CARE_CATALOG.saucerPlanter, CARE_CATALOG.wateringCan],
  },
  "palm-tropical": {
    tagline: "Tropical vibes need consistent moisture and filtered sun.",
    careTips: [
      "Bright, filtered light near a window with sheer curtains.",
      "Keep soil lightly moist — water when the top inch feels dry.",
      "Boost humidity with grouping plants or a room humidifier.",
      "Clean fronds with a damp cloth to unblock light absorption.",
    ],
    species: {
      light: "Filtered bright light",
      watering: "Every 5–7 days",
      humidity: "55–70%",
      level: "Moderate",
    },
    suggestedSymptom: "yellowing",
    essentials: [CARE_CATALOG.wateringCan, CARE_CATALOG.saucerPlanter],
  },
  "colorful-foliage": {
    tagline: "Stunning color that stays vivid with stable warmth and humidity.",
    careTips: [
      "Medium indirect light — too much sun can bleach pink/red tones.",
      "Water when the top 25% of soil is dry; reduce frequency in winter.",
      "Avoid cold drafts below 18°C; Aglaonema loves warm rooms.",
      "Use half-strength fertilizer monthly in the growing season.",
    ],
    species: {
      light: "Medium indirect",
      watering: "Every 7–10 days",
      humidity: "50–65%",
      level: "Easy",
    },
    suggestedSymptom: "yellowing",
    essentials: [CARE_CATALOG.sagePot, CARE_CATALOG.wateringCan],
  },
  "general-houseplant": {
    tagline: "Reliable houseplant routine for steady growth year-round.",
    careTips: [
      "Bright indirect light is the safest default for most indoor pots.",
      "Check soil with your finger; water when the surface feels dry.",
      "Rotate the pot a quarter turn weekly for even growth.",
      "Repot in spring if roots peek through drainage holes.",
    ],
    species: {
      light: "Bright indirect",
      watering: "Every 7–10 days",
      humidity: "40–55%",
      level: "Easy",
    },
    suggestedSymptom: "slow-growth",
    essentials: [CARE_CATALOG.wateringCan, CARE_CATALOG.sagePot],
  },
};

function resolveProfileKey(productId: string, productName: string): string {
  const id = productId.toLowerCase();
  const name = productName.toLowerCase();

  if (
    name.includes("monstera") ||
    name.includes("pothos") ||
    name.includes("philodendron") ||
    name.includes("peperomia") ||
    name.includes("dieffenbachia") ||
    name.includes("bromeliad") ||
    id.includes("monstera") ||
    id === "minimalist-oak-plant-stand"
  ) {
    return "tropical-climber";
  }

  if (
    name.includes("snake") ||
    name.includes("zz ") ||
    name.includes("zz plant") ||
    name.includes("dracaena")
  ) {
    return "low-water";
  }

  if (
    name.includes("aloe") ||
    name.includes("haworthia") ||
    name.includes("echeveria") ||
    name.includes("succulent") ||
    id.includes("succulent") ||
    id.includes("terracotta-plant")
  ) {
    return "succulent";
  }

  if (
    name.includes("palm") ||
    name.includes("areca") ||
    name.includes("bamboo") ||
    name.includes("ficus") ||
    name.includes("bamboo palm")
  ) {
    return "palm-tropical";
  }

  if (name.includes("aglaonema")) {
    return "colorful-foliage";
  }

  return "general-houseplant";
}

export function getPlantCareGuide(focus: PlantCareFocus): PlantCareGuide {
  const profileKey = resolveProfileKey(focus.id, focus.name);
  const template = GUIDE_TEMPLATES[profileKey] ?? GUIDE_TEMPLATES["general-houseplant"];
  return { profileKey, ...template };
}

const PROFILE_BLOG_ARTICLE: Record<string, string> = {
  "tropical-climber": "monstera-fiddle-schedule",
  "low-water": "monstera-fiddle-schedule",
  succulent: "repotting-guide",
  "palm-tropical": "monstera-fiddle-schedule",
  "colorful-foliage": "repotting-guide",
  "general-houseplant": "repotting-guide",
};

/** Blog article to open from Plant Care “Read full guide” for a catalog plant. */
export function getBlogArticleIdForPlant(focus: PlantCareFocus | null): string {
  if (!focus) {
    return "repotting-guide";
  }

  const name = focus.name.toLowerCase();
  if (
    name.includes("herb") ||
    name.includes("gypsophila") ||
    name.includes("bromeliad") ||
    name.includes("geranium")
  ) {
    return "windowsill-herbs";
  }

  const profileKey = resolveProfileKey(focus.id, focus.name);
  return PROFILE_BLOG_ARTICLE[profileKey] ?? "repotting-guide";
}

export const DEFAULT_ESSENTIALS: CareEssentialProduct[] = [
  CARE_CATALOG.wateringCan,
  CARE_CATALOG.sagePot,
];