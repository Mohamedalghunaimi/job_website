import React from 'react'
import { IoLocationOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { assets } from '../assets/assets';

const Hero = () => {
  return (
    <>
    <div className=' container mx-auto h-[500px] back flex px-[5px] lg:px-[0] flex-col items-center justify-center gap-[30px]  rounded-lg text-center text-white  '>
        <h1 className=' capitalize text-5xl  font-semibold'>
            over 10,000+ jobs to apply 
        </h1>
        <p className=' capitalize max-w-[700px] font-semibold'>
            your next big career move starts right-here - explore the best job opportunities and take the first step toward your future !
        </p>
        <div className=' bg-white text-gray-600 flex gap-[10px] p-[5px] rounded-md w-[90%] md:w-[70%] lg:w-[50%] flex-wrap justify-between' >
            <div className=' flex items-center gap-[10px]'>
                <span><CiSearch/></span>
                <input type='text' className=' outline-none ' placeholder='Search for jobs' />
            </div>
            <div className=' flex items-center gap-[10px]'>
                <span className=' font-semibold text-xl'><IoLocationOutline/></span>
                <input type='text' className=' outline-none ' placeholder='Location' />
            </div>
            <button className=' bg-blue-600 font-semibold text-white capitalize py-[10px] px-[20px] rounded-md'>
                search
            </button>
        </div>
    </div>
    <div className=' container flex-wrap mx-auto flex items-center gap-[30px] shadow-lg rounded-xl my-[10px]  p-[20px]'>
        <h1 className=' capitalize font-semibold '>trusted by</h1>
        <img className='w-[90px]' src={assets.microsoft_logo} alt=""/>
        <img className='w-[90px]' src={assets.samsung_logo} alt=""/>
        <img className='w-[90px]' src={assets.walmart_logo} alt=""/>
        <img className='w-[90px]' src={assets.accenture_logo} alt=""/>
        <img className='w-[90px]' src={assets.amazon_logo} alt=""/>
        <img className='w-[90px]' src={assets.adobe_logo} alt=""/>
    </div>
    </>
    )
}

export default Hero
