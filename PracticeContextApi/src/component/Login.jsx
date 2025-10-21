import React, { useCallback, useContext, useState } from 'react'
import { globalVar } from '../globalContext/ContextFile';

const Login = () => {
  const {loginPannel,setLoginPannel} = useContext(globalVar);
  const {signupPannel,setSignupPannel} = useContext(globalVar);

  const [formData,setFormData] = useState({
    username:"",
    password:""
  })

  //onchange we use when we have to track the change in input
  const handleOnChage = (e)=>{
    // console.log(e.target);
    // we destructuring the e.target, in this we take the name which same as the value we pass with name key in input
    const {name,value} = e.target;
    // here we make the 'name' as a key and value is which we write in input field
    setFormData({...formData,[name]:value})
  }
  console.log(formData)
  return (
    <section className='loginPage' onClick={(e)=>{e.stopPropagation(); setLoginPannel(false)}} >
      <article className='loginContainer' onClick={(e)=>{e.stopPropagation()}}>
        <h1>Login Page</h1>
        <div className='username'>
          <label htmlFor='usern'>Username</label>
          {/* 'name:""' is important to given in the input field, because of whatever we pass in the name its works as key when we targeting the element */}
          <input type='text' name='username' onChange={handleOnChage}></input>
        </div>
        <div className='password'>
          <label htmlFor='pass'>password</label>
          <input type='password' name='password' placeholder='password' onChange={handleOnChage}></input>
        </div>
        <button className='submitButton'>Submit</button>
        <p>Don't have an Acount? <button onClick={()=>{setLoginPannel(false); setSignupPannel(true)}}>Signup</button></p>
      </article>
    </section>
  )
}

export default Login