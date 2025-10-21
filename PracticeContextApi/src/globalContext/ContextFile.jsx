import React, { createContext, useState } from 'react'

export const globalVar = createContext();

const ContextFile = ({children}) => {

  console.log(globalVar);
    const {Provider } = globalVar;
    
        const [cartData,setCartData] = useState(()=>JSON.parse(localStorage.getItem('cart')) || []);
        const [cartPannel,setCartPannel] = useState(false);
        const [loginPannel,setLoginPannel] = useState(false);
        const [signupPannel,setSignupPannel] = useState(false);
        const [buyPannel,setBuyPannel] = useState(false);
        const [updatePannel,setUpdatePannel] = useState(false);
        const [itemPannel,setItemPannel] = useState(false);

        const contextValue = {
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
        setUpdatePannel,
        itemPannel,
        setItemPannel
      };
  return (
    <Provider value={contextValue}>
        {children}
    </Provider>
  )
}

export default ContextFile