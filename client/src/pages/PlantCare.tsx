import { useEffect, useMemo, useState } from "react";
import repottingImg from "../assets/images/indoorPlants/potted-wooden-plant.jpeg";
import { WateringGardern } from "../assets/icons/Icons";
import {
  DEFAULT_ESSENTIALS,
  getBlogArticleIdForPlant,
  getPlantCareGuide,
  type CareEssentialProduct,
} from "@/data/plantCareGuides";
import { useBlogNavigation, useCartState, useNavigationState, usePlantCareFocus } from "@/store";
import { formatInr, usdToInr } from "@/utils/currency";

type Season = "Spring" | "Summer" | "Autumn" | "Winter";

type SymptomId = "yellowing" | "crispy" | "drooping" | "slow-growth";

interface SeasonCard {
  title: string;
  description: string;
  icon: "water" | "feed" | "repot" | "seeds";
}

interface SeasonContent {
  cards: SeasonCard[];
  guideTag: string;
  guideTitle: string;
  guideBody: string;
  guideImage: string;
}

interface Symptom {
  id: SymptomId;
  label: string;
  cause: string;
  summary: string;
  steps: string[];
}

const SEASONS: Season[] = ["Spring", "Summer", "Autumn", "Winter"];

const SEASON_CONTENT: Record<Season, SeasonContent> = {
  Spring: {
    cards: [
      {
        title: "Watering",
        description:
          "Increase to every 7 days as longer daylight wakes up root growth.",
        icon: "water",
      },
      {
        title: "Feeding",
        description:
          "Resume half-strength liquid plant food every 3–4 weeks.",
        icon: "feed",
      },
      {
        title: "Repotting",
        description:
          "Prime window to size up root-bound Monsteras and Fiddle Leaf Figs.",
        icon: "repot",
      },
      {
        title: "Seeds & Pruning",
        description:
          "Sow indoor herb seeds on sunny sills and trim winter-dried tips.",
        icon: "seeds",
      },
    ],
    guideTag: "Step-by-Step Guide",
    guideTitle: "When & How to Repot Without Root Shock",
    guideBody:
      "Wait until roots circle the bottom of the nursery pot, then step up just 2 inches in diameter using a breathable ceramic planter with a drainage saucer.",
    guideImage: repottingImg,
  },
  Summer: {
    cards: [
      {
        title: "Watering",
        description:
          "Check soil every 3–4 days; heat and AC can dry pots faster than expected.",
        icon: "water",
      },
      {
        title: "Feeding",
        description:
          "Feed monthly with diluted fertilizer while plants are in active growth.",
        icon: "feed",
      },
      {
        title: "Repotting",
        description:
          "Hold off on major repots unless roots are clearly escaping drainage holes.",
        icon: "repot",
      },
      {
        title: "Seeds & Pruning",
        description:
          "Harvest herb cuttings often and pinch back leggy growth after peak sun.",
        icon: "seeds",
      },
    ],
    guideTag: "Heat Stress",
    guideTitle: "Keep Leaves Hydrated During Dry Spells",
    guideBody:
      "Group pots together, run a pebble tray for humidity, and move sensitive tropicals away from blasting afternoon sun on south-facing glass.",
    guideImage: repottingImg,
  },
  Autumn: {
    cards: [
      {
        title: "Watering",
        description:
          "Slow to every 10–14 days as shorter days reduce transpiration.",
        icon: "water",
      },
      {
        title: "Feeding",
        description:
          "Taper fertilizer to once before dormancy; skip feeding after October.",
        icon: "feed",
      },
      {
        title: "Repotting",
        description:
          "Only emergency repots—give plants time to settle before indoor heating kicks in.",
        icon: "repot",
      },
      {
        title: "Seeds & Pruning",
        description:
          "Collect dried seed heads and lightly prune to shape before lower light sets in.",
        icon: "seeds",
      },
    ],
    guideTag: "Light Shift",
    guideTitle: "Rotate Pots as Sun Angle Changes",
    guideBody:
      "Move shelves closer to windows and wipe leaves weekly so every surface catches weaker autumn light.",
    guideImage: repottingImg,
  },
  Winter: {
    cards: [
      {
        title: "Watering",
        description:
          "Water sparingly—many species need half as much while growth pauses.",
        icon: "water",
      },
      {
        title: "Feeding",
        description: "Pause fertilizer until you see new spring shoots emerge.",
        icon: "feed",
      },
      {
        title: "Repotting",
        description:
          "Avoid repotting unless fighting root rot; recovery is slower in cold months.",
        icon: "repot",
      },
      {
        title: "Seeds & Pruning",
        description:
          "Start slow-germinating seeds under grow lights and dust leaves instead of heavy pruning.",
        icon: "seeds",
      },
    ],
    guideTag: "Humidity",
    guideTitle: "Combat Dry Indoor Air Near Heaters",
    guideBody:
      "Mist in the morning, use a humidifier, and keep pots off cold window sills to prevent sudden leaf drop.",
    guideImage: repottingImg,
  },
};

