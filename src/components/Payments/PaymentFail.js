import React from 'react'
import { RiErrorWarningFill } from 'react-icons/ri'
import { Link } from 'react-router-dom'

const PaymentFail = () => {
  return (
    <div className="flex items-center justify-center w-full h-[90vh]">
      <div className="container max-w-sm bg-white rounded-lg">

        <div className='flex flex-col items-center justify-center h-full space-y-4'>
            <RiErrorWarningFill className='text-[5rem]'/>
            <h1 className='text-3xl font-bold'>Payment Fail</h1>

            <Link to='/subscribe' className='flex justify-center'>
            <button className='p-2 mb-2 bg-gray-100 rounded-md hover:bg-gray-200'>Try Again</button>
            </Link>
        </div>
      </div>
    </div>
  )
}

export default PaymentFail