import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [form, setForm] = useState({ name: "", email: "" })
  const handleClick = () => {
    alert("Button clicked")
  }
  const handleMouseOver = () => {
    alert("Mouse over the button")
  }
  const handleChange = (e) => {
    setForm( {...form,[ e.target.name]: e.target.value                                  } )
  }
  return (
    <>
      <div className="button">
        <button onClick={handleClick}>Click me</button>
      </div>
      <div className="red">
        <button onMouseOver={handleMouseOver}>I am red</button>
      </div>
      <input type="text" name="name" value={form.name} onChange={handleChange} />
      <input type="text" name="email" value={form.email} onChange={handleChange} />
    </>
  )
}

export default App