const SYMPTOMS: Symptom[] = [
  {
    id: "yellowing",
    label: "Yellowing Leaves",
    cause: "Overwatering or Poor Drainage",
    summary:
      "Lower leaves turning soft and yellow usually means roots are sitting in overly wet soil without enough airflow.",
    steps: [
      "Pause watering until the top 2 inches of soil feel completely dry.",
      "Empty standing water from the ceramic saucer after 15 minutes.",
      "Move the pot closer to bright indirect light to speed soil evaporation.",
    ],
  },
  {
    id: "crispy",
    label: "Crispy Brown Tips",
    cause: "Low Humidity or Fluoride Buildup",
    summary:
      "Burnt leaf margins often trace back to dry air from heaters or minerals from tap water accumulating in the soil.",
    steps: [
      "Switch to filtered or overnight-settled water for the next month of waterings.",
      "Mist leaves in the morning or add a pebble tray filled with water.",
      "Trim only the browned tips, leaving healthy green tissue intact.",
    ],
  },
  {
    id: "drooping",
    label: "Drooping Stems",
    cause: "Underwatering or Root Stress",
    summary:
      "Limp stems that bounce back slowly after watering signal thirsty roots—or shock after a recent move or repot.",
    steps: [
      "Water deeply until excess drains from the bottom, then discard runoff.",
      "Keep the plant in consistent bright indirect light for two weeks.",
      "If soil pulls away from the pot edges, soak the root ball in lukewarm water for 10 minutes.",
    ],
  },
  {
    id: "slow-growth",
    label: "Slow New Growth",
    cause: "Insufficient Light or Nutrients",
    summary:
      "Tiny new leaves or stalled vines usually mean the plant needs brighter light or a gentle feeding cycle.",
    steps: [
      "Shift the pot 12–18 inches closer to a north- or east-facing window.",
      "Apply half-strength balanced fertilizer every 4 weeks during active growth.",
      "Wipe dust from leaves so chlorophyll can absorb more light.",
    ],
  },
];

const SPECIES_ROWS = [
  {
    plant: "Monstera Deliciosa",
    light: "Bright indirect",
    watering: "Every 7–10 days",
    humidity: "40–60%",
    level: "Easy" as const,
  },
  {
    plant: "Fiddle Leaf Fig",
    light: "Filtered sun",
    watering: "Every 7 days",
    humidity: "50–65%",
    level: "Moderate" as const,
  },
  {
    plant: "Heirloom Herb Kit",
    light: "6+ hrs direct",
    watering: "Light daily mist",
    humidity: "45–60%",
    level: "Beginner" as const,
  },
];

function SeasonIcon({ type }: { type: SeasonCard["icon"] }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true as const,
  };

  switch (type) {
    case "water":
      return (
        <svg {...common}>
          <path
            d="M12 2.5c2 4 6 7.2 6 11a6 6 0 1 1-12 0c0-3.8 4-7 6-11z"
            stroke="#166534"
            strokeWidth="1.6"
            fill="#e8f5e9"
          />
        </svg>
      );
    case "feed":
      return (
        <svg {...common}>
          <path
            d="M8 18l4-11 4 11H8z"
            stroke="#166534"
            strokeWidth="1.6"
            strokeLinejoin="round"
            fill="#e8f5e9"
          />
          <path
            d="M9.5 14.5h5M10.5 12h3"
            stroke="#166534"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "repot":
      return (
        <svg {...common}>
          <rect
            x="5"
            y="10"
            width="14"
            height="9"
            rx="2"
            stroke="#166534"
            strokeWidth="1.6"
            fill="#e8f5e9"
          />
          <path
            d="M8 10V7a4 4 0 0 1 8 0v3"
            stroke="#166534"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M12 13v4"
            stroke="#166534"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path
            d="M12 4v3M8 20h8M10 7c0-2 1.5-3 2-4s2 2 2 4"
            stroke="#166534"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M6 20c2-6 4-9 6-10s4 4 6 10"
            stroke="#166534"
            strokeWidth="1.5"
            fill="#e8f5e9"
          />
        </svg>
      );
  }
}

function ClinicIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="4"
        y="6"
        width="16"
        height="14"
        rx="3"
        fill="#e8f5e9"
        stroke="#166534"
        strokeWidth="1.4"
      />
      <path
        d="M12 9v6M9 12h6"
        stroke="#166534"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function PlantCare() {
  const { setCurrentPage } = useNavigationState();
  const focusedPlant = usePlantCareFocus((state) => state.focusedPlant);
  const clearFocusedPlant = usePlantCareFocus((state) => state.clearFocusedPlant);
  const [activeSeason, setActiveSeason] = useState<Season>("Spring");
  const [activeSymptom, setActiveSymptom] = useState<SymptomId>("yellowing");

  const plantGuide = useMemo(
    () => (focusedPlant ? getPlantCareGuide(focusedPlant) : null),
    [focusedPlant],
  );

  const careEssentials = plantGuide?.essentials ?? DEFAULT_ESSENTIALS;

  useEffect(() => {
    if (plantGuide) {
      setActiveSymptom(plantGuide.suggestedSymptom);
    }
  }, [plantGuide]);

  const season = SEASON_CONTENT[activeSeason];
  const diagnosis = useMemo(
    () => SYMPTOMS.find((s) => s.id === activeSymptom) ?? SYMPTOMS[0],
    [activeSymptom],
  );

  const addItem = useCartState((state) => state.addItem);
  const openArticleForPlant = useBlogNavigation((state) => state.openArticleForPlant);

  const goToShop = () => setCurrentPage("shop");

  const handleReadFullGuide = () => {
    const articleId = getBlogArticleIdForPlant(focusedPlant);
    openArticleForPlant(articleId, focusedPlant);
    setCurrentPage("blogs");
  };

  const addEssentialToCart = (essential: CareEssentialProduct) => {
    addItem({
      id: essential.cartId,
      name: essential.name,
      subtitle: essential.subtitle,
      sku: essential.sku,
      price: usdToInr(essential.priceUsd),
      quantity: 1,
      image: essential.image,
    });
    goToShop();
  };

  return (
    <div className="gs-page-container pc-page">
      {focusedPlant && plantGuide && (
        <section className="pc-plant-focus" aria-labelledby="pc-plant-focus-title">
          <img src={focusedPlant.image} alt="" className="pc-plant-focus-img" />
          <div className="pc-plant-focus-body">
            <span className="pc-eyebrow">SELECTED PLANT</span>
            <h1 id="pc-plant-focus-title">Care for {focusedPlant.name}</h1>
            <p className="pc-plant-focus-tagline">{plantGuide.tagline}</p>
            <ul className="pc-plant-focus-tips">
              {plantGuide.careTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
            <div className="pc-plant-focus-meta">
              <span>
                <strong>Light:</strong> {plantGuide.species.light}
              </span>
              <span>
                <strong>Water:</strong> {plantGuide.species.watering}
              </span>
              <span>
                <strong>Humidity:</strong> {plantGuide.species.humidity}
              </span>
            </div>
            <button type="button" className="pc-text-link" onClick={clearFocusedPlant}>
              View general plant care
            </button>
          </div>
        </section>
      )}

      <section className="pc-planner">
        <div className="pc-planner-head">
          <div>
            <span className="pc-eyebrow">SEASONAL CARE CALENDAR</span>
            <h1>
              {focusedPlant ? `${focusedPlant.name} — seasonal rhythm` : "Year-Round Plant Care Planner"}
            </h1>
          </div>
          <div className="pc-season-tabs" role="tablist" aria-label="Season">
            {SEASONS.map((seasonName) => (
              <button
                key={seasonName}
                type="button"
                role="tab"
                aria-selected={activeSeason === seasonName}
                className={`pc-season-tab ${activeSeason === seasonName ? "active" : ""}`}
                onClick={() => setActiveSeason(seasonName)}
              >
                {seasonName}
              </button>
            ))}
          </div>
        </div>

        <div className="pc-season-cards">
          {season.cards.map((card) => (
            <article key={card.title} className="pc-season-card">
              <SeasonIcon type={card.icon} />
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>

        <article className="pc-feature-guide">
          <div className="pc-feature-guide-img">
            <img src={focusedPlant?.image ? focusedPlant?.image : season.guideImage} alt="" />
          </div>
          <div className="pc-feature-guide-body">
            <span className="gs-badge-green">{season.guideTag}</span>
            <h2>{season.guideTitle}</h2>
            <p>{season.guideBody}</p>
            <div className="pc-feature-actions">
              <button type="button" className="gs-btn-primary" onClick={handleReadFullGuide}>
                Read Full Guide
              </button>
              <button type="button" className="gs-btn-outline" onClick={goToShop}>
                Shop Ceramic Pots
              </button>
            </div>
          </div>
        </article>
      </section>

      <section className="pc-clinic">
        <div className="pc-clinic-inner">
          <div className="pc-clinic-intro">
            <span className="pc-eyebrow">PLANT CLINIC</span>
            <h2>Diagnose Your Plant in Seconds</h2>
            <p>
              Select a leaf or stem symptom to see the most likely cause and a
              step-by-step recovery plan.
            </p>
            <div className="pc-symptom-grid">
              {SYMPTOMS.map((symptom) => (
                <button
                  key={symptom.id}
                  type="button"
                  className={`pc-symptom-btn ${activeSymptom === symptom.id ? "active" : ""}`}
                  onClick={() => setActiveSymptom(symptom.id)}
                >
                  {symptom.label}
                </button>
              ))}
            </div>
          </div>

          <article className="pc-diagnosis-card">
            <div className="pc-diagnosis-top">
              <h3>
                Likely Cause: <span>{diagnosis.cause}</span>
              </h3>
              <ClinicIcon />
            </div>
            <p>{diagnosis.summary}</p>
            <ol>
              {diagnosis.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </article>
        </div>
      </section>

      <section className="pc-species-section">
        <div className="pc-section-head">
          <h2>Species Quick-Reference Chart</h2>
          <button type="button" className="pc-text-link" onClick={goToShop}>
            Browse All Plants
          </button>
        </div>
        <div className="pc-table-wrap">
          <table className="pc-species-table">
            <thead>
              <tr>
                <th>Plant</th>
                <th>Light</th>
                <th>Watering</th>
                <th>Humidity</th>
                <th>Care Level</th>
              </tr>
            </thead>
            <tbody>
              {plantGuide && (
                <tr className="pc-species-row--focus">
                  <td>
                    <strong>{focusedPlant?.name}</strong>
                    <span className="pc-species-you">Your plant</span>
                  </td>
                  <td>{plantGuide.species.light}</td>
                  <td>{plantGuide.species.watering}</td>
                  <td>{plantGuide.species.humidity}</td>
                  <td>
                    <span
                      className={`pc-care-pill pc-care-pill--${plantGuide.species.level.toLowerCase()}`}
                    >
                      {plantGuide.species.level}
                    </span>
                  </td>
                </tr>
              )}
              {SPECIES_ROWS.map((row) => (
                <tr key={row.plant}>
                  <td>{row.plant}</td>
                  <td>{row.light}</td>
                  <td>{row.watering}</td>
                  <td>{row.humidity}</td>
                  <td>
                    <span
                      className={`pc-care-pill pc-care-pill--${row.level.toLowerCase()}`}
                    >
                      {row.level}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="pc-essentials">
        <h2>
          {focusedPlant
            ? `Recommended for ${focusedPlant.name}`
            : "Recommended Care Essentials"}
        </h2>
        <div className="pc-essentials-grid">
          {careEssentials.map((essential) => (
            <article key={essential.cartId} className="pc-essential-card">
              <div
                className={`pc-essential-visual${essential.cartId === "gooseneck-watering-can" ? " pc-essential-visual--icon" : ""
                  }`}
              >
                {essential.cartId === "gooseneck-watering-can" ? (
                  <WateringGardern />
                ) : (
                  <img src={essential.image} alt="" />
                )}
              </div>
              <div className="pc-essential-info">
                <h3>{essential.name}</h3>
                <p>
                  {essential.blurb} · {formatInr(usdToInr(essential.priceUsd))}
                </p>
              </div>
              <button
                type="button"
                className="gs-btn-primary"
                onClick={() => addEssentialToCart(essential)}
              >
                Add to Cart
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}