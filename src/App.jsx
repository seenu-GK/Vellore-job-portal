import React from 'react'
import {BrowserRouter,Routes, Route } from 'react-router-dom';
import Login from './pages/Login.jsx';
// import Login from './Employer/RecruitForm.jsx'
import Registration from './pages/Registration.jsx';
import Employee from './components/Employee.jsx';
import Employer from './pages/Employer.jsx';
import NavbarEmployer from './Employer/NavbarEmployer.jsx';
import Profile from './Employee/Profile.jsx';
import RecruitForm from './Employer/RecruitForm.jsx';

const App = () => {
  return (
    <BrowserRouter>
   
    <Routes>
       <Route path='/' element={<Login/>}/>
       <Route path='/registration' element={<Registration/>}/>
       <Route path='/recruitform' element={<RecruitForm/>}/>
      <Route path='/employee' element={<Employee/>}/>
      <Route  path='/employer' element={<Employer/>}/>
      <Route path='/profile' element={<Profile/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App