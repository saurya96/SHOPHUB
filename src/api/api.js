// Minimal API helpers (placeholders)
// export async function fetchProducts() {
//   try {
//     const res = await fetch('/api/products');
//     if (!res.ok) throw new Error('Network response was not ok');
//     return await res.json();
//   } catch (err) {
//     console.error('fetchProducts error:', err);
//     return [];
//   }
// }

// export async function fetchProductById(id) {
//   try {
//     const res = await fetch(`/api/products/${id}`);
//     if (!res.ok) throw new Error('Network response was not ok');
//     return await res.json();
//   } catch (err) {
//     console.error('fetchProductById error:', err);
//     return null;
//   }
// }



import axios from "axios";

const api = axios.create({
  baseURL: "https://backendapi-cwp7.onrender.com/api",
});

// Products
export const getProducts = () => api.get("/products/").then(res => res.data);
export const getProductById = (id) =>
  api.get(`/products/${id}/`).then(res => res.data);

// Cart
export const getCartItems = () => api.get("/cart/").then(res => res.data);
export const addToCart = (title, quantity, price) =>
  api.post("/cart/", { title, quantity, price });

export const updateCartItem = (id, quantity) =>
  api.put(`/cart/${id}/`, { quantity });

export const deleteCartItem = (id) =>
  api.delete(`/cart/${id}/`);
