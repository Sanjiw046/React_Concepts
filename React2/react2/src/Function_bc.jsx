import React, { useState } from "react";


const Function_bc = () => {
    //useState()
    // let data = useState();
    // console.log(data);

    let[count,setCount] = useState(1000);
    let[login,setLogin] = useState(false);
  return (
    <>
        <h1>{count}</h1>
        <button onClick={()=>{setCount(count+2)}}>Add</button>

      {/* we cant display object(function,null,obj), undefined, boolean value on the ui. */}
        <h1>{login}</h1>
        <button onClick={()=>setLogin(!login)}>Add</button>
    </>
  )
}

export default Function_bc