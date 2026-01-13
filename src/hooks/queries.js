// import { useState, useEffect } from 'react'
// import { fetchProducts, fetchProductById } from '../api/api'

// export function useProducts() {
//   const [data, setData] = useState([])
//   const [loading, setLoading] = useState(true)
//   useEffect(() => {
//     let mounted = true
//     fetchProducts().then((res) => {
//       if (mounted) setData(res)
//     }).finally(() => mounted && setLoading(false))
//     return () => { mounted = false }
//   }, [])
//   return { data, loading }
// }

// export function useProduct(id) {
//   const [data, setData] = useState(null)
//   const [loading, setLoading] = useState(true)
//   useEffect(() => {
//     if (!id) return
//     let mounted = true
//     fetchProductById(id).then((res) => {
//       if (mounted) setData(res)
//     }).finally(() => mounted && setLoading(false))
//     return () => { mounted = false }
//   }, [id])
//   return { data, loading }
// }


import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getProducts,
  getProductById,
  getCartItems,
  addToCart,
  updateCartItem,
  deleteCartItem,
} from "../api/api";

// PRODUCTS
export const useProducts = () =>
  useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

export const useProductById = (id) =>
  useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id),
    enabled: !!id,
  });

// CART
export const useCart = () =>
  useQuery({
    queryKey: ["cart"],
    queryFn: getCartItems,
  });

export const useAddToCart = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ title, quantity, price }) =>
      addToCart(title, quantity, price),
    onSuccess: () => queryClient.invalidateQueries(["cart"]),
  });
};

export const useUpdateCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, quantity }) => updateCartItem(id, quantity),
    onSuccess: () => queryClient.invalidateQueries(["cart"]),
  });
};

export const useDeleteCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => deleteCartItem(id),
    onSuccess: () => queryClient.invalidateQueries(["cart"]),
  });
};
