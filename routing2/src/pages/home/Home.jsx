import React, { useEffect, useState } from 'react'
import Navbar from '../../component/navbar/Navbar'
import style from './home.module.css'
import Footer from '../../component/footer/Footer'
import axios from 'axios';
import { Outlet } from 'react-router-dom';


const Home = () => {


  return (
    <>
      <Navbar/>
      <section className={style['section']}>
        <article className={style['fronthome']}>
          <div className={style['fronthomefirst']}>
            <div className={style['firsthalf']}>
              <div className={style['homeText']}>Largest Software</div>
              <h3 className={style['homeText']}>Training Organization</h3>
              <p>World's premier software training institution, dedicated to bridging the gap between industry demands and academic curricula. With centers worldwide, Qspiders provides a platform for young minds to cultivate successful careers.</p>
              <button>Book a Demo</button>
            </div>

            <div className={style['secondhalf']}>
              <img src='landingHomeImg.png'/>
            </div>
          </div>
        </article>
      </section>
      <Footer/>
      <Outlet/>
    </>
    
  )
}

export default Home