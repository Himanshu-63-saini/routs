import React from 'react'
import logo from '../../src/assets/Images/logo.png'
import { Link } from 'react-router-dom'
function Header() {
  return (
    <>
     <header>
          <div className='logo'>
          <img src=
          {logo} alt="" />
          </div>
    
    
    
          <div className='menu'>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/contact">Contact</Link></li>

             
            </ul>
          </div>
        </header>
        </>
  )
  
}


export default Header