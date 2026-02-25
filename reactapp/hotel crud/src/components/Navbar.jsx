import React from 'react'

const Navbar = () => {
  return (
    <nav className='nav-cont bg-blue-600 flex text-white items-center justify-between px-8'>
      <div className='flex items-center gap-16'>
        <div className='logo'>
          <span className='font-bold text-2xl'>Travel Planet</span>
        </div>
        <ul className='flex gap-8'>
          <li className='cursor-pointer text-gray-200 hover:text-gray-200'><button> Browse Hotels</button></li>
        </ul>
      </div>
      <div>
        <button className='px-4 py-4 text-gray-200 font-semibold rounded '>
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar