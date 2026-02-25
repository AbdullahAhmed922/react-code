import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { useReducer } from 'react'
import './App.css'
const initialscore = [
  {
    id : 1,
    name : "Player 1: ",
    score : 0
  },
  {
    id : 2,
    name : "Player 2: ",
    score : 10
  }
];
const reducer = (state,action)=>{
switch(action.type){
  case "increament":
    return state.map((player)=>{
      if(player.id === action.id){
        return {...player,score :player.score+1}
      }else {
        return player;  
      }
    })
    case "decrement":
      return state.map((player)=>{
        if (player.id === action.id){
          return {...player,score : player.score-1}
        }else{
          return player
        }
      })
      case "reset":
        return initialscore
  }
}
function Score(){
  const [state,dispatch]=useReducer(reducer,initialscore)
  const handleIncrease = (player)=>{
    dispatch({type:"increament",id:player.id  })
  }
  const handleDecrease =(player)=>{
    dispatch({type:"decrement",id:player.id})
  }
  const handlereset =(player)=>{
    dispatch({type:"reset"})
  }
  return (
    <>
      {state.map((player)=>(
        <div key={player.id}>
          <label >
            <button onClick={()=>handleIncrease(player)}>+</button>
            <button onClick={()=>handleDecrease(player)}>-</button>
            <button onClick={()=>handlereset(player)}>@</button>
            {player.name}{player.score}
          </label>
        </div>
      ))}
    </>
  )
}

function App() {

  return (
    <>
    <Score/>
    </>
  )
}

export default App
