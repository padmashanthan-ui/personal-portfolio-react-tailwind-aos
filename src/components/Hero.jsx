import React from 'react'
import triangleImg from "../assets/Hero Img/triangle-shape.png";
import { useEffect, useState } from "react";
// import ringImg from "../assets/Hero Img/ring-shape.png";
import Profile from '../assets/Profile.png'
import profile from "../assets/profile2.png"

// import Triangle from "../assets/Hero Img/"

export default function hero() {
  const roles = ["Front End Developer", "React Developer", "UI Developer"];
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [char, setChar] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setText(roles[index].slice(0, char + 1));
      setChar(char + 1);

      if (char === roles[index].length) {
        setTimeout(() => {
          setChar(0);
          setIndex((index + 1) % roles.length);
        }, 1000);
      }
    }, 100);

    return () => clearTimeout(timeout);
  }, [char, index]);
  return (
    <section className='bg-amber-300 p-3 lg:px-25 hero-section flex flex-col-reverse md:flex-row gap-5 lg:gap-20 items-center' id='Hero-section' data-aos="fade-down" data-aos-duration="1000">
      <div className='bg-red-20 flex flex-col gap-2 md:gap-4 md:w-[60%] md:text-left text-center'>
        <div>
          <img src={triangleImg} alt="" width={70} className='triangleImg' />
        </div>
        <h1 className='text-blue-900 font-extrabold text-3xl'>Hi, I am</h1>
        <h1 className='text-blue-900 font-extrabold text-6xl'>Padmashanthan P</h1>
        <h2 className='text-3xl font-bold'>I am a {""} <span className='text-blue-700 type '>{text}</span></h2>
        <p className='hidden md:block'>A skilled React developer with a strong portfolio, passionate about saying updated on frontend tech. Collaborative and commited to quality, You thrive in dynamic teams. Eager to contribute creativity and bring innovative ideas to life.</p>
        <div>
          <button className='bg-blue-900 text-white py-2 px-5 rounded'>Download CV</button>
        </div>
      </div>
      <div className='flex justify-center items-center'>
        <div className='bg-gray-200 w-85 h-85 overflow-hidden Profile'>
          <img src={Profile} alt="" />
        </div>
      </div>

    </section>
  )
}
