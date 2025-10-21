import React from 'react'

const NavBar = ({data,login,signup}) => {
  const {cartPannel,setCartPannel} = data;
  const {loginPannel,setLoginPannel} = login;
  const {signupPannel,setSignupPannel} = signup;
    let itemList = ['Home','Poducts','Categories','About','Contact'];
  return (
    <div className='navbar'>
        <div className='logo'>Qspider</div>
        <ul className='item'>
            {itemList.map((item,i)=>{
                //we use 'key' so that the browser uniquely identify the the item during iteration.
                return <li key={i}>{item}</li>
            })}
        </ul>
        <div className='btn-group'>
            <button onClick={()=> {setCartPannel(!cartPannel)}}>Cart</button>
            <button onClick={()=>{setLoginPannel(!loginPannel)}}>Login</button>
        </div>
        
    </div>
  )
}

export default NavBar