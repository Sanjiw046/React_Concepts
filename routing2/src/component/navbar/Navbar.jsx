import React, { useContext, useEffect } from 'react'
import style from './navbar.module.css'
import { Link, NavLink } from 'react-router-dom'
import logo from "../../../public/adminqspiders.CaRbyeaD.svg"
import { globalVar } from '../../globalContext/GlobalContext'

const Navbar = () => {
  const {userLogin,setUserLogin} = useContext(globalVar);
  let logout = ()=>{
    localStorage.removeItem("token");
    setUserLogin(null);
  }
  
  return (
    <section className={style["navsection"]}>
        <div className={style["logodiv"]}>
            <img src={logo} className={style.images}/>
        </div>
        <div className={style["itemdiv"]}>
            <ul className={style.ulItem}>
                <NavLink to='/home/allCourses' className={style.nolink} >
                  <li className={style.navtext}>All Cources</li>
                </NavLink>
                
                <li className={style.navtext}>Online Cources</li>
                <li className={style.navtext}>Ofline Cources</li>
                <li className={style.navtext}>Corporate Training</li>
              
                <li className={style.navtext}>Contact us</li>
                
            </ul>
            
        </div>
        <div className={style.btngroup} >
          {userLogin ?  <div className={style.btngroup}>
              <NavLink to= '/home/cart' className={style.nolink} >
                <button className={style.loginbtn} >Cart</button>
              </NavLink>
              <button className={style.loginbtn} onClick={logout}>Logout</button>
            </div> :  
            <NavLink to= '/login' className={style.nolink} >
                <button className={style.loginbtn} >Login</button>
            </NavLink>}  
          </div>

    </section>
  )
}

export default Navbar