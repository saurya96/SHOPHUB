import React from 'react'

export default function Navbar() {
  return (
    <nav style={{padding: 12, borderBottom: '1px solid #ddd'}}>
      <a href="/">Home</a>
      <a href="/cart" style={{marginLeft:12}}>Cart</a>
    </nav>
  )
}
