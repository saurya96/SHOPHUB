// import React from 'react'
// import Navbar from '../components/Navbar'
// import { useProduct } from '../hooks/queries'

// export default function ProductDetails({ id }) {
//   const { data: product, loading } = useProduct(id)
//   return (
//     <div>
//       <Navbar />
//       <main style={{padding:16}}>
//         <h1>Product Details</h1>
//         {loading ? <p>Loading...</p> : (
//           product ? (
//             <div>
//               <h2>{product.name || product.title}</h2>
//               <p>{product.description}</p>
//             </div>
//           ) : <p>Product not found</p>
//         )}
//       </main>
//     </div>
//   )
// }


import { useParams } from "react-router-dom";
import { useProductById, useAddToCart } from "../hooks/queries";

function ProductDetails() {
  const { id } = useParams();
  const { data, isLoading } = useProductById(id);
  const addToCart = useAddToCart();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h2>{data.title}</h2>
      <p>{data.description}</p>
      <p>₹{data.price}</p>
      <button
        onClick={() =>
          addToCart.mutate({
            title: data.title,
            quantity: 1,
            price: data.price,
          })
        }
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductDetails;

