import React, { useContext } from 'react'
import { globalVar } from '../globalContext/GlobalContext';

const Home = () => {
    // we export the 'globalVar' from GlobalContex so that we can use it in any component
    const {data,setData} = useContext(globalVar);
    console.log(data);
  return (
    <div>Home</div>
  )
}

export default Home