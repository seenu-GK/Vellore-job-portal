import React from 'react'
import EmployeeNav from './navbar/EmployeeNav.jsx'
import { useEffect } from 'react';
import axios from 'axios';
import { Outlet, useNavigate } from 'react-router-dom';
import Footer from './navbar/Footer.jsx';

const Dashboard = () => {
 const navigate=useNavigate()
 const token=localStorage.getItem('token');
  useEffect(()=>{
     const token=localStorage.getItem('token');

     if(!token){
      navigate('/login')
     }
    protectToken()},[])

    const protectToken=async()=>{
      try{
        const response=await axios.get('http://localhost:3000/api/auth/protoken',{
          headers:{
            authorization:token
          }
        })
      }catch(err){
        console.log(err.message)
      }
    }
  return (
    <>
      <EmployeeNav/>
      <Outlet/>
      <Footer/>
    </>
  )
}

export default Dashboard