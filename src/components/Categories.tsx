import { useState } from "react";
import AloeveraImage from "../assets/images/image 1.png";
import SnakePlant from "../assets/images/image 2.png";
import PeaceLily from "../assets/images/image 7.png";
import SpiderPlant from "../assets/images/image 8.png";
import type { CategoryType, PlantType } from "../plantTypes";

const Categories = () => {
    const [categoryList] = useState<CategoryType[]>([
        { name: "House Plants", value: "33" },
        { name: "Potter Plants", value: "12" },
        { name: "Seeds", value: "65" },
        { name: "Small Plants", value: "39" },
        { name: "Big Plants", value: "23" },
        { name: "Succulents", value: "17" },
        { name: "Trerrariums", value: "19" },
        { name: "Gardening", value: "13" },
        { name: "Accessories", value: "18" },
    ]);
    const [plants] = useState<PlantType[]>([
        { name: "Aloe Vera", image: AloeveraImage, price: "159.00" },
        { name: "Snake Plant", image: SnakePlant, price: "159.00" },
        { name: "Peace Lily", image: PeaceLily, price: "159.00" },
        { name: "Spider Plant", image: SpiderPlant, price: "159.00" },
        { name: "Aloe Vera", image: AloeveraImage, price: "159.00" },
        { name: "Snake Plant", image: SnakePlant, price: "159.00" },
        { name: "Peace Lily", image: PeaceLily, price: "159.00" },
        { name: "Spider Plant", image: SpiderPlant, price: "159.00" },
    ]);
    return (
        <div className="plant-categories-container">
            <div className="categories-wrapper">
                <h3 className="category-header">Categories</h3>
                {categoryList.map((val, i) => (
                    <div className="list-container" key={i}>
                        <div className="category-name">{val.name}</div>
                        <div className="noof-value">{`(${val.value})`}</div>
                    </div>
                ))}
                <div className="price-wrapper">
                    <div className="price-header">Price Range</div>
                    <input type="range" name="" id="" className="range-input" min={0} max={100} />
                    <div className="price"></div>
                    <button>Filter</button>
                </div>
            </div>
            <div className="plant-wrapper">
                <h3 className="plant-header">Popular Plants</h3>
                <div className="plant-list-container">
                    {plants.map((plant, i) => (
                        <div className="plant-card" key={i}>
                            <img src={plant.image} alt={plant.name} />
                            <div className="plant-name">{plant.name}</div>
                            <div className="plant-price">${plant.price}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Categories;
