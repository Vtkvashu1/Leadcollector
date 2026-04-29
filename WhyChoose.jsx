import React from "react";
import { FaCheckCircle, FaTimes } from "react-icons/fa";
import img1 from '../assets/dot.png';

const WhyChoose = () => {
  const features = [
    { name: "Managed by IITians (Satish Raj, Kundan Kumar & Rahul Yadav)", dot: true, others: false },
    { name: "Small Batch Sizes (Focus)", dot: true, others: false },
    { name: "Transparent Results (No Noise)", dot: true, others: false },
    { name: "24/7 Expert Faculty Support", dot: true, others: false },
    { name: "Weekly Test Series", dot: true, others: false },
    { name: "Personalized Study Kit", dot: true, others: false },
  ];

  return (
    <section className="md:mt-10 py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight uppercase">
            WHY CHOOSE DOT?
          </h2>
          <p className="text-lg text-gray-500 font-medium">
            Why settle for less when The DOT gives you more?
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-2xl sm:rounded-[40px] shadow-2xl shadow-blue-100/50 border border-gray-100 overflow-hidden">
  <table className="w-full text-left border-collapse">
    <thead>
      <tr className="border-b border-gray-100">
        <th
          scope="col"
          className="py-4 px-3 sm:py-6 sm:px-6 lg:py-8 lg:px-8 text-[10px] sm:text-xs lg:text-[16px] font-black text-gray-400 uppercase tracking-wider sm:tracking-[0.2em] w-[45%] sm:w-1/2"
        >
          FEATURES
        </th>
        <th scope="col" className="py-4 px-2 sm:py-6 sm:px-4 lg:py-8 text-center w-[27.5%] sm:w-1/4">
          <div className="flex flex-col items-center gap-1 sm:gap-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-[#ffffff] text-white flex items-center justify-center font-bold text-2xl rounded-lg sm:rounded-xl shadow-lg shadow-blue-200">
              <img src={img1} alt="The Dot" className="object-contain w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12" />
            </div>
          </div>
        </th>
        <th scope="col" className="py-4 px-2 sm:py-6 sm:px-4 lg:py-8 text-center w-[27.5%] sm:w-1/4">
          <span className="text-[10px] sm:text-xs lg:text-sm font-bold text-gray-400 uppercase tracking-wide sm:tracking-widest">
            Others
          </span>
        </th>
      </tr>
    </thead>
    <tbody>
      {features.map((feature, index) => (
        <tr
          key={index}
          className={`border-b border-gray-50 transition-colors hover:bg-blue-50/50 ${
            index === features.length - 1 ? "border-none" : ""
          }`}
        >
          <td className="py-3 px-3 sm:py-4 sm:px-6 lg:py-6 lg:px-8 text-xs sm:text-sm lg:text-base font-bold text-gray-700 leading-tight">
            {feature.name}
          </td>
          <td className="py-3 px-2 sm:py-4 sm:px-4 lg:py-6 text-center">
            {feature.dot ? (
              <FaCheckCircle
                className="text-green-500 text-base sm:text-xl lg:text-2xl mx-auto"
                aria-label="Yes"
              />
            ) : (
              <FaTimes
                className="text-red-300 text-base sm:text-xl lg:text-2xl mx-auto"
                aria-label="No"
              />
            )}
          </td>
          <td className="py-3 px-2 sm:py-4 sm:px-4 lg:py-6 text-center">
            {feature.others ? (
              <FaCheckCircle
                className="text-green-500 text-base sm:text-xl lg:text-2xl mx-auto"
                aria-label="Yes"
              />
            ) : (
              <FaTimes
                className="text-red-300 text-base sm:text-xl lg:text-2xl mx-auto"
                aria-label="No"
              />
            )}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>


        {/* Floating Chat/Support Bubble */}
        <div className="fixed bottom-8 right-8">
          <div className="bg-[#22c55e] p-4 rounded-full shadow-lg shadow-green-200 cursor-pointer hover:scale-110 transition-transform">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
