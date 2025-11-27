// import { useState } from "react";
import Plant1 from "../assets/images/Group 7432.png";
// interface CategoryType {
//     name: string;
//     value: string;
// }
export default function Home() {
    return (
        <div className="home-page-wrapper" id="Home">
            <div className="home-page-container">
                <div className="left-container">
                    <div className="welcome-note">WELCOME TO GREEN SHOP</div>
                    <p className="header-note">
                        LET’S MAKE A<br />
                        BETTER <span style={{ color: "green" }}>PLANET</span>
                    </p>
                    <p className="home-description">
                        We are an online plant shop offering a wide range of cheap and trendy
                        plants. Use our plants to create an unique Urban Jungle. Order your favorite
                        plants!
                    </p>
                    <button>Shop Now</button>
                </div>
                <div className="image-container">
                    <img src={Plant1} />
                </div>
            </div>
        </div>
    );
}
