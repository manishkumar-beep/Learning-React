import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
     <div className='header-container flex justify-between bg-slate-100 shadow-lg py-6 px-10'>
        <div className="logo w-[40%] font-bold fs-3 "><h4>Chai Aur React</h4></div>
        <div className="menu w-[60%]">
           <nav  className='flex justify-end gap-20'>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/service">Service</Link>
            <Link to="/post">Post</Link>
           </nav>
        </div>
    </div>
  )
}

export default Header