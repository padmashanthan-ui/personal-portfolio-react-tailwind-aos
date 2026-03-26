import React from 'react'
import Img1 from "../assets/projects Img/4.png"
import Img2 from "../assets/projects Img/6.png"
import Img3 from "../assets/projects Img/2.png"
import Img4 from "../assets/projects Img/5.png"
import Img5 from "../assets/projects Img/3.png"
import Img6 from "../assets/projects Img/1.png"
import Img7 from "../assets/projects Img/7.png"
const Project = () => {
  return (
    <section className='lg:px-25 p-2 Project-section' id='Project-section' >
        <div className='text-center p-2'>
            <h1 className='text-3xl font-bold py-3 '>Projects</h1>
            <p className='py-2 text-blue-900'>I have worked on a wide range of projects. From websites to web apps. Here are some of my projects.</p>
        </div>
        <div className='flex gap-5 flex-wrap project-container'>
          <div className='w-85 rounded p-2 container'>
            <div className='p-1'>
            <img src={Img1} alt="" className='rounded-md' />
            </div>
            <h1 className='font-bold text-xl text-blue-900 py-1'>Hospital Management</h1>
            <p className='pb-1'>Developed a responsive website using HTML, CSS, JavaScript, and Bootstrap with a clean layout and user-friendly design</p>
            <button className='bg-blue-900 text-white py-1 my-1 px-3 rounded'><a href="https://padmashanthan-ui.github.io/sri-veda-multi-speciality-hospital-wesite/" target='_blank' >View Project</a></button>
          </div>
          
           <div className='w-85 rounded p-2 container'>
            <div className='p-1'>
            <img src={Img2} alt="" className='rounded-md'  />
            </div>
            <h1 className='font-bold text-xl text-blue-900 py-1'>Mini To-Do-List App</h1>
            <p className='pb-1'>A lightweight React To-Do App for managing daily tasks with CRUD operations and Local Storage integration.</p>
            <button className='bg-blue-900 text-white py-1 my-1 px-3 rounded'><a href="https://padmashanthan-ui.github.io/Mini-To-Do-List-Application-React-Website/" target='_blank' >View Project</a></button>
          </div>
         <div className='w-85 rounded p-2 container'>
            <div className='p-1'>
            <img src={Img3} alt="" className='rounded-md' />
            </div>
            <h1 className='font-bold text-xl text-blue-900 py-1'>Portfolio</h1>
            <p className='pb-1'>Developed a portfolio website using React and Tailwind CSS.
            Features responsive design and clean user interface.</p>
            <button className='bg-blue-900 text-white py-1 my-1 px-3 rounded'><a href="" target='_blank' >View Project</a></button>
          </div>
          <div className='w-85 rounded p-2 container'>
            <div className='p-1'>
            <img src={Img4} alt="" className='rounded-md' />
            </div>
            <h1 className='font-bold text-xl text-blue-900 py-1'>GreenZone Website</h1>
            <p className='pb-1'>Built a GreenZone e-commerce style website for vegetables, fruits and Homeneed Groceries using HTML, CSS, and JavaScript.</p>
            <button className='bg-blue-900 text-white py-1 my-1 px-3 rounded'><a href="https://padmashanthan-ui.github.io/greenzone-website/" target='_blank' >View Project</a></button>
          </div>
          <div className='w-85 rounded p-2 container'>
            <div className='p-1'>
            <img src={Img5} alt="" className='rounded-md' />
            </div>
            <h1 className='font-bold text-xl text-blue-900 py-1'>Weather Application</h1>
            <p className='pb-1'>Developed a Weather Application using React and API integration. Shows real-time weather details with a clean UI.</p>
            <p className='text-white'>  .</p>
            <button className='bg-blue-900 text-white py-1 my-1 px-3 rounded'><a href="https://padmashanthan-ui.github.io/weather-app-react-api/" target='_blank' >View Project</a></button>
          </div>
          <div className='w-85 rounded p-2 container'>
            <div className='p-1'>
            <img src={Img6} alt="" className='rounded-md' />
            </div>
            <h1 className='font-bold text-xl text-blue-900 py-1'>Simple Counter App</h1>
            <p className='pb-1'>Created a simple counter app using React.js.Implemented increment and decrement features using React state.</p>
            <p className='text-white'>  .</p>
          <button className='bg-blue-900 text-white py-1 my-1 px-3 rounded'><a href="https://padmashanthan-ui.github.io/mini-project-counter-app-react/" target='_blank' >View Project</a></button>
          </div>
          <div className='w-85 rounded p-2 container'>
            <div className='p-1'>
            <img src={Img7} alt="" className='rounded-md' />
            </div>
            <h1 className='font-bold text-xl text-blue-900 py-1'>Madras Meals</h1>
            <p className='pb-1'>Madras Meals is a responsive restaurant website built with React and Tailwind CSS, featuring dynamic routing, reusable components, and a modern UI for seamless user experience.</p>
            <p className='text-white'>  .</p>
          <button className='bg-blue-900 text-white py-1 my-1 px-3 rounded'><a href="https://padmashanthan-ui.github.io/Madras-meals-react-tailwind-website/" target='_blank' >View Project</a></button>
          </div>
        </div>
    </section>
  )
}

export default Project