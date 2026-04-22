import axios from 'axios'
import React, { createContext, useEffect, useState } from 'react'
export const context = createContext()
const Provider = ({children}) => {
    const [showLogin,setShowLogin] = useState(false)
    const [user,setUser] = useState(false)
    const [showCompanyLogin,setShowCompanyLogin] = useState(false)
    const [company,setCompany] = useState(null)
    const [companyToken,setCompanyToken] = useState("")
    const value = {
        showLogin,setShowLogin,setUser,user,
        company,setCompany,
        showCompanyLogin,setShowCompanyLogin,
        companyToken,setCompanyToken
    }
    useEffect(()=> {
        const token = localStorage.getItem("companyToken") 
        if(token) {
            setCompanyToken(token)
        }
    },[])
    const getUser = async() => {
        try {
            axios.defaults.withCredentials=true
            const {data} = await axios.get(`${process.env.REACT_APP_API_URL}/auth/user-data`)
            if(data.success) {
                setUser(data.user)
            }
        } catch (error) {
            console.log(error)
        }
    }
    const companyData = async() => {
        try {
            const {data} = await axios.get("http://localhost:5000/api/company/company-data",{
                headers:{
                    token:companyToken
                }
            })
            console.log({data})
            if(data.success) {
                setCompany(data.company)
            }
        } catch (error) {
            console.log(error)
        }
    }
    

    useEffect(()=> {
        getUser()
    },[])
    useEffect(()=> {
        if(companyToken)
        {
            companyData();
        }
        
    },[companyToken])
    return (
    <context.Provider value={value} >
        {children}
    </context.Provider>
    )
}

export default Provider