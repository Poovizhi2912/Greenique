import { useState } from "react";
import Plant1 from "../assets/images/4575e3df52fa214db1f3ce519277860c13b11e21.png";
interface CategoryType {
  name: string;
  value: string;
}
export default function Home() {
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
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>();
  return (
    <div>
      <div className="home-page-wrapper">
        <div className="home-page-container">
          <div className="left-container">
            <div className="welcome-note">WELCOME TO GREEN SHOP</div>
            <h1 className="header-note">
              LET’S MAKE A<br />
              BETTER <span style={{ color: "green" }}>PLANET</span>
            </h1>
            <p>
              We are an online plant shop offering a wide range of cheap and
              trendy plants. Use our plants to create an unique Urban Jungle.
              Order your favorite plants!
            </p>
            <button>Shop Now</button>
          </div>
          <div className="image-container">
            <img src={Plant1} />
            <img src={Plant1} />
          </div>
        </div>
      </div>
      <div className="categories-wrarpper">
        <h3 className="category-header">Categories</h3>
        {categoryList.map((val) => (
          <div
            className="list-container"
            style={{ display: "flex", gap: "15px" }}
          >
            <div className="category-name">{val.name}</div>
            <div className="noof-value">{`(${val.value})`}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
