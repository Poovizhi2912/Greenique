import { useState } from "react";
import { useCartState, useNavigationState } from "@/store";
import { formatInr } from "@/utils/currency";
import monsteraImg from "../assets/images/indoorPlants/monstera-two-tone-pot.jpg";
import potImg from "../assets/images/indoorPlants/counter-bowl-plant.jpeg";

const POT_OPTIONS = [
  { label: '4" Nursery', price: 2300 },
  { label: '6" Ceramic', price: 3499 },
  { label: '8" Floor', price: 5699 },
];

const ACCESSORY_SAGE_POT = {
  id: "sage-pot",
  name: "Sage Ribbed Pot",
  subtitle: "Accessories · Ceramic Planter",
  sku: "GS-POT-11",
  price: 1999,
  image: potImg,
};

export default function ShopCart() {
  const { setCurrentPage } = useNavigationState();
  const { items: cartItems, addItem, updateQuantity, removeItem } = useCartState();
  const [selectedPot, setSelectedPot] = useState(1);
  const [coupon, setCoupon] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * discountRate;
  const taxable = subtotal - discount;
  const tax = taxable * 0.18;
  const total = taxable + tax;

  const handleAddFeatured = () => {
    const pot = POT_OPTIONS[selectedPot];
    const id = `monstera-${pot.label}`;
    addItem({
      id,
      name: "Monstera Deliciosa",
      subtitle: `Indoor Plants · ${pot.label} Pot`,
      sku: "GS-MON-06",
      price: pot.price,
      quantity: 1,
      image: monsteraImg,
    });
  };

  const handleAddAccessory = () => {
    addItem({ ...ACCESSORY_SAGE_POT, quantity: 1 });
  };

  const handleApplyCoupon = () => {
    if (coupon.trim().toUpperCase() === "GREEN10") {
      setDiscountRate(0.1);
      setCouponMsg("10% discount applied!");
    } else {
      setDiscountRate(0);
      setCouponMsg("Invalid code. Try GREEN10.");
    }
  };

  return (
    <div className="gs-page-container">
      <nav className="gs-breadcrumb" aria-label="Breadcrumb">
        <button type="button" onClick={() => setCurrentPage("home")}>
          Home
        </button>
        <span>›</span>
        <button type="button" onClick={() => setCurrentPage("shop")}>
          Shop
        </button>
        <span>›</span>
        <strong>Shopping Cart</strong>
      </nav>

      <section className="gs-featured-card">
        <div className="gs-featured-image-wrap">
          <img src={monsteraImg} alt="Monstera Deliciosa" />
        </div>

        <div className="gs-featured-info">
          <div className="gs-featured-meta-row">
            <span className="gs-badge-green">Indoor Plants · In Stock</span>
            <span className="gs-sku">SKU: GS-MON-06</span>
          </div>

          <h1>Monstera Deliciosa</h1>
          <p className="gs-featured-desc">
            Known for its iconic split leaves, this lush tropical houseplant thrives in bright
            indirect light and comes potted in breathable organic mix.
          </p>

          <div className="gs-featured-options-row">
            <div>
              <span className="gs-option-label">Pot Size</span>
              <div className="gs-pot-pills">
                {POT_OPTIONS.map((opt, idx) => (
                  <button
                    key={opt.label}
                    type="button"
                    className={`gs-pot-pill ${selectedPot === idx ? "active" : ""}`}
                    onClick={() => setSelectedPot(idx)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="gs-price-block">
              <span className="gs-option-label">Price</span>
              <span className="gs-featured-price">{formatInr(POT_OPTIONS[selectedPot].price)}</span>
            </div>
          </div>

          <div className="gs-featured-actions">
            <button type="button" className="gs-btn-primary" onClick={handleAddFeatured}>
              Add to Cart
            </button>
            <button
              type="button"
              className="gs-btn-outline"
              onClick={() => setCurrentPage("checkout")}
            >
              Buy Now
            </button>
          </div>
        </div>
      </section>

      <div className="gs-cart-grid">
        <div className="gs-cart-left">
          <div className="gs-cart-header">
            <h2>Your Cart ({totalItems} items)</h2>
            {totalItems > 0 && <span className="gs-free-shipping">Free shipping unlocked</span>}
          </div>

          <div className="gs-cart-list">
            {cartItems.length === 0 ? (
              <p className="gs-cart-empty">
                Your cart is empty. Add items using <strong>Add to Cart</strong> above or from the
                home catalog.
              </p>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="gs-cart-item">
                  <img src={item.image} alt={item.name} className="gs-cart-thumb" />
                  <div className="gs-cart-item-info">
                    <h3>{item.name}</h3>
                    <p>{item.subtitle}</p>
                    <span>SKU: {item.sku}</span>
                  </div>

                  <div className="gs-qty-control">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <div className="gs-cart-item-price">{formatInr(item.price * item.quantity)}</div>

                  <button
                    type="button"
                    className="gs-remove-btn"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    🗑
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="gs-accessories-section">
            <h3>Pair with Accessories</h3>
            <div className="gs-accessory-card">
              <div className="gs-accessory-left">
                <img src={potImg} alt="Sage Ribbed Pot" />
                <div>
                  <strong>Sage Ribbed Pot</strong>
                  <span>{formatInr(ACCESSORY_SAGE_POT.price)}</span>
                </div>
              </div>
              <button type="button" className="gs-btn-outline-sm" onClick={handleAddAccessory}>
                + Add
              </button>
            </div>
          </div>
        </div>

        <aside className="gs-cart-totals">
          <h2>Cart Totals</h2>
          <label className="gs-coupon-label" htmlFor="coupon-input">
            Coupon Code (try GREEN10)
          </label>
          <div className="gs-coupon-row">
            <input
              id="coupon-input"
              type="text"
              placeholder="Enter coupon code"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
            />
            <button type="button" onClick={handleApplyCoupon}>
              Apply
            </button>
          </div>
          {couponMsg && <p className="gs-coupon-msg">{couponMsg}</p>}

          <div className="gs-totals-rows">
            <div>
              <span>Subtotal</span>
              <strong>{formatInr(subtotal)}</strong>
            </div>
            {discount > 0 && (
              <div>
                <span>Discount (10%)</span>
                <strong className="gs-green-text">−{formatInr(discount)}</strong>
              </div>
            )}
            <div>
              <span>Shipping</span>
              <strong className="gs-green-text">Free</strong>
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

          <button
            type="button"
            className="gs-btn-primary gs-full-width"
            disabled={cartItems.length === 0}
            onClick={() => setCurrentPage("checkout")}
          >
            Proceed to Buy Now →
          </button>

          <button
            type="button"
            className="gs-continue-link"
            onClick={() => setCurrentPage("home")}
          >
            Continue Shopping
          </button>
        </aside>
      </div>
    </div>
  );
}