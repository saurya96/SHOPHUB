// import React from 'react'
// import Navbar from '../components/Navbar'

// export default function Cart() {
//   return (
//     <div>
//       <Navbar />
//       <main style={{padding:16}}>
//         <h1>Your Cart</h1>
//         <p>Cart is empty.</p>
//       </main>
//     </div>
//   )
// }


import {
  useCart,
  useUpdateCartItem,
  useDeleteCartItem,
} from "../hooks/queries";

function Cart() {
  const { data } = useCart();
  const updateItem = useUpdateCartItem();
  const deleteItem = useDeleteCartItem();

  if (!data || data.length === 0)
    return <h3>Your cart is empty</h3>;

  const subtotal = data.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>
          <h4>{item.title}</h4>
          <button
            disabled={item.quantity === 1}
            onClick={() =>
              updateItem.mutate({
                id: item.id,
                quantity: item.quantity - 1,
              })
            }
          >
            -
          </button>
          {item.quantity}
          <button
            onClick={() =>
              updateItem.mutate({
                id: item.id,
                quantity: item.quantity + 1,
              })
            }
          >
            +
          </button>
          <button onClick={() => deleteItem.mutate(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Subtotal: ₹{subtotal}</h3>
      <h3>Tax: ₹{tax}</h3>
      <h2>Total: ₹{total}</h2>
    </div>
  );
}

export default Cart;
