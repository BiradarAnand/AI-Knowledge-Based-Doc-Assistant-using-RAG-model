import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/comp1'
// import Cont from './components/Comp2'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <hi>i am arun updated version</hi>
     <Login/>
    </>
  )
}

export default App
