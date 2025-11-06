import React from 'react'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-[#FFF9F0] border-t border-gray-200 pt-16 pb-6 text-gray-700">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12">

        {/* --- Column 1: Logo + About --- */}
        <div className="flex flex-col justify-between md:pr-6">
          <div>
            <div className="flex items-center mb-4">
              <div className="text-2xl font-bold text-black">
                N<span className="text-gray-700">estorria.</span>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              Lorem Ipsum has been the industry's standard dummy text.
            </p>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-black"><FaFacebookF size={18} /></a>
            <a href="#" className="hover:text-black"><FaInstagram size={18} /></a>
            <a href="#" className="hover:text-black"><FaTwitter size={18} /></a>
            <a href="#" className="hover:text-black"><FaLinkedinIn size={18} /></a>
          </div>
        </div>

        {/* --- Column 2: Company --- */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900 mb-4 tracking-wide">COMPANY</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-black">About</a></li>
            <li><a href="#" className="hover:text-black">Careers</a></li>
            <li><a href="#" className="hover:text-black">Press</a></li>
            <li><a href="#" className="hover:text-black">Blog</a></li>
            <li><a href="#" className="hover:text-black">Partners</a></li>
          </ul>
        </div>

        {/* --- Column 3: Support --- */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900 mb-4 tracking-wide">SUPPORT</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-black">Help Center</a></li>
            <li><a href="#" className="hover:text-black">Safety Information</a></li>
            <li><a href="#" className="hover:text-black">Cancellation Options</a></li>
            <li><a href="#" className="hover:text-black">Contact Us</a></li>
            <li><a href="#" className="hover:text-black">Accessibility</a></li>
          </ul>
        </div>

        {/* --- Column 4: Popular Places --- */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900 mb-4 tracking-wide">POPULAR PLACES</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-black">Delhi</a></li>
            <li><a href="#" className="hover:text-black">Mumbai</a></li>
            <li><a href="#" className="hover:text-black">Bangalore</a></li>
            <li><a href="#" className="hover:text-black">Chennai</a></li>
            <li><a href="#" className="hover:text-black">Kolkata</a></li>
          </ul>
        </div>

        {/* --- Column 5: Newsletter --- */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900 tracking-wide">STAY UPDATED</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Subscribe to our newsletter for inspiration and special offers.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email..."
              className="w-full px-4 py-2 rounded-l-full border border-gray-300 focus:outline-none text-sm"
            />
            <button className="bg-gray-900 text-white px-4 py-2 rounded-r-full text-sm font-medium hover:bg-black transition">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* --- Bottom Line --- */}
      <div className="max-w-7xl mx-auto mt-12 px-6 flex flex-col md:flex-row justify-between items-center border-t border-gray-200 pt-6 text-sm text-gray-600">
        <p>© 2025 Nestorria. All rights reserved.</p>
        <div className="flex gap-6 mt-3 md:mt-0">
          <a href="#" className="hover:text-black">Privacy</a>
          <a href="#" className="hover:text-black">Terms</a>
          <a href="#" className="hover:text-black">Sitemap</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
