import React, { useContext, useEffect, useState } from 'react'
import DashNav from '../compontents/DashNav'
import Leftbar from '../compontents/Leftbar'
import { context } from './Provider'
import axios from 'axios'

const ViewApplications = () => {
const {companyToken,company} = useContext(context)
const [applications,setApplications] = useState([])
const getApplications = async()=> {
  try {
    const {data} = await axios.get("http://localhost:5000/api/job/get-applications",{
      headers:{
        token:companyToken
      }
    })
    if(data.success) {
      setApplications(data.applications)
    }
  } catch (error) {
    
  }
}

  useEffect(()=> {
    getApplications()


  },[company])
  return (
    <div>
      <DashNav/>
      <div className=' flex'>
        <Leftbar/>
        <div className=' flex-1 p-[30px]'>
          {applications.length>0?
          <table  className=' w-[80%]'>
            <thead className=' capitalize font-semibold'>
              <tr>
                <td>#</td>
                <td>user name</td>
                <td>job title</td>
                <td>location</td>
                <td>resume</td>
                <td>
                  action
                </td>
              </tr>
            </thead>
            <tbody>
              {
                applications.map((application,index)=>(<tr key={index}>
                  <td>{index+1}</td>
                  <td className=' flex items-center gap-[10px]'>
                    <img className=' w-[60px] h-[60px] rounded-full' src={application.applicant?.image} alt='' />
                    <p>{application.applicant?.name}</p>
                  </td>
                  <td>{application.job?.title}</td>
                  <td>{application.job?.location}</td>
                  <td>
                    <a href={application.applicant?.resumeUrl}>resume</a>
                  </td>
                  <td>
                    {
                      application.status==="pending"?<>
                      <div className=' flex gap-[10px]'>
                        <button className=' p-[10px] bg-blue-500 text-white'>
                          accept
                        </button>
                        <button className=' p-[10px] bg-red-500 text-white'>reject</button>
                      </div>
                      </>:<>
                      <span>{application.status}</span></>
                    }
                  </td>
                </tr>))

              }
              
            </tbody>
          </table>:<h1 className=' capitalize font-semibold text-2xl'>no applications yet</h1>}

        </div>
      </div>
      
    </div>
  )
}

export default ViewApplications