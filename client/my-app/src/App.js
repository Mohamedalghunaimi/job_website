import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import { useContext } from 'react';
import { context } from './pages/Provider';
import Login from './compontents/Login';
import { ToastContainer, toast } from 'react-toastify';
import Apply from './pages/Apply';
import AppliedJobs from './pages/AppliedJobs';
import CompanyLogin from './compontents/CompanyLogin';
import AddJob from './pages/AddJob';
import ManageJobs from './pages/ManageJobs';
import ViewApplications from './pages/ViewApplications';

function App() {
  const {showLogin,user,company} = useContext(context)
  return (
    <>
    <ToastContainer/>
    {showLogin&&<Login/>}
    <CompanyLogin />
    <Routes>
      <Route path='/' element={<><Home/></>} />
      <Route path='/apply-job/:id' element={<><Apply /></>}/>
      {user&&<Route path='/applied-jobs' element={<><AppliedJobs /></>} />}
      {
        company&&<>
        <Route path='/dashboard/add-job' element={<><AddJob/></>} />
        <Route path='/dashboard/manage-jobs' element={<><ManageJobs/></>} />
        <Route path='/dashboard/view-applications' element={<><ViewApplications /></>} />
        
        
        </>
      }


      
      
    </Routes>
    
    </>
  );
}

export default App;
