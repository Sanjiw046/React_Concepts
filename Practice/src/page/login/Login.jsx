import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { globalVar } from '../../constext/GlobalContext';
import './login.css'

const Login = () => {
  const navigate = useNavigate();
  const {isLogin,setLogin} = useContext(globalVar);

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
    const {data} = await axios.get('http://localhost:5050/user');
    console.log(data);
    const user = data.find((ele,index)=>{
      ele.email == form.email && ele.password == form.password
    })
    if(data){
        setLogin(true);
        setTimeout(()=>{
            navigate("/");
        }, 1500)
    }
    setForm({
      email:"",
      password:""
    })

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

        <button>LogIn</button>
        <p> Do not have an account <Link to ="/signup">Signup</Link></p>
        </form>

      </article>
    </section>
  )
}

export default Login