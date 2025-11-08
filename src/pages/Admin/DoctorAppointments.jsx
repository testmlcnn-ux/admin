import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets_admin/assets'

const DoctorAppointments = () => {

  const { aToken, appointments, getAllAppointments, cancelAppointment, completeAppointment, isDoctor } = useContext(AdminContext)
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext)

  useEffect(() => {
    if (aToken && isDoctor) {
      getAllAppointments()
    }
  }, [aToken, isDoctor])

  return (
    <div className='w-full max-w-6xl m-5'>
      <div className='mb-4'>
        <p className='text-lg font-medium text-gray-800 dark:text-gray-200'>My Appointments</p>
        <p className='text-sm text-gray-600 dark:text-gray-400 mt-1'>View and manage all your patient appointments</p>
      </div>

      <div className='bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-700 rounded-lg text-sm max-h-[80vh] min-h-[60vh] overflow-y-scroll shadow-sm'>
        {/* Table Header */}
        <div className='hidden sm:grid grid-cols-[0.5fr_3fr_1fr_2fr_2fr_1fr_2fr] grid-flow-col py-4 px-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 sticky top-0'>
          <p className='font-semibold text-gray-700 dark:text-gray-300'>#</p>
          <p className='font-semibold text-gray-700 dark:text-gray-300'>Patient</p>
          <p className='font-semibold text-gray-700 dark:text-gray-300'>Age</p>
          <p className='font-semibold text-gray-700 dark:text-gray-300'>Date & Time</p>
          <p className='font-semibold text-gray-700 dark:text-gray-300'>Contact</p>
          <p className='font-semibold text-gray-700 dark:text-gray-300'>Fees</p>
          <p className='font-semibold text-gray-700 dark:text-gray-300'>Actions</p>
        </div>

        {/* Appointments List */}
        {appointments && appointments.length > 0 ? (
          appointments.map((item, index) => (
            <div 
              className='flex flex-wrap justify-between max-sm:grid sm:grid-cols-[0.5fr_3fr_1fr_2fr_2fr_1fr_2fr] items-center text-gray-700 dark:text-gray-300 py-4 px-6 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors' 
              key={item._id || index}
            >
              <p className='max-sm:hidden font-medium text-gray-900 dark:text-gray-200'>{index + 1}</p>

              <div className='flex items-center gap-3'>
                <img 
                  className='w-10 h-10 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600' 
                  src={item.userData?.image || assets.patients_icon} 
                  alt={item.userData?.name || 'Patient'} 
                />
                <div>
                  <p className='font-medium text-gray-900 dark:text-gray-200'>{item.userData?.name || 'Unknown'}</p>
                  <p className='text-xs text-gray-500 dark:text-gray-400'>{item.userData?.email || ''}</p>
                </div>
              </div>

              <p className='max-sm:hidden text-gray-700 dark:text-gray-300'>{item.userData?.dob ? calculateAge(item.userData.dob) : 'N/A'}</p>
              
              <div>
                <p className='font-medium text-gray-900 dark:text-gray-200'>{slotDateFormat(item.slotDate)}</p>
                <p className='text-sm text-gray-600 dark:text-gray-400'>{item.slotTime}</p>
              </div>

              <div>
                <p className='text-sm text-gray-600 dark:text-gray-400'>{item.userData?.email || 'N/A'}</p>
                {item.userData?.phone && (
                  <p className='text-xs text-gray-500 dark:text-gray-500'>{item.userData.phone}</p>
                )}
              </div>

              <p className='font-semibold text-gray-900 dark:text-gray-200'>{currency}{item.amount || 0}</p>

              <div className='flex items-center gap-2 flex-wrap'>
                {item.cancelled ? (
                  <span className='px-3 py-1.5 text-xs font-medium rounded-full bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'>Cancelled</span>
                ) : item.isCompleted ? (
                  <span className='px-3 py-1.5 text-xs font-medium rounded-full bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'>Completed</span>
                ) : (
                  <div className='flex items-center gap-2 flex-wrap'>
                    <button
                      onClick={() => {
                        if (window.confirm('Mark this appointment as completed?')) {
                          completeAppointment(item._id)
                        }
                      }}
                      className='px-3 py-1.5 text-xs font-medium bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700 text-white rounded-md transition-colors'
                    >
                      Complete
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm('Are you sure you want to cancel this appointment? This action cannot be undone.')) {
                          cancelAppointment(item._id)
                        }
                      }}
                      className='px-3 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-700 text-white rounded-md transition-colors'
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className='px-6 py-12 text-center'>
            <img className='w-24 h-24 mx-auto mb-4 opacity-50 filter dark:invert' src={assets.appointments_icon} alt="" />
            <p className='text-gray-500 dark:text-gray-400 text-lg font-medium'>No appointments found</p>
            <p className='text-sm text-gray-400 dark:text-gray-500 mt-2'>Appointments will appear here once patients book with you</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default DoctorAppointments

