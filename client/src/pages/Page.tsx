import { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import plantImage from "../assets/images/indoorPlants/monstera-two-tone-pot.jpg";

type SelectedType = "Login" | "Register";

export default function Page() {
  const [selectedState, setSelectedState] = useState<SelectedType>("Login");

  const isLogin = selectedState === "Login";

  return (
    <div className="auth-page">
      <header className="auth-topbar">
        <div className="auth-brand">
          <span className="auth-brand-badge" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
          </span>
          <span className="auth-brand-text">GREENIQUE</span>
        </div>
      </header>

      <main className="auth-main">
        <div className="auth-card">
          <section className="auth-promo-panel">
            <div className="auth-promo-content">
              <span className="auth-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                </svg>
                {isLogin ? "Indoor Plants & Botanicals" : "Member Perks"}
              </span>

              <h2>
                {isLogin
                  ? "Welcome back to your urban jungle."
                  : "Grow your indoor sanctuary with us."}
              </h2>

              <p>
                {isLogin
                  ? "Track live plant deliveries, manage your care calendar, and reorder heirloom seeds and soil blends."
                  : "Get 10% off your first plant, pot, or seed order plus complimentary repotting guides for every species."}
              </p>
            </div>

            <div className="auth-promo-image-wrap">
              <img
                src={plantImage}
                alt="Indoor potted plants in sunlight"
                className="auth-promo-image"
              />
            </div>
          </section>

          <section className="auth-form-section">
            {isLogin ? (
              <Login onSwitchToRegister={() => setSelectedState("Register")} />
            ) : (
              <Register onSwitchToLogin={() => setSelectedState("Login")} />
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
