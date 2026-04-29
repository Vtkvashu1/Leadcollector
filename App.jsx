import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from 'react-router-dom';

import Navbar from './components/Navbar';
import OfferBanner from './components/OfferBanner';
import Courses from './components/Courses';
import WhyChoose from './components/WhyChoose';
import Faculty from './components/Faculty';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import LandingHero from './components/LandingHero';
import Gallery from './components/Gallery';
import Results from './components/Results';
// Import Facebook Pixel utilities
import { initFacebookPixel, trackPageView } from './utils/facebookPixel';


/* ---------------- HOME PAGE ---------------- */
function HomePage() {
  const location = useLocation();

  useEffect(() => {
    // Track PageView when component mounts
    trackPageView();

    if (location.state?.scrollTo) {
      const el = document.getElementById(location.state.scrollTo);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-gray-5">
      <OfferBanner />
      {/* <Navbar /> */}
      <LandingHero />
      <Courses />
      <WhyChoose />
      <Faculty />
      <Results />
      {/* <Gallery /> */}
      <Footer />
    </div>
  );
}

/* ---------------- COURSES PAGE ---------------- */
const CoursesPage = () => {
  useEffect(() => {
    trackPageView();
  }, []);

  return (
    <>
      <OfferBanner />
      {/* <Navbar /> */}
      <div className="pt-32">
        <Courses />
      </div>
      <Footer />
    </>
  );
};

/* ---------------- WHY DOT PAGE ---------------- */
const WhyDotPage = () => {
  useEffect(() => {
    trackPageView();
  }, []);

  return (
    <>
      <OfferBanner />
      {/* <Navbar /> */}
      <div className="pt-32">
        <WhyChoose />
      </div>
      <Footer />
    </>
  );
};

/* ---------------- FACULTY PAGE ---------------- */
const FacultyPage = () => {
  useEffect(() => {
    trackPageView();
  }, []);

  return (
    <>
      <OfferBanner />
      {/* <Navbar /> */}
      <div className="pt-32">
        <Faculty />
      </div>
      <Footer />
    </>
  );
};
const ResultPage = () => {
  useEffect(() => {
    trackPageView();
  }, []);

  return (
    <>
      <OfferBanner />
      {/* <Navbar /> */}
      <div className="pt-32">
        <Results />
      </div>
      <Footer />
    </>
  );
};

/* ---------------- ADMIN PIN MODAL ---------------- */
const AdminGate = ({ onClose }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const ADMIN_PIN = '20252026';

  const handleSubmit = () => {
    if (pin === ADMIN_PIN) {
      onClose(true); // success → grant access
    } else {
      setError('Wrong PIN');
    }
  };

  const handleCancel = () => {
    onClose(false); // cancel → just close modal
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-80 shadow-2xl">
        <h2 className="text-xl font-bold mb-4 text-center">Admin Access</h2>

        <input
          type="password"
          placeholder="Enter PIN"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          className="w-full border px-4 py-2 rounded-lg mb-3"
        />

        {error && <p className="text-red-500 text-sm mb-2 text-center">{error}</p>}

        <div className="flex gap-3">
          <button
            onClick={handleCancel}
            className="w-1/2 py-2 rounded-lg bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="w-1/2 py-2 rounded-lg bg-black text-white"
          >
            Enter
          </button>
        </div>
      </div>
    </div>
  );
};

/* ---------------- PROTECTED ADMIN PAGE ---------------- */
const ProtectedAdmin = () => {
  const [authorized, setAuthorized] = useState(false);
  const [showGate, setShowGate] = useState(true);

  useEffect(() => {
    trackPageView();
  }, []);

  if (!authorized && showGate) {
    return (
      <AdminGate
        onClose={(success = false) => {
          if (success) setAuthorized(true); // grant access
          else setShowGate(false); // just close modal
        }}
      />
    );
  }

  if (!authorized) {
    return (
      <p className="text-center pt-32 text-red-500 font-bold">
        You are not authorized to view this page.
      </p>
    );
  }

  return <AdminDashboard />;
};

/* ---------------- MAIN APP ---------------- */
function App() {
  useEffect(() => {
    // Initialize Facebook Pixel once when app loads
    initFacebookPixel();
  }, []);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/why-dot" element={<WhyDotPage />} />
          <Route path="/faculty" element={<FacultyPage />} />
          <Route path="/results" element={<ResultPage />} />
          <Route path="/admin" element={<ProtectedAdmin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

// import React, { useState, useEffect } from 'react';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   useNavigate,
//   useLocation,
// } from 'react-router-dom';

// import Navbar from './components/Navbar';
// import OfferBanner from './components/OfferBanner';
// import Courses from './components/Courses';
// import WhyChoose from './components/WhyChoose';
// import Faculty from './components/Faculty';
// import Footer from './components/Footer';
// import AdminDashboard from './components/AdminDashboard';
// import LandingHero from './components/LandingHero';

// /* ---------------- HOME PAGE ---------------- */
// function HomePage() {
//   const location = useLocation();

//   useEffect(() => {
//     if (location.state?.scrollTo) {
//       const el = document.getElementById(location.state.scrollTo);
//       if (el) el.scrollIntoView({ behavior: 'smooth' });
//     }
//   }, [location]);

//   return (
//     <div className="min-h-screen bg-gray-5">
//       <OfferBanner />
//       {/* <Navbar /> */}
//       <LandingHero />
//       <Courses />
//       <WhyChoose />
//       <Faculty />
//       <Footer />
//     </div>
//   );
// }

// /* ---------------- COURSES PAGE ---------------- */
// const CoursesPage = () => (
//   <>
//     <OfferBanner />
//     {/* <Navbar /> */}
//     <div className="pt-32">
//       <Courses />
//     </div>
//     <Footer />
//   </>
// );

// /* ---------------- WHY DOT PAGE ---------------- */
// const WhyDotPage = () => (
//   <>
//     <OfferBanner />
//     {/* <Navbar /> */}
//     <div className="pt-32">
//       <WhyChoose />
//     </div>
//     <Footer />
//   </>
// );

// /* ---------------- FACULTY PAGE ---------------- */
// const FacultyPage = () => (
//   <>
//     <OfferBanner />
//     {/* <Navbar /> */}
//     <div className="pt-32">
//       <Faculty />
//     </div>
//     <Footer />
//   </>
// );

// /* ---------------- ADMIN PIN MODAL ---------------- */
// const AdminGate = ({ onClose }) => {
//   const [pin, setPin] = useState('');
//   const [error, setError] = useState('');
//   const ADMIN_PIN = '20252026';

//   const handleSubmit = () => {
//     if (pin === ADMIN_PIN) {
//       onClose(true); // success → grant access
//     } else {
//       setError('Wrong PIN');
//     }
//   };

//   const handleCancel = () => {
//     onClose(false); // cancel → just close modal
//   };

//   return (
//     <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
//       <div className="bg-white rounded-xl p-6 w-80 shadow-2xl">
//         <h2 className="text-xl font-bold mb-4 text-center">Admin Access</h2>

//         <input
//           type="password"
//           placeholder="Enter PIN"
//           value={pin}
//           onChange={(e) => setPin(e.target.value)}
//           className="w-full border px-4 py-2 rounded-lg mb-3"
//         />

//         {error && <p className="text-red-500 text-sm mb-2 text-center">{error}</p>}

//         <div className="flex gap-3">
//           <button
//             onClick={handleCancel}
//             className="w-1/2 py-2 rounded-lg bg-gray-300"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleSubmit}
//             className="w-1/2 py-2 rounded-lg bg-black text-white"
//           >
//             Enter
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// /* ---------------- PROTECTED ADMIN PAGE ---------------- */
// const ProtectedAdmin = () => {
//   const [authorized, setAuthorized] = useState(false);
//   const [showGate, setShowGate] = useState(true);

//   if (!authorized && showGate) {
//     return (
//       <AdminGate
//         onClose={(success = false) => {
//           if (success) setAuthorized(true); // grant access
//           else setShowGate(false); // just close modal
//         }}
//       />
//     );
//   }

//   if (!authorized) {
//     return (
//       <p className="text-center pt-32 text-red-500 font-bold">
//         You are not authorized to view this page.
//       </p>
//     );
//   }

//   return <AdminDashboard />;
// };

// /* ---------------- MAIN APP ---------------- */
// function App() {
//   return (
//     <Router>
//       <div className="App">
//         <Routes>
//           <Route path="/" element={<HomePage />} />
//           <Route path="/courses" element={<CoursesPage />} />
//           <Route path="/why-dot" element={<WhyDotPage />} />
//           <Route path="/faculty" element={<FacultyPage />} />
//           <Route path="/admin" element={<ProtectedAdmin />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

