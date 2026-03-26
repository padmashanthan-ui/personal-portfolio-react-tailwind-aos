import React from 'react'
import { CgEditBlackPoint } from "react-icons/cg";

export default function education() {
  return (
         <section className='Education-section p-2 md:p-4' id='Education-section'>
            <h1 className='text-3xl font-bold py-3 text-center'>Education</h1>
            <div className='lg:px-25'>
                {/* TOP 2 */}
                <div className='flex md:flex-row flex-col justify-between gap-4'>
                    <div className='bg-amber-100 Edu-content'>
                        <div className='flex Edu-title items-center justify-between ps-10 pe-10'>
                            <div className='flex items-center gap-2'>
                                <span className='text-blue-900'><CgEditBlackPoint /></span><h1 className='font-extrabold'>SSLC</h1>
                            </div>
                            <h1 className='font-extrabold'>2020</h1>
                        </div>
                        <h1 className='font-bold p-5 pb-0 text-xl text-blue-950'>Government Boys Higher Secondary School, Valavanur, Villupuram</h1>
                        <p className='p-5'>Completed Secondary Education building strong basics in mathematics 
                            science and discipline and curiosity for computers and learning new technologies.</p>
                    </div>
                    <div className='bg-amber-100 Edu-content'>
                        <div className='flex Edu-title items-center justify-between ps-10 pe-10'>
                            <div className='flex items-center gap-2'>
                                <span className='text-blue-900'><CgEditBlackPoint /></span>
                                <h1 className='font-extrabold'>HSC</h1>
                            </div>
                            <h1 className='font-extrabold'>2022</h1>
                        </div>
                        <h1 className='font-bold p-5 pb-0 text-xl text-blue-950'>Thiru Kamarajar Municipal Higher Secondary School</h1>
                        <p className='p-5'>Completed Higher Secondary Education developing academic discipline
                            communication skills logical thinking and preparation for college level studies in technology fields</p>
                    </div>
                </div>
                {/* BOTTOM 2 */}
                <div className='flex md:flex-row flex-col justify-between md:mt-15 mt-4 gap-4'>
                    <div className='bg-amber-100 Edu-content'>
                        <div className='flex Edu-title items-center justify-between ps-10 pe-10'>
                            <div className='flex items-center gap-2'>
                                <span className='text-blue-900'><CgEditBlackPoint /></span>
                                <h1 className='font-extrabold '>BCA(Computer Application)</h1>
                            </div>
                            <h1 className='font-extrabold'>2022 - 2025</h1>
                        </div>
                        <h1 className='font-bold p-5 pb-0 text-xl text-blue-950'>Siga College Of Management And Computer Science</h1>
                        <p className='p-5'>Pursuing Bachelor of Computer Applications focused on programming basics, web 
                            technologies, problem solving, and building strong foundations for a frontend</p>
                    </div>
                    <div className='bg-amber-100 Edu-content'>
                        <div className='flex Edu-title items-center justify-between ps-10 pe-10'>
                            <div className='flex items-center gap-2'>
                                <span className='text-blue-900'><CgEditBlackPoint /></span>
                                <h1 className='font-extrabold'>Web Development</h1>
                            </div>
                            <h1 className='font-extrabold'>2026</h1>
                        </div>
                        <h1 className='font-bold p-5 pb-0 text-xl text-blue-950'>Code99 It Academy</h1>
                        <p className='p-5'>Completed a web development course gaining hands on experience building
                            responsive websites using HTML CSS JavaScript React and modern tools</p>
                    </div>
                </div>
            </div>
         </section>
  )
}
