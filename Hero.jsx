import React, { useState } from 'react';
import axios from 'axios';

const Hero = () => {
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

    try {
      const response = await axios.post('/api/applications', formData);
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
    <section className="relative bg-gray-100 min-h-screen flex items-center justify-center p-6">
      {/* Right Column: DOT Admission Form Card */}
      <div className="flex flex-col w-full max-w-md animate-fadeInUp">
        <div className="bg-white rounded-3xl shadow-2xl shadow-gray-200 border border-gray-100 overflow-hidden">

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
              <option>Class 11</option>
              <option>Class 12</option>
              <option>Dropper</option>
            </select>

            <button
              type="submit"
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-[#3b82f6] text-white font-black py-5 rounded-xl mt-4 flex items-center justify-center gap-2 hover:bg-blue-600 transition-all shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Submitting...' : 'APPLY NOW'}
              <span className="text-xl">→</span>
            </button>

            <p className="text-center text-[10px] font-bold text-gray-400 mt-4">
              By applying, you agree to receive a callback.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

