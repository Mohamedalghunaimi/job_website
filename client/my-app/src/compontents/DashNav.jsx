import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { context } from '../pages/Provider'
import { useNavigate } from 'react-router-dom'

const DashNav = () => {
    const {company,setCompanyToken,setCompany} = useContext(context)
    const nav = useNavigate()
  return (
    <div className=' px-[30px] py-[15px] flex justify-between items-center border-b-[1px]'>
        <div onClick={()=>nav("/")}>
            <img src={assets.logo} alt='' />
        </div>
        <div className=' flex items-center gap-[10px] capitalize'>
            <div className=' flex items-center gap-[5px] capitalize'>
                welcome, {company?.name}
                <img src={company.image} alt='' className='w-[50px] h-[50px] rounded-full border-[1px]' />
            </div>
            <button onClick={()=> {
                setCompanyToken("")
                localStorage.removeItem("companyToken")
                setCompany(null)
                nav("/")

            }}  className='text-white bg-blue-600 cursor-pointer px-5 py-3 capitalize rounded-3xl'>
                logout 
            </button>
        </div>

    </div>
  )
}

export default DashNav