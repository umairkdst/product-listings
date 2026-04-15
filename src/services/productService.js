const PRODUCTS_API_URL = "https://dummyjson.com/products?limit=100";

export async function getProducts() {
  const response = await fetch(PRODUCTS_API_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch products.");
  }

  const data = await response.json();
  return data.products ?? [];
}
