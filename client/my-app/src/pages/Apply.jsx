import React, { useContext, useEffect, useState } from 'react'
import Header from '../compontents/Header'
import { useFetcher, useNavigate, useParams } from 'react-router-dom'
import { assets, jobsData } from '../assets/assets'
import { FcGoogle } from "react-icons/fc";
import { MdOutlineDateRange } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { CiUser } from "react-icons/ci";
import { GiMoneyStack } from "react-icons/gi";
import DOMPurify from 'dompurify';

import moment from "moment"
import axios from 'axios';
import { context } from './Provider';
import { toast } from 'react-toastify';
const Apply = () => {
    const {id} = useParams()
    const {user} = useContext(context)
    const nav = useNavigate()
    const [job,setJob] = useState(null)
    const [relatedJobs,setRelatedJobs] = useState([])
    const applyJob = async()=> {
        try {
            const {data} = await axios.post("http://localhost:5000/api/job/apply-job",{
                jobId:id
            })
            if(data.success) {
                toast.success(data.message)
            }else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
        }

    }
    const getSingleJob = async()=> {
        try {
            const {data} = await axios.get(`http://localhost:5000/api/job/singleJob/${id}`)
            console.log(data)
            if(data.success) {
                setJob(data.job)
            }
        } catch (error) {
            console.log(error)
        }

    }
    const getRelatedJobs = async(companyId)=> {
        try {
            const {data} = await axios.post("http://localhost:5000/api/job/related-jobs",{
                companyId
            })
            if(data.success) {
                setRelatedJobs(data.jobs)
            }
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(()=> {
        if(id) {
            getSingleJob()
        }
    },[id])
    useEffect(()=> {
        if(job) {
            getRelatedJobs(job.companyId?._id)
        }
    },[job])
    const checkIsAppling = (sendedJob=job)=> {
        const exist = sendedJob.applicants.find((item)=>String(item.user) ===String(user._id))
        if(exist) {
            return false
        }
        return true

    }
    const cleanHTML = DOMPurify.sanitize(job?.description);
    return job? (
        <>
        <Header />
        <div className=' container mx-auto'>
            <div className='  bg-blue-50 flex justify-between items-center border-[1px] border-blue-400 rounded-lg py-[70px] px-[35px]'>
                <div className=' flex gap-[10px] items-center'>
                    <span className=' text-6xl'><FcGoogle/></span>
                    <div>
                        <h1 className=' text-3xl  font-bold'>{job.title}</h1>
                        <div className=' flex gap-[20px] capitalize mt-[5px]'>
                            <div className=' flex items-center gap-[5px]'>
                                <span>{<MdOutlineDateRange />}</span>
                                {job.companyId?.name||"google"}
                            </div>
                            <div  className=' flex items-center gap-[5px]'>
                                <span>{<IoLocationOutline/>}</span>
                                {job.location}
                            </div>
                            <div  className=' flex items-center gap-[5px]'>
                                <span>{<CiUser />}</span>
                                {job.jobLevel}
                            </div>
                            <div  className=' flex items-center gap-[5px]'>
                                <span><GiMoneyStack /></span>
                                CTC:{job.salary}$
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    {
                    checkIsAppling(job)?
                    <button onClick={()=>applyJob()} className=' capitalize bg-blue-500 font-semibold text-white p-[10px] rounded-md text-sm'>
                        apply now
                    </button>:  <button  className=' capitalize bg-blue-500 font-semibold text-white p-[10px] rounded-md text-sm'>
                        already applied
                    </button>
                    }                    
                    <p className=' capitalize text-sm font-semibold text-gray-700'>posted {moment(new Date(job.postedAt)).fromNow()}</p>
                </div>
            </div>
            <div className=' flex gap-[10px] my-[50px]'>
                <div className=' flex-1'>
                    <h1 className=' capitalize font-bold text-3xl'>job description</h1>
                    <p className='clean capitalize' dangerouslySetInnerHTML={{__html:cleanHTML}}></p>
                </div>
                <div>
                    <h1 className=' capitalize font-semibold'>more jobs from google</h1>
                    {
                        relatedJobs.slice(0,10).map((job,index)=> (
                            <div key={index} className=' flex mt-[10px] flex-col gap-[5px] p-[10px] max-w-[320px] border-[1px] rounded-lg border-gray-300'>
                                <span className=' text-3xl'><FcGoogle/></span>
                                <h1 className=' capitalize text-xl font-bold'>{job.title}</h1>
                                <div className=' flex gap-[10px]'>
                                    <span className=' text-sm bg-blue-50 font-semibold text-blue-400 block p-[5px] border-[1px] border-gray-200'>{job.location}</span>
                                    <span className=' text-sm text-red-400 font-semibold bg-red-50 block p-[5px] border-[1px] border-gray-200'>{job.level}</span>
                                </div>
                                <p className=' font-semibold text-gray-700 text-sm'>
                                    We are thrilled to inform you about an exciting opportunity to join our team at {job.companyId.name}. Your skills and experience align perfectly with what we are looking for, and we believe you would make a great addition to our organization
                                </p>
                                <div className=' flex items-center gap-[10px]'>
                                    {
                                        checkIsAppling(job)?
                                    <button onClick={()=>nav(`/apply-job/${job._id}`)} className=' capitalize bg-blue-500 font-semibold text-white p-[10px] rounded-md text-sm'>
                                        apply now
                                    </button>:  <button  className=' capitalize bg-blue-500 font-semibold text-white p-[10px] rounded-md text-sm'>
                                        already applied
                                    </button>
                                    }


                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
        </>
    ):(<></>)
}

export default Apply