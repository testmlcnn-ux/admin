import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets_admin/assets'
import { AdminContext } from '../context/AdminContext'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Login = () => {

  const [state, setState] = useState('Admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const { setAToken, backendUrl, darkMode, toggleDarkMode } = useContext(AdminContext)
  const navigate = useNavigate()

  const validateForm = () => {
    const newErrors = {}
    
    if (!email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    
    if (!password) {
      newErrors.password = 'Password is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)
    setErrors({})

    try {
      if (state === 'Admin') {
        const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
        if (data.success) {
          setAToken(data.token, false)
          toast.success('Admin login successful!')
          // Navigate to admin dashboard after successful login
          setTimeout(() => {
            window.location.href = '/admin-dashboard'
          }, 500)
        } else {
          toast.error(data.message || 'Login failed')
        }
      } else {
        // Doctor login
        const { data } = await axios.post(backendUrl + '/api/doctor/login', { email, password })
        if (data.success) {
          localStorage.setItem('doctorData', JSON.stringify(data.doctor))
          setAToken(data.token, true)
          toast.success(`Welcome, Dr. ${data.doctor.name}!`)
          // Navigate to doctor dashboard after successful login
          setTimeout(() => {
            window.location.href = '/doctor-dashboard'
          }, 500)
        } else {
          toast.error(data.message || 'Login failed')
        }
      }
    } catch (error) {
      console.error('Login error:', error)
      const errorMessage = error.response?.data?.message || error.message || 'An error occurred. Please try again.'
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-dark-bg dark:to-dark-card py-8 px-4 relative'>
      {/* Theme Toggle in Login Page */}
      <button
        onClick={toggleDarkMode}
        className='absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-accent'
        aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {darkMode ? (
          <svg className='w-6 h-6 text-yellow-400' fill='currentColor' viewBox='0 0 20 20'>
            <path fillRule='evenodd' d='M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z' clipRule='evenodd' />
          </svg>
        ) : (
          <svg className='w-6 h-6 text-gray-700' fill='currentColor' viewBox='0 0 20 20'>
            <path d='M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z' />
          </svg>
        )}
      </button>
      <form onSubmit={onSubmitHandler} className='w-full max-w-md'>
        <div className='flex flex-col gap-4 items-start p-8 bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl'>
          <div className='w-full text-center mb-2'>
            <div className='flex items-center justify-center gap-2 mb-2'>
              <img src={assets.admin_logo} alt="Admin" className='w-10 h-10' />
              <h2 className='text-3xl font-bold text-gray-800 dark:text-gray-200'>
                <span className='text-primary dark:text-accent'>{state}</span> Login
              </h2>
            </div>
            <p className='text-gray-500 dark:text-gray-400 text-sm'>Access the admin dashboard</p>
          </div>

          <div className='w-full'>
            <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>Email</label>
            <input 
              onChange={(e) => {
                setEmail(e.target.value)
                if (errors.email) setErrors({...errors, email: ''})
              }} 
              value={email} 
              className={`border ${errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-dark-bg text-gray-900 dark:text-gray-200 rounded-lg w-full p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-accent focus:border-transparent transition-all`}
              type="email" 
              placeholder="Enter your email"
              required 
            />
            {errors.email && <p className='text-red-500 text-xs mt-1'>{errors.email}</p>}
          </div>

          <div className='w-full'>
            <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>Password</label>
            <input 
              onChange={(e) => {
                setPassword(e.target.value)
                if (errors.password) setErrors({...errors, password: ''})
              }} 
              value={password} 
              className={`border ${errors.password ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-dark-bg text-gray-900 dark:text-gray-200 rounded-lg w-full p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-accent focus:border-transparent transition-all`}
              type="password" 
              placeholder="Enter your password"
              required 
            />
            {errors.password && <p className='text-red-500 text-xs mt-1'>{errors.password}</p>}
          </div>

          <button 
            type='submit'
            disabled={loading}
            className='bg-primary dark:bg-accent hover:bg-primary/90 dark:hover:bg-accent/90 text-white w-full py-3 rounded-lg text-base font-medium transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2'
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Logging in...
              </>
            ) : (
              'Login'
            )}
          </button>

          <div className='w-full text-center pt-2 border-t border-gray-200 dark:border-gray-700'>
            {state === 'Admin' ? (
              <p className='text-gray-600 dark:text-gray-400 text-sm'>
                Doctor Login?{' '}
                <span className='text-primary dark:text-accent font-semibold hover:underline cursor-pointer transition-colors' onClick={() => setState('Doctor')}>
                  Click Here
                </span>
              </p>
            ) : (
              <p className='text-gray-600 dark:text-gray-400 text-sm'>
                Admin Login?{' '}
                <span className='text-primary dark:text-accent font-semibold hover:underline cursor-pointer transition-colors' onClick={() => setState('Admin')}>
                  Click Here
                </span>
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}

export default Login