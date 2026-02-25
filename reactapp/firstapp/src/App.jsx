
// Hooks
// Use State 

import { useState, useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import './App.css'

function App() {
  const [count, setCount] = useState(100)
  const [color, setColor] = useState(0)
  const [showbtn, setShowbtn] = useState(true)
  
  //Run on every render
  useEffect(() => {
    alert("hi")
      btnref.current.style.backgroundColor = "yellow"
    
  })
  //Run only once
  useEffect(() => {
    alert("hi")
  }, [])
  //Run when count changes 
  useEffect(() => {
    alert("Count updated")
    setColor(color + 1)
  }, [count])
  useEffect(() => {
    a.current = a.current + 1
    console.log("Render Count ", a.current)
  })
  
  return (
    <>
      <Navbar color={"navy" + "blue" + color} />
      <div>The count is {count}</div>
      <button ref ={btnref} onClick={() => setCount(count + 2)}>Update Count</button>
      <button onClick={()=>{btnref.current.style.display = "none"}}>Remove update btn</button>
      {showbtn && <button>Button</button>}
      <button onClick={()=>setShowbtn(!showbtn)}></button>
    </>
  )
}

export default App
