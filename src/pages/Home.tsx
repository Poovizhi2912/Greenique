import heroImage from "../assets/images/indoorPlants/variety-of-plants.jpeg";
import { useNavigationState } from "../store";

export default function Home() {
  const { setCurrentPage } = useNavigationState();

  const scrollToCatalog = () => {
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="home-page-wrapper" id="Home">
      <div className="home-page-container">
        <div className="left-container">
          <div className="welcome-note">WELCOME TO GREENIQUE</div>
          <p className="header-note">
            LET&apos;S MAKE A
            <br />
            BETTER <span>PLANET</span>
          </p>
          <p className="home-description">
            Browse our curated collection of indoor plants, handcrafted
            accessories, gardening tools, and heirloom seeds. Start your urban
            jungle today.
          </p>
          <div className="hero-actions">
            <button type="button" className="hero-btn hero-btn--primary" onClick={scrollToCatalog}>
              Shop Now
            </button>
            <button
              type="button"
              className="hero-btn hero-btn--secondary"
              onClick={() => setCurrentPage("plant-care")}
            >
              Explore Care Guides
            </button>
          </div>
        </div>
        <div className="image-container">
          <img src={heroImage} alt="Indoor plants in white pots on a wooden floor" />
        </div>
      </div>
    </div>
  );
}