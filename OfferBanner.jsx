// import React, { useState, useEffect } from 'react';

// const OFFER_DURATION = 15 * 60; // 15 minutes in seconds

// const OfferBanner = () => {
//   const [secondsLeft, setSecondsLeft] = useState(OFFER_DURATION);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setSecondsLeft((prev) => (prev <= 1 ? OFFER_DURATION : prev - 1));
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   const minutes = Math.floor(secondsLeft / 60);
//   const seconds = secondsLeft % 60;

//   return (
//     <div className="fixed top-0 left-0 w-full z-50 bg-[#3b82f6] text-white py-3 px-4 flex flex-col md:flex-row items-center justify-center gap-4">
      
//       {/* Offer Text */}
//       <div className="flex items-center gap-2 font-bold text-sm md:text-base">
//         <span className="text-xl">🎓</span>
//         <span>
//           Get Upto <span className="text-[#facc15]">100% Scholarship</span> + Extra{" "}
//           <span className="text-[#facc15]">15% OFF !</span>
//         </span>
//       </div>

//       {/* Timer (same styling as your old code) */}
//       <div className="flex items-center bg-blue-700/30 rounded-full px-4 py-1.5 border border-white/10">
//         <span className="text-[10px] font-black uppercase mr-3">
//           Offer expires in
//         </span>
//         <div className="flex gap-2">
//           <span className="text-[#facc15] font-mono font-bold">
//             {String(minutes).padStart(2, '0')}m
//           </span>
//           <span className="text-[#facc15] font-mono font-bold">
//             {String(seconds).padStart(2, '0')}s
//           </span>
//         </div>
//       </div>

//     </div>
//   );
// };

// export default OfferBanner;
import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { NavLink, useNavigate } from 'react-router-dom';
import img1 from '../assets/dot.png';

const OFFER_DURATION = (15 * 60) + 34; // 15 min 34 sec

const Header = () => {
  /* ================= OFFER TIMER ================= */
  const [secondsLeft, setSecondsLeft] = useState(OFFER_DURATION);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft(prev => (prev <= 1 ? OFFER_DURATION : prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  /* ================= NAVBAR ================= */
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'Why DOT', path: '/why-dot' },
    { name: 'Faculty', path: '/faculty' },
    { name: 'Result', path: '/results' },
  ];

  return (
    <>
      {/* ================= OFFER BANNER ================= */}
      <div className="fixed top-0 left-0 w-full z-50 bg-[#3b82f6] text-white py-3 px-4 flex flex-col md:flex-row items-center justify-center gap-4">
        <div className="flex items-center gap-2 font-bold text-sm md:text-base">
          <span className="text-xl">🎓</span>
          <span>
            Get Upto <span className="text-[#facc15]">100% Scholarship</span> + Extra{' '}
            <span className="text-[#facc15]">15% OFF!</span>
          </span>
        </div>

        <div className="flex items-center bg-blue-700/30 rounded-full px-4 py-1.5 border border-white/10">
          <span className="text-[10px] font-black uppercase mr-3">
            Offer expires in
          </span>
          <div className="flex gap-2">
            <span className="text-[#facc15] font-mono font-bold">
              {String(minutes).padStart(2, '0')}m:
            </span>
            <span className="text-[#facc15] font-mono font-bold">
              {String(seconds).padStart(2, '0')}s
            </span>
          </div>
        </div>
      </div>

      {/* ================= NAVBAR ================= */}
      <nav className="fixed left-0 w-full z-40 bg-white shadow-lg mt-0 md:mt-[60px]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-20 mt-[100px] md:mt-0">
            {/* Logo */}
            <div
              onClick={() => navigate('/')}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="w-20 h-20 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                <img src={img1} alt="The Dot" className="object-contain" />
              </div>
              {/* <span className="text-2xl font-black text-primary">THE DOT</span> */}
            </div>

            {/* Desktop Menu */}
            <ul className="hidden md:flex gap-8">
              {navLinks.map(link => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `font-semibold transition ${
                        isActive
                          ? 'text-primary border-b-2 border-primary'
                          : 'text-gray-700 hover:text-primary'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-2xl text-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Sidebar only */}
        <div
          className={`fixed top-0 left-0 h-full w-64 bg-white z-50 shadow-lg transform transition-transform duration-300 md:hidden ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex justify-between items-center p-4 border-b">
            <span className="font-bold text-lg">Menu</span>
            <button onClick={() => setMobileMenuOpen(false)} className="text-xl">
              <FaTimes />
            </button>
          </div>

          <ul className="flex flex-col mt-16 space-y-2 px-4">
            {navLinks.map(link => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 rounded hover:bg-gray-100 font-semibold"
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Overlay when sidebar is open */}
        {mobileMenuOpen && (
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/30 z-40 md:hidden"
          />
        )}
      </nav>
    </>
  );
};

export default Header;




