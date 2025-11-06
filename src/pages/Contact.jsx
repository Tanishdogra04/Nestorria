import React from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="bg-gradient-to-r from-[#fffbee] to-white min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 mb-4">
            Let’s Connect With You
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have questions or want to know more about our properties?  
            Reach out — our team would love to hear from you.
          </p>
        </div>

        {/* Contact Info Flip Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {/* Phone Card */}
          <div className="group perspective">
            <div className="relative preserve-3d group-hover:rotate-y-180 duration-700 w-full h-48 cursor-pointer rounded-2xl shadow-md">
              {/* Front Side */}
              <div className="absolute backface-hidden bg-[#fffbea] flex flex-col justify-center items-center rounded-2xl w-full h-full">
                <FaPhoneAlt className="text-3xl text-gray-800 mb-3" />
                <h4 className="font-semibold text-lg text-gray-900">
                  Call Us
                </h4>
              </div>

              {/* Back Side */}
              <div className="absolute rotate-y-180 backface-hidden bg-[#fff7d9] flex flex-col justify-center items-center rounded-2xl w-full h-full">
                <p className="text-gray-700 text-sm">+91 172 404 8888</p>
                <p className="text-gray-700 text-sm">Mon – Fri, 9AM – 6PM</p>
              </div>
            </div>
          </div>

          {/* Email Card */}
          <div className="group perspective">
            <div className="relative preserve-3d group-hover:rotate-y-180 duration-700 w-full h-48 cursor-pointer rounded-2xl shadow-md">
              {/* Front */}
              <div className="absolute backface-hidden bg-[#fffbea] flex flex-col justify-center items-center rounded-2xl w-full h-full">
                <FaEnvelope className="text-3xl text-gray-800 mb-3" />
                <h4 className="font-semibold text-lg text-gray-900">
                  Email Us
                </h4>
              </div>

              {/* Back */}
              <div className="absolute rotate-y-180 backface-hidden bg-[#fff7d9] flex flex-col justify-center items-center rounded-2xl w-full h-full">
                <p className="text-gray-700 text-sm">info@ironnetwork.in</p>
                <p className="text-gray-700 text-sm">We reply within 24 hours</p>
              </div>
            </div>
          </div>

          {/* Address Card */}
          <div className="group perspective">
            <div className="relative preserve-3d group-hover:rotate-y-180 duration-700 w-full h-48 cursor-pointer rounded-2xl shadow-md">
              {/* Front */}
              <div className="absolute backface-hidden bg-[#fffbea] flex flex-col justify-center items-center rounded-2xl w-full h-full">
                <FaMapMarkerAlt className="text-3xl text-gray-800 mb-3" />
                <h4 className="font-semibold text-lg text-gray-900">
                  Visit Us
                </h4>
              </div>

              {/* Back */}
              <div className="absolute rotate-y-180 backface-hidden bg-[#fff7d9] flex flex-col justify-center items-center rounded-2xl w-full h-full">
                <p className="text-gray-700 text-sm text-center px-4">
                  Iron Network Pvt. Ltd.  
                  SCO 126-127, 3rd Floor,  
                  Sector 34A, Chandigarh 160022, India
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Send Us a Message
          </h3>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div className="flex flex-col">
              <label className="text-sm text-gray-700 mb-1">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 placeholder-gray-500"
                required
              />
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label className="text-sm text-gray-700 mb-1">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 placeholder-gray-500"
                required
              />
            </div>

            {/* Subject */}
            <div className="flex flex-col md:col-span-2">
  <label className="text-sm text-gray-700 mb-1">Subject</label>
  <select
    className="border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 text-gray-700 placeholder-gray-500"
    required
    defaultValue=""
  >
    <option value="" disabled>
      Select your query type
    </option>
    <option value="general">General Inquiry</option>
    <option value="property">Property Booking</option>
    <option value="partnership">Partnership / Collaboration</option>
    <option value="support">Technical Support</option>
    <option value="career">Career / Internship</option>
    <option value="feedback">Feedback</option>
  </select>
</div>


            {/* Message */}
            <div className="flex flex-col md:col-span-2">
              <label className="text-sm text-gray-700 mb-1">Message</label>
              <textarea
                rows="5"
                placeholder="Type your message here..."
                className="border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 placeholder-gray-500 resize-none"
                required
              ></textarea>
            </div>

            {/* Submit */}
            <div className="md:col-span-2 text-center">
              <button
                type="submit"
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-8 py-3 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>

        {/* Google Map - Iron Network Chandigarh */}
        <div className="mt-20 rounded-2xl overflow-hidden shadow-md">
          <iframe
            title="Iron Network Chandigarh Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3431.0111720464367!2d76.78040487560927!3d30.727535288703092!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fedcbffbd7a27%3A0x9c5d41ac7efdf88b!2sIron%20Network%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1714720245000!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
