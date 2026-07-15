import React from 'react'
import EmployeeNav from './EmployeeNav.jsx'
import { useEffect } from 'react';
import axios from 'axios';
import { Outlet } from 'react-router-dom';

const Dashboard = () => {
  const token=localStorage.getItem('token');
  useEffect(()=>{protectToken()},[])

    const protectToken=async()=>{
      try{
        const response=await axios.get('http://localhost:3000/api/auth/protoken',{
          headers:{
            authorization:token
          }
        })
      }catch(err){
        console.log(err.response.data.message)
      }
    }
  return (
    <>
      <EmployeeNav/>
      <Outlet/>
    </>
  )
}

export default Dashboard