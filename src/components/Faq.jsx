import React, { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Lightning-Fast Booking",
    answer:
      "Book your dream property within minutes with our streamlined digital booking system.",
  },
  {
    question: "Fully Customizable Homes",
    answer:
      "Choose your preferred layout, finishes, and add-ons to personalize your home to perfection.",
  },
  {
    question: "Responsive by Location",
    answer:
      "Get property recommendations that match your location and lifestyle automatically.",
  },
  {
    question: "Real Estate Powered",
    answer:
      "Backed by the latest real estate intelligence to help you make the right investment.",
  },
  {
    question: "Smart Home Support",
    answer:
      "Our experts assist with integrating smart home systems for better convenience and security.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const rightColRef = useRef(null);
  const [rightColHeight, setRightColHeight] = useState("auto");

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Only match image height with FAQ section on large screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && rightColRef.current) {
        setRightColHeight(`${rightColRef.current.offsetHeight}px`);
      } else {
        setRightColHeight("auto");
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [openIndex]);

  return (
    <div className="bg-[#fff9eb] flex items-center justify-center px-4 py-12">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Image Section - shown first on small screens */}
        <div
          className={`relative w-full rounded-2xl overflow-hidden shadow-md order-1 md:order-none ${
            rightColHeight !== "auto" ? "md:h-auto" : ""
          }`}
          style={{ height: window.innerWidth >= 768 ? rightColHeight : "auto" }}
        >
          <div className="relative md:absolute top-0 left-0 w-full h-auto md:h-full">
            <img
              src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80"
              alt="House"
              className="w-full h-auto md:h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-white p-3 rounded-xl shadow-md max-w-xs">
              <h3 className="font-semibold text-gray-800 text-sm">
                Trusted Real Estate Experts
              </h3>
              <p className="text-xs text-gray-500">
                Trust, clarity, and simplicity are at the core of everything we
                do to make your property journey easy.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div ref={rightColRef} className="order-2 md:order-none">
          <h4 className="text-yellow-500 font-semibold mb-2">
            Homes Made for Living
          </h4>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Simplifying Your Property Search Every Step
          </h2>
          <p className="text-gray-600 mb-6 text-sm md:text-base">
            From finding the right location to finalizing the deal, we ensure
            your real estate journey is smooth, efficient, and fulfilling.
          </p>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[#fff2cc] rounded-md overflow-hidden border border-[#ffe69b]"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center p-4 text-left font-medium text-gray-800"
                >
                  {faq.question}
                  <ChevronDown
                    className={`w-5 h-5 text-gray-600 transform transition-transform duration-200 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openIndex === index && (
                  <div className="p-4 pt-0 text-gray-700 text-sm border-t border-[#ffe69b] transition-all duration-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
