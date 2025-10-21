import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react'

export const globalVar = createContext();

const GlobalContext = ({children}) => {
    const {Provider} = globalVar;
    const [isLogin,setLogin] = useState(false);
    const [isSignup,setSignup] = useState(false);
    const [product,setProduct] = useState([]);


    const fetchData = async()=>{
        const {data} = await axios.get('http://localhost:5050/product');
        setProduct(data);
        console.log(data)
    }

    useEffect(()=>{
        fetchData()
    },[])


    const contextValue ={
        isLogin,
        setLogin,
        isSignup,
        setSignup,
        product,
        setProduct
    }
  return (
    <Provider value={contextValue}>
        {children}
    </Provider>
  )
}

export default GlobalContext