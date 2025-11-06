import React from "react";
import { FaTwitter } from "react-icons/fa";
import { BsFillCheckCircleFill } from "react-icons/bs";

const testimonials = [
  {
    name: "Aarav Sharma",
    handle: "@aaravcodes",
    avatar: "https://randomuser.me/api/portraits/men/11.jpg",
    text: "Radiant made undercutting all of our competitors an absolute breeze.",
    date: "June 5, 2025",
  },
  {
    name: "Isha Patel",
    handle: "@ishawrites",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    text: "The process was seamless and saved our team so much time.",
    date: "May 22, 2025",
  },
  {
    name: "Rohan Verma",
    handle: "@rohanvlogs",
    avatar: "https://randomuser.me/api/portraits/men/41.jpg",
    text: "The platform has redefined how we collaborate internally.",
    date: "April 10, 2025",
  },
  {
    name: "Priya Nair",
    handle: "@priyanair",
    avatar: "https://randomuser.me/api/portraits/women/21.jpg",
    text: "An outstanding experience — definitely recommend it!",
    date: "March 15, 2025",
  },
  {
    name: "Aditya Singh",
    handle: "@aditya_dev",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
    text: "Their attention to detail and support was unmatched.",
    date: "June 18, 2025",
  },
  {
    name: "Neha Kapoor",
    handle: "@neha.designs",
    avatar: "https://randomuser.me/api/portraits/women/53.jpg",
    text: "Beautifully designed interface and intuitive workflow.",
    date: "May 30, 2025",
  },
  {
    name: "Karan Mehta",
    handle: "@karan.codes",
    avatar: "https://randomuser.me/api/portraits/men/17.jpg",
    text: "This product exceeded all our expectations — flawless.",
    date: "April 2, 2025",
  },
  {
    name: "Simran Kaur",
    handle: "@simrankaur",
    avatar: "https://randomuser.me/api/portraits/women/23.jpg",
    text: "Supportive team and great experience from start to finish.",
    date: "March 25, 2025",
  },
];

const Testimonials = () => {
  return (
    <section className="relative bg-[#FFF9F0] py-20 overflow-hidden">
      {/* Fading edges */}
      <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-[#FFF9F0] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-[#FFF9F0] to-transparent z-10 pointer-events-none" />

      <div className="flex flex-col gap-10">
        {/* Row 1 */}
        <div className="flex gap-6 animate-scroll px-6 w-max">
          {[...testimonials, ...testimonials].map((t, i) => (
            <div
              key={`row1-${i}`}
              className="bg-white rounded-2xl shadow-sm p-5 w-80 flex flex-col justify-between border border-gray-100 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="flex items-center gap-1">
                    <h4 className="font-medium text-gray-900">{t.name}</h4>
                    <BsFillCheckCircleFill className="text-[#1DA1F2] text-[14px]" />
                  </div>
                  <p className="text-gray-500 text-sm">{t.handle}</p>
                </div>
              </div>

              <p className="text-gray-700 text-[15px] leading-relaxed mb-4">
                {t.text}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  Posted on <FaTwitter className="text-[#1DA1F2]" />
                </span>
                <span>{t.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2 (reverse direction) */}
        <div className="flex gap-6 animate-scroll-reverse px-6 w-max">
          {[...testimonials, ...testimonials].map((t, i) => (
            <div
              key={`row2-${i}`}
              className="bg-white rounded-2xl shadow-sm p-5 w-80 flex flex-col justify-between border border-gray-100 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="flex items-center gap-1">
                    <h4 className="font-medium text-gray-900">{t.name}</h4>
                    <BsFillCheckCircleFill className="text-[#1DA1F2] text-[14px]" />
                  </div>
                  <p className="text-gray-500 text-sm">{t.handle}</p>
                </div>
              </div>

              <p className="text-gray-700 text-[15px] leading-relaxed mb-4">
                {t.text}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  Posted on <FaTwitter className="text-[#1DA1F2]" />
                </span>
                <span>{t.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Animations */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          @keyframes scrollReverse {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }

          .animate-scroll {
            animation: scroll 45s linear infinite;
            display: flex;
            width: max-content;
          }

          .animate-scroll-reverse {
            animation: scrollReverse 45s linear infinite;
            display: flex;
            width: max-content;
          }

          .animate-scroll:hover,
          .animate-scroll-reverse:hover {
            animation-play-state: paused;
          }
        `}
      </style>
    </section>
  );
};

export default Testimonials;
