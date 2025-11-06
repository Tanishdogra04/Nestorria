import React from 'react'
import { assets, cities } from '../assets/data'

const Hero = () => {
  return (
    <section className="relative h-screen w-screen bg-[url('/src/assets/bg.png')] bg-cover bg-center bg-no-repeat">
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/10 z-0" />

      {/* Content Container */}
      <div className="relative max-padd-container h-full flex flex-col justify-end gap-4 py-6 sm:pt-24 lg:py-12 z-10 text-white">
        
        {/* CTA Button */}
        <button className="max-w-80 flex items-center space-x-3 border border-white medium-13 rounded-full px-4 pr-0.5 py-1 cursor-pointer  ">
          <span>Explore how we simplify stays and spaces</span>
          <span className="flexCenter size-6 p-1 rounded-full bg-white">
            <img src={assets.right} alt="rightIcon" width={20} />
          </span>
        </button>

        {/* Heading */}
        <h2 className="h2 capitalize text-[1.75rem] sm:text-2xl md:text-3xl lg:text-4xl leading-snug">
          Explore{" "}
          <span className="bg-gradient-to-r from-secondary to-white bg-clip-text text-transparent">
            exceptional properties
          </span>{" "}
          located in stunning surroundings
        </h2>

        {/* Search / Booking Form */}
       {/* Search / Booking Form */}
<form className="bg-white rounded-xl shadow-md p-3 sm:p-4 flex flex-col lg:flex-row items-center gap-3 sm:gap-4 w-full max-w-9xl ring-1 ring-slate-900/5 text-sm sm:text-base">

  {/* Destination */}
  <div className="flex flex-col w-full lg:w-1/4">
    <label htmlFor="destination" className="flex items-center gap-2 text-gray-600 font-semibold text-sm">
      <img src={assets.pin} alt="pinIcon" className="w-4 h-4 sm:w-5 sm:h-5" />
      Destination
    </label>
    <input
      type="text"
      id="destination"
      placeholder="Type destination"
      list="destination-list"
      required
      className="border border-gray-200 rounded-lg p-2 sm:p-3 mt-1 outline-none focus:ring-2 focus:ring-secondary/40 placeholder-gray-400 text-gray-700 text-sm sm:text-base"
    />
    {/* Proper datalist for dropdown */}
    <datalist id="destination-list">
      {cities.map((city, index) => (
        <option value={city} key={index} />
      ))}
    </datalist>
  </div>

  {/* Check-in */}
  <div className="flex flex-col w-full lg:w-1/4">
    <label htmlFor="checkin" className="flex items-center gap-2 text-gray-600 font-semibold text-sm">
      <img src={assets.calendar} alt="calendarIcon" className="w-4 h-4 sm:w-5 sm:h-5" />
      Check-in
    </label>
    <input
      type="date"
      id="checkin"
      className="border border-gray-200 rounded-lg p-2 sm:p-3 mt-1 outline-none focus:ring-2 focus:ring-secondary/40 placeholder-gray-400 text-gray-700 text-sm sm:text-base"
    />
  </div>

  {/* Check-out */}
  <div className="flex flex-col w-full lg:w-1/4">
    <label htmlFor="checkout" className="flex items-center gap-2 text-gray-600 font-semibold text-sm">
      <img src={assets.calendar} alt="calendarIcon" className="w-4 h-4 sm:w-5 sm:h-5" />
      Check-out
    </label>
    <input
      type="date"
      id="checkout"
      className="border border-gray-200 rounded-lg p-2 sm:p-3 mt-1 outline-none focus:ring-2 focus:ring-secondary/40 placeholder-gray-400 text-gray-700 text-sm sm:text-base"
    />
  </div>

  {/* Guests */}
  <div className="flex flex-col w-full lg:w-1/4">
    <label htmlFor="guests" className="flex items-center gap-2 text-gray-600 font-semibold text-sm">
      <img src={assets.user} alt="userIcon" className="w-4 h-4 sm:w-5 sm:h-5" />
      Guests
    </label>
    <input
      type="number"
      id="guests"
      min="1"
      placeholder="1"
      className="border border-gray-200 rounded-lg p-2 sm:p-3 mt-1 outline-none focus:ring-2 focus:ring-secondary/40 placeholder-gray-400 text-gray-700 text-sm sm:text-base"
    />
  </div>

  {/* Search Button */}
  <button
    type="submit"
    className="group flex items-center justify-center gap-2 bg-black text-white rounded-lg py-2 sm:py-3 w-full lg:w-auto px-4 sm:px-8 lg:mt-6 hover:bg-secondary transition-all duration-200 text-sm sm:text-base"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
      />
    </svg>
    Search
  </button>

</form>


      </div>
    </section>
  )
}

export default Hero
