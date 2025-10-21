import React from 'react'

const Layout = React.forwardRef((props, ref) => {
    
  
  return (
    <>
        <div className='layout' ref={ref}>Layout</div>
        <button onClick={props.handleChange}>Click on it</button>
    </>
  )
})   

export default Layout