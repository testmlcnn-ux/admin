import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets_admin/assets'

const AllAppointments = () => {

  const { aToken, appointments, getAllAppointments, cancelAppointment } = useContext(AdminContext)
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext)

  useEffect(() => {
    if (aToken) {
      getAllAppointments()
    }
  }, [aToken])

  return (
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium text-gray-800 dark:text-gray-200'>All Appointments</p>

      <div className='bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-700 rounded-lg text-sm max-h-[80vh] min-h-[60vh] overflow-y-scroll shadow-sm'>
        <div className='hidden sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] grid-flow-col py-3 px-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 sticky top-0'>
          <p className='font-semibold text-gray-700 dark:text-gray-300'>#</p>
          <p className='font-semibold text-gray-700 dark:text-gray-300'>Patient</p>
          <p className='font-semibold text-gray-700 dark:text-gray-300'>Age</p>
          <p className='font-semibold text-gray-700 dark:text-gray-300'>Date & Time</p>
          <p className='font-semibold text-gray-700 dark:text-gray-300'>Doctor</p>
          <p className='font-semibold text-gray-700 dark:text-gray-300'>Fees</p>
          <p className='font-semibold text-gray-700 dark:text-gray-300'>Actions</p>
        </div>

        {appointments && appointments.length > 0 ? appointments.map((item, index) => (
          <div className='flex flex-wrap justify-between max-sm:grid sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] items-center text-gray-700 dark:text-gray-300 py-3 px-3 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors' key={item._id || index}>
            <p className='max-sm:hidden'>{index + 1}</p>

            <div className='flex items-center gap-2'>
              <img className='w-8 h-8 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600' src={item.userData?.image || assets.patients_icon} alt="" /> 
              <p className='text-gray-900 dark:text-gray-200'>{item.userData?.name || 'Unknown'}</p>
            </div>

            <p className='max-sm:hidden'>{item.userData?.dob ? calculateAge(item.userData.dob) : 'N/A'}</p>
            <p className='text-gray-900 dark:text-gray-200'>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>

            <div className='flex items-center gap-2'>
              <img className='w-8 h-8 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600 bg-gray-200 dark:bg-gray-700' src={item.docData?.image || assets.doctor_icon} alt="" /> 
              <p className='text-gray-900 dark:text-gray-200'>{item.docData?.name || 'Unknown'}</p>
            </div>

            <p className='font-semibold text-gray-900 dark:text-gray-200'>{currency}{item.amount || 0}</p>

            {
              item.cancelled
                ? <p className='text-red-400 dark:text-red-500 text-xs font-medium'>Cancelled</p>
                : <img onClick={() => cancelAppointment(item._id)} className='w-10 cursor-pointer filter dark:invert opacity-60 hover:opacity-100 transition-opacity' src={assets.cancel_icon} alt="" />
            }

          </div>
        )) : (
          <div className='px-6 py-12 text-center'>
            <p className='text-gray-500 dark:text-gray-400'>No appointments found</p>
          </div>
        )}

      </div>
    </div>
  )
}

export default AllAppointments