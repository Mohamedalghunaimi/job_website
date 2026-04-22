import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className=' container mx-auto py-[10px] flex gap-[10px] items-center'>
        <div className=' border-r-[2px] border-gray-600 pr-[10px]'>
            <img src={assets.logo} alt='' />
        </div>
        <p className=' flex-1 capitalize text-sm font-semibold'>copyRight@mohammed nabil.dev || all rights reserved</p>
        <div className=' flex items-center gap-[10px]'>
            <img src={assets.facebook_icon} alt='' />
            <img src={assets.twitter_icon} alt='' />
            <img src={assets.instagram_icon} alt='' />
        </div>
        

    </div>
  )
}

export default Footer