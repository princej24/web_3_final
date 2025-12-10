import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner container">
        <h1 className="brand">GameCatalog</h1>
        <div className="links">
          <NavLink to="/" end className={({isActive})=> isActive? 'active':''}>Games</NavLink>
          <NavLink to="/publishers" className={({isActive})=> isActive? 'active':''}>Publishers</NavLink>
          <NavLink to="/reviews" className={({isActive})=> isActive? 'active':''}>Reviews</NavLink>
        </div>
      </div>
    </nav>
  )
}
