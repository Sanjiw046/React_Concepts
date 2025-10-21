import React, { useContext, useState } from 'react'
import Signup from './Signup';
import { Link, useNavigate } from 'react-router-dom';
import { globalVar } from '../context/GlobalContext';
import axios from 'axios';


const Login = () => {
  const navigate = useNavigate();
  const {loginPannel,setLoginPannel} = useContext(globalVar);

   const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e)=>{
    const {name,value} = e.target;
    setForm({...form,[name]:value});
  }

  const getLonin = async(e)=>{
    e.preventDefault();
    const {data} = await axios.get('http://localhost:5500/user');
    console.log(data);
    const user = data.find((ele,index)=>{
      ele.email == form.email && ele.password == form.password
    })
    setLoginPannel(user)
    setForm({
      email:"",
      password:""
    })

    loginPannel !== undefined && setTimeout(()=>{
       navigate("/home")
    }, 1500)
  }
  return (
    <section className='login'>
      <article className='art-login'>
        <form action="" className='login-form' onSubmit={getLonin}>
        <h2>Login</h2>
        <input
          type='email'
          name='email'
          placeholder='email'
          onChange={handleChange}
          value={form.email}
          required
        />

        <input
          type='password'
          name='password'
          placeholder='password'
          onChange={handleChange}
          value={form.password}
          required
        />

        <button>SingnIn</button>
        <p> Do not have an account <Link to ="/signup">Signup</Link></p>
        </form>

      </article>
    </section>
  )
}

export default Login