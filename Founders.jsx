import React from 'react';

const Founders = () => {
  const founders = [
    { name: 'Mr. Satish Raj', title: 'DIRECTOR,HOD CHEMISTRY', credentials: 'INT.M.TECH,IIT DHANBAD', initial: 'S' },
    { name: 'Mr. Kundan Kumar', title: 'DIRECTOR,HOD MATHEMATICS', credentials: 'B.TECH,IIT DELHI', initial: 'K' },
    { name: 'Mr. Rahul Yadav', title: 'DIRECTOR,HOD PHYSICS', credentials: 'B.TECH,IIT BOMBAY', initial: 'R' }
  ];

  return (
    <section id="founders" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-black text-gray-900 mb-4">Our Founders</h2>
          <p className="text-xl text-gray-600">Learn from the masters who have cracked the toughest exams.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {founders.map((founder, index) => (
            <div key={index} className="text-center group">
              <div className="w-48 h-48 mx-auto mb-6 bg-gradient-to-br from-primary to-orange-600 rounded-full flex items-center justify-center text-white text-6xl font-bold shadow-xl group-hover:shadow-2xl transform group-hover:-translate-y-2 transition-all duration-300">
                {founder.initial}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{founder.name}</h3>
              <p className="text-lg text-gray-600 mb-1">{founder.title}</p>
              <p className="text-primary font-semibold">{founder.credentials}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Founders;