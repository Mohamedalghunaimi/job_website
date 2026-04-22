import React, { useContext, useState } from 'react'
import { FcGoogle } from "react-icons/fc";
import { GiCancel } from "react-icons/gi";
import { context } from '../pages/Provider';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {
    const {setShowLogin,setUser} = useContext(context)
    const [state,setState] = useState('sign up')
    const [email,setEmail] = useState('')
    const [name,setName] = useState('')
    const [password,setPassword] = useState("")
    const loginOrRegister = async() => {
        try {
            if(state!=='login') {
                axios.defaults.withCredentials = true
                const {data} = await axios.post(`${process.env.REACT_APP_API_URL}/auth/register`,{
                    name,email,password
                })
                console.log(data)
                if(data.success) {
                    toast.success(data.message)
                    setState('login')
                }else {
                    toast.error(data.message)
                }
            } else {
                axios.defaults.withCredentials = true
                const {data} = await axios.post(`${process.env.REACT_APP_API_URL}/auth/LOGIN`,{
                    email,password
                })
                console.log(data)
                if(data.success) {
                    setShowLogin(false)
                    setUser(data.user)
                }else {
                    toast.error(data.message)
                }
            }
        } catch (error) {
            console.log(error)
        }

    }
  return (
    <div className=' fixed w-[100%] h-[100%] flex justify-center items-center z-[100%] semi-black'>
        <div className=' p-[20px] relative bg-white rounded-lg flex flex-col gap-[20px] w-[80%] sm:w-[70%] md:w-[50%] lg:w-[30%]'>
            <h1 className=' capitalize font-bold text-2xl '>{state}</h1>
            <form className='cursor-pointer p-[10px] border-gray-400 border-[1px] rounded-lg' action={'http://localhost:5000/api/auth/google'}>
                <button className='  flex items-center justify-center w-[100%] gap-[10px] capitalize '>
                <span><FcGoogle/></span>
                <p>{state} with google</p>
                </button>
            </form>
            {state!=='login'&&<input value={name} onChange={(e)=>setName(e.target.value)} type='text' className=' border-b-[1px] border-gray-200 w-[100%] outline-none pb-[10px]' placeholder='name here'  />}
            <input value={email} onChange={(e)=>setEmail(e.target.value)} type='email' className=' border-b-[1px] border-gray-200 w-[100%] outline-none pb-[10px]' placeholder='email here'  />
            <input  value={password} onChange={(e)=>setPassword(e.target.value)} type='password' className=' border-b-[1px] border-gray-200 w-[100%] outline-none pb-[10px]' placeholder='password here'  />
            {
                state==='login'?<>
                <div className=' capitalize font-semibold text-sm'>
                    i don't have an account ? <button onClick={()=>setState('sign up')} className=' text-blue-500 capitalize'>click here</button>
                </div>
                </>:<>
                <div className=' capitalize font-semibold text-sm'>
                    i already have an account ? <button onClick={()=>setState("login")} className=' text-blue-500 capitalize'>click here</button>
                </div>
                </>
            }
            <button onClick={()=>loginOrRegister()} className=' capitalize text-xl font-bold  bg-blue-500 text-white py-[10px] rounded-xl'>
                {state}
            </button>
            <button className=' absolute top-[10px] right-[10px] text-3xl' onClick={()=>setShowLogin(false)}>
                <GiCancel />
            </button>
        </div>

    </div>
  )
}

export default Login