import SpiderPlant from "../assets/images/indoorPlants/minimalist-oak-plant-stand.jpg";
import AloeveraImage from "../assets/images/indoorPlants/monstera-two-tone-pot.jpg";
import { useState } from "react";
import type { PlantType } from "../plantTypes";
export default function LoadMoreConainer() {
  const [plants] = useState<PlantType[]>([
    {
      title: "SUMMER CACTUS & SUCCLENTS",
      image: AloeveraImage,
      description:
        "We are an online plant shop offering a wide range of cheap and trendy plants",
    },
    {
      title: "STYLING TRENDS & MUCH MORE",
      image: SpiderPlant,
      description:
        "We are an online plant shop offering a wide range of cheap and trendy plants ",
    },
  ]);
  return (
    <div className="load-more-wrapper">
      <div className="load-more-container">
        {plants.map((val) => (
          <div className="more-section">
            <img className="image-section" src={val.image}></img>
            <div className="more-content-container">
              <div className="header">{val.title}</div>
              <div className="description">{val.description}</div>
              <button>Find More</button>
            </div>
          </div>
        ))}
      </div>
     
    </div>
  );
}
