// import React from 'react'

// export default function Navbar() {
//   return (
//     <nav style={{padding: 12, borderBottom: '1px solid #ddd'}}>
//       <a href="/" style={{marginRight:12}}>Home</a>
//       <a href="/cart">Cart</a>
//     </nav>
//   )
// }


import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>ShopHub</h2>
      <Link to="/">Home</Link>
      <Link to="/cart">Cart</Link>
    </nav>
  );
}

export default Navbar;
