import React from 'react'

const Footer = () => {
  return (
    <footer className='md:p-3 p-1'>
            <h1 className='font-extrabold text-center text-2xl'>PORTFOLIO</h1>
            <ul className='flex justify-center md:gap-8 gap-2 md:p-3 p-1 text-blue-700 text-sm'>
                <li className='hover:text-black'><a href="#Hero-section">Home</a></li>
                <li className='hover:text-black'><a href="#Skills-section">Skills</a></li>
                 <li className='hover:text-black'><a href="#Project-section">Projects</a></li>
                <li className='hover:text-black'><a href="#Education-section">Education</a></li>
                <li className='hover:text-black'><a href="#Contact-section">Contact</a></li>
            </ul>
            <p className='text-center text-sm'>© 2026 Padmashanthan. Built with React.</p>
        </footer>
  )
}

export default Footer