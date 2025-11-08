import React, { useContext } from 'react'
import Login from './pages/Login'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AdminContext } from './context/AdminContext';
import { Route, Routes, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Admin/Dashboard';
import DoctorDashboard from './pages/Admin/DoctorDashboard';
import AllAppointments from './pages/Admin/AllAppointments';
import DoctorAppointments from './pages/Admin/DoctorAppointments';
import AddDoctor from './pages/Admin/AddDoctor';
import DoctorsList from './pages/Admin/DoctorsList';


const App = () => {

  const { aToken, isDoctor } = useContext(AdminContext)
  
  // Check if user has admin or doctor token
  const hasAccess = aToken || (typeof window !== 'undefined' ? (localStorage.getItem('aToken') || localStorage.getItem('dToken')) : false)
  
  // Determine if user is a doctor
  const userIsDoctor = isDoctor || (typeof window !== 'undefined' ? !!localStorage.getItem('dToken') : false)

  return hasAccess ? (
    <div className='bg-[#f8f9fd] dark:bg-dark-bg min-h-screen transition-colors duration-300'>
      <ToastContainer />
      <Navbar />
      <div className='flex items-start'>
        <Sidebar />
        <Routes>
          {/* Redirect based on role */}
          <Route path='/' element={<Navigate to={userIsDoctor ? "/doctor-dashboard" : "/admin-dashboard"} replace />} />
          
          {/* Admin routes */}
          <Route path='/admin-dashboard' element={userIsDoctor ? <Navigate to="/doctor-dashboard" replace /> : <Dashboard />} />
          <Route path='/all-appointments' element={userIsDoctor ? <Navigate to="/doctor-appointments" replace /> : <AllAppointments />} />
          <Route path='/add-doctor' element={userIsDoctor ? <Navigate to="/doctor-dashboard" replace /> : <AddDoctor />} />
          <Route path='/doctor-list' element={<DoctorsList />} />
          
          {/* Doctor routes */}
          <Route path='/doctor-dashboard' element={userIsDoctor ? <DoctorDashboard /> : <Navigate to="/admin-dashboard" replace />} />
          <Route path='/doctor-appointments' element={userIsDoctor ? <DoctorAppointments /> : <Navigate to="/all-appointments" replace />} />
        </Routes>
      </div>
    </div>
  ) : (
    <>
      <Login />
      <ToastContainer />
    </>
  )
}

export default App