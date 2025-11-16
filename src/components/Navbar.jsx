import React from 'react'
import { useState, useEffect } from 'react'
const Navbar = () => {
  return (
    <div className="fixed inset-x-0 top-6 transition-all duration-300 z-50 flex justify-center pointer-events-none hover:shadow-lg">
      <nav className="w-[80%] transtion-duration-1000 transition-all  pointer-events-auto  ">
        {/* Pure Glass Bar – ONLY LOGO */}
        <div className="flex items-center justify-center px-4 py-5 transition-all duration-1000 bg-white/5 backdrop-blur-md  rounded-full  shadow-2xl font-cursive mb-2  cursor-pointer hover:backdrop-blur-[200px]">
          <div className="text-white text-2xl  transition-all duration-600 font-bold -tracking-tighter cursor-pointer">
 SaimAli
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar