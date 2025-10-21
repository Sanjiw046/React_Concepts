import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Landing.css'   // Import the CSS file

const LandingPage = () => {
  console.log(useState())
  return (
    <div className="landing-page">
      <div className="overlay">
        <div className="content">
          <h1>Welcome to Our Website</h1>
          <p>Discover amazing features and get started now.</p>
          <Link to="/home" className="get-started-btn">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LandingPage
