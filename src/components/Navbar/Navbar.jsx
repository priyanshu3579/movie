import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <nav className='navbar'>
        <h1>Movie</h1>
        <div className="nav_link">
            <a href="#popular">Popular</a>
            <a href="#top_rated">Top Rated</a>
            <a href="#upcoming">Upcoming</a>
        </div>
    </nav>
  )
}

export default Navbar