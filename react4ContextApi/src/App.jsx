import { useState } from 'react'
import GlobalContext from './globalContext/GlobalContext'
import Home from './Component/Home'
import Cart from './Component/Cart'

function App() {

  return (
    <GlobalContext>
      <Home/>
      <Cart/>
    </GlobalContext>
  )
}

export default App
