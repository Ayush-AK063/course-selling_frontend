import React from 'react';
import { Link } from 'react-router-dom';
import {RiSecurePaymentFill} from 'react-icons/ri';
import termsAndCondition from '../../assets/docs/termsAndCondition';

const About = () => {
  
  const Founder = () => {
    return (
      <div className="flex flex-col p-8 md:flex-row">
        {/* Avatar and Co-Founder Text */}
        <div className="flex flex-col items-center">
          <div className="w-40 h-40 bg-gray-300 rounded-full Avatar md:w-42 md:h-42"></div>
          <p className="mt-2 opacity-70">Co-Founder</p>
        </div>

        {/* Name and Mission Statement */}
        <div className="flex flex-col justify-center mt-8 md:mt-0 md:ml-8">
          <h1 className="text-base font-semibold md:text-xl">Ayush Martand</h1>
          <p className="mt-2 text-center md:text-left ">
            Hi, I am a Full-Stack Developer. Our mission is to provide quality content at a reasonable price.
          </p>
        </div>
      </div>
    );
  };

  const VideoPlayer =()=>{
    return(
      <div className='p-2'>
        <video className='w-full rounded-sm shadow-sm' controls autoPlay >
                <source src='../assets/videos/VID-20211220-WA0025.mp4' type='video/mp4' />
            </video>
      </div>
    )
  }

  const TandC =({TermsAndCondition})=>{
    return(
      <div>
        <h1 className='mt-4 text-base font-bold text-center md:text-left'>Terms and Condition</h1>

        <div className='p-4 mb-4 h-[50vh] overflow-y-scroll'>
          <p className='font-sans tracking-widest text-center md:text-left'>{TermsAndCondition}</p>

          <h1 className='my-4 font-semibold text-sx'>Refund only applicable for cancellation within 7 days. </h1>
        </div>

      </div>
    )
  }

  return (
    <div className="flex items-center justify-center w-full h-full p-8 bg-gray-100">
      <div className="container max-w-xl p-4 bg-white rounded-lg shadow-lg">
        <h1 className="mb-8 text-2xl font-bold text-center md:text-left">About Us</h1>
        <Founder />
        <div className='flex flex-col items-center md:flex-row'>
          <p className='m-4 text-center font-cursive md:text-left'>We are a video streaming platform with some premium 
            courses available for som premium members.</p>
          <Link to='/subscribe'>
           <button className='mr-2 text-yellow-500 '>Checkout Our Plan</button>
          </Link>
        </div>
        <VideoPlayer />

        <TandC TermsAndCondition = {termsAndCondition} />

        <div className="flex items-center space-x-2">
           <RiSecurePaymentFill />
           <h1 className="font-sans text-xs font-bold uppercase">
              Payment is secured by Razorpay.
           </h1>
         </div>
      </div>
    </div>
  );
};

export default About;
