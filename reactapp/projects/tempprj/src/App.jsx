import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar.jsx'
function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const handleEdit = (e,id) => {
    const t = todos.find(i => i.id === id)
    if (!t) return
    setTodo(t.text)
    const newTodos = todos.filter(item => item.id !== id)
    setTodos(newTodos)
  }
  const handleDelete = (e, id) => {
    let index = todos.findIndex(item => {
      return item.id === id
    })
    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newTodos)
  }
  const handleChange = (e) => {
    setTodo(e.target.value)
  }
  const handleCheckbox = (e) => {
    let id = Number(e.target.name)
    let index = todos.findIndex(item => {
      return item.id === id
    })
    let newTodos = [...todos]
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
    console.log(`the id is ${id}`)
  }
  const handleAdd = () => {
    const newTodo = { id: Date.now(), text: todo, isCompleted: false };
    setTodos([...todos, newTodo]);
    setTodo("");
    console.log(`the id is ${newTodo.id}`);
  }
  return (
    <>
      <Navbar />
      <div className="container mx-auto my-5 rounded-xl p-5 bg-violet-100 shadow-md min-h-[80vh]">
        <div className="addTodo">
          <h2 className='font-bold text-xl' >Add a Todo</h2>
          <input onChange={handleChange} value={todo} type="text" className='w-80 bg-white' />
          <button onClick={handleAdd} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-6'>Add </button>
        </div>
        <div>
          <h1 className='font-bold text-xl'>Your Todo</h1>
          <div className="todos">
            {todos.length === 0 && <div>Todod is empty. Please add some tasks.</div>}
            {todos.map((item) => (
              <div key={item.id} className="todo flex w-1/1 justify-between bg-white my-4 p-3 rounded-md shadow-md">
                <div className="flex gap-5">
                  <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} />
                  <div className={item.isCompleted ? "line-through" : ""}>{item.text}</div>
                </div>
                <div className="button">
                  <button onClick={(e) => handleEdit(e, item.id)} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-6'>Edit</button>
                  <button onClick={(e) => handleDelete(e, item.id)} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-6'>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
export default App
