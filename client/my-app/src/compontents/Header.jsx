import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { context } from '../pages/Provider'
import axios from 'axios'

const Header = () => {
    
    const nav = useNavigate()
    const {setShowLogin,user,setShowCompanyLogin,setUser,company} = useContext(context)
    const logout = async()=> {
        try {
            const {data} = await axios.get("http://localhost:5000/api/auth/logout") 
            if(data.success) {
                setUser(false)

            }
        } catch (error) {
            
        }

    }
    return (
    <div className=' border-b-[1px] mb-[30px]'>
    <div className=' container mx-auto py-[15px] flex items-center justify-between'>
        <div onClick={()=>nav("/")}>
            <img src={assets.logo} alt='' />
        </div>
        <div className=' flex gap-[10px] items-center'>
            {
            user&&!company?<button onClick={()=>nav("/applied-jobs")} className=' capitalize text-gray-800 font-semibold'>applied jobs</button>:
            <>
            {
            !user && !company ?
            <button onClick={()=>setShowCompanyLogin(true)} className=' capitalize text-gray-800'>
                recruiter login
            </button>:<>
            <Link className=' text-white bg-blue-600 px-5 py-3 rounded-2xl capitalize ' to="/dashboard/add-job">
            dashboard
            </Link>
            
            </>

            }
            </>

            }

            {
                user&&!company?
                <div className='parent flex items-center gap-[10px]  py-[10px] relative'>
                    <p>hi,{user.name}</p>
                    <img className=' w-[30px] h-[30px] rounded-full' src={user.image} alt='' />
                    <ul className=' rounded-xl hidden  child rounded-tl-none  absolute bottom-[-10] right-0 translate-x-[50%]  bg-white z-[100] border-[1px] shadow-lg p-[10px] translate-y-[100%]' >
                        <li className=' cursor-pointer  duration-300 capitalize ' onClick={()=>logout()}>logout</li>
                    </ul>
                </div>
                :
                <>
                {
                    !user&&!company&&
                <button onClick={()=>setShowLogin(true)} className=' capitalize bg-blue-600 text-white py-[7px] px-[30px] rounded-full duration-300 hover:bg-blue-900'>
                    login
                </button>
                }


                </>


                

                
            }
        </div>
    </div>
    </div>
    )
}

export default Header
