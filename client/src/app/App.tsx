import Categories from "@/components/Categories";
import Footer from "@/components/Footer";
import Navbar from "@/components/layout/Navbar";
import Checkout from "@/pages/Checkout";
import Home from "@/pages/Home";
import Page from "@/pages/Page";
import Blogs from "@/pages/Blogs";
import PlantCare from "@/pages/PlantCare";
import ShopCart from "@/pages/ShopCart";
import { useLoginState, useNavigationState } from "@/store";
import "@/styles/main.scss";

function App() {
  const { isLoggedIn } = useLoginState();
  const { currentPage } = useNavigationState();

  if (isLoggedIn) {
    return <Page />;
  }

  return (
    <div className="content-container">
      <Navbar />
      {currentPage === "home" && (
        <>
          <Home />
          <Categories />
        </>
      )}
      {currentPage === "shop" && <ShopCart />}
      {currentPage === "checkout" && <Checkout />}
      {currentPage === "plant-care" && <PlantCare />}
      {currentPage === "blogs" && <Blogs />}
      <Footer />
    </div>
  );
}

export default App;