import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets_admin/assets'
import { AdminContext } from '../context/AdminContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const Login = () => {

  const [state, setState] = useState('Admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const { setAToken, backendUrl } = useContext(AdminContext)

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
          localStorage.setItem('aToken', data.token)
          setAToken(data.token)
          toast.success('Admin login successful!')
        } else {
          toast.error(data.message || 'Login failed')
        }
      } else {
        // Doctor login
        const { data } = await axios.post(backendUrl + '/api/doctor/login', { email, password })
        if (data.success) {
          localStorage.setItem('dToken', data.token)
          localStorage.setItem('doctorData', JSON.stringify(data.doctor))
          setAToken(data.token) // Using same context for now
          toast.success(`Welcome, Dr. ${data.doctor.name}!`)
          // Note: You may want to redirect to a doctor-specific dashboard
        } else {
          toast.error(data.message || 'Login failed')
        }
      }
    } catch (error) {
      console.error('Login error:', error)
      let errorMessage = 'An error occurred. Please try again.'
      
      if (error.response) {
        errorMessage = error.response.data?.message || error.response.statusText || errorMessage
      } else if (error.request) {
        errorMessage = 'Cannot connect to server. Please check if backend is running.'
      } else {
        errorMessage = error.message || errorMessage
      }
      
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4'>
      <form onSubmit={onSubmitHandler} className='w-full max-w-md'>
        <div className='flex flex-col gap-4 items-start p-8 bg-white border border-gray-200 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl'>
          <div className='w-full text-center mb-2'>
            <div className='flex items-center justify-center gap-2 mb-2'>
              <img src={assets.admin_logo} alt="Admin" className='w-10 h-10' />
              <h2 className='text-3xl font-bold text-gray-800'>
                <span className='text-primary'>{state}</span> Login
              </h2>
            </div>
            <p className='text-gray-500 text-sm'>
              {state === 'Admin' ? 'Access the admin dashboard' : 'Access your doctor portal'}
            </p>
          </div>

          <div className='w-full'>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Email</label>
            <input 
              onChange={(e) => {
                setEmail(e.target.value)
                if (errors.email) setErrors({...errors, email: ''})
              }} 
              value={email} 
              className={`border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg w-full p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
              type="email" 
              placeholder="Enter your email"
              required 
            />
            {errors.email && <p className='text-red-500 text-xs mt-1'>{errors.email}</p>}
          </div>

          <div className='w-full'>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Password</label>
            <input 
              onChange={(e) => {
                setPassword(e.target.value)
                if (errors.password) setErrors({...errors, password: ''})
              }} 
              value={password} 
              className={`border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-lg w-full p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
              type="password" 
              placeholder="Enter your password"
              required 
            />
            {errors.password && <p className='text-red-500 text-xs mt-1'>{errors.password}</p>}
          </div>

          <button 
            type='submit'
            disabled={loading}
            className='bg-primary hover:bg-primary/90 text-white w-full py-3 rounded-lg text-base font-medium transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2'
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

          <div className='w-full text-center pt-2 border-t border-gray-200'>
            {state === 'Admin' ? (
              <p className='text-gray-600 text-sm'>
                Doctor Login?{' '}
                <span className='text-primary font-semibold hover:underline cursor-pointer transition-colors' onClick={() => setState('Doctor')}>
                  Click Here
                </span>
              </p>
            ) : (
              <p className='text-gray-600 text-sm'>
                Admin Login?{' '}
                <span className='text-primary font-semibold hover:underline cursor-pointer transition-colors' onClick={() => setState('Admin')}>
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