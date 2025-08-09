import React from 'react'

const Navbar = () => {
  return (
     <nav className=' flex bg-violet-700 text-white gap-8 justify-between '>
       
       <div className="logo">
        <span className='mx-9 font-bold  text-xl '>iTask</span></div> 
        <ul className="flex gap-5 mx-8 cursor-pointer">
            <li  className='hover:font-bold transition-all'>Home</li>
            <li className='hover:font-bold transition-all'>Your Task</li>
        </ul>
     </nav>
  )
}

export default Navbar
