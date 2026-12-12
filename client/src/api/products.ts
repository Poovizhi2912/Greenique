import {
  filterProductsByCategory,
  getCategoryCounts,
  type ProductCategory,
  type ShopProduct,
} from "@/data/products";

/**
 * Product reads — local catalog today; swap internals for apiClient('/products') later.
 */
export async function fetchProducts(category: ProductCategory = "all"): Promise<ShopProduct[]> {
  return filterProductsByCategory(category);
}

export async function fetchCategoryCounts(): Promise<Record<ProductCategory, number>> {
  return getCategoryCounts();
}

export {
  CATEGORY_META,
  filterProductsByCategory,
  getCategoryCounts,
  type ProductCategory,
  type ShopProduct,
} from "@/data/products";