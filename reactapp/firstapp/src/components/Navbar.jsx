import React, { useEffect } from 'react'

const Navbar = ({color}) => {
    useEffect(()=>{
        alert("Color was changed")
    },[color])
  return (
    <div>Navbar</div>
  )
}

export default Navbar