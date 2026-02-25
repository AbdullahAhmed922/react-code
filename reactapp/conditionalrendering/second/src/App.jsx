import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [showbtn, setShowbtn] = useState(true)
  const [todo, setTodo] = useState([
    {
      title: "Learn React",
      desc: "Learn React basics"
    },
    {
      title: "Learn React1",
      desc: "Learn React basics1"
    },
    {
      title: "Learn React2",
      desc: "Learn React basics2"
    },
  ])
  const Todo = ({ todo }) => {
    return (
      <>
        {/* <div className="todo">{todo.title}</div> */}
        {/* <div className="todo">{todo.desc}</div> */}
      </>
    )
  }
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        {showbtn ? <button>Button is true</button> : <button>Button is false</button>}
        {/* {showbtn && <button>Button</button>} */}
        <button onClick={() => setShowbtn(!showbtn)}>
          count is {count}
        </button>
        {todo.map(todo => {
          // return <Todo todo={todo}/>
          return <div key={todo.title}>
            <div className="todo">{todo.title}</div>
            <div className="todo">{todo.desc}</div>
          </div>
        })}
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
