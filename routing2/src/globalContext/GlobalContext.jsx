import { jwtDecode } from 'jwt-decode';
import React, { createContext, useEffect, useState } from 'react'

export  const globalVar = createContext();
const GlobalContext = ({children}) => {
    const {Provider} = globalVar;
    const [showLoader,setShowLoader] = useState(false);
    const [userLogin,setUserLogin]=  useState(null);
    const [user,setUser]=  useState(null);

    const dologin = ()=>{
      const token = localStorage.getItem("token");
      if(token){
        setUserLogin(token);
        const decryptedToken = jwtDecode(token);
        setUser(decryptedToken);
      }
    }
    useEffect(()=>{
      dologin();
    },[])
  return (
    <Provider value={{showLoader,setShowLoader,userLogin,setUserLogin,user,setUser}}>
        {children}
    </Provider>
  )
}

export default GlobalContext