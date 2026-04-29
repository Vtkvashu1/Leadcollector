import React, { useState } from "react";

import img1 from '../assets/kundan.png';
import img2 from '../assets/rahul.png';
import img3 from '../assets/satish.png';
import gallery1 from '../assets/1.png';
import gallery2 from '../assets/2.png';
import gallery3 from '../assets/3.png';
import gallery4 from '../assets/4.png';
import gallery5 from '../assets/5.png';
import gallery6 from '../assets/6.png';
import gallery7 from '../assets/7.png';
import gallery8 from '../assets/8.png';
import gallery9 from '../assets/9.png';
import gallery10 from '../assets/10.png';
import gallery11 from '../assets/11.png';
import gallery12 from '../assets/12.png';
import gallery13 from '../assets/13.png';
import gallery14 from '../assets/14.png';
import gallery15 from '../assets/15.png';
import gallery16 from '../assets/16.png';
import gallery17 from '../assets/17.png';
import gallery18 from '../assets/18.png';
import gallery19 from '../assets/19.png';
import gallery20 from '../assets/20.png';
import gallery21 from '../assets/21.png';
import gallery22 from '../assets/22.png';
import gallery23 from '../assets/23.png';


const Faculty = () => {

  const founders = [
    { name: 'Mr. Satish Raj', role: 'DIRECTOR, HOD CHEMISTRY', credentials: 'INT.M.TECH, IIT DHANBAD', avatar: img3, color: "bg-blue-100" },
    { name: 'Mr. Kundan Kumar', role: 'DIRECTOR, HOD MATHEMATICS', credentials: 'B.TECH, IIT DELHI', avatar: img1, color: "bg-orange-100" },
    { name: 'Mr. Rahul Yadav', role: 'DIRECTOR, HOD PHYSICS', credentials: 'B.TECH, IIT BOMBAY', avatar: img2, color: "bg-gray-100" }
  ];

  return (
    <>
      <section className="bg-[#f8faff] mt-16">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16 mt-4">
            <h2 className="text-4xl font-black text-gray-900 mb-4 uppercase tracking-tight">
              OUR FOUNDERS
            </h2>
            <p className="text-gray-500 font-medium">
              Learn from the masters who have cracked the toughest exams.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-24">
            {founders.map((founder, idx) => (
              <div key={idx} className="bg-white rounded-[32px] p-8 shadow-xl border border-gray-50 flex flex-col items-center text-center transition-transform hover:-translate-y-2">
                
                <div className={`w-32 h-32 ${founder.color} rounded-full flex items-center justify-center mb-6 border-4 border-white shadow-inner`}>
                  <img src={founder.avatar} alt={founder.name} className="w-28 h-28 rounded-full object-cover" />
                </div>

                <h3 className="text-xl font-black text-gray-900 mb-1">{founder.name}</h3>
                <p className="text-[10px] font-bold text-blue-600 tracking-[0.15em] uppercase">
                  {founder.credentials}
                </p>
                <p className="text-[10px] font-bold text-blue-600 tracking-[0.15em] uppercase">
                  {founder.role}
                </p>

              </div>
            ))}
          </div>

        </div>
      </section>

      <Gallery />
    </>
  );
};

const Gallery = () => {
const allImages = [
  gallery1, gallery2, gallery3, gallery4, gallery5,
  gallery6, gallery7, gallery8, gallery9, gallery10,
  gallery11, gallery12, gallery13, gallery14, gallery15,
  gallery16, gallery17, gallery18, gallery19, gallery20,
  gallery21, gallery22, gallery23
];


  const IMAGES_PER_PAGE = 6;

  const [mainPageImages] = useState(allImages.slice(0, 6));
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(allImages.length / IMAGES_PER_PAGE);
  const startIndex = (currentPage - 1) * IMAGES_PER_PAGE;
  const currentImages = allImages.slice(startIndex, startIndex + IMAGES_PER_PAGE);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  const openModal = () => {
    setIsOpen(true);
    setCurrentPage(1);
  };

  return (
    <section className="bg-[#121214] text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-wide">
            Our IITians
          </h2>
          <p className="text-gray-400 mt-2 text-sm md:text-base">
            Life at The DOT Institute
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 md:gap-6">
          {mainPageImages.map((img, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg bg-black"
            >
              <img
                src={img}
                alt={`Gallery ${index + 1}`}
                className="w-full aspect-square object-cover transform group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition duration-300"></div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={openModal}
            className="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 hover:shadow-xl transition-all duration-300"
          >
            View More
          </button>
        </div>
      </div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">

          <div className="relative flex items-center justify-center w-full max-w-6xl">

            {/* Prev */}
            {totalPages > 1 && (
              <button
                onClick={handlePrev}
                disabled={currentPage === 1}
                className={`absolute left-0 z-20 w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center text-xl md:text-3xl font-bold ${
                  currentPage === 1
                    ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    : 'bg-white text-black hover:scale-110'
                }`}
              >
                &lt;
              </button>
            )}

            {/* Modal Box */}
            <div className="bg-[#1a1a1c] rounded-2xl p-5 md:p-8 w-full max-w-4xl mx-6 md:mx-16 relative">

              {/* Close */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute -top-3 -right-3 md:-top-4 md:-right-4 w-9 h-9 md:w-12 md:h-12 bg-white text-black rounded-full text-xl md:text-3xl font-bold hover:scale-110"
              >
                ×
              </button>

              {/* Page Counter */}
              {totalPages > 1 && (
                <div className="text-center mb-4 text-sm font-semibold">
                  Page {currentPage} of {totalPages}
                </div>
              )}

              {/* Grid */}
             <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4 max-h-[70vh] overflow-y-auto pr-1">
  {currentImages.map((img, index) => (
    <div
      key={index}
      className="group relative overflow-hidden rounded-xl shadow-lg bg-black"
    >
      <img
        src={img}
        alt="gallery"
        className="w-full aspect-square object-cover transform group-hover:scale-110 transition duration-500"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition duration-300"></div>
    </div>
  ))}
</div>


            </div>

            {/* Next */}
            {totalPages > 1 && (
              <button
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className={`absolute right-0 z-20 w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center text-xl md:text-3xl font-bold ${
                  currentPage === totalPages
                    ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    : 'bg-white text-black hover:scale-110'
                }`}
              >
                &gt;
              </button>
            )}

          </div>
        </div>
      )}
    </section>
  );
};

export default Faculty;
