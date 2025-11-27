import React, { useState } from "react";
import AloeveraImage from "../assets/images/image 1.png";
import SnakePlant from "../assets/images/image 2.png";
import PeaceLily from "../assets/images/image 7.png";
import SpiderPlant from "../assets/images/image 8.png";
interface CategoryType {
    name: string;
    value: string;
}
interface PlantType {
    name: string;
    image: string;
    price: string;
}
const Categories = () => {
    const [categoryList, setCategoryList] = useState<CategoryType[]>([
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
        { name: "Aloe Vera", image: AloeveraImage, price: "$169.0" },
        { name: "Snake Plant", image: SnakePlant, price: "$169.0" },
        { name: "Peace Lily", image: PeaceLily, price: "$169.0" },
        { name: "Spider Plant", image: SpiderPlant, price: "$169.0" },
        { name: "Aloe Vera", image: AloeveraImage, price: "$169.0" },
        { name: "Snake Plant", image: SnakePlant, price: "$169.0" },
        { name: "Peace Lily", image: PeaceLily, price: "$169.0" },
        { name: "Spider Plant", image: SpiderPlant, price: "$169.0" },
    ]);
    // const [selectedCategory, setSelectedCategory] = useState<CategoryType>();
    return (
        <div className="plant-categories-container">
            <div className="categories-wrapper">
                <h3 className="category-header">Categories</h3>
                {categoryList.map((val) => (
                    <div className="list-container">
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
                {/* <h3 className="plant-header">Popular Plants</h3>  // Navbar*/}
                <div className="plant-list-container">
                    {plants.map((plant) => (
                        <div className="plant-card">
                            <img src={plant.image} alt={plant.name} className="plant-image" />
                            <div className="plant-name">{plant.name}</div>
                            <div className="plant-price">{plant.price}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Categories;
