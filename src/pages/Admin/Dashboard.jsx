import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { assets } from '../../assets/assets_admin/assets'
import { AppContext } from '../../context/AppContext'

const Dashboard = () => {

  const { aToken, cancelAppoitment, dashData, getDashData } = useContext(AdminContext)
  const { slotDateFormat } = useContext(AppContext)

  useEffect(() => {
    if (aToken) {
      getDashData()
    }
  }, [aToken])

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
    <div className='m-5'>
      <div className='flex flex-wrap gap-3'>

        <div className='flex items-center gap-2 bg-white dark:bg-dark-card p-4 min-w-52 rounded border-2 border-gray-100 dark:border-gray-700 cursor-pointer hover:scale-105 transition-all'>
          <img className='w-14 filter dark:invert' src={assets.doctor_icon} alt="" />

          <div>
            <p className='text-xl font-semibold text-gray-600 dark:text-gray-300'>{dashData.doctors}</p>
            <p className='text-gray-400 dark:text-gray-500'>Doctors</p>
          </div>
        </div>

        <div className='flex items-center gap-2 bg-white dark:bg-dark-card p-4 min-w-52 rounded border-2 border-gray-100 dark:border-gray-700 cursor-pointer hover:scale-105 transition-all'>
          <img className='w-14 filter dark:invert' src={assets.appointments_icon} alt="" />

          <div>
            <p className='text-xl font-semibold text-gray-600 dark:text-gray-300'>{dashData.appointments}</p>
            <p className='text-gray-400 dark:text-gray-500'>Appointments</p>
          </div>
        </div>

        <div className='flex items-center gap-2 bg-white dark:bg-dark-card p-4 min-w-52 rounded border-2 border-gray-100 dark:border-gray-700 cursor-pointer hover:scale-105 transition-all'>
          <img className='w-14 filter dark:invert' src={assets.patients_icon} alt="" />

          <div>
            <p className='text-xl font-semibold text-gray-600 dark:text-gray-300'>{dashData.patients}</p>
            <p className='text-gray-400 dark:text-gray-500'>Patients</p>
          </div>
        </div>

      </div>

      <div className='bg-white dark:bg-dark-card rounded-lg border border-gray-200 dark:border-gray-700 mt-10 shadow-sm'>

        <div className='flex items-center gap-2.5 px-4 py-4 rounded-t border-b border-gray-200 dark:border-gray-700'>
          <img src={assets.list_icon} alt="" className='filter dark:invert' />
          <p className='font-semibold text-gray-800 dark:text-gray-200'>Latest Bookings</p>
        </div>

        <div className='pt-4'>
          {
            dashData.lastestAppointments && dashData.lastestAppointments.length > 0 ? dashData.lastestAppointments.map((item, index) => (
              <div className='flex items-center px-6 py-3 gap-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border-b border-gray-200 dark:border-gray-700 last:border-b-0' key={index}>
                <img className='rounded-full w-10 h-10 object-cover border-2 border-gray-200 dark:border-gray-600' src={item.docData?.image || assets.doctor_icon} alt="" />

                <div className='flex-1 text-sm'>
                  <p className='text-gray-800 dark:text-gray-200 font-medium'>{item.docData?.name || 'Unknown'}</p>
                  <p className='text-gray-600 dark:text-gray-400'>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>
                </div>

                {
                  item.cancelled
                    ? <p className='text-red-400 dark:text-red-500 text-xs font-medium'>Cancelled</p>
                    : <img onClick={() => cancelAppoitment(item._id)} className='w-10 cursor-pointer filter dark:invert opacity-60 hover:opacity-100 transition-opacity' src={assets.cancel_icon} alt="" />
                }

              </div>
            )) : (
              <div className='px-6 py-8 text-center text-gray-500 dark:text-gray-400'>
                <p>No recent appointments</p>
              </div>
            )
          }
        </div>

      </div>
    </div>
  )
}

export default Dashboard