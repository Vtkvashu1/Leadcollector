import React from 'react';
import { FaPhone, FaEnvelope } from 'react-icons/fa';
import { HiLocationMarker } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import img1 from '../assets/dot.png';
const Footer = () => {
  return (
    <footer id="contact" className="bg-[#111111] text-white pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand and Address */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white text-black flex items-center justify-center font-bold text-2xl rounded-md">
                <img src={img1} alt="The Dot" className="object-contain" />
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-[220px]">
              94L, Old DC Office Rd, <br />
              Model Town, Rewari, <br />
              Haryana 123401
            </p>
          </div>

          {/* Links Section */}
       {/* Links Section */}
<div>
  <h3 className="text-xs font-black text-gray-500 uppercase tracking-[0.3em] mb-8">
    LINKS
  </h3>

  <ul className="space-y-4 font-bold text-sm text-gray-300">
    <li>
      <Link
        to="/courses"
        className="hover:text-blue-500 transition-colors"
      >
        Courses
      </Link>
    </li>

    <li>
      <Link
        to="/why-dot"
        className="hover:text-blue-500 transition-colors"
      >
        Why DOT
      </Link>
    </li>

    <li>
      <Link
        to="/faculty"
        className="hover:text-blue-500 transition-colors"
      >
        Faculty
      </Link>
    </li>

    <li>
      <Link
        to="/admin"
        className="hover:text-blue-500 transition-colors"
      >
        Admin Dashboard
      </Link>
    </li>
  </ul>
</div>


          {/* Contact Section */}
          <div>
            <h3 className="text-xs font-black text-gray-500 uppercase tracking-[0.3em] mb-8">
              CONTACT
            </h3>
            <ul className="space-y-6">
              <li className="flex items-center gap-3 group">
                <FaEnvelope className="text-gray-500 group-hover:text-blue-500" />
                <a
                  href="mailto:thedot.ind@gmail.com"
                  className="text-sm font-bold text-gray-300"
                >
                  thedot.ind@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <FaPhone className="text-gray-500 group-hover:text-blue-500" />
                <span className="text-lg font-black text-gray-100 tracking-tight">
                  74196 14853
                </span>
              </li>
            </ul>
          </div>

          {/* Visit Us Section */}
          <div>
            <h3 className="text-xs font-black text-gray-500 uppercase tracking-[0.3em] mb-8">
              VISIT US
            </h3>

            <div className="rounded-xl overflow-hidden border border-gray-800 shadow-2xl grayscale hover:grayscale-0 transition-all duration-500">
              <iframe
                title="Rewari Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3521.8!2d76.6!3d28.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjh°MTInMDAuMCJOIDc2°MzYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-32"
                style={{ border: 0 }}
                loading="lazy"
              />
            </div>

            <a
              href="https://goo.gl/maps/..."
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center gap-2 text-[10px] font-black text-blue-500 uppercase tracking-widest hover:text-white transition-colors"
            >
              {/* <HiLocationMarker /> GET DIRECTIONS */}
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">
            © 2026 The DOT Coaching Institute
          </p>
          <div className="flex gap-8 text-[10px] font-black text-gray-600 uppercase tracking-widest">
            <a href="#privacy" className="hover:text-white">Privacy</a>
            <a href="#terms" className="hover:text-white">Terms</a>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/917419614853"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-8 right-8 bg-[#22c55e] p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50 shadow-green-900/20"
      >
        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.588-5.946 0-6.556 5.332-11.888 11.888-11.888 3.176 0 6.161 1.237 8.404 3.48s3.481 5.229 3.481 8.406c0 6.556-5.332 11.888-11.888 11.888-2.013 0-3.991-.512-5.746-1.483l-6.238 1.646z" />
        </svg>
      </a>
    </footer>
  );
};

export default Footer;
