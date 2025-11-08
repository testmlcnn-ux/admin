import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { assets } from '../../assets/assets_admin/assets'
import { AppContext } from '../../context/AppContext'

const DoctorDashboard = () => {

  const { aToken, dashData, getDashData, isDoctor, completeAppointment } = useContext(AdminContext)
  const { slotDateFormat } = useContext(AppContext)

  useEffect(() => {
    if (aToken && isDoctor) {
      getDashData()
    }
  }, [aToken, isDoctor])

  // Get doctor name from localStorage
  const doctorData = typeof window !== 'undefined' ? localStorage.getItem('doctorData') : null
  const doctorName = doctorData ? JSON.parse(doctorData).name : 'Doctor'

  if (!dashData) {
    return (
      <div className='m-5 flex items-center justify-center min-h-[60vh]'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-primary dark:border-accent mx-auto mb-4'></div>
          <p className='text-gray-600 dark:text-gray-400'>Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className='m-5 w-full'>
      {/* Welcome Header */}
      <div className='mb-6'>
        <h1 className='text-2xl font-bold text-gray-800 dark:text-gray-200'>
          Welcome, Dr. {doctorName}
        </h1>
        <p className='text-gray-600 dark:text-gray-400 mt-1'>Here's your appointment overview</p>
      </div>

      {/* Stats Cards */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6'>
        {/* Today's Appointments */}
        <div className='bg-white dark:bg-dark-card p-6 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all hover:scale-105'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-gray-600 dark:text-gray-400 mb-1'>Today's Appointments</p>
              <p className='text-3xl font-bold text-blue-600 dark:text-blue-400'>{dashData.todayAppointments || 0}</p>
            </div>
            <div className='bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full'>
              <img className='w-8 h-8 filter dark:invert' src={assets.appointments_icon} alt="" />
            </div>
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className='bg-white dark:bg-dark-card p-6 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all hover:scale-105'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-gray-600 dark:text-gray-400 mb-1'>Upcoming</p>
              <p className='text-3xl font-bold text-green-600 dark:text-green-400'>{dashData.upcomingAppointments || 0}</p>
            </div>
            <div className='bg-green-100 dark:bg-green-900/30 p-3 rounded-full'>
              <img className='w-8 h-8 filter dark:invert' src={assets.appointments_icon} alt="" />
            </div>
          </div>
        </div>

        {/* Total Patients */}
        <div className='bg-white dark:bg-dark-card p-6 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all hover:scale-105'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-gray-600 dark:text-gray-400 mb-1'>Total Patients</p>
              <p className='text-3xl font-bold text-purple-600 dark:text-purple-400'>{dashData.totalPatients || 0}</p>
            </div>
            <div className='bg-purple-100 dark:bg-purple-900/30 p-3 rounded-full'>
              <img className='w-8 h-8 filter dark:invert' src={assets.patients_icon} alt="" />
            </div>
          </div>
        </div>

        {/* Completed Appointments */}
        <div className='bg-white dark:bg-dark-card p-6 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all hover:scale-105'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-gray-600 dark:text-gray-400 mb-1'>Completed</p>
              <p className='text-3xl font-bold text-gray-600 dark:text-gray-400'>{dashData.completedAppointments || 0}</p>
            </div>
            <div className='bg-gray-100 dark:bg-gray-700 p-3 rounded-full'>
              <img className='w-8 h-8 filter dark:invert' src={assets.appointments_icon} alt="" />
            </div>
          </div>
        </div>
      </div>

        {/* Latest Appointments Table */}
      <div className='bg-white dark:bg-dark-card rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm'>
        <div className='flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700'>
          <div className='flex items-center gap-2.5'>
            <img src={assets.list_icon} alt="" className='filter dark:invert' />
            <p className='font-semibold text-gray-800 dark:text-gray-200'>Recent Appointments</p>
          </div>
          <a 
            href='/doctor-appointments' 
            className='text-sm text-primary dark:text-accent hover:underline font-medium'
          >
            View All →
          </a>
        </div>

        <div className='overflow-x-auto'>
          {dashData.latestAppointments && dashData.latestAppointments.length > 0 ? (
            <table className='w-full'>
              <thead className='bg-gray-50 dark:bg-gray-800'>
                <tr>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider'>Patient</th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider'>Date & Time</th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider'>Status</th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider'>Actions</th>
                </tr>
              </thead>
              <tbody className='bg-white dark:bg-dark-card divide-y divide-gray-200 dark:divide-gray-700'>
                {dashData.latestAppointments.map((item, index) => (
                  <tr key={index} className='hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors'>
                    <td className='px-6 py-4 whitespace-nowrap'>
                      <div className='flex items-center'>
                        <img className='h-10 w-10 rounded-full object-cover' src={item.userData?.image || assets.patients_icon} alt={item.userData?.name} />
                        <div className='ml-4'>
                          <div className='text-sm font-medium text-gray-900 dark:text-gray-200'>{item.userData?.name || 'Unknown'}</div>
                          <div className='text-sm text-gray-500 dark:text-gray-400'>{item.userData?.email || ''}</div>
                        </div>
                      </div>
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap'>
                      <div className='text-sm text-gray-900 dark:text-gray-200'>{slotDateFormat(item.slotDate)}</div>
                      <div className='text-sm text-gray-500 dark:text-gray-400'>{item.slotTime}</div>
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap'>
                      {item.cancelled ? (
                        <span className='px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'>Cancelled</span>
                      ) : item.isCompleted ? (
                        <span className='px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'>Completed</span>
                      ) : (
                        <span className='px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400'>Upcoming</span>
                      )}
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap text-sm font-medium'>
                      {!item.cancelled && !item.isCompleted && (
                        <button
                          onClick={() => {
                            if (window.confirm('Mark this appointment as completed?')) {
                              completeAppointment(item._id)
                            }
                          }}
                          className='px-3 py-1.5 bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700 text-white text-xs font-medium rounded-md transition-colors'
                        >
                          Complete
                        </button>
                      )}
                      {item.isCompleted && (
                        <span className='text-xs text-gray-500 dark:text-gray-400'>No actions</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className='px-6 py-12 text-center'>
              <p className='text-gray-500 dark:text-gray-400'>No appointments yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DoctorDashboard

