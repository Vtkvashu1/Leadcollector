// Courses.js
import React from 'react';
import { FaRocket, FaHeartbeat, FaGraduationCap } from 'react-icons/fa';

const Courses = () => {
  const courses = [
    {
      title: "JEE Courses",
      description: "Comprehensive coaching program designed by IITians.",
      icon: <FaRocket className="text-blue-500 w-6 h-6" />,
      badge: "CRASH COURSE LIVE!",
      badgeColor: "bg-blue-50 text-blue-500",
    },
    {
      title: "NEET Courses",
      description: "Comprehensive coaching program designed by IITians.",
      icon: <FaHeartbeat className="text-indigo-500 w-6 h-6" />,
      badge: "CRASH COURSE LIVE!",
      badgeColor: "bg-indigo-50 text-indigo-500",
    },
    {
      title: "Foundation",
      description: "Comprehensive coaching program designed by IITians.",
      icon: <FaGraduationCap className="text-green-500 w-6 h-6" />,
      badge: "COURSE FOR CLASS 9-10",
      badgeColor: "bg-green-50 text-green-500",
    },
  ];

  return (
<section
  id="courses"
  className="relative py-20 bg-white"
>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-black-900">Our Courses</h2>
          <p className="text-lg text-gray-600">Expertly crafted programs for your success.</p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-100 rounded-2xl shadow-lg p-6 flex flex-col items-start gap-4 hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Badge */}
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${course.badgeColor}`}>
                {course.badge}
              </span>

              {/* Icon */}
              <div className="text-4xl">{course.icon}</div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900">{course.title}</h3>

              {/* Description */}
              <p className="text-gray-500 text-sm">{course.description}</p>

          {/* View Courses Button */}
<button
  onClick={() => {
    const scrollPosition = window.innerWidth < 640 ? 1000 : 20;
    window.scrollTo({ top: scrollPosition, behavior: "smooth" });
  }}
  className="mt-auto text-sm font-bold text-blue-600 hover:underline flex items-center gap-1"
>
  Apply For Scholarship
</button>


            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
