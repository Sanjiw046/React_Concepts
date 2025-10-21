import React, { useRef } from 'react'

const Form = () => {
    const nameRef = useRef();
    const usernameRef = useRef();
    const passwordRef = useRef();

    const handleSubmit = (e)=>{
        e.preventDefault()
        console.log(nameRef.current.value)
        console.log(usernameRef.current.value)
        console.log(passwordRef.current.value)
    }
  return (
    <form className='form' onSubmit={handleSubmit}>
        <div className='inpField'>
            <label htmlFor='name'>Name</label><br/>
            <input type='text' name='name' placeholder='Enter Name' ref={nameRef}/>
        </div>
        <div className='inpField'>
            <label htmlFor='username'>Username</label><br/>
            <input type='text' name='username' placeholder='Enter username' required ref={usernameRef}/>
        </div>
        <div className='inpField'>
            <label htmlFor='password'>Password</label><br/>
            <input type='password' name='password' placeholder='Enter password' required ref={passwordRef}/>
        </div>
        <button type='submit'>Submit</button>
    </form>
  )
}

export default Form