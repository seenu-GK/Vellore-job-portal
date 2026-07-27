import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Registration from './employee/Registration.jsx';
import Login from './employee/Login.jsx';
import EmployeerRegister from './employeer/EmployeerRegister.jsx';
import Dashboard from './employee/Dashboard.jsx';
import ProtectRoute from './employee/ProtectRoute.jsx';
import Home from './employee/Home.jsx'; 
import EmployerLogin from './employeer/EmployerLogin.jsx';
import Homepage from './employeer/Homepage.jsx';
import RecruiterProtect from './employeer/RecruiterProtect.jsx';
import DashboardRecruiter from './employeer/DashboardRecruiter.jsx';
import Jobs from './employeer/Jobs.jsx';
import ProfileRecruiter from './employeer/ProfileRecruiter.jsx';
import Profile from './employee/Profile.jsx';
import Notfound from './employee/Notfound.jsx';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/registration' element={<Registration/>}/>
        <Route path='/recruiter/registration' element={<EmployeerRegister/>}/>
        <Route path='/login' element={<Login/>}/>
         <Route path='/recruiter/login' element={<EmployerLogin/>} />

        <Route path='/' element={<ProtectRoute>
          <Dashboard/>
        </ProtectRoute>}>
          <Route path='sj/homepage' element={<Home/>}/>
          <Route path='sj/profile' element={<Profile/>}/>
        </Route>
        
       
        
        <Route path='/recruiter' element={<RecruiterProtect>
          <DashboardRecruiter/>
        </RecruiterProtect>}>
        <Route path='homepage' element={<Homepage/>}/>
        <Route path='myjobs' element={<Jobs/>}/>
        <Route path='profile' element={<ProfileRecruiter/>}/>
        </Route>
        <Route path='*' element={<Notfound/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App