import React, { useContext, useEffect, useState } from 'react'
import DashNav from '../compontents/DashNav'
import Leftbar from '../compontents/Leftbar'
import axios from 'axios'
import { context } from './Provider'

const ManageJobs = () => {
const {companyToken,company} = useContext(context)
  const [jobs,setJobs] = useState([])
  const getJobs = async()=> {
    try {
      const {data} = await axios.get("http://localhost:5000/api/job/company-jobs",{
        headers:{
          token:companyToken
        }
      })
      if(data.success) {
        setJobs(data?.jobs)
      }
    } catch (error) {
      console.log(error)
    }

  }
  const changeVisibility = async(id)=> {
    try {
      const {data} = await axios.get(`http://localhost:5000/api/job/change-visible/${id}`,{
        headers:{
          token:companyToken
        }
      })
    
    } catch (error) {
      console.log(error)
    }

  }
  useEffect(()=> {
    getJobs()
  },[company])
  console.log(jobs)
  return (
    <div>
      <DashNav/>
      <div className=' flex'>
        <Leftbar/>
        <div className='  flex-1 p-[30px]'>
          <table className=' w-[80%] border-[1px] border-gray-400'>
            <thead className=' capitalize font-semibold  border-b-[1px] border-gray-400'>
              <tr>
                <td className=' p-[10px]'>#</td>
                <td>job title</td>
                <td>date</td>
                <td>location</td>
                <td>applicants</td>
                <td>visible</td>
              </tr>
            </thead>
            <tbody>
              {
                jobs.map((job,index)=>(<tr key={index} className='  border-b-[1px] border-gray-400'>
                  <td className=' p-[10px]'>{index+1}</td>
                  <td>{job?.title}</td>
                  <td>{new Date(job.postedAt).toDateString()}</td>
                  <td>{job?.location}</td>
                  <td>{job?.applicants?.length}</td>
                  <td>
                    <input type='checkbox' onChange={()=>changeVisibility(job._id)} defaultChecked={job?.visible} className=' text-blue-500' />
                  </td>
                </tr>))
              }
              
            </tbody>
          </table>
          
        </div>
      </div>
    </div>
  )
}

export default ManageJobs