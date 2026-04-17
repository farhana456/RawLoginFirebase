import React from 'react'
import { Outlet } from 'react-router-dom'
import Navber from '../Component/Navber.jsx'

function Root() {
  return (
    <div>
      <Navber></Navber>
       <h1>Testing Outlet ↓</h1>
      <Outlet></Outlet>
    </div>
  )
}

export default Root
