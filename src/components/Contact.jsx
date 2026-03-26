import React from 'react'
import { IoMdMail } from "react-icons/io";
import { MdLocalPhone } from "react-icons/md";
import { HiLocationMarker } from "react-icons/hi";
import github from "../assets/contact-img/Github.png"
import linkedin from "../assets/contact-img/linkedin.png"
import instagram from "../assets/contact-img/instagram.png"


const Contact = () => {
    return (
    <section className='lg:px-25 p-2 contact-section flex flex-col md:flex-row ' id='Contact-section' >
        <div className='md:w-1/2 '>
            <div>
                <h1 className='text-2xl font-bold py-4 text-center'>GET IN TOUCH</h1>
                <div className='flex flex-col items-center gap-1'>
                    <p className='text-xl'><IoMdMail/></p>
                    <h1 className='text-xl font-bold text-blue-900'>Email</h1>
                    <p>padmashanthan@gmail.com</p>
                </div>
                <div className='flex flex-col items-center gap-1 my-3'>
                    <p className='text-xl'><MdLocalPhone/></p>
                    <h1 className='text-xl font-bold text-blue-900'>Phone</h1>
                    <p>+91 9791779152</p>
                </div>
                <div className='flex flex-col items-center gap-1'>
                    <p className='text-xl'><HiLocationMarker/></p>
                    <h1 className='text-xl font-bold text-blue-900'>Location</h1>
                    <p>Thoraipakkam 600-097</p>
                </div>
            </div>
            <div className='flex gap-10 py-10 justify-center '>
                <div>
                    <img src={github} alt="" width={27} onClick={()=>window.location.href="https://github.com/padmashanthan-ui"} />
                </div>
                <div>
                    <img src={linkedin} alt=""  width={26} onClick={()=>window.location.href="https://www.linkedin.com/in/padma-shanthan/"} />
                </div>
                <div>
                    <img src={instagram} alt="" width={27}  />
                </div>
            </div>
        </div>
        <div className='bg-white md:w-[40%] px-5 h-105'>
            <h1 className='text-2xl font-bold py-4 text-center'>SEND A MESSAGE</h1>
            <form action="">
                <div>
                    <input type="text" placeholder='Name' />
                </div>
                <div>
                    <input type="email" placeholder='E-mail address' />
                </div>
                <div>
                    <input type="text" placeholder='Message' className='h-25' />
                </div>
                <button className='bg-blue-900 text-white py-1.5 px-5 rounded my-3'>Send</button>    
            </form>
        </div>
    </section>
  )
}

export default Contact