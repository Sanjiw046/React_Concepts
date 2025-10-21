import { useRef, useState } from 'react'
import Form from '../component/Form';
import Layout from '../component/Layout';


function App() {
  
  const homeRef = useRef();
  
  const handleChange = ()=>{
    homeRef.current.className="light"
  }

  return (
    <>
      <section className='section' >
      </section>
    {/* <button className='app-btn' onClick={handleChange}>submit</button> */}
     {/* <Layout handleChange = {handleChange} ref={homeRef} /> */}


    <Form/>
    </>
  )
}

export default App
