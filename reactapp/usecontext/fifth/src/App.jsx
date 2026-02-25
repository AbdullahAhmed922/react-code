import './App.css'
import { TodoProvider } from './contexts'

function App() {
const [todo, setTodo] = useState([
  {id:1, title:"Learn React", completed: false},
])

const addTodo = (todo)=>{
  setTodo((prev) => [{id:Date.now(), ...todo}, ...prev])
}

const updateTodo = (id,todo) =>{
  setTodos((prev) => prev.map( (prevTodo) => (prevTodo.id === id ? todo : prevTodo)))
}
  return (
    <TodoProvider value={{todo, addTodo, updateTodo                        }}>
      <div>
        <h1>Todo App</h1>
        
      </div>    
    </TodoProvider>
  )
}

export default App
