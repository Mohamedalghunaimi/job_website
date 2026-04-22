import React, { useContext, useState } from 'react'
import { context } from '../pages/Provider'
import { MdCancel } from "react-icons/md";
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const CompanyLogin = () => {
    const {showLogin,showCompanyLogin,setShowCompanyLogin,setCompanyToken} = useContext(context)
    const [state,setState] = useState("login")
    const [showUpload,setShowUpload] = useState(false)
    const [logo,setLogo] = useState(false)
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const nav = useNavigate()
    const loginOrRegister = async()=> {
            const formData = new FormData()
            if(state!=='login') {
                formData.append('name',name)
                if(logo)
                formData.append("image",logo)
            }
            formData.append('email',email)
            formData.append('password',password)
        try {
            if(state!=="login") {
                const {data} = await axios.post("http://localhost:5000/api/company/register",formData)
                if(data.success) {
                    setCompanyToken(data.token)
                    localStorage.setItem("companyToken",data.token)
                    setShowCompanyLogin(false)
                    nav("/dashboard/add-job")
                } else {
                    toast.error(data.message)
                }
            } else {
                console.log("yes")
                const {data} = await axios.post("http://localhost:5000/api/company/login",{email,password},{
                    
                })
                if(data.success) {
                    setCompanyToken(data.token)
                    localStorage.setItem("companyToken",data.token)
                    setShowCompanyLogin(false)
                    nav("/dashboard/add-job")
                } else {
                    toast.error(data.message)
                }
            }
        } catch (error) {
            console.log(error)
        }
    }
    return (!showLogin&&showCompanyLogin)? (
    <>
    <div className='w-[100%] h-[100%] flex justify-center items-center fixed semi-black top-0 left-0 '>
        <div className=' bg-white p-[25px] flex w-[27%] flex-col gap-[10px] relative rounded-lg'>
            {
            !showUpload?<>
            <h1 className=' capitalize text-3xl font-semibold'>{state}</h1>
            {state!=='login'&&
                <input value={name} onChange={(e)=>setName(e.target.value)} type='text' placeholder='name here' className='p-[10px] border-b-[1px] border-b-gray-200 outline-none' />
            }
            <input value={email} onChange={(e)=>setEmail(e.target.value)} type='email' placeholder='email here' className='p-[10px] border-b-[1px] border-b-gray-200 outline-none'  />
            <input value={password} onChange={(e)=>setPassword(e.target.value)} type='password' placeholder='password here'  className='p-[10px] border-b-[1px] border-b-gray-200 outline-none' />
            {
                state==='login'?<div className=' capitalize text-sm font-serif'>
                    i don't have an account ? <button className='  underline'  onClick={()=>setState("sign up")}>click here</button>
                </div>:<div className=' capitalize text-sm font-semibold'>
                    i already have an account ? <button className=' underline' onClick={()=>setState("login")}> click here</button>
                </div>
            }
            {
                state==="login"?<button onClick={()=>loginOrRegister()} className='bg-blue-600 text-white py-[10px] capitalize font-semibold rounded-lg'>
                    login
                </button>:<button onClick={()=>setShowUpload(true)}  className='bg-blue-600 text-white py-[10px] capitalize font-semibold rounded-lg'>
                    next
                </button>
            }
            </>:<>
            <h1 className=' capitalize text-3xl font-semibold'>upload logo</h1>
            <label htmlFor='logo'>
                <input onChange={(e)=>setLogo(e.target.files[0])} type='file' hidden id="logo" />
                <img className='w-[100px] h-[100px] rounded-full cursor-pointer' src={logo?URL.createObjectURL(logo):'https://tse2.mm.bing.net/th/id/OIP.8bHfu6Gwf0CQFtdMwq7g3wHaF0?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3'}
                alt=""/>
            </label>
            <button onClick={()=>loginOrRegister()}  className='bg-blue-600 text-white py-[10px] capitalize font-semibold rounded-lg'>
                {state}
            </button>
            <button onClick={()=>setShowUpload(false)} className='bg-green-600 text-white py-[10px] capitalize font-semibold rounded-lg'>
                back
            </button>
            </>
            }
            <button onClick={()=>setShowCompanyLogin(false)} className=' text-3xl absolute top-[10px] right-[10px] '>
                <MdCancel/>
            </button>
        </div>
    </div>
    
    
    
    </>
    ):(<></>)
}

export default CompanyLogin