import { useState } from "react";
import monsteraImg from "../assets/images/indoorPlants/monstera-two-tone-pot.jpg";
import fiddleImg from "../assets/images/indoorPlants/wooden-table-plant.jpeg";
import herbImg from "../assets/images/indoorPlants/potted-plant-on-table.jpg";
import repottingImg from "../assets/images/indoorPlants/minimalist-oak-plant-stand.jpg";

type GuideFilter = "All Guides" | "Tropicals" | "Seeds" | "Repotting";

interface CareGuide {
  id: string;
  title: string;
  category: "Tropicals" | "Seeds" | "Repotting";
  badge: string;
  description: string;
  light: string;
  water: string;
  image: string;
}

const GUIDES: CareGuide[] = [
  {
    id: "monstera",
    title: "Monstera Deliciosa",
    category: "Tropicals",
    badge: "Easy Care",
    description:
      "Allow the top 2 inches of soil to dry between waterings. Mist leaves weekly to support lush fenestrations.",
    light: "Bright indirect",
    water: "Every 7–10 days",
    image: monsteraImg,
  },
  {
    id: "fiddle-leaf",
    title: "Fiddle Leaf Fig",
    category: "Tropicals",
    badge: "Moderate",
    description:
      "Rotate quarter-turn weekly for even canopy growth and keep away from cold window drafts or vents.",
    light: "Filtered sun",
    water: "Every 7 days",
    image: fiddleImg,
  },
  {
    id: "herb-germination",
    title: "Indoor Herb Germination",
    category: "Seeds",
    badge: "Beginner Friendly",
    description:
      "Sow basil, mint, and rosemary ¼ inch deep in moist seed-starting mix. Sprouts appear in 7–14 days.",
    light: "6+ hrs direct",
    water: "Light daily mist",
    image: herbImg,
  },
];

const CHECKLIST_ITEMS = [
  "Water your plant 24 hours before repotting to reduce root shock",
  "Choose a ceramic planter with a drainage hole and matching saucer",
  "Use fresh, aerated indoor potting mix with perlite",
];

export default function PlantCare() {
  const [activeFilter, setActiveFilter] = useState<GuideFilter>("All Guides");
  const [checked, setChecked] = useState<boolean[]>([true, false, false]);

  const filters: GuideFilter[] = ["All Guides", "Tropicals", "Seeds", "Repotting"];
  const visibleGuides =
    activeFilter === "All Guides"
      ? GUIDES
      : GUIDES.filter((g) => g.category === activeFilter);

  const toggleCheck = (index: number) => {
    setChecked((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  return (
    <div className="gs-page-container">
      <section className="gs-care-hero">
        <div>
          <span className="gs-care-eyebrow">BOTANICAL CARE LIBRARY</span>
          <h1>Plant Care Guides &amp; Schedules</h1>
          <p>
            Simple watering, sunlight, and soil routines for indoor plants, heirloom seeds, and
            seasonal repotting.
          </p>
        </div>

        <div className="gs-care-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`gs-filter-pill ${activeFilter === filter ? "active" : ""}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {visibleGuides.length > 0 && (
        <section className="gs-care-grid">
          {visibleGuides.map((guide) => (
            <article key={guide.id} className="gs-care-card">
              <div className="gs-care-card-img">
                <img src={guide.image} alt={guide.title} />
              </div>
              <div className="gs-care-card-body">
                <div className="gs-care-card-meta">
                  <span className="gs-badge-green">{guide.badge}</span>
                  <span className="gs-care-cat">{guide.category}</span>
                </div>
                <h2>{guide.title}</h2>
                <p>{guide.description}</p>
                <div className="gs-care-specs">
                  <span>☀ {guide.light}</span>
                  <span>💧 {guide.water}</span>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      <section className="gs-repotting-card">
        <div className="gs-repotting-img">
          <img src={repottingImg} alt="Spring Repotting Essentials" />
        </div>
        <div className="gs-repotting-body">
          <h2>Spring Repotting Essentials</h2>
          <p>Check off each step before moving root-bound plants into a pot 2 inches wider.</p>
          <div className="gs-checklist">
            {CHECKLIST_ITEMS.map((item, idx) => (
              <label key={item} className="gs-checklist-item">
                <input
                  type="checkbox"
                  checked={checked[idx]}
                  onChange={() => toggleCheck(idx)}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
