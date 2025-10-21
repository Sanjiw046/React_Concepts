import { useState } from 'react'
import './App.css'
import { RouterProvider } from 'react-router-dom'
import { routing } from './routing/RoutingComponent'
import GlobalContext from './constext/GlobalContext'

function App() {
  const [count, setCount] = useState(0)

  return (
    <GlobalContext>
      <RouterProvider router={routing}>
        
      </RouterProvider>
    </GlobalContext>
    
  )
}

export default App
