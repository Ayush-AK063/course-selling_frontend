import React from 'react'
import { RiCheckboxCircleFill } from 'react-icons/ri'
import { Link, useSearchParams } from 'react-router-dom'

const PaymentSuccess = () => {

  const searchReference = useSearchParams()[0].get("reference");

  return (
    <div className="flex items-center justify-center w-full h-full p-8 bg-gray-100">
      <div className="container max-w-sm p-4 bg-white rounded-lg shadow-lg">
        <h1 className='my-4 text-3xl font-bold text-center'>You have Pro Pack</h1>

        <div className='flex flex-col rounded-lg shadow-lg item-stretch'>
            <div className='p-4 bg-yellow-400 rounded-t-lg'>
                <p className='text-black'>Payment Success</p>
            </div>
            <div className='p-4'>
                <div className='flex flex-col items-center justify-center px-6 mt-4 space-y-8'>
                    <p className='text-center'>Congratulation you're a pro member. You have access to premium content.</p>
                    <h1 className='font-bold text-8xl'>
                      <RiCheckboxCircleFill />
                    </h1>
                </div>
            </div>

            <Link to='/profile' className='flex justify-center'>
            <button className='p-2 mb-2 bg-gray-100 rounded-md hover:bg-gray-200'>Go to Profile</button>
            </Link>

            <h1 className='m-4 text-xs font-bold text-center'>Reference: {searchReference}</h1>
        </div>
      </div>
    </div>
  )
}

export default PaymentSuccess