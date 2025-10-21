import React from 'react'

const Signup = ({login,signup}) => {
  const {loginPannel,setLoginPannel} = login;
  const {signupPannel,setSignupPannel} = signup;
  return (
    <section className='signupPage' onClick={(e)=>{e.stopPropagation(); setSignupPannel(false)}} >
      <article className='signupContainer' onClick={(e)=>{e.stopPropagation()}}>
        <h1>Signup Page</h1>
        <div className='name'>
          <label htmlFor='usern'>Name</label>
          <input type='text' name='usern'></input>
        </div>
        <div className='username'>
          <label htmlFor='usern'>Username</label>
          <input type='text' name='usern'></input>
        </div>
        <div className='password'>
          <label htmlFor='pass'>password</label>
          <input type='text' name='pass'></input>
        </div>
        <button className='submitButton'>Submit</button>
        <p>Alredy have an Acount? <button onClick={()=>{setLoginPannel(true); setSignupPannel(false)}}>Login</button></p>
      </article>
    </section>
  )
}

export default Signup