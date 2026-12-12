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
      <div className="detail-container">
        <div className="title">Greenique</div>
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
          <div className="contact">contact@greenique.com</div>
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
