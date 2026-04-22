import React, { useEffect, useState } from 'react'
import Header from '../compontents/Header'
import Hero from '../compontents/Hero'
import SearchJobs from '../compontents/SearchJobs'
import Download from '../compontents/Download'
import Footer from '../compontents/Footer'
import axios from 'axios'

const Home = () => {
  const [jobs,setJobs] = useState([])
  const getAllJobs = async() => {
    try {
      const {data} = await axios.get("http://localhost:5000/api/job/get-jobs")
      if(data.success) {
        setJobs(data.jobs)
      }
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(()=> {
    getAllJobs()

  },[])
  return (
    <>
    <Header />
    <Hero/>
    <SearchJobs allJobs={jobs}/>
    <Download/>
    <Footer/>
    </>
  )
}

export default Home