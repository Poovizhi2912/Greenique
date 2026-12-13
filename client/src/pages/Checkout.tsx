import { useState, type FormEvent } from "react";
import { useCartState, useNavigationState } from "@/store";
import { formatInr, usdToInr } from "@/utils/currency";

const EXPRESS_SHIPPING_INR = usdToInr(12);

export default function Checkout() {
  const { items } = useCartState();
  const { setCurrentPage } = useNavigationState();
  const [deliveryMethod, setDeliveryMethod] = useState<"standard" | "express">("standard");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shippingCost = deliveryMethod === "express" ? EXPRESS_SHIPPING_INR : 0;
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.18;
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

  if (items.length === 0) {
    return (
      <div className="gs-page-container">
        <div className="gs-checkout-success">
          <h1>Your cart is empty</h1>
          <p>Add items from the shop before checkout.</p>
          <button type="button" className="gs-btn-primary" onClick={() => setCurrentPage("shop")}>
            Go to Shop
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
            </div>

            <div className="gs-input-group">
              <label htmlFor="chk-email">Email address</label>
              <input id="chk-email" type="email" defaultValue="clara@greenique.co" required />
            </div>

            <div className="gs-input-group">
              <label htmlFor="chk-address">Street address</label>
              <input id="chk-address" type="text" defaultValue="124 Bloomfield Avenue" required />
            </div>

            <div className="gs-form-grid-3">
              <div className="gs-input-group">
                <label htmlFor="chk-city">City</label>
                <input id="chk-city" type="text" defaultValue="Brookhaven" required />
              </div>
              <div className="gs-input-group">
                <label htmlFor="chk-state">State</label>
                <input id="chk-state" type="text" defaultValue="GA" required />
              </div>
              <div className="gs-input-group">
                <label htmlFor="chk-zip">ZIP</label>
                <input id="chk-zip" type="text" defaultValue="30319" required />
              </div>
            </div>
          </section>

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
                    <span>{formatInr(EXPRESS_SHIPPING_INR)}</span>
                  </div>
                  <p>Climate-controlled · Next business day</p>
                </div>
              </label>
            </div>
          </section>

          <section className="gs-checkout-card">
            <div className="gs-card-title">
              <span className="gs-step-num">3</span>
              <h2>Payment Details</h2>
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

        <aside className="gs-order-summary">
          <h2>Your Order</h2>

          <div className="gs-order-items">
            {items.map((item) => (
              <div key={item.id} className="gs-order-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <strong>{item.name}</strong>
                  <span>
                    {item.subtitle} · Qty {item.quantity}
                  </span>
                </div>
                <b>{formatInr(item.price * item.quantity)}</b>
              </div>
            ))}
          </div>

          <div className="gs-totals-rows">
            <div>
              <span>Subtotal</span>
              <strong>{formatInr(subtotal)}</strong>
            </div>
            <div>
              <span>Shipping</span>
              <strong className={shippingCost === 0 ? "gs-green-text" : ""}>
                {shippingCost === 0 ? "Free" : formatInr(shippingCost)}
              </strong>
            </div>
            <div>
              <span>GST (18%)</span>
              <strong>{formatInr(tax)}</strong>
            </div>
          </div>

          <div className="gs-total-final">
            <span>Total</span>
            <strong>{formatInr(total)}</strong>
          </div>

          <button type="submit" className="gs-btn-primary gs-full-width">
            Place Order &amp; Pay {formatInr(total)}
          </button>

          <p className="gs-guarantee-text">30-Day Healthy Plant Arrival Guarantee</p>
        </aside>
      </form>
    </div>
  );
}