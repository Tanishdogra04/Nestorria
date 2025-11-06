import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function CTASection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We’ll get back to you soon.");
    setFormData({ name: "", phone: "", email: "" });
  };

  return (
    <div className="bg-[#fff9eb] flex items-center justify-center px-4 py-16">
      <div className="max-w-3xl w-full bg-white shadow-lg rounded-2xl p-8 text-center border border-[#ffe69b]">
        {/* Headings */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Ready to Find Your Dream Home?
        </h2>
        <p className="text-gray-600 mb-8">
          Fill in your details and our experts will call you back with the best
          property options tailored just for you.
        </p>

        {/* Callback Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="border border-[#ffe69b] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="border border-[#ffe69b] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="border border-[#ffe69b] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <button
            type="submit"
            className="md:col-span-3 bg-yellow-500 text-white font-semibold py-3 rounded-lg hover:bg-yellow-600 transition-all"
          >
            Get a Callback
          </button>
        </form>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
         <Link to="/listing">
  <button className="bg-[#fff2cc] border border-[#ffe69b] text-gray-800 font-medium px-6 py-3 rounded-lg hover:bg-[#ffe699] transition-all">
    Explore Properties
  </button>
</Link>
          <button className="bg-gray-900 text-white font-medium px-6 py-3 rounded-lg hover:bg-gray-800 transition-all">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}
