import React from 'react';
import '../Home/home.css';
import { Link } from 'react-router-dom';
import {CgGoogle,CgYoutube} from 'react-icons/cg';
import {SiCoursera,SiUdemy} from 'react-icons/si';
import {DiAws} from 'react-icons/di';


const Home = () => {
  return <section>
    <div className='p-[5rem] box-border'>
        <div className='flex flex-col md:flex-row h-full justify-center md:justify-between items-center space-x-1 md:space-x-3.5'>
            <div className='flex flex-col w-full items-center md:items-end'>
                <h1 className='font-bold text-3xl'>LEARN FROM THE EXPERTS</h1>
                <p>Find Valuable Content At Reasonable Price</p>
                <Link to="/courses">
                <button className='text-lg bg-yellow-200 px-3 py-1.5 mt-2 rounded-[8px]'>
                    Explore Now
                </button>
                </Link>
            </div>

            <img src="https://picsum.photos/600/400" className="w-200 h-100 mt-8 object-contain vector-graphic" alt=''/>
        </div>
    </div>

    <div className='py-8 bg-zinc-800'>
        <h1 className='text-3xl text-center font-bold text-yellow-400'>OUR BRANDS</h1>
        <div className='flex logo justify-evenly m-4'>
            <CgGoogle />
            <CgYoutube />
            <SiCoursera />
            <SiUdemy />
            <DiAws />
        </div>

        <div className='flex justify-center items-center md:h-screen h-auto w-full '>
            <video className='shadow-sm rounded-sm sm:w-4/5 lg:w-3/5 w-full' controls autoPlay >
                <source src='../assets/videos/VID-20211220-WA0025.mp4' type='video/mp4' />

            </video>
        </div>
    </div>
  </section>;
}

export default Home;