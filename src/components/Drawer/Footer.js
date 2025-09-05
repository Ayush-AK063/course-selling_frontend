import React from 'react'
import {TiSocialYoutubeCircular,TiSocialInstagramCircular} from 'react-icons/ti';
import {DiGithub} from 'react-icons/di';

const Footer = () => {
  return (
    <div className='flex p-4 bg-black min-h-[10vh] items-center justify-between'>
        <div className='flex md:flex-col'>
            <div className='flex flex-col items-center md:items-start w-full'>
                <h1 children='All Rights Reserved' className='text-white text-lg'/>
                <h1 children='@Ayush Martand' className=' font-sans text-sm text-yellow-400'/>
            </div>
        </div>
        <div className='flex border-spacing-2 md:border-spacing-10 justify-center text-white text-4xl'>
            <a href='https://youtube.com' target='blank'>
                <TiSocialYoutubeCircular />
            </a>
            <a href='https://instagram.com' target='blank'>
                <TiSocialInstagramCircular />
            </a>
            <a href='https://github.com' target='blank'>
                <DiGithub />
            </a>
            
        </div>
    </div>
  )
}

export default Footer