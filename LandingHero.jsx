import React, { useState } from 'react';
import axios from 'axios';
import { FaStar, FaCheckCircle, FaRibbon } from 'react-icons/fa';
import img1 from '../assets/kundan.png';
import img2 from '../assets/rahul.png';
import img3 from '../assets/satish.png';
import { generateEventId, trackLead } from '../utils/facebookPixel';

const LandingHero = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    mobileNumber: '',
    address: '',
    selectedClass: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    // Generate unique event ID for deduplication
    const eventId = generateEventId();

    try {
      // Track Lead event on client-side (browser)
      trackLead(eventId, formData);

      // Send data to backend with eventId for CAPI
      const response = await axios.post(
        'https://leadcollector.onrender.com/api/applications',
        {
          ...formData,
          eventId: eventId, // Send eventId to backend for deduplication
        }
      );

      if (response.data.success) {
        setMessage({ type: 'success', text: response.data.message });
        setFormData({ studentName: '', mobileNumber: '', address: '', selectedClass: '' });
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to submit application. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full font-sans bg-gray-50">
      <section className="relative top-36 bg-white pt-12 pb-20 px-6 overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 -skew-x-12 translate-x-1/4 z-0" />

        {/* Container */}
        <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Content */}
          <div className="space-y-8">
            {/* Top Badges */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <div className="flex items-center gap-2 sm:gap-3 bg-white border border-gray-100 shadow-sm rounded-2xl px-3 py-2 sm:px-4 max-w-full">
  <div className="flex -space-x-2 shrink-0">
    {[img3, img1, img2].map((img, index) => (
      <img
        key={index}
        src={img}
        alt="Faculty"
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white object-cover bg-gray-200"
      />
    ))}
  </div>

  <div className="min-w-0 flex-1">
    <p className="text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-tighter whitespace-nowrap">
      Our Founders
    </p>
    <p className="text-[11px] sm:text-xs font-black text-gray-900 leading-tight break-words">
      Satish Raj, Kundan Kumar & Rahul Yadav
    </p>
  </div>
</div>


              <div className="flex items-center gap-2 bg-white border border-blue-100 px-4 py-2 rounded-full shadow-sm">
                <FaRibbon className="text-blue-500" />
                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">
                  Rewari's Only Institute Managed by IITians
                </span>
              </div>
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
              Best Coaching for <br />
              <span className="text-[#3b82f6]">IIT-JEE & NEET</span> in <br />
              Rewari.
            </h1>

            {/* Description */}
            <p className="text-gray-600 text-lg max-w-xl font-medium leading-relaxed">
              Founded by IITians Satish Raj, Kundan Kumar & Rahul Yadav. Delivering top-tier education with small batches and personal attention.
            </p>

            {/* Results Card */}
            <div className="bg-white border border-gray-100 shadow-2xl shadow-blue-100 rounded-3xl p-6 max-w-sm">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-3xl font-black text-gray-900">4.8</span>
                <div className="flex text-[#facc15] gap-0.5">
                  {[...Array(5)].map((_, i) => <FaStar key={i} />)}
                </div>
              </div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">
                150+ Google Reviews
              </p>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-green-500 text-lg" />
                  <span className="text-sm font-bold text-gray-700">9 JEE Adv Selections (2025)</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-green-500 text-lg" />
                  <span className="text-sm font-bold text-gray-700">CRL 2203 (Rewari Topper)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="flex justify-center lg:justify-end w-full">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-gray-200 border border-gray-100 overflow-hidden animate-fadeInUp">
              
              {/* Form Header */}
              <div className="p-8 text-center border-b border-gray-100">
                <h2 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight">
                  DOT ADMISSION CUM SCHOLARSHIP
                </h2>
                <p className="text-gray-500 text-sm font-medium">
                  Get up to 100% Scholarship "At One Go"
                </p>
              </div>

              {/* Form Fields */}
              <div className="p-8 space-y-4">
                {message.text && (
                  <div className={`p-4 rounded-lg ${
                    message.type === 'success'
                      ? 'bg-green-100 text-green-800 border border-green-300'
                      : 'bg-red-100 text-red-800 border border-red-300'
                  }`}>
                    {message.text}
                  </div>
                )}

                <input
                  type="text"
                  name="studentName"
                  placeholder="Student Name"
                  value={formData.studentName}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
                <input
                  type="tel"
                  name="mobileNumber"
                  placeholder="Mobile Number"
                  value={formData.mobileNumber}
                  onChange={handleChange}
                  required
                  pattern="[0-9]{10}"
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
                <input
                  type="text"
                  name="address"
                  placeholder="Address (Optional)"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
  <select
  name="selectedClass"
  value={formData.selectedClass}
  onChange={handleChange}
  required
  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-gray-500 appearance-none"
>
  <option value="">Select Class</option>

  <option value="8">8</option>
  <option value="9">9</option>
  <option value="10">10</option>

  <option value="11-Medical">11-Medical</option>
  <option value="11-Non-Medical">11-Non-Medical</option>

  <option value="12-Medical">12-Medical</option>
  <option value="12-Non-Medical">12-Non-Medical</option>

  <option value="Dropper-Medical">Dropper-Medical</option>
  <option value="Dropper-Non-Medical">Dropper-Non-Medical</option>
</select>


                <button
                  type="submit"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-[#3b82f6] text-white font-black py-4 rounded-xl mt-4 flex items-center justify-center gap-2 hover:bg-blue-600 transition-all shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Submitting...' : 'APPLY NOW'}
                  <span className="text-xl">→</span>
                </button>

                <p className="text-center text-[10px] font-bold text-gray-400 mt-2">
                  By applying, you agree to receive a callback.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingHero;

// import React, { useState } from 'react';
// import axios from 'axios';
// import { FaStar, FaCheckCircle, FaRibbon } from 'react-icons/fa';
// import img1 from '../assets/kundan.png';
// import img2 from '../assets/rahul.png';
// import img3 from '../assets/satish.png';
// const LandingHero = () => {
//   const [formData, setFormData] = useState({
//     studentName: '',
//     mobileNumber: '',
//     address: '',
//     selectedClass: ''
//   });

//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState({ type: '', text: '' });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage({ type: '', text: '' });

//     try {
//      const response = await axios.post(
//   'https://leadcollector.onrender.com/api/applications',
//   formData
// );

//       if (response.data.success) {
//         setMessage({ type: 'success', text: response.data.message });
//         setFormData({ studentName: '', mobileNumber: '', address: '', selectedClass: '' });
//       }
//     } catch (error) {
//       setMessage({
//         type: 'error',
//         text: error.response?.data?.message || 'Failed to submit application. Please try again.'
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="w-full font-sans bg-gray-50">
//       <section className="relative top-36 bg-white pt-12 pb-20 px-6 overflow-hidden">
//         {/* Background Accent */}
//         <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 -skew-x-12 translate-x-1/4 z-0" />

//         {/* Container */}
//         <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-16 items-start">
          
//           {/* Left Content */}
//           <div className="space-y-8">
//             {/* Top Badges */}
//             <div className="flex flex-wrap items-center gap-4 mb-8">
//               <div className="flex items-center gap-3 bg-white border border-gray-100 shadow-sm rounded-2xl px-4 py-2">
//                <div className="flex -space-x-2">
//   {[img3, img1, img2].map((img, index) => (
//     <img
//       key={index}
//       src={img}
//       alt="Faculty"
//       className=" w-12 h-12 rounded-full border-2 border-white object-cover bg-gray-200"
//     />
//   ))}
// </div>

//                 <div>
//                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Our Founders</p>
//                   <p className="text-xs font-black text-gray-900">Satish, Kundan & Rahul Sir</p>
//                 </div>
//               </div>

//               <div className="flex items-center gap-2 bg-white border border-blue-100 px-4 py-2 rounded-full shadow-sm">
//                 <FaRibbon className="text-blue-500" />
//                 <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">
//                   Rewari's Only Institute Managed by IITians
//                 </span>
//               </div>
//             </div>

//             {/* Heading */}
//             <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
//               Best Coaching for <br />
//               <span className="text-[#3b82f6]">IIT-JEE & NEET</span> in <br />
//               Rewari.
//             </h1>

//             {/* Description */}
//             <p className="text-gray-600 text-lg max-w-xl font-medium leading-relaxed">
//               Founded by IITians Satish, Kundan & Rahul. Delivering top-tier education with small batches and personal attention.
//             </p>

//             {/* Results Card */}
//             <div className="bg-white border border-gray-100 shadow-2xl shadow-blue-100 rounded-3xl p-6 max-w-sm">
//               <div className="flex items-center gap-4 mb-4">
//                 <span className="text-3xl font-black text-gray-900">4.8</span>
//                 <div className="flex text-[#facc15] gap-0.5">
//                   {[...Array(5)].map((_, i) => <FaStar key={i} />)}
//                 </div>
//               </div>
//               <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">
//                 150+ Google Reviews
//               </p>

//               <div className="space-y-2">
//                 <div className="flex items-center gap-3">
//                   <FaCheckCircle className="text-green-500 text-lg" />
//                   <span className="text-sm font-bold text-gray-700">9 JEE Adv Selections (2025)</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <FaCheckCircle className="text-green-500 text-lg" />
//                   <span className="text-sm font-bold text-gray-700">CRL 2203 (Rewari Topper)</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Form */}
//           <div className="flex justify-center lg:justify-end w-full">
//             <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-gray-200 border border-gray-100 overflow-hidden animate-fadeInUp">
              
//               {/* Form Header */}
//               <div className="p-8 text-center border-b border-gray-100">
//                 <h2 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight">
//                   DOT ADMISSION CUM SCHOLARSHIP
//                 </h2>
//                 <p className="text-gray-500 text-sm font-medium">
//                   Get up to 100% Scholarship "At One Go"
//                 </p>
//               </div>

//               {/* Form Fields */}
//               <div className="p-8 space-y-4">
//                 {message.text && (
//                   <div className={`p-4 rounded-lg ${
//                     message.type === 'success'
//                       ? 'bg-green-100 text-green-800 border border-green-300'
//                       : 'bg-red-100 text-red-800 border border-red-300'
//                   }`}>
//                     {message.text}
//                   </div>
//                 )}

//                 <input
//                   type="text"
//                   name="studentName"
//                   placeholder="Student Name"
//                   value={formData.studentName}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
//                 />
//                 <input
//                   type="tel"
//                   name="mobileNumber"
//                   placeholder="Mobile Number"
//                   value={formData.mobileNumber}
//                   onChange={handleChange}
//                   required
//                   pattern="[0-9]{10}"
//                   className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
//                 />
//                 <input
//                   type="text"
//                   name="address"
//                   placeholder="Address (Optional)"
//                   value={formData.address}
//                   onChange={handleChange}
//                   className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
//                 />
//                 <select
//                   name="selectedClass"
//                   value={formData.selectedClass}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-gray-500 appearance-none"
//                 >
//                   <option value="">Select Class</option>
//                     <option>Class 8</option>
//                   <option>Class 9</option>
//                 <option>Class 10</option>
//                   <option>Class 11</option>
//                   <option>Class 12</option>
//                   <option>Dropper</option>
//                 </select>

//                 <button
//                   type="submit"
//                   onClick={handleSubmit}
//                   disabled={loading}
//                   className="w-full bg-[#3b82f6] text-white font-black py-4 rounded-xl mt-4 flex items-center justify-center gap-2 hover:bg-blue-600 transition-all shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {loading ? 'Submitting...' : 'APPLY NOW'}
//                   <span className="text-xl">→</span>
//                 </button>

//                 <p className="text-center text-[10px] font-bold text-gray-400 mt-2">
//                   By applying, you agree to receive a callback.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default LandingHero;


