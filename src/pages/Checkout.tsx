import { useState, type FormEvent } from "react";
import { useNavigationState } from "../store";
import monsteraImg from "../assets/images/indoorPlants/monstera-two-tone-pot.jpg";
import herbImg from "../assets/images/indoorPlants/potted-plant-on-table.jpg";
import wateringImg from "../assets/images/indoorPlants/minimalist-oak-plant-stand.jpg";

export default function Checkout() {
  const { setCurrentPage } = useNavigationState();
  const [deliveryMethod, setDeliveryMethod] = useState<"standard" | "express">("standard");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shippingCost = deliveryMethod === "express" ? 12.0 : 0.0;
  const subtotal = 113.0;
  const tax = 9.04;
  const total = subtotal + shippingCost + tax;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="gs-page-container">
        <div className="gs-checkout-success">
          <span className="gs-badge-green">Order Confirmed</span>
          <h1>Thank you for your order, Clara!</h1>
          <p>
            Your plants are being prepared with insulated care. We sent a confirmation to{" "}
            <strong>clara@greenique.co</strong>.
          </p>
          <button
            type="button"
            className="gs-btn-primary"
            onClick={() => {
              setOrderPlaced(false);
              setCurrentPage("home");
            }}
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="gs-page-container">
      <div className="gs-checkout-header">
        <div>
          <h1>Buy Now Checkout</h1>
          <p>Complete your shipping address and payment details below.</p>
        </div>
        <div className="gs-stepper">
          <span className="gs-step active">
            <b>1</b> Shipping
          </span>
          <span className="gs-step-sep">›</span>
          <span className="gs-step active">
            <b>2</b> Delivery
          </span>
          <span className="gs-step-sep">›</span>
          <span className="gs-step">
            <b>3</b> Payment
          </span>
        </div>
      </div>

      <form className="gs-checkout-grid" onSubmit={handleSubmit}>
        <div className="gs-checkout-left">
          {/* 1. Shipping Address */}
          <section className="gs-checkout-card">
            <div className="gs-card-title">
              <span className="gs-step-num">1</span>
              <h2>Shipping Address</h2>
            </div>

            <div className="gs-form-grid-2">
              <div className="gs-input-group">
                <label htmlFor="chk-fname">First name</label>
                <input id="chk-fname" type="text" defaultValue="Clara" required />
              </div>
              <div className="gs-input-group">
                <label htmlFor="chk-lname">Last name</label>
                <input id="chk-lname" type="text" defaultValue="Vance" required />
              </div>
              <div className="gs-input-group">
                <label htmlFor="chk-email">Email address</label>
                <input id="chk-email" type="email" defaultValue="clara@greenique.co" required />
              </div>
              <div className="gs-input-group">
                <label htmlFor="chk-phone">Phone number</label>
                <input id="chk-phone" type="tel" defaultValue="(415) 890-3412" required />
              </div>
            </div>

            <div className="gs-input-group">
              <label htmlFor="chk-street">Street address</label>
              <input
                id="chk-street"
                type="text"
                defaultValue="742 Evergreen Terrace, Apt 4B"
                required
              />
            </div>

            <div className="gs-form-grid-3">
              <div className="gs-input-group">
                <label htmlFor="chk-city">City</label>
                <input id="chk-city" type="text" defaultValue="San Francisco" required />
              </div>
              <div className="gs-input-group">
                <label htmlFor="chk-state">State</label>
                <input id="chk-state" type="text" defaultValue="CA" required />
              </div>
              <div className="gs-input-group">
                <label htmlFor="chk-zip">ZIP code</label>
                <input id="chk-zip" type="text" defaultValue="94107" required />
              </div>
            </div>
          </section>

          {/* 2. Delivery Method */}
          <section className="gs-checkout-card">
            <div className="gs-card-title">
              <span className="gs-step-num">2</span>
              <h2>Delivery Method</h2>
            </div>

            <div className="gs-delivery-options">
              <label
                className={`gs-delivery-option ${deliveryMethod === "standard" ? "selected" : ""}`}
              >
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === "standard"}
                  onChange={() => setDeliveryMethod("standard")}
                />
                <div className="gs-delivery-info">
                  <div className="gs-delivery-top">
                    <strong>Standard Green Courier</strong>
                    <span className="gs-green-text">Free</span>
                  </div>
                  <p>Insulated plant-safe box · 3–5 business days</p>
                </div>
              </label>

              <label
                className={`gs-delivery-option ${deliveryMethod === "express" ? "selected" : ""}`}
              >
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === "express"}
                  onChange={() => setDeliveryMethod("express")}
                />
                <div className="gs-delivery-info">
                  <div className="gs-delivery-top">
                    <strong>Express Botanical Air</strong>
                    <span>$12.00</span>
                  </div>
                  <p>Climate-controlled · Next business day</p>
                </div>
              </label>
            </div>
          </section>

          {/* 3. Payment Details */}
          <section className="gs-checkout-card">
            <div className="gs-card-title-row">
              <div className="gs-card-title">
                <span className="gs-step-num">3</span>
                <h2>Payment Details</h2>
              </div>
              <span className="gs-encrypted-badge">Encrypted Checkout</span>
            </div>

            <div className="gs-input-group">
              <label htmlFor="chk-card-name">Cardholder name</label>
              <input id="chk-card-name" type="text" defaultValue="Clara Vance" required />
            </div>

            <div className="gs-input-group">
              <label htmlFor="chk-card-num">Card number</label>
              <input id="chk-card-num" type="text" defaultValue="4242 4242 4242 4242" required />
            </div>

            <div className="gs-form-grid-2">
              <div className="gs-input-group">
                <label htmlFor="chk-exp">Expiration date</label>
                <input id="chk-exp" type="text" defaultValue="09 / 28" required />
              </div>
              <div className="gs-input-group">
                <label htmlFor="chk-cvc">Security code (CVC)</label>
                <input id="chk-cvc" type="password" defaultValue="123" required />
              </div>
            </div>
          </section>
        </div>

        {/* Right Order Summary */}
        <aside className="gs-order-summary">
          <h2>Your Order</h2>

          <div className="gs-order-items">
            <div className="gs-order-item">
              <img src={monsteraImg} alt="Monstera Deliciosa" />
              <div>
                <strong>Monstera Deliciosa</strong>
                <span>6&quot; Ceramic Pot · Qty 1</span>
              </div>
              <b>$42.00</b>
            </div>

            <div className="gs-order-item">
              <img src={herbImg} alt="Heirloom Herb Seed Kit" />
              <div>
                <strong>Heirloom Herb Seed Kit</strong>
                <span>Seeds · Qty 2</span>
              </div>
              <b>$37.00</b>
            </div>

            <div className="gs-order-item">
              <img src={wateringImg} alt="Gooseneck Watering Can" />
              <div>
                <strong>Gooseneck Watering Can</strong>
                <span>Forest Green · Qty 1</span>
              </div>
              <b>$34.00</b>
            </div>
          </div>

          <div className="gs-totals-rows">
            <div>
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <div>
              <span>Shipping</span>
              <strong className={shippingCost === 0 ? "gs-green-text" : ""}>
                {shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}
              </strong>
            </div>
            <div>
              <span>Estimated Tax</span>
              <strong>${tax.toFixed(2)}</strong>
            </div>
          </div>

          <div className="gs-total-final">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>

          <button type="submit" className="gs-btn-primary gs-full-width">
            Place Order &amp; Pay ${total.toFixed(2)}
          </button>

          <p className="gs-guarantee-text">30-Day Healthy Plant Arrival Guarantee</p>
        </aside>
      </form>
    </div>
  );
}
