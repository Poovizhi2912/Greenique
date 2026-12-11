import SpiderPlant from "../assets/images/indoorPlants/minimalist-oak-plant-stand.jpg";
import AloeveraImage from "../assets/images/indoorPlants/monstera-two-tone-pot.jpg";
import PeaceLily from "../assets/images/indoorPlants/philodendron-beige-studio.jpg";
import Lotus from "../assets/images/indoorPlants/potted-plant-on-table.jpg";

import { useState } from "react";
import type { PlantType } from "../plantTypes";
import { GardenCare } from "../assets/icons/Icons";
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
  const [blogPlants] = useState<PlantType[]>([
    {
      name: "September 12 | Read in 6 minutes",
      image: Lotus,
      description:
        "Cacti are succulents are easy care plants for any home or patio. ",
      title: "Cactus & Succulent Care Tips",
    },
    {
      name: "September 13  | Read in 2 minutes",
      image: PeaceLily,
      description: "Best in hanging baskets. Prefers medium to high light.",
      title: "Top 10 Succulents for Your Home",
    },
    {
      name: "September 15  | Read in 3 minutes",
      image: SpiderPlant,
      description:
        "Cacti and succulents thrive in containers and because most are..",
      title: "Cacti & Succulent Care Tips",
    },
    {
      name: "September 15  | Read in 2 minutes",
      image: SpiderPlant,
      description: "The benefits of houseplants are endless. In addition to..",
      title: "Best Houseplants Room by Room",
    },
  ]);
  return (
    <div className="load-more-wrapper">
      <div className="load-more-container">
        {plants.map((val, i) => (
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
