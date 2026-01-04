import React from 'react'
import { Outlet } from 'react-router-dom'
import Pagination from './Pagination'

const Layout = () => {
  return (
    <div>
      <Outlet/>
      <Pagination/>
    </div>
  )
}

export default Layout
