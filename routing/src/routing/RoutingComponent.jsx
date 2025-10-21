import React from 'react'
import { BrowserRouter, Route,Routes } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';
import Home from '../component/Home';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import About from '../component/About';
import Contact from '../component/Contact';

const RoutingComponent = () => {
  return (
    <>
    {/* when we have multiple routes then we have to wrap it in <Routes> </Routes> Component */}
       <Routes>
        <Route path='/' element={<LandingPage/>}/>
            <Route path='/home' element={<Home/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='/signup' element={<Signup/>}/>
            <Route path='/about' element={<About/>}/>
            <Route path='/contact' element={<Contact/>}/>
       </Routes>
       </>
  )
}

export default RoutingComponent