import { useMemo, useState } from "react";
import { CartIcon, PlantCareIcon } from "../assets/icons/Icons";
import {
  CATEGORY_META,
  filterProductsByCategory,
  getCategoryCounts,
  type ProductCategory,
} from "@/api/products";
import { useCartState, useNavigationState, usePlantCareFocus } from "@/store";
import { formatInr, usdToInr } from "@/utils/currency";

const Categories = () => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("all");
  const { setCurrentPage } = useNavigationState();
  const addItem = useCartState((state) => state.addItem);
  const openPlantCareFor = usePlantCareFocus((state) => state.openPlantCareFor);

  const counts = useMemo(() => getCategoryCounts(), []);
  const visibleProducts = useMemo(
    () => filterProductsByCategory(activeCategory),
    [activeCategory],
  );

  return (
    <section className="home-catalog-section" id="catalog">
      <div className="plant-categories-container">
        <aside className="categories-wrapper">
          <h3 className="category-header">Categories</h3>
          <ul className="category-list">
            {CATEGORY_META.map((category) => (
              <li key={category.slug}>
                <button
                  type="button"
                  className={`list-container ${activeCategory === category.slug ? "active" : ""}`}
                  onClick={() => setActiveCategory(category.slug)}
                >
                  <span className="category-name">{category.name}</span>
                  <span className="noof-value">({counts[category.slug]})</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div className="plant-wrapper">
          <h3 className="plant-header">Popular Plants &amp; Supplies</h3>
          <div className="plant-list-container">
            {visibleProducts.map((product) => (
              <article className="plant-card" key={product.id}>
                <div className="plant-card-image-wrap">
                  <img src={product.image} alt={product.name} className="plant-image" />
                </div>
                <p className="plant-category-tag">{product.categoryLabel}</p>
                <h4 className="plant-name">{product.name}</h4>
                <div className="plant-card-footer">
                  <span className="plant-price">{formatInr(usdToInr(product.price))}</span>
                  <div className="plant-card-actions">
                    {product.category === "indoor-plants" && (
                      <button
                        type="button"
                        className="plant-care-btn"
                        aria-label={`Plant care for ${product.name}`}
                        title="Plant care"
                        onClick={() => {
                          openPlantCareFor({
                            id: product.id,
                            name: product.name,
                            image: product.image,
                          });
                          setCurrentPage("plant-care");
                        }}
                      >
                        <PlantCareIcon />
                      </button>
                    )}
                    <button
                      type="button"
                      className="plant-add-btn"
                      onClick={() => {
                        addItem({
                          id: product.id,
                          name: product.name,
                          subtitle: product.categoryLabel,
                          sku: product.id.toUpperCase(),
                          price: usdToInr(product.price),
                          quantity: 1,
                          image: product.image,
                        });
                        setCurrentPage("shop");
                      }}
                    >
                      <CartIcon />
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;