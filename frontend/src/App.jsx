import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Publishers from './pages/Publishers'
import Games from './pages/Games'
import Reviews from './pages/Reviews'

export default function App() {
  return (
    <div className="app-root">
      <Nav />
      <main className="container">
        <Routes>
          <Route path="/" element={<Games />} />
          <Route path="/publishers" element={<Publishers />} />
          <Route path="/reviews" element={<Reviews />} />
        </Routes>
      </main>
    </div>
  )
}
