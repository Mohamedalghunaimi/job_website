import React, { useContext, useState } from 'react'
import DashNav from '../compontents/DashNav'
import Leftbar from '../compontents/Leftbar'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { context } from './Provider'
import { toast } from 'react-toastify'

import ReactQuill from 'react-quill';

const AddJob = () => {
    const [body,setBody] = useState(null)
    const {companyToken} = useContext(context)
    const [value,setValue] = useState("")
    const change = (e)=> {
        setBody({...body,[e.target.name]:e.target.value})
    }
    const addJob = async()=> {
        try {
            const {data} = await axios.post("http://localhost:5000/api/job/add-job",body,{
                headers:{
                    token:companyToken
                }
            })
            console.log(data)
            if(data.success) {
                toast.success(data.message)
            }
        } catch (error) {
            console.log(error)
        }
    }
  return (
    <>
    <DashNav/>
    <div className=' flex '>
        <Leftbar/>
        <div className=' flex-1 p-[20px] '>
            <div className=' flex flex-col gap-[25px] w-[50%]'>
                <div>
                <h1 className=' capitalize font-semibold text-xl'>job title</h1>
                <input onChange={(e)=>change(e)} name="title" className=' w-[100%] outline-none border-[1px] border-gray-500 p-[5px]' type='text' placeholder='type here' />
                </div>
                <div>
                <h1 className=' capitalize font-semibold text-xl'>job description </h1>
                <textarea onChange={(e)=>change(e)} name='description' className=' outline-none border-[1px] min-h-[250px] border-gray-500 p-[5px] w-[100%]' placeholder='type here' />
                    

                </div>
                <div className=' flex flex-wrap justify-between'>
                    <div>
                        <h1 className=' capitalize font-semibold text-lg'>job category</h1>
                        <select defaultValue={"Programming"} onChange={(e)=>change(e)} name='jobCategory' className=' border-[1px] border-gray-500 capitalize p-[5px]'>
                            <option value={"Programming"}>programming</option>
                            <option value={"Data Science"}>data science</option>
                            <option value={"Designing"}>designing</option>
                            <option value={"Networking"}>Networking</option>
                            <option value={"Management"}>management</option>
                            <option value={"Marketing"}>marketing</option>
                            <option value={"Cybersecurity"}>Cybersecurity</option>
                        </select>
                    </div>
                    <div>
                        <h1 className=' capitalize font-semibold text-lg'>job location</h1>
                        <select defaultValue={"Bangalore"} onChange={(e)=>change(e)} name='location' className=' border-[1px] border-gray-500 capitalize p-[5px]'>
                            <option value={"Bangalore"}>Bangalore</option>
                            <option value={"Washington"}>Washington</option>
                            <option value={"Hyderabad"}>Hyderabad</option>
                            <option value={"Mumbai"}>"Mumbai</option>
                            <option value={"California"}>California</option>
                            <option value={"Chennai"}>Chennai</option>
                            <option value={"New York"}>New York</option>
                        </select>
                    </div>
                    <div>
                        <h1 className=' capitalize font-semibold text-lg'>job level</h1>
                        <select defaultValue={"beginner level"} onChange={(e)=>change(e)} name='jobLevel'  className=' border-[1px] border-gray-500 capitalize p-[5px]'>
                            <option value={"beginner level"}>beginner level</option>
                            <option value={"Senior Level"}>Senior Level</option>
                            <option value={"Intermediate Level"}>Intermediate Level</option>
                        </select>
                    </div>
                    <div>
                        <h1 className=' capitalize font-semibold text-lg'>job level</h1>
                        <input onChange={(e)=>change(e)} name='salary' className=' border-[1px] border-gray-500 capitalize p-[5px]' type='number' placeholder='2500' />
                    </div>
                </div>
                <button onClick={()=>addJob()} className=' uppercase p-[10px] px-[25px] bg-black text-white w-fit'>
                    add
                </button>
            </div>
        </div>

    </div>
    
    
    </>
  )
}

export default AddJob