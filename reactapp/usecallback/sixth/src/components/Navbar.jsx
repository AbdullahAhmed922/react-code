import React from 'react'
import { memo } from 'react'
const Navbar = ({ adjective,getAdjective }) => {
  console.log("Navbar rendereed")
  return (
    <div>Navbar {adjective}
    <button onClick={()=>{getAdjective()}} >{getAdjective()}</button>
    
    </div>
  )
}

export default memo(Navbar)