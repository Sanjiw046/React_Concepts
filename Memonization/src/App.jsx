import React, { useMemo, useState,useRef } from 'react'


const App = () => {
    const[num,setNum] = useState(1);
    const factRef = useRef();

    // we create a fucntion which give us factorial
    const factorial = (num)=>{
      let fact = 1;
      for(let i=1;i<=num;i++){
        fact *= i;
      }
      console.log(fact);
      return fact;
    }

    // in this we set the enter number in the form in state
    const handleSubmit = (e)=>{
      e.preventDefault();
      setNum(factRef.current.value);
    }
    
    // now we call the factorial function in the useMemo,
    // it should be return some value
    // first time we find the factorial of 4 its call the factorial function and gives 120
    // but second time for 4, its does not call the factorial fucntoin, its simply give the 120 because its remember it
    const getFactorial = useMemo(()=>{
      return factorial(num);
    },[num]);

    console.log('fact',getFactorial)
  return (
    <>
      <form action="" onSubmit={handleSubmit}>
        <label htmlFor=''>Enter the number: </label>
        <input type='text' placeholder='enter the nymber' ref={factRef}/>
        <button>Submit</button>
      </form>

      <div>factorial: {getFactorial}</div>
    </>
  )
}

export default App