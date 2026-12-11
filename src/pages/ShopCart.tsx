import { useState } from "react";
import { useNavigationState } from "../store";
import monsteraImg from "../assets/images/indoorPlants/monstera-two-tone-pot.jpg";
import herbImg from "../assets/images/indoorPlants/potted-plant-on-table.jpg";
import wateringImg from "../assets/images/indoorPlants/minimalist-oak-plant-stand.jpg";
import potImg from "../assets/images/indoorPlants/counter-bowl-plant.jpeg";

interface CartItemData {
  id: string;
  name: string;
  subtitle: string;
  sku: string;
  price: number;
  quantity: number;
  image: string;
}

const INITIAL_CART: CartItemData[] = [
  {
    id: "monstera",
    name: "Monstera Deliciosa",
    subtitle: 'Indoor Plants · 6" Ceramic Pot',
    sku: "GS-MON-06",
    price: 42.0,
    quantity: 1,
    image: monsteraImg,
  },
  {
    id: "herb-kit",
    name: "Heirloom Herb Seed Kit",
    subtitle: "Seeds · Basil, Mint & Rosemary",
    sku: "GS-SED-14",
    price: 18.5,
    quantity: 2,
    image: herbImg,
  },
  {
    id: "watering-can",
    name: "Gooseneck Watering Can",
    subtitle: "Gardening · Matte Forest Green (1L)",
    sku: "GS-GAR-03",
    price: 34.0,
    quantity: 1,
    image: wateringImg,
  },
];

const POT_OPTIONS = [
  { label: '4" Nursery', price: 28.0 },
  { label: '6" Ceramic', price: 42.0 },
  { label: '8" Floor', price: 68.0 },
];

export default function ShopCart() {
  const { setCurrentPage } = useNavigationState();
  const [selectedPot, setSelectedPot] = useState(1);
  const [cartItems, setCartItems] = useState<CartItemData[]>(INITIAL_CART);
  const [coupon, setCoupon] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * discountRate;
  const taxable = subtotal - discount;
  const tax = taxable * 0.08;
  const total = taxable + tax;

  const updateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddFeatured = () => {
    const pot = POT_OPTIONS[selectedPot];
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === `monstera-${pot.label}`);
      if (existing) {
        return prev.map((i) =>
          i.id === `monstera-${pot.label}` ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: `monstera-${pot.label}`,
          name: "Monstera Deliciosa",
          subtitle: `Indoor Plants · ${pot.label} Pot`,
          sku: "GS-MON-06",
          price: pot.price,
          quantity: 1,
          image: monsteraImg,
        },
      ];
    });
  };

  const handleAddAccessory = () => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === "sage-pot");
      if (existing) {
        return prev.map((i) => (i.id === "sage-pot" ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          id: "sage-pot",
          name: "Sage Ribbed Pot",
          subtitle: "Accessories · Ceramic Planter",
          sku: "GS-POT-11",
          price: 24.0,
          quantity: 1,
          image: potImg,
        },
      ];
    });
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

      {/* Featured Product Banner */}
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
              <span className="gs-featured-price">${POT_OPTIONS[selectedPot].price.toFixed(2)}</span>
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

      {/* Cart & Totals Grid */}
      <div className="gs-cart-grid">
        <div className="gs-cart-left">
          <div className="gs-cart-header">
            <h2>Your Cart ({totalItems} items)</h2>
            <span className="gs-free-shipping">Free shipping unlocked</span>
          </div>

          <div className="gs-cart-list">
            {cartItems.map((item) => (
              <div key={item.id} className="gs-cart-item">
                <img src={item.image} alt={item.name} className="gs-cart-thumb" />
                <div className="gs-cart-item-info">
                  <h3>{item.name}</h3>
                  <p>{item.subtitle}</p>
                  <span>SKU: {item.sku}</span>
                </div>

                <div className="gs-qty-control">
                  <button type="button" onClick={() => updateQty(item.id, -1)} aria-label="Decrease quantity">
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => updateQty(item.id, 1)} aria-label="Increase quantity">
                    +
                  </button>
                </div>

                <div className="gs-cart-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

                <button
                  type="button"
                  className="gs-remove-btn"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  🗑
                </button>
              </div>
            ))}
          </div>

          <div className="gs-accessories-section">
            <h3>Pair with Accessories</h3>
            <div className="gs-accessory-card">
              <div className="gs-accessory-left">
                <img src={potImg} alt="Sage Ribbed Pot" />
                <div>
                  <strong>Sage Ribbed Pot</strong>
                  <span>$24.00</span>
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
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            {discount > 0 && (
              <div>
                <span>Discount (10%)</span>
                <strong className="gs-green-text">−${discount.toFixed(2)}</strong>
              </div>
            )}
            <div>
              <span>Shipping</span>
              <strong className="gs-green-text">Free</strong>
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

          <button
            type="button"
            className="gs-btn-primary gs-full-width"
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
