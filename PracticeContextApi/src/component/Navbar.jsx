import React,{useContext} from 'react'
import { globalVar } from '../globalContext/ContextFile';

const Navbar = () => {
    const {cartPannel,setCartPannel} = useContext(globalVar);
    const {loginPannel,setLoginPannel} = useContext(globalVar);
    const {signupPannel,setSignupPannel} = useContext(globalVar);
    const {updatePannel,setUpdatePannel} = useContext(globalVar);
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
            <button onClick={()=> {setUpdatePannel(!updatePannel)}}>Update</button>
            <button onClick={()=>{setLoginPannel(!loginPannel)}}>Login</button>
        </div>
        
    </div>
  )
}

export default Navbar