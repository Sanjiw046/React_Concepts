import React, { Suspense } from 'react'
const Carousel1 = React.lazy(()=>import('./component/Carousel1'));
const Carousel2 = React.lazy(()=>import('./component/Carousel2'));

import Carousel3 from './component/Carousel3'
import Carousel4 from './component/Carousel4'
import Carousel5 from './component/Carousel5'
import CodeSplitting from './component/CodeSplitting'
const App = () => {
  return (
    <>
        <Suspense fallback ={<div>Loading...........</div>}>
            <Carousel1 />
        </Suspense>

        <Suspense fallback ={<div>Loading...........</div>}>
            <Carousel2 />
        </Suspense>
        
        <Carousel3/>
        <Carousel4/>
        <Carousel5/>
        <CodeSplitting/>
    </>
  )
}

export default App