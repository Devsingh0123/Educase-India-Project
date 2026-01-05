import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Pagination from './Pagination'

const Layout = () => {
   const location =useLocation();
    // console.log(location);

  return (
    <div className="h-screen flex flex-col bg-[#f7f8f9]">
      <div className="flex-1 overflow-hidden justify-center">
      <Outlet/></div>
      <div className="h-16 flex items-center justify-center">
      <Pagination/></div>
    </div>
  )
}

export default Layout
