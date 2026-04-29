import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx';
import {
  FaDownload,
  FaSync,
  FaUsers,
  FaClock,
  FaCheckCircle,
  FaHome,
  FaTrashAlt
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({
    totalApplications: 0,
    pendingApplications: 0,
    enrolledStudents: 0
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchApplications();
    fetchStats();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        'https://leadcollector.onrender.com/api/applications'
      );
      if (response.data.success) {
        setApplications(response.data.data);
      }
    } catch {
      setMessage({ type: 'error', text: 'Failed to fetch applications' });
    } finally {
      setLoading(false);
    }
  };

const fetchStats = async () => {
  try {
    const response = await axios.get(
      'https://leadcollector.onrender.com/api/stats'
    );

    if (response.data?.success) {
      setStats({
        totalApplications: response.data.totalApplications ?? 0,
        pendingApplications: response.data.pendingApplications ?? 0,
        enrolledStudents: response.data.enrolledStudents ?? 0
      });
    }
  } catch (error) {
    console.error('Stats fetch failed', error);
    setStats({
      totalApplications: 0,
      pendingApplications: 0,
      enrolledStudents: 0
    });
  }
};

  const downloadExcel = async () => {
    try {
      setMessage({ type: '', text: '' });
      const response = await axios.get(
        'https://leadcollector.onrender.com/api/applications/export'
      );

      if (response.data.success) {
        const ws = XLSX.utils.json_to_sheet(response.data.data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Applications');
        XLSX.writeFile(wb, 'DOT_Applications.xlsx');

        setMessage({
          type: 'success',
          text: `✅ Downloaded ${response.data.data.length} applications`
        });
      }
    } catch {
      setMessage({
        type: 'error',
        text: '❌ Failed to download Excel'
      });
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const response = await axios.patch(
        `https://leadcollector.onrender.com/api/applications/${id}`,
        { status }
      );

      if (response.data.success) {
        fetchApplications();
        fetchStats();
        setMessage({ type: 'success', text: '✅ Status updated' });
      }
    } catch {
      setMessage({ type: 'error', text: '❌ Status update failed' });
    }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN');
  const formatTime = (d) => new Date(d).toLocaleTimeString('en-IN');

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-900 border-yellow-300',
      contacted: 'bg-blue-100 text-blue-900 border-blue-300',
      enrolled: 'bg-green-100 text-green-900 border-green-300',
      rejected: 'bg-red-100 text-red-900 border-red-300'
    };
    return colors[status] || 'bg-gray-100 text-gray-900 border-gray-300';
  };
const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this record?"
  );

  if (!confirmDelete) return;

  try {
    await axios.delete(
      `https://leadcollector.onrender.com/api/applications/${id}`
    );

    setApplications((prev) =>
      prev.filter((app) => app._id !== id)
    );
  } catch (error) {
    alert("Failed to delete record");
    console.error(error);
  }
};

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-gray-800 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-4xl font-black">Admin Dashboard</h1>
          <Link
            to="/"
            className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20"
          >
            <FaHome /> Home
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {[
            { icon: FaUsers, value: stats.totalApplications, label: 'Total', color: 'from-orange-500 to-orange-600' },
            { icon: FaClock, value: stats.pendingApplications, label: 'Pending', color: 'from-yellow-500 to-yellow-600' },
            { icon: FaCheckCircle, value: stats.enrolledStudents, label: 'Enrolled', color: 'from-green-500 to-green-600' }
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-xl shadow p-6 flex gap-4">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white text-xl`}>
                <s.icon />
              </div>
              <div>
                <div className="text-3xl font-bold">{s.value}</div>
                <div className="text-gray-600">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={downloadExcel}
            className="px-6 py-3 bg-green-600 text-white rounded-lg font-bold flex gap-2"
          >
            <FaDownload /> Download Excel
          </button>
          <button
            onClick={() => { fetchApplications(); fetchStats(); }}
            className="px-6 py-3 bg-slate-800 text-white rounded-lg font-bold flex gap-2"
          >
            <FaSync /> Refresh
          </button>
        </div>

        {message.text && (
          <div className={`mb-6 p-4 rounded-lg border ${
            message.type === 'success'
              ? 'bg-green-50 text-green-800 border-green-300'
              : 'bg-red-50 text-red-800 border-red-300'
          }`}>
            {message.text}
          </div>
        )}

        {/* Table */}
        <div className="bg-white rounded-xl shadow">
  <div className="overflow-x-auto w-full">
    <table className="w-full min-w-[900px]">
      <thead className="bg-slate-800 text-white">
        <tr>
          {['#','Name','Mobile','Address','Class','Date','Time','Status','Action','Remove']
            .map(h => (
              <th
                key={h}
                className="px-4 py-3 text-left text-sm font-bold whitespace-nowrap"
              >
                {h}
              </th>
            ))}
        </tr>
      </thead>

      <tbody className="divide-y">
        {applications.map((app, i) => (
          <tr key={app._id} className="hover:bg-gray-50">
            <td className="px-4 py-3 whitespace-nowrap">{i + 1}</td>
            <td className="px-4 py-3 font-medium whitespace-nowrap">
              {app.studentName}
            </td>
            <td className="px-4 py-3 whitespace-nowrap">{app.mobileNumber}</td>
            <td className="px-4 py-3 whitespace-nowrap">
              {app.address || 'N/A'}
            </td>
            <td className="px-4 py-3 whitespace-nowrap">{app.selectedClass}</td>
            <td className="px-4 py-3 whitespace-nowrap">
              {formatDate(app.createdAt)}
            </td>
            <td className="px-4 py-3 whitespace-nowrap">
              {formatTime(app.createdAt)}
            </td>
            <td className="px-4 py-3 whitespace-nowrap">
              <span
                className={`px-3 py-1 rounded-full border text-xs font-bold ${getStatusColor(app.status)}`}
              >
                {app.status}
              </span>
            </td>
            <td className="px-4 py-3 whitespace-nowrap">
              <select
                value={app.status}
                onChange={(e) => updateStatus(app._id, e.target.value)}
                className="bg-white text-gray-900 border border-gray-300 rounded px-3 py-2"
              >
                <option value="pending">Pending</option>
                <option value="contacted">Contacted</option>
                <option value="enrolled">Enrolled</option>
                <option value="rejected">Rejected</option>
              </select>
            </td>
            <td className="px-4 py-3 whitespace-nowrap">
  <button
    onClick={() => handleDelete(app._id)}
    className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded text-sm font-bold"
  >
    <FaTrashAlt />
  </button>
</td>

          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

      </div>
    </div>
  );
};

export default AdminDashboard;
