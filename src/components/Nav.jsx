import React, { useState } from 'react'
import { HiMiniBars3BottomRight } from "react-icons/hi2";

export default function header() {
    const [toggle,btnclicked] = useState(false);
  return (
        <nav className='flex justify-between px-3 sm:px-15 md:py-4 py-2 shadow-md fixed  w-full z-999 bg-white'>
            <div className="nav-title">
                <h3 className='text-3xl font-bold '>Portfolio</h3>
            </div>
            <div className="nav-lists gap-30 hidden md:flex px-0">
                <ul className='flex'>
                <li className='hover:text-blue-950'><a href="#Skills-section">Skills</a></li>
                <li className='hover:text-blue-950'><a href="#Project-section">Projects</a></li>
                <li className='hover:text-blue-950'><a href="#Education-section">Education</a></li>
                <li className='hover:text-blue-950'><a href="#Contact-section">Contact</a></li>
                </ul>
                {/* <div className="nav-btn bg-blue-700 px-3 py-1.5 text-white rounded-md font-semibold">
                    <button className="">Download CV</button>
                </div> */}
            </div>
            {/* MEDIUM SCREEN NAV BAR */}
            { toggle && <div className="sm-nav-lists flex flex-col  gap-3  md:hidden px-0 fixed bg-gray-300 top-13 left-0 w-full h-1/2 text-center">
                <ul className='flex flex-col gap-4'>
                <li className='hover:text-blue-950'><a href="#Skills-section">Skills</a></li>
                <li className='hover:text-blue-950'><a href="#Project-section">Projects</a></li>
                <li className='hover:text-blue-950'><a href="#Education-section">Education</a></li>
                <li className='hover:text-blue-950'><a href="#Contact-section">Contact</a></li>
                </ul>
                {/* <div className="nav-btn w-32 bg-blue-700 px-2 py-1.5 text-white rounded-md font-semibold my-0 m-auto">
                    <button className="">Download CV</button>
                </div> */}
            </div>}
            <button onClick={()=> btnclicked(!toggle)} className='block md:hidden'><HiMiniBars3BottomRight className='text-blue-700 text-2xl' /></button>
        </nav>
    // </header>
  )
}
