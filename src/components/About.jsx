import React from 'react'
import Title from './Title'
import { assets } from '../assets/data'

const About = () => {
  return (
    <section className="bg-[#FFF9F0] py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* Left Side — Text & Info */}
        <div>
          <Title
            title1="Your Trusted Real Estate Partner"
            title2="Helping You Every Step Of The Way"
            para="Trust, clarity, and simplicity are at the core of everything we do to make your property journey easy."
            titleStyles="mb-6"
          />

          {/* Features */}
          <div className="flex flex-col gap-4 mt-6">
            <div className="flex gap-3 items-start">
              <img src={assets.calendarSecondary} alt="" width={20}/>
              <p>In-app scheduling for property viewings</p>
            </div>
            <div className="flex gap-3 items-start">
              <img src={assets.graph} alt="" width={20}/>
              <p>Real-time market price updates</p>
            </div>
            <div className="flex gap-3 items-start">
              <img src={assets.map} alt="" width={20}/>
              <p>User-friendly interface for smooth navigation</p>
            </div>
            <div className="flex gap-3 items-start">
              <img src={assets.pound} alt="" width={20}/>
              <p>Access to off-market properties</p>
            </div>
          </div>

          {/* Rating & Reviews */}
          <div className="flex items-center gap-6 mt-10">
            {/* Avatars */}
            <div className="flex -space-x-3">
              <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="user" className="w-10 h-10 rounded-full border-2 border-white"/>
              <img src="https://randomuser.me/api/portraits/women/75.jpg" alt="user" className="w-10 h-10 rounded-full border-2 border-white"/>
              <img src="https://randomuser.me/api/portraits/men/70.jpg" alt="user" className="w-10 h-10 rounded-full border-2 border-white"/>
              <img src="https://randomuser.me/api/portraits/women/70.jpg" alt="user" className="w-10 h-10 rounded-full border-2 border-white"/>
            </div>

            {/* Rating Text */}
            <div className="flex flex-col">
  <div className="flex items-center text-yellow-500 text-sm font-medium">
    {/* Stars using images */}
    <div className="flex items-center">
      {Array(5)
        .fill()
        .map((_, i) => (
          <img
            key={i}
            src={assets.star}
            alt="star"
            width={17}
            height={17}
            className="inline-block"
          />
        ))}
    </div>
    <span className="ml-2 text-gray-800 font-semibold">5.0</span>
  </div>

  <p className="text-gray-700 text-sm mt-1">
    Trusted by <span className="font-semibold">100,000+ users</span>
  </p>
</div>

          </div>
        </div>

        {/* Right Side — Images */}
        <div className="relative flex gap-5 justify-center md:justify-end">
          {/* Left Image */}
          <img
         src={assets.about} alt="about image" className='rounded-3xl'
          />

          
        </div>
      </div>
    </section>
  )
}

export default About
