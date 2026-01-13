// import React from 'react'
// import Navbar from './components/Navbar'

// export default function App() {
//   return (
//     <div>
//       <Navbar />
//       <main style={{padding:16}}>
//         <h1>ShopHub</h1>
//         <p>Welcome to the ShopHub demo app.</p>
//       </main>
//     </div>
//   )
// }

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

