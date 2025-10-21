import React, { useContext } from 'react'
import Navbar from './component/Navbar'
import Home from './component/Home'
import GlobalContext, { globalVar } from "./globalContext/ContextFile"
import { ToastContainer } from 'react-toastify'
import Cart from './component/Cart'
import Signup from './component/Signup'
import Login from './component/Login'
import BuyNow from './component/BuyNow'
import Update from './component/Update'
import UpdateItem from './component/UpdateItem'

const App = () => {
  const {
    cartData,
    setCartData,
    cartPannel,
    setCartPannel,
    loginPannel,
    setLoginPannel,
    signupPannel,
    setSignupPannel,
    buyPannel,
    setBuyPannel,
    updatePannel,
    itemPannel,
    setItemPannel
  } = useContext(globalVar);
  return (
    <>
        <ToastContainer/>
        {cartPannel && <Cart/>}
        {loginPannel && <Login/>}
        {signupPannel && <Signup/>}
        {buyPannel && <BuyNow/>}
        {updatePannel && <Update/>}
        {itemPannel && <UpdateItem/>}
        <Navbar/>
        <Home/>
    </>
  )
}

export default App
