import React, { useState } from "react"
import NavBar from "./component/NavBar";
import HomePage from "./component/HomePage";
import Cart from "./component/Cart";
import { Toaster } from "react-hot-toast";
import Login from "./component/Login";
import Signup from "./component/Signup";
import BuyNow from "./component/BuyNow";

const APP = ()=>{

    const [cartData,setCartData] = useState(()=>JSON.parse(localStorage.getItem('cart')) || []);
    const [cartPannel,setCartPannel] = useState(false);
    const [loginPannel,setLoginPannel] = useState(false);
    const [signupPannel,setSignupPannel] = useState(false);
    const [buyPannel,setbuyPannel] = useState(false);
   
    return(
        <>
            <Toaster/>
            {loginPannel && <Login login={{loginPannel,setLoginPannel}} signup ={{signupPannel,setSignupPannel}}/>}

            {signupPannel && <Signup login={{loginPannel,setLoginPannel}} signup ={{signupPannel,setSignupPannel}}/>}

            {cartPannel && (<Cart data = {{cartPannel,setCartPannel}} cart = {{cartData,setCartData}} buy = {{buyPannel,setbuyPannel}}/>)}

            <NavBar data={{cartPannel,setCartPannel}} login ={{loginPannel,setLoginPannel}} signup={{signupPannel,setSignupPannel}}/>
            {/* in this we pass props for cart, props name can be anything, and we send data in key value pair, for pass the value we use jsx expression*/}
            {/* here we we send multiple data then we have to make it obj,i so wrap it in currly braces*/}
            <HomePage dataOfCart = {{cartData,setCartData}}/>

            {buyPannel && <BuyNow cart = {{cartData,setCartData}} buy = {{buyPannel,setbuyPannel}}/> }
        </>
    )
}
export default APP;