import React from 'react'

const Login = ({login,signup}) => {
  const {loginPannel,setLoginPannel} = login;
  const {signupPannel,setSignupPannel} = signup;
  return (
    <section className='loginPage' onClick={(e)=>{e.stopPropagation(); setLoginPannel(false)}} >
      <article className='loginContainer' onClick={(e)=>{e.stopPropagation()}}>
        <h1>Login Page</h1>
        <div className='username'>
          <label htmlFor='usern'>Username</label>
          <input type='text' name='usern'></input>
        </div>
        <div className='password'>
          <label htmlFor='pass'>password</label>
          <input type='text' name='pass'></input>
        </div>
        <button className='submitButton'>Submit</button>
        <p>Don't have an Acount? <button onClick={()=>{setLoginPannel(false); setSignupPannel(true)}}>Signup</button></p>
      </article>
    </section>
  )
}

export default Login