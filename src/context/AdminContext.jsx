import { createContext, useState, useEffect } from "react";
import axios from 'axios'
import { toast } from 'react-toastify'

export const AdminContext = createContext()

const AdminContextProvider = (props) => {

  const [aToken, setAToken] = useState(() => {
    if (typeof window !== 'undefined') {
      // Check for admin token or doctor token
      const adminToken = localStorage.getItem('aToken')
      const doctorToken = localStorage.getItem('dToken')
      return adminToken || doctorToken || ''
    }
    return ''
  })
  const [doctors, setDoctors] = useState([])
  const [appointments, setAppointments] = useState([])
  const [dashData, setDashData] = useState(false)
  const [isDoctor, setIsDoctor] = useState(() => {
    if (typeof window !== 'undefined') {
      return !!localStorage.getItem('dToken')
    }
    return false
  })
  
  // Dark mode state for admin
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('adminDarkMode')
      return saved ? JSON.parse(saved) : false
    }
    return false
  })

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    if (typeof window !== 'undefined') {
      localStorage.setItem('adminDarkMode', JSON.stringify(newMode))
      if (newMode) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }

  // Apply dark mode on mount and when it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (darkMode) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }, [darkMode])

  // Get backend URL from environment or use default
  const getBackendUrl = () => {
    const url = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000'
    return url.replace(/\/$/, '') // Remove trailing slash
  }
  const backendUrl = getBackendUrl()

  const getAllDoctors = async () => {
    // Get the current token (admin or doctor)
    const currentToken = aToken || (typeof window !== 'undefined' ? (localStorage.getItem('aToken') || localStorage.getItem('dToken')) : '')

    try {
      const { data } = await axios.post(backendUrl + '/api/admin/all-doctors', {}, { headers: { aToken: currentToken } })
      if (data.success) {
        setDoctors(data.doctors)
        console.log(data.doctors)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  const changeAvailability = async (docId) => {
    // Get the current token (admin or doctor)
    const currentToken = aToken || (typeof window !== 'undefined' ? (localStorage.getItem('aToken') || localStorage.getItem('dToken')) : '')

    try {
      const { data } = await axios.post(backendUrl + '/api/admin/change-availability', { docId }, { headers: { aToken: currentToken } })
      if (data.success) {
        toast.success(data.message)
        getAllDoctors()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  const getAllAppointments = async () => {
    // Get the current token (admin or doctor)
    const currentToken = aToken || (typeof window !== 'undefined' ? (localStorage.getItem('aToken') || localStorage.getItem('dToken')) : '')
    const isDoctorUser = isDoctor || (typeof window !== 'undefined' ? !!localStorage.getItem('dToken') : false)

    try {
      // Use different endpoints for doctors vs admins
      if (isDoctorUser) {
        // Doctor sees only their appointments
        const { data } = await axios.get(backendUrl + '/api/doctor/appointments', { 
          headers: { dtoken: currentToken } 
        })
        if (data.success) {
          setAppointments(data.appointments)
        } else {
          toast.error(data.message)
        }
      } else {
        // Admin sees all appointments
        const { data } = await axios.get(backendUrl + '/api/admin/appointments', { 
          headers: { aToken: currentToken } 
        })
        if (data.success) {
          setAppointments(data.appointments)
          console.log(data.appointments)
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  const cancelAppointment = async (appointmentId) => {
    // Get the current token (admin or doctor)
    const currentToken = aToken || (typeof window !== 'undefined' ? (localStorage.getItem('aToken') || localStorage.getItem('dToken')) : '')
    const isDoctorUser = isDoctor || (typeof window !== 'undefined' ? !!localStorage.getItem('dToken') : false)

    try {
      if (isDoctorUser) {
        // Doctor cancels their own appointment
        const { data } = await axios.post(backendUrl + '/api/doctor/cancel-appointment', 
          { appointmentId }, 
          { headers: { dtoken: currentToken } }
        )
        if (data.success) {
          toast.success(data.message)
          getAllAppointments()
          getDashData()
        } else {
          toast.error(data.message)
        }
      } else {
        // Admin cancels any appointment
        const { data } = await axios.post(backendUrl + '/api/admin/cancel-appointment', 
          { appointmentId }, 
          { headers: { aToken: currentToken } }
        )
        if (data.success) {
          toast.success(data.message)
          getAllAppointments()
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  const getDashData = async () => {
    // Get the current token (admin or doctor)
    const currentToken = aToken || (typeof window !== 'undefined' ? (localStorage.getItem('aToken') || localStorage.getItem('dToken')) : '')
    const isDoctorUser = isDoctor || (typeof window !== 'undefined' ? !!localStorage.getItem('dToken') : false)

    try {
      // Use different endpoints for doctors vs admins
      const endpoint = isDoctorUser 
        ? '/api/doctor/dashboard' 
        : '/api/admin/dashboard'
      
      // Use appropriate header based on role
      const headers = isDoctorUser
        ? { dtoken: currentToken }
        : { aToken: currentToken }
      
      const { data } = await axios.get(backendUrl + endpoint, { headers })
      if (data.success) {
        setDashData(data.dashData)
        console.log(data.dashData)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  // Get doctor appointments (for doctor dashboard)
  const getDoctorAppointments = async () => {
    const currentToken = aToken || (typeof window !== 'undefined' ? localStorage.getItem('dToken') : '')
    
    try {
      const { data } = await axios.get(backendUrl + '/api/doctor/appointments', { 
        headers: { dtoken: currentToken } 
      })
      if (data.success) {
        setAppointments(data.appointments)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  // Cancel appointment (doctor-specific)
  const cancelDoctorAppointment = async (appointmentId) => {
    const currentToken = aToken || (typeof window !== 'undefined' ? localStorage.getItem('dToken') : '')
    
    try {
      const { data } = await axios.post(backendUrl + '/api/doctor/cancel-appointment', 
        { appointmentId }, 
        { headers: { dtoken: currentToken } }
      )
      if (data.success) {
        toast.success(data.message)
        getDoctorAppointments()
        getDashData() // Refresh dashboard
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  // Mark appointment as completed
  const completeAppointment = async (appointmentId) => {
    const currentToken = aToken || (typeof window !== 'undefined' ? localStorage.getItem('dToken') : '')
    
    try {
      const { data } = await axios.post(backendUrl + '/api/doctor/complete-appointment', 
        { appointmentId }, 
        { headers: { dtoken: currentToken } }
      )
      if (data.success) {
        toast.success(data.message)
        getDoctorAppointments()
        getDashData() // Refresh dashboard
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  const updateToken = (token, isDoctorUser = false) => {
    if (typeof window !== 'undefined') {
      if (token) {
        setAToken(token)
        setIsDoctor(isDoctorUser)
        if (isDoctorUser) {
          localStorage.setItem('dToken', token)
          localStorage.removeItem('aToken')
        } else {
          localStorage.setItem('aToken', token)
          localStorage.removeItem('dToken')
          localStorage.removeItem('doctorData')
        }
      } else {
        // Logout - clear everything
        setAToken('')
        setIsDoctor(false)
        localStorage.removeItem('aToken')
        localStorage.removeItem('dToken')
        localStorage.removeItem('doctorData')
      }
    }
  }

  const value = {
    aToken, 
    setAToken: updateToken,
    isDoctor,
    backendUrl,
    doctors, getAllDoctors,
    changeAvailability,
    appointments, setAppointments,
    getAllAppointments,
    cancelAppointment,
    dashData, getDashData,
    darkMode,
    toggleDarkMode,
    // Doctor-specific functions
    getDoctorAppointments,
    cancelDoctorAppointment,
    completeAppointment
  }

  return (
    <AdminContext.Provider value={value}>
      {props.children}
    </AdminContext.Provider>
  )
}

export default AdminContextProvider