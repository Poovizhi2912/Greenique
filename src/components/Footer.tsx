import { useState } from "react";
import {
  CallIcon,
  EmailIcon,
  GardenCare,
  LocationIcon,
  PlantRevolutionIcon,
  WateringGardern,
} from "../assets/icons/Icons";
type FooterType = {
  title: string;
  children: string[];
};
export default function Footer() {
  const [footerData] = useState<FooterType[]>([
    {
      title: "My Account",
      children: [
        "My Account",
        "Our Stores",
        "Contact us",
        "Career",
        "Specials",
      ],
    },
    {
      title: "Help & Guide",
      children: [
        "Help Center",
        "How to buy",
        "Shipping & Delivery",
        "Product Policy",
        "How to Return",
      ],
    },
    {
      title: "Categories",
      children: [
        "House Plants",
        "Potter Plants",
        "Seeds",
        "Small Plants",
        "Accessories",
      ],
    },
  ]);
  return (
    <div className="footer-wrapper">
      <div className="footer-container">
        <div className="plant-footer">
          <div className="plant-footer-container">
            <GardenCare />
            <div className="footer-plant-title">Garden Care</div>
            <div className="footer-plant-description">
              We are an online plant shop offering a wide range of cheap and
              trendy plants
            </div>
          </div>
          <hr />
          <div className="plant-footer-container">
            <PlantRevolutionIcon />
            <div className="footer-plant-title">Plant Revolution</div>
            <div className="footer-plant-description">
              {" "}
              We are an online plant shop offering a wide range of cheap and
              trendy plants
            </div>
          </div>
          <hr />
          <div className="plant-footer-container">
            <WateringGardern />
            <div className="footer-plant-title">Watering Gardern</div>
            <div className="footer-plant-description">
              {" "}
              We are an online plant shop offering a wide range of cheap and
              trendy plants
            </div>
          </div>
        </div>
        <div className="newletter-container">
          <div className="title">Would you like to join newsletter?</div>
          <div className="join-button-container">
            <input type="text" placeholder="Enter your email address..." />
            <button>Join</button>
          </div>
          <div className="newsletter-description">
            We usually post offers and challenges in newsletter. We’re your
            online houseplant destination. We offer a wide range of houseplants
            and accessories shipped directly from our (green)house to yours!{" "}
          </div>
        </div>
      </div>
      <div className="detail-container">
        <div className="title">Green Shop</div>
        <div className="location-container">
          <div className="location-icon">
            <LocationIcon />
          </div>
          <div className="loction">
            70 West Buckingham Ave. Farmingdale, NY 11735
          </div>
        </div>
        <div className="contact-container">
          <div className="mail-icon">
            <EmailIcon />
          </div>
          <div className="contact">contact@greenshop.com</div>
        </div>
        <div className="number-container">
          <div className="number-icon">
            <CallIcon />
          </div>
          <div className="number">+88 01911 717 490</div>
        </div>
      </div>
      <div className="footer-data-container">
        {footerData?.map((val) => (
          <div className="footer-data">
            <div className="footerData-title">{val.title}</div>
            {val.children.map((res: any) => (
              <div>{res}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
