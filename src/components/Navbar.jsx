import React, { useContext } from 'react'
import { assets } from '../assets/assets_admin/assets'
import { AdminContext } from '../context/AdminContext'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {

  const { aToken, setAToken, isDoctor, darkMode, toggleDarkMode } = useContext(AdminContext)

  const navigate = useNavigate()

  const logout = () => {
    navigate('/')
    setAToken('', false)
    localStorage.removeItem('aToken')
    localStorage.removeItem('dToken')
    localStorage.removeItem('doctorData')
  }
  
  // Get doctor name if logged in as doctor
  const doctorData = typeof window !== 'undefined' ? localStorage.getItem('doctorData') : null
  const doctorName = doctorData ? JSON.parse(doctorData).name : null

  return (
    <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-card'>

      <div className='flex items-center gap-2 text-xs'>
        <img className='w-36 sm:w-40 cursor-pointer' src={assets.admin_logo} alt="" />
        <p className='border px-2.5 py-0.5 rounded-full border-gray-500 dark:border-gray-400 text-gray-600 dark:text-gray-300'>
          {isDoctor ? `Dr. ${doctorName || 'Doctor'}` : 'Admin'}
        </p>
      </div>

      <div className='flex items-center gap-3'>
        {/* Theme Toggle Button */}
        <button
          onClick={toggleDarkMode}
          className='p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-accent'
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? (
            <svg className='w-5 h-5 text-yellow-400' fill='currentColor' viewBox='0 0 20 20'>
              <path fillRule='evenodd' d='M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z' clipRule='evenodd' />
            </svg>
          ) : (
            <svg className='w-5 h-5 text-gray-700 dark:text-gray-300' fill='currentColor' viewBox='0 0 20 20'>
              <path d='M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z' />
            </svg>
          )}
        </button>
        <button onClick={logout} className='bg-primary dark:bg-accent hover:bg-primary/90 dark:hover:bg-accent/90 text-white text-sm px-10 py-2 rounded-full transition-colors'>Logout</button>
      </div>
    </div>
  )
}

export default Navbar