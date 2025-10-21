import React, { useContext, useState } from 'react'
import { globalVar } from '../globalContext/ContextFile';

const Signup = () => {
  const {loginPannel,setLoginPannel} = useContext(globalVar);
  const {signupPannel,setSignupPannel} = useContext(globalVar);

  const [formData,setFormData] = useState({
    name:"",
    username:"",
    password:""
  })

  const handleOnChage = (e)=>{
    const {name,value} = e.target;
    setFormData({...formData,[name]:value});
  }
  console.log(formData)

  return (
    <section className='signupPage' onClick={(e)=>{e.stopPropagation(); setSignupPannel(false)}} >
      <article className='signupContainer' onClick={(e)=>{e.stopPropagation()}}>
        <h1>Signup Page</h1>
        <div className='name'>
          <label htmlFor='name'>Name</label>
          <input type='text' name='name' onChange={handleOnChage}></input>
        </div>
        <div className='username'>
          <label htmlFor='username'>Username</label>
          <input type='text' name='username' onChange={handleOnChage}></input>
        </div>
        <div className='password'>
          <label htmlFor='password'>password</label>
          <input type='text' name='password' onChange={handleOnChage}></input>
        </div>
        <button className='submitButton'>Submit</button>
        <p>Alredy have an Acount? <button onClick={()=>{setLoginPannel(true); setSignupPannel(false)}}>Login</button></p>
      </article>
    </section>
  )
}

export default Signup