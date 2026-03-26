import React from 'react'
import html from "../assets/skills-img/HTML5.png"
import css from "../assets/skills-img/CSS3.png"
import js from "../assets/skills-img/javaScript.png"
import react from "../assets/skills-img/React.png"
import boot from "../assets/skills-img/Bootstrap.png"
import tail from "../assets/skills-img/Tailwind.png"
import res from "../assets/skills-img/res.png"
import git from "../assets/skills-img/Git.png"
import github from "../assets/skills-img/GitHub.png"
import vs from "../assets/skills-img/vs.png"
import chrome from "../assets/skills-img/chrome.png"
import vite from "../assets/skills-img/Vite.js.png"
import ps from "../assets/skills-img/ps.png"

const Skills = () => {
  return (
    <section className='text-center lg:px-25 Skills-section' id='Skills-section' >
        <h1 className='text-3xl font-bold py-3 '>Skills</h1>
        <p className='py-2 text-blue-900'>Here are some of my skills on which I have learnt.</p>
        <div className='flex flex-col p-2 md:flex-row md:justify-evenly items-center gap-5 md:gap-0 '>
            <div className='rounded-xl md:w-[40%] p-5 container'>
                <h1 className='pb-4 text-2xl'>Frontend</h1>
                <div className='flex gap-3 flex-wrap justify-center '>
                    <div className='card flex items-center gap-2  p-2 px-4'>
                        <img src={html} alt="" width={20} />
                        <p className='font-semibold'>HTML</p>
                    </div>
                    <div className='flex card items-center gap-2 p-2 px-4'>
                        <img src={css} alt="" width={20} />
                        <p className='font-semibold'>CSS</p>
                    </div>
                    <div className='flex card items-center gap-2 p-2 px-4'>
                        <img src={js} alt="" width={20} />
                        <p className='font-semibold'>JavaScript</p>
                    </div>
                    <div className='flex card items-center gap-2 p-2 px-4'>
                        <img src={react} alt="" width={20} />
                        <p className='font-semibold'>React.Js</p>
                    </div>
                    <div className='flex card items-center gap-2 p-2 px-4'>
                        <img src={boot} alt="" width={20} />
                        <p className='font-semibold'>Bootstrap</p>
                    </div>
                    <div className='flex card items-center gap-2 p-2 px-4'>
                        <img src={tail} alt="" width={20} />
                        <p className='font-semibold'>Tailwind CSS</p>
                    </div>
                    <div className='flex card items-center gap-2 p-2 px-4'>
                        <img src={res} alt="" width={20} />
                        <p className='font-semibold'>Responsive Design</p>
                    </div>
                </div>
            </div>
            <div className='rounded-xl md:w-[40%] p-5 container'>
                <h1 className='pb-4 text-2xl'>Others</h1>
                <div className='flex gap-3 flex-wrap justify-center '>
                    <div className='card flex items-center gap-2  p-2 px-4'>
                        <img src={git} alt="" width={20} />
                        <p className='font-semibold'>Git</p>
                    </div>
                    <div className='flex card items-center gap-2 p-2 px-4'>
                        <img src={github} alt="" width={20} />
                        <p className='font-semibold'>GitHub</p>
                    </div>
                    <div className='flex card items-center gap-2 p-2 px-4'>
                        <img src={vs} alt="" width={20} />
                        <p className='font-semibold'>VS Code</p>
                    </div>
                    <div className='flex card items-center gap-2 p-2 px-4'>
                        <img src={vite} alt="" width={20} />
                        <p className='font-semibold'>Vite</p>
                    </div>
                    <div className='flex card items-center gap-2 p-2 px-4'>
                        <img src={chrome} alt="" width={20} />
                        <p className='font-semibold'>Chrome Dev Tools</p>
                    </div>
                    <div className='flex card items-center gap-2 p-2 px-4'>
                        <img src={ps} alt="" width={20} />
                        <p className='font-semibold'>Photoshop</p>
                    </div>
                    
                </div>
            </div>
        </div>
    </section>
  )
}

export default Skills