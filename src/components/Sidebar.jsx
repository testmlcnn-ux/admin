import React, { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets_admin/assets'

const Sidebar = () => {

  const { aToken, isDoctor } = useContext(AdminContext)

  return (
    <div className='min-h-screen bg-white dark:bg-dark-card border-r border-gray-200 dark:border-gray-700'>
      {
        aToken &&
        <ul className='text-[#515151] dark:text-gray-300 mt-5'>
          {/* Dashboard - different for doctors and admins */}
          {isDoctor ? (
            <NavLink className={({ isActive }) => `flex items-center gap-3 py-3.5 md:px-9 md:min-w-72 cursor-pointer transition-colors ${isActive ? 'bg-[#f2f3ff] dark:bg-accent/20 border-r-4 border-primary dark:border-accent' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`} to={'/doctor-dashboard'}>
              <img src={assets.home_icon} alt="" className='filter dark:invert' />
              <p>Dashboard</p>
            </NavLink>
          ) : (
            <NavLink className={({ isActive }) => `flex items-center gap-3 py-3.5 md:px-9 md:min-w-72 cursor-pointer transition-colors ${isActive ? 'bg-[#f2f3ff] dark:bg-accent/20 border-r-4 border-primary dark:border-accent' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`} to={'/admin-dashboard'}>
              <img src={assets.home_icon} alt="" className='filter dark:invert' />
              <p>Dashboard</p>
            </NavLink>
          )}

          {/* Appointments - different for doctors and admins */}
          {isDoctor ? (
            <NavLink className={({isActive}) => `flex items-center gap-3 py-3.5 md:px-9 md:min-w-72 cursor-pointer transition-colors ${isActive ? 'bg-[#f2f3ff] dark:bg-accent/20 border-r-4 border-primary dark:border-accent' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`} to={'/doctor-appointments'}>
              <img src={assets.appointment_icon} alt="" className='filter dark:invert' />
              <p>My Appointments</p>
            </NavLink>
          ) : (
            <NavLink className={({isActive}) => `flex items-center gap-3 py-3.5 md:px-9 md:min-w-72 cursor-pointer transition-colors ${isActive ? 'bg-[#f2f3ff] dark:bg-accent/20 border-r-4 border-primary dark:border-accent' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`} to={'/all-appointments'}>
              <img src={assets.appointment_icon} alt="" className='filter dark:invert' />
              <p>All Appointments</p>
            </NavLink>
          )}

          {/* Only show Add Doctor for admins */}
          {!isDoctor && (
            <NavLink className={({isActive}) => `flex items-center gap-3 py-3.5 md:px-9 md:min-w-72 cursor-pointer transition-colors ${isActive ? 'bg-[#f2f3ff] dark:bg-accent/20 border-r-4 border-primary dark:border-accent' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`} to={'/add-doctor'}>
              <img src={assets.add_icon} alt="" className='filter dark:invert' />
              <p>Add Doctor</p>
            </NavLink>
          )}

          {/* Doctors List - visible to both */}
          <NavLink className={({isActive}) => `flex items-center gap-3 py-3.5 md:px-9 md:min-w-72 cursor-pointer transition-colors ${isActive ? 'bg-[#f2f3ff] dark:bg-accent/20 border-r-4 border-primary dark:border-accent' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`} to={'/doctor-list'}>
            <img src={assets.people_icon} alt="" className='filter dark:invert' />
            <p>{isDoctor ? 'All Doctors' : 'Doctors List'}</p>
          </NavLink>
        </ul>
      }
    </div>
  )
}

export default Sidebar