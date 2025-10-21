import React from 'react'
import { Link } from 'react-router-dom';

const Navbar1 = () => {
  
  return (
    <nav className='navbar'>
      <div className='logo'>Qspider</div>
      <ul className='item'>
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/products">Products</Link></li>
      </ul>
      <div className='btn-group'>
            <button >Cart</button>
            <button >Update</button>
            <Link to='/login'><button >Login</button></Link>
            
      </div>
    </nav>
  )
}

export default Navbar1