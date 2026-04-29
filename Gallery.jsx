import React from 'react';

const Gallery = () => {
  // Placeholder array for the gallery items
  const galleryItems = [1, 2, 3, 4];

  return (
    <section className="bg-[#121214] text-white py-20 px-6 relative">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header Section */}
        <h2 className="text-3xl font-black tracking-tighter uppercase">
          Our IITians
        </h2>
        <p className="text-gray-400 text-lg md:text-xl font-light mb-16">
          Life at The DOT Institute.
        </p>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item) => (
            <div 
              key={item} 
              className="aspect-square bg-[#1c1c1e] border border-gray-800 rounded-2xl flex items-center justify-center group hover:border-gray-600 transition-colors duration-300"
            >
              {/* Placeholder Icon */}
              <svg 
                className="w-12 h-12 text-gray-600 group-hover:text-gray-400 transition-colors"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="1.5" 
                  d="正式 4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
                />
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" strokeWidth="2"/>
                <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
              </svg>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;