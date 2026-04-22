import React, { useContext, useEffect, useState } from 'react'
import Header from '../compontents/Header'
import { context } from './Provider'
import { FaDownload } from "react-icons/fa6";
import { MdOutlineFileDownloadDone } from "react-icons/md";
import { jobsApplied } from '../assets/assets';
import { FcGoogle } from "react-icons/fc";
import axios from 'axios';
import { toast } from 'react-toastify';

const AppliedJobs = () => {
    const {user,setUser} = useContext(context)
    const [edit,setEdit] = useState(true)
    const [resume,setResume] = useState(false)
    const [applications,setApplications] = useState([])
    const getApplications = async()=> { 
        try {
            const {data} = await axios.get("http://localhost:5000/api/job/user-applications")
            if(data.success) {
                setApplications(data.applications)
            }
        } catch (error) {
            
        }
    }
    useEffect(()=> {
        getApplications()

    },[])
    const updateUser = async()=> {
        const formData = new FormData()
        resume&&formData.append("file",resume)
        try {
            const {data} = await axios.post(`http://localhost:5000/api/auth/update-user`,formData,{
                
            }) 
            console.log(data)
            if(data.success) {
                setUser(data.updatedUser)
                toast.success("uploaded !")
                setResume('')
                setEdit(!edit)
            }
        } catch (error) {
            console.log(error)
        }
    }
    return (
    <>
    <Header />
    <div className=' container mx-auto flex flex-col gap-[20px] overflow-auto'>
        <h1 className=' capitalize font-semibold '>your resume</h1>
        <div className=' flex gap-[10px] items-center'>
        {
            ((user.resumeUrl)&&edit)?<>
            <a target="_blank"  href={user?.resumeUrl} className=' capitalize cursor-pointer  p-[10px] bg-blue-500 text-white rounded-lg' >
                resume
            </a>
            <button onClick={()=>setEdit(!edit)} className=' capitalize p-[10px] border-[1px] border-gray-400 rounded-lg'>edit</button>
            </>:<>
            <label htmlFor='resume' className=' flex gap-[10px] items-center'>
                <input onChange={(e)=>setResume(e.target.files[0])} type='file' hidden id="resume" />
                <p className=' capitalize bg-blue-500 text-white py-[10px] px-[15px] rounded-lg cursor-pointer'>select resume</p>
                <span>{!resume?<FaDownload/>:<MdOutlineFileDownloadDone/>}</span>
                <button onClick={()=>updateUser()} className=' capitalize bg-green-200  border-[1px] border-gray-500 py-[10px] px-[30px] rounded-lg cursor-pointer'>save</button>
            </label>
            </>
        }        
        </div>
        <h1 className=' capitalize text-2xl font-semibold '>jobs applied</h1>
        <table className=' w-[100%]  border-[1px] border-gray-200 overflow-auto'>
            <thead className=' capitalize font-semibold border-b-[1px] border-b-gray-200'>
                <tr>
                    <td className=' p-[20px]'>company</td>
                    <td>job title</td>
                    <td>location</td>
                    <td>date</td>
                    <td>status</td>
                </tr>
            </thead>
            <tbody className=' '>
                {
                    applications.map((application,index)=>(
                    <tr key={index} className=' border-b-[1px] border-b-gray-200'>
                        <td className=' flex p-[20px] gap-[5px] items-center'>
                            <span><FcGoogle/></span>
                            <span>{application.companyId?.name}</span>
                        </td>
                        <td className='p-[20px]'>{application?.job?.title}</td>
                        <td>{application?.job?.location}</td>
                        <td>{new Date(application.createdAt).toDateString()}</td>
                        <td>
                            <span className={`${application?.status.toLowerCase()==='pending'?'bg-yellow-100':`${application?.status.toLowerCase()==='rejected'?"bg-red-200":"bg-green-200"}`}   p-[10px] rounded-xl`}>{application.status}</span>
                        </td>
                    </tr>))
                }
            </tbody>
        </table>
    </div>
    </>
    )
}

export default AppliedJobs