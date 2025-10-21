import React, { useContext } from 'react'
import './navbar.css'
import { Link } from 'react-router-dom'
import { globalVar } from '../constext/GlobalContext'

const Navbar = () => {
    const {isSignup,setSignup,isLogin,setLogin} = useContext(globalVar);

    const handleLogout = ()=>{
        setLogin(false);
    }
  return (
    <nav className='navbar'>
      <div className='logo'>Qspider</div>
      <ul className='item'>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/products">Products</Link></li>
      </ul>
      <div className='btn-group'>
            {isLogin || isSignup ? 
             <Link to='/login'><button onClick={handleLogout}>Logout</button></Link> :
             <Link to='/login'><button >Login</button></Link>
            }
            
      </div>
    </nav>
  )
}

export default Navbar