// import React from 'react'
// import Navbar from '../components/Navbar'
// import { useProducts } from '../hooks/queries'

// export default function Home() {
//   const { data: products, loading } = useProducts()
//   return (
//     <div>
//       <Navbar />
//       <main style={{padding:16}}>
//         <h1>Home</h1>
//         {loading ? (
//           <p>Loading products...</p>
//         ) : (
//           <ul>
//             {products && products.map((p) => (
//               <li key={p.id}>{p.name || p.title || 'Product'}</li>
//             ))}
//           </ul>
//         )}
//       </main>
//     </div>
//   )
// }


import { useProducts, useAddToCart } from "../hooks/queries";
import { Link } from "react-router-dom";

function Home() {
  const { data, isLoading } = useProducts();
  const addToCart = useAddToCart();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      {data.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <p>₹{product.price}</p>
          <Link to={`/product/${product.id}`}>View</Link>
          <button
            onClick={() =>
              addToCart.mutate({
                title: product.title,
                quantity: 1,
                price: product.price,
              })
            }
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
