import React, { useEffect, useState } from 'react'
import { JobCategories, JobLocations, jobsData } from '../assets/assets'
import { FcGoogle } from "react-icons/fc";
import { GrNext } from "react-icons/gr";
import { GrPrevious } from "react-icons/gr";
import { useNavigate } from 'react-router-dom';

const SearchJobs = ({allJobs}) => {
    console.log(allJobs)
    const [limit,setLimit] = useState({
        start:0,
        end:6
    })
    const [categories,setCategories] = useState([])
    const [locations,setLocations]= useState([])
    const [jobs,setJobs] = useState([])
    const nav = useNavigate()
    const filter = ()=> {
        let copy = allJobs.slice()
        if(categories.length>0) {
            copy = copy.filter((job) => {
                if(categories.includes(job.jobCategory.toLowerCase())) {
                    return true
                }
                return false
            })
        }
        if(locations.length>0) {
            copy = copy.filter((job) => {
                if(locations.includes(job.location.toLowerCase())) {
                    return true
                }
                return false
            })        
        }
        setJobs(copy)
    }
    useEffect(()=> {
        filter()

    },[categories,locations,allJobs])
    //console.log(jobs)
    return (
        <>
        <div className=' container mx-auto my-[50px] flex gap-[60px] items-start'>
            <div>
            <ul className=' flex flex-col gap-[20px]'>
                <li className=' capitalize font-bold text-xl'>search by categories</li>
                {
                    JobCategories.map((category,index)=>(
                        <li key={index} className=' font-semibold cursor-pointer text-gray-700 flex gap-[5px] items-center'>
                            <input onChange={()=>{
                            if(categories.includes(category.toLowerCase())) {
                                setCategories(categories.filter((item)=>item!==category))
                            } else {
                                setCategories([...categories,category.toLowerCase()])
                            }
                        }} id={category} type='checkbox' />
                            <label htmlFor={category}>{category}</label>
                        </li>
                    ))
                }
            </ul>
            <ul  className=' flex flex-col gap-[20px] mt-[30px]'>
                <li className=' capitalize font-bold text-xl'>search by location</li>
                {
                    JobLocations.map((location,index)=> (
                        <li key={index} className=' font-semibold cursor-pointer text-gray-700 flex gap-[5px] items-center'>
                            <input onChange={()=>{
                            if(locations.includes(location.toLowerCase())) {
                                setLocations(locations.filter((item)=>item!==location))
                            } else {
                                setLocations([...locations,location.toLowerCase()])
                            }
                        }} id={location} type='checkbox' />
                            <label htmlFor={location}>{location}</label>
                        </li>
                    ))
                }
            </ul>
            </div>
            <div className=' flex-1 capitalize flex flex-col gap-[10px]'>
                <h1 className=' text-3xl '>latest jobs</h1>
                <p className='  font-semibold text-gray-700'>get your desired job from top companies</p>
                <div className=' flex flex-wrap justify-between gap-[20px] '>
                    {
                        jobs.slice(limit.start,limit.end).map((job,index)=> (
                            <div key={index} className=' flex flex-col gap-[5px] p-[10px] max-w-[320px] border-[1px] rounded-lg border-gray-300'>
                                <span className=' text-3xl'><FcGoogle/></span>
                                <h1 className=' capitalize text-xl font-bold'>{job.title}</h1>
                                <div className=' flex gap-[10px]'>
                                    <span className=' text-sm bg-blue-50 font-semibold text-blue-400 block p-[5px] border-[1px] border-gray-200'>{job.location}</span>
                                    <span className=' text-sm text-red-400 font-semibold bg-red-50 block p-[5px] border-[1px] border-gray-200'>{job.jobLevel}</span>
                                </div>
                                <p className=' font-semibold text-gray-700 text-sm'>
                                    We are thrilled to inform you about an exciting opportunity to join our team at {job.companyId?.name||""}. Your skills and experience align perfectly with what we are looking for, and we believe you would make a great addition to our organization
                                </p>
                                <div className=' flex items-center gap-[10px]'>
                                    <button onClick={()=>nav(`/apply-job/${job._id}`)} className=' capitalize bg-blue-500 font-semibold text-white p-[10px] rounded-md text-sm'>
                                        apply now
                                    </button>
                                    <button className=' border-[1px] border-gray-300 p-[10px] duration-300 hover:bg-blue-500 text-sm hover:text-white rounded-md'>
                                        Learn more
                                    </button>
                                </div>
                            </div>
                        ))
                    }
                </div>
                <div className=' flex justify-center gap-[20px] items-center mt-[20px]'>
                    <div   onSelect={(e)=>e.preventDefault()} className=' cursor-pointer' onClick={()=>{
                        if(limit.start >0 ) {
                        setLimit({
                        start:limit.start - 6,
                        end:limit.end - 6
                    })                       
                    }
                    }}>
                        <GrPrevious/>
                    </div>
                    {Array(4).fill(0).map((item,index)=> (
                    <div  onSelect={(e)=>e.preventDefault()} onClick={()=>{setLimit({start:index*6,end:index*6+6})}} key={index} className={` ${limit.start===index*6?" bg-blue-100":""} p-[10px] border-[1px] border-gray-400 cursor-pointer`}>
                        {index+1}
                    </div>))}
                    <div   onSelect={(e)=>e.preventDefault()} onClick={()=> {
                        if(limit.start + 6<= jobs.length)
                        setLimit({
                        start:limit.start + 6,
                        end:limit.end + 6
                        })
                    }} className=' cursor-pointer'><GrNext/></div>
                </div>

            </div>
        </div>
        
        </>
    
    )
}

export default SearchJobs