import axios from 'axios';
import React, { useContext, useState } from 'react'
import { useNavigate,Link } from 'react-router-dom';
import './signup.css'
import { globalVar } from '../../constext/GlobalContext';

const Signup = () => {
  const navigate = useNavigate();
  const {isSignup,setSignup} = useContext(globalVar);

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

    
    const response = await axios.post('http://localhost:5050/user',signupPannel);
    console.log(response);
    if(response.status==201){
        setSignup(true);
    }

    response.status == 201 &&
      setTimeout(() => {
        navigate("/");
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
            <Link to="/">
              <p>Back to home page</p>
            </Link>
          </form>
        </article>
      </section>
    </div>
  );
}

export default Signup