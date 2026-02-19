import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
      <Title text1={'ABOUT'} text2={'US'} />
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
     <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
      <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
     <p>Forever is a modern and user-friendly web application designed to deliver a seamless digital experience for users. The project focuses on clean design, smooth navigation, and responsive layouts to ensure compatibility across all devices. Forever aims to simplify user interaction by providing intuitive features, well-structured components, and optimized performance.</p>
     <p>Forever reflects a strong emphasis on usability, performance optimization, and future-ready architecture, making it an ideal foundation for continuous enhancements and feature expansion.</p>
      <b className='text-gray-800'>Our Mission</b>
      <p>To provide a simple, reliable, and user-friendly platform that delivers smooth performance, modern design, and meaningful digital experiences for everyone.</p>
      </div>
      </div>
      <div className='text-xl py-4'>
         <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-2'>
     
     <div className='border border-gray-300 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
     <b>Quality Assurance:</b>
     <p className='text-gray-600'>We are committed to maintaining the highest standards of quality by thoroughly testing every feature for performance, security, and reliability. Our quality assurance process ensures a smooth, bug-free, and consistent user experience across all devices and platforms.</p>
     </div>

     <div className='border border-gray-300 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
     <b>Convenience:</b>
     <p className='text-gray-600'>We focus on providing a smooth and hassle-free experience by designing intuitive interfaces, easy navigation, and fast access to features, ensuring users can achieve their goals quickly and effortlessly.</p>
     </div>

     <div className='border border-gray-300 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
     <b>Exceptional Customer Service:</b>
     <p className='text-gray-600'>We prioritize our users by offering prompt, reliable, and supportive assistance. Our goal is to ensure every user feels valued, heard, and satisfied through clear communication and effective solutions.</p>
     </div>
  </div>
  
   <NewsletterBox/>
    
    </div>
  )
}

export default About
