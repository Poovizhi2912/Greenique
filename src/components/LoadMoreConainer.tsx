import SpiderPlant from "../assets/images/image 10.png";
import AloeveraImage from "../assets/images/image 1.png";
import PeaceLily from "../assets/images/image 11-1.png";
import Lotus from "../assets/images/image 12-1.png";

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
      <div className="blogs-wrapper">
        <div className="blog-header-container">
          <div className="blog-header">Our Blog Posts</div>
          <div className="blog-description">
            We are an online plant shop offering a wide range of cheap and
            trendy plants.
          </div>
        </div>

        <div className="blog-content-wrapper">
          {blogPlants.map((val) => (
            <div className="blog-data-container">
              <img src={val.image} alt="" height={150} width={150} />
              <div className="blog-content">
                <div className="time">{val.name}</div>
                <div className="title">{val.title}</div>
                <div className="description">{val.description}</div>
                <div>Read More</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
