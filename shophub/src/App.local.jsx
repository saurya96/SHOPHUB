import React from 'react'
import Navbar from './components/Navbar'

export default function AppLocal() {
  return (
    <div>
      <Navbar />
      <main style={{padding:16}}>
        <h1>ShopHub (served from shophub)</h1>
        <p>The app is now rendering from the shophub project.</p>
      </main>
    </div>
  )
}
