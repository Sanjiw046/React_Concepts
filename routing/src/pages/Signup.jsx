import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate,Link } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();
  const [signupPannel,setSignupPannel] = useState({
    name:"",
    email:"",
    password:""
  })

  const handleChange = (e)=>{
    const {name,value} = e.target;
    setSignupPannel({...signupPannel,[name]:value});
  }
  const handleSubmit = async(e)=>{
    e.preventDefault();  

    
    const response = await axios.post('http://localhost:5500/user',signupPannel);
    console.log(response);
    response.status == 201 &&
      setTimeout(() => {
        navigate("/home");
      }, 2000);
    console.log("signed up succesfully");
  }
  return (
    <div>
      <section className="auth-container">
        <article className="cartContainer">
          <form className="auth-form" onSubmit={handleSubmit}>
            <h2>SignUp</h2>

            <input
              type="text"
              name="name"
              placeholder="Full Name "
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />

            <button type="submit">SignUp</button>
            <Link to="/home">
              <p>Back to home page</p>
            </Link>
          </form>
        </article>
      </section>
    </div>
  );
}

export default Signup