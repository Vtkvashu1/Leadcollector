import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';

import gallery1 from '../assets/1.png';
import gallery2 from '../assets/2.png';
import gallery3 from '../assets/3.png';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sapna Yadav',
      text: 'The teachers hold a very high credit in my selection. Their dedication helped me achieve my goals.',
      image: gallery1
    },
    {
      name: 'Dayanand Pokhriwal',
      text: 'Best place to explore your cracked minds in IIT and NEET. The environment here is great.',
      image: gallery2
    },
    {
      name: 'Sachin Gupta',
      text: 'The staff and facilities are good at DOT. Small batch sizes ensure individual attention.',
      image: gallery3
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 mb-4">
            What Our Students Say
          </h2>
          <p className="text-xl text-gray-600">
            Real feedback from our successful students.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-xl border-l-4 border-blue-500 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              <FaQuoteLeft className="text-5xl text-blue-200 mb-4" />

              <p className="text-gray-700 italic mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="flex items-center">
                
                {/* Student Image */}
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4 border"
                />

                <span className="font-bold text-gray-900">
                  {testimonial.name}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
