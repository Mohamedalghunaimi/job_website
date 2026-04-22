import React from 'react'
import { useNavigate } from 'react-router-dom'

const Leftbar = () => {
  const nav = useNavigate()
  return (
    <ul className=' h-screen capitalize px-[30px] py-[20px] flex flex-col gap-[10px] border-r-[1px] font-semibold'>
        <li className=' cursor-pointer' onClick={()=>nav("/dashboard/add-job")}>add job</li>
        <li className=' cursor-pointer' onClick={()=>nav("/dashboard/manage-jobs")}>manage jobs</li>
        <li className=' cursor-pointer' onClick={()=>nav("/dashboard/view-applications")}>view applications</li>

    </ul>
  )
}

export default Leftbar