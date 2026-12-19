import Categories from "@/components/Categories";
import Navbar from "@/components/layout/Navbar";
import { fetchCurrentUser } from "@/api/auth";
import Account from "@/pages/Account";
import Checkout from "@/pages/Checkout";
import Home from "@/pages/Home";
import Page from "@/pages/Page";
import Blogs from "@/pages/Blogs";
import PlantCare from "@/pages/PlantCare";
import ShopCart from "@/pages/ShopCart";
import { useCartState, useLoginState, useNavigationState } from "@/store";
import "@/styles/main.scss";
import { useEffect } from "react";

function App() {
  const { user, authReady, setUser, setAuthReady } = useLoginState();
  const { currentPage } = useNavigationState();
  const hydrateFromServer = useCartState((state) => state.hydrateFromServer);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const currentUser = await fetchCurrentUser();
      if (cancelled) {
        return;
      }
      setUser(currentUser);
      if (currentUser) {
        try {
          await hydrateFromServer();
        } catch (err) {
          console.error(err);
        }
      }
      setAuthReady(true);
    })();

    return () => {
      cancelled = true;
    };
  }, [hydrateFromServer, setAuthReady, setUser]);

  if (!authReady) {
    return (
      <div className="auth-loading">
        <span className="auth-loading-brand">GREENIQUE</span>
      </div>
    );
  }

  if (!user) {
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
      {currentPage === "account" && <Account />}
    </div>
  );
}

export default App;
