import React from 'react'
import NavEmployer from './NavEmployer.jsx'
import { Outlet } from 'react-router-dom'

const DashboardRecruiter = () => {
  return (
    <>
     <NavEmployer/>
     <Outlet/>
    </>
  )
}

export default DashboardRecruiter