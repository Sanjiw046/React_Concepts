import { useState } from 'react'
import './App.css'
import Dynamic from './Dynamic.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Dynamic/>
    </>
  )
}

export default App
