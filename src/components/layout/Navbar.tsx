import { CartIcon, LogInIcon, SearchIcon } from "../../assets/icons/Icons";
import { useLoginState, useNavigationState } from "../../store";

export default function Navbar() {
  const { isLoggedIn, setIsLoggedIn } = useLoginState();
  const { currentPage, setCurrentPage } = useNavigationState();

  return (
    <header className="nav-bar-wrapper">
      <div className="logo-container" onClick={() => setCurrentPage("home")}>
        <span className="logo-badge" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
          </svg>
        </span>
        <span className="logo-text">GREENIQUE</span>
      </div>

      <nav className="nav-bar-container" aria-label="Main navigation">
        <button
          type="button"
          className={currentPage === "home" ? "active" : ""}
          onClick={() => setCurrentPage("home")}
        >
          Home
        </button>
        <button
          type="button"
          className={currentPage === "shop" || currentPage === "checkout" ? "active" : ""}
          onClick={() => setCurrentPage("shop")}
        >
          Shop
        </button>
        <button
          type="button"
          className={currentPage === "plant-care" ? "active" : ""}
          onClick={() => setCurrentPage("plant-care")}
        >
          Plant Care
        </button>
        <a href="#Blogs" onClick={() => setCurrentPage("home")}>
          Blogs
        </a>
      </nav>

      <div className="right-side-container">
        {currentPage === "checkout" ? (
          <button
            type="button"
            className="nav-icon-btn"
            onClick={() => setCurrentPage("shop")}
            style={{ fontSize: "13px", fontWeight: 500, gap: "6px", padding: "6px 12px" }}
          >
            ← Back to Cart
          </button>
        ) : (
          <>
            <button type="button" className="nav-icon-btn" aria-label="Search">
              <SearchIcon />
            </button>
            <button
              type="button"
              className="nav-icon-btn"
              aria-label="Shopping Cart"
              onClick={() => setCurrentPage("shop")}
            >
              <CartIcon />
              <span className="nav-cart-badge">4</span>
            </button>
          </>
        )}

        <button
          type="button"
          className="nav-login-btn"
          onClick={() => setIsLoggedIn(!isLoggedIn)}
        >
          <LogInIcon />
          Login
        </button>
      </div>
    </header>
  );
}
