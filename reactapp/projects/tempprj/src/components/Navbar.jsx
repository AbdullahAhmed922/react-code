import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between bg-slate-700 text-white align-center items-center'>
         <div className="logo ">
            <span className='font-bold text-xl mx-8 '>My Tasks</span>
         </div>
         <ul className='flex gap-8 my-4 '>
            <li className='cursror-pointer hover:font-bold transition-all duration:50'>Home</li>
            <li className='cursror-pointer hover:font-bold transition-all duration:50'>Your Tasks</li>
        </ul>
    </nav>
)
}

export default Navbar