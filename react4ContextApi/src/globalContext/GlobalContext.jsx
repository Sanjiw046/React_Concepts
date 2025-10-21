import React, { createContext, useState } from 'react'

//create a varible for context
// make it export so that we can use it in diff component
export const globalVar = createContext();

const GlobalContext = ({children}) => {
    //destructure the context, in create context we have two thigs Provider and Consumer
    // but now we only destructure "Proveder"
    const {Provider} = globalVar;

    const [data,setData] = useState([]);
    const [cartData,setCartData] = useState([]);
  return (
    //now use Provider as a component and pass the data's as a props
    <Provider value={{data,setData,cartData,setCartData}}>
    {/* in children we got the all the component which we are passing from app.jsx so 
    the component get the above data's like data,setData etc */}
        {children};
    </Provider>
  )
}

export default GlobalContext