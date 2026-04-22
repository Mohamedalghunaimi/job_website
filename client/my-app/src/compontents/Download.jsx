import React from 'react'
import { assets } from '../assets/assets'

const Download = () => {
    return (
    <div className=' container mx-auto flex items-center justify-evenly pt-[50px] my-[100px] bg-blue-100 rounded-lg'>
        <div className=''>
            <h1 className=' capitalize mb-[10px] text-3xl font-bold'>download mobile app for better experience</h1>
            <div className=' flex items-center gap-[10px]'>
                <img className=' cursor-pointer' src={assets.play_store} alt=''/>
                <img className=' cursor-pointer' src={assets.app_store} alt='' />
            </div>
        </div>
        <img src={assets.app_main_img} alt='' />
    </div>
    )
}

export default Download
