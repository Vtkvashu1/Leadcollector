import React from 'react';
import { Star } from 'lucide-react';

import namit from '../assets/namit.png';
import Madhur from '../assets/madhur.png';
import Devansh from '../assets/devansh.png';

const Results = () => {
  const stats = [
    { label: '2203', value: '', sub: 'REWARI TOPPER JEE ADV', head: 'REWARI TOPPER' },
    { label: '9', value: 'Selections', sub: 'JEE ADVANCED 2025', head: '' },
    { label: '50+', value: 'Experienced', sub: 'IITIANS', head: '' },
  ];

  const testimonials = [
    {
      name: 'Namit Jain',
      text: '"The teachers hold a very high credit in my selection."',
      image: namit,
    },
    {
      name: 'Madhur',
      text: '"Best place to explore your cracked minds in IIT and NEET."',
      image: Madhur,
    },
    {
      name: 'Devansh',
      text: '"The staff and facilities are good at DOT."',
      image: Devansh,
    },
  ];

  return (
    <section className="bg-white mt-16 pb-0 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center">
          <h2 className="text-4xl md:text-4xl font-black text-gray-900 uppercase tracking-tight">
            Our Proven Results
          </h2>
          <p className="text-gray-500 mt-2 text-lg">
            Real Students. Real Ranks. No Hype.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-[#f8f9fa] border border-gray-100 rounded-2xl p-8 text-center flex flex-col justify-center min-h-[220px] shadow-sm"
            >
              <div className="text-[#2563eb] font-black text-4xl flex flex-col leading-tight">

                {stat.head && (
                  <p className="text-blue-500 font-bold text-sm mt-4 uppercase tracking-widest">
                    {stat.head}
                  </p>
                )}

                <span>{stat.label}</span>
                <span>{stat.value}</span>
              </div>

              <p className="text-gray-500 font-bold text-xs mt-4 uppercase tracking-widest">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>

              <p className="text-gray-700 text-lg mb-6 font-medium italic">
                {t.text}
              </p>

              <div className="flex items-center gap-3">
                {/* Image instead of initials */}
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border"
                />

                <span className="font-bold text-gray-900">
                  {t.name}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Results;
