import React, { useCallback, useState } from 'react'
import Counter2 from './Counter2'

const Counter1 = () => {
    const[count,setCount] = useState(0);
    const[count1,setCount1] = useState(0);

    console.log("count in counter");

    const fetchData = useCallback(()=>{
        console.log("data fetched")
        return count
    },[])

  return (
    <>
        <h3>{count}</h3>
        <button onClick={()=>{setCount(count+1)}}>Increment</button>
        <Counter2 data = {fetchData}/>
    </>
  )
}

export default Counter1