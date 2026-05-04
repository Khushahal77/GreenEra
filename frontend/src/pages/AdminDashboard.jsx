import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { ClipboardList, MapPin, User, Clock, CheckCircle, AlertTriangle, Loader, Image, RefreshCw } from 'lucide-react';
import API from '../utils/api';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  'in-progress': 'bg-blue-100 text-blue-800',
  resolved: 'bg-green-100 text-green-800',
};

const statusIcons = {
  pending: <AlertTriangle className="h-4 w-4" />,
  'in-progress': <Loader className="h-4 w-4" />,
  resolved: <CheckCircle className="h-4 w-4" />,
};

const AdminDashboard = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!userInfo || userInfo.role !== 'admin') {
      navigate('/admin/login');
    }
  }, [userInfo, navigate]);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/reports');
      setReports(data);
    } catch (err) {
      console.error('Failed to fetch reports:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReports(); }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      await API.patch(`/reports/${id}`, { status: newStatus });
      setReports(prev => prev.map(r => r._id === id ? { ...r, status: newStatus } : r));
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const filtered = filter === 'all' ? reports : reports.filter(r => r.status === filter);

  const counts = {
    all: reports.length,
    pending: reports.filter(r => r.status === 'pending').length,
    'in-progress': reports.filter(r => r.status === 'in-progress').length,
    resolved: reports.filter(r => r.status === 'resolved').length,
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-dark-bg text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Admin — Waste Reports</h1>
          <p className="text-gray-400">Manage citizen waste reports submitted from the homepage.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Reports', count: counts.all, color: 'bg-gray-800 text-white' },
            { label: 'Pending', count: counts.pending, color: 'bg-yellow-500 text-white' },
            { label: 'In Progress', count: counts['in-progress'], color: 'bg-blue-500 text-white' },
            { label: 'Resolved', count: counts.resolved, color: 'bg-green-500 text-white' },
          ].map(card => (
            <div key={card.label} className={`${card.color} rounded-xl p-5 shadow-md`}>
              <div className="text-3xl font-bold">{card.count}</div>
              <div className="text-sm opacity-90 mt-1">{card.label}</div>
            </div>
          ))}
        </div>

        {/* Filter Tabs + Refresh */}
        <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
          <div className="flex gap-2 flex-wrap">
            {['all', 'pending', 'in-progress', 'resolved'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${filter === f ? 'bg-green-primary text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
              >
                {f === 'all' ? 'All' : f === 'in-progress' ? 'In Progress' : f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})
              </button>
            ))}
          </div>
          <button onClick={fetchReports} className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm hover:bg-gray-50 transition">
            <RefreshCw className="h-4 w-4" /> Refresh
          </button>
        </div>

        {/* Reports List */}
        {loading ? (
          <div className="text-center py-20">
            <Loader className="h-8 w-8 animate-spin text-green-primary mx-auto mb-4" />
            <p className="text-gray-500">Loading reports...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm">
            <ClipboardList className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No reports found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((report, i) => (
              <motion.div
                key={report._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition"
              >
                {/* Image */}
                <div
                  className="h-48 bg-gray-100 cursor-pointer relative group"
                  onClick={() => setSelectedImage(`${import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:5000'}${report.imageUrl}`)}
                >
                  <img
                    src={`${import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:5000'}${report.imageUrl}`}
                    alt="Waste report"
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition flex items-center justify-center">
                    <Image className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition" />
                  </div>
                </div>

                {/* Details */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${statusColors[report.status]}`}>
                      {statusIcons[report.status]} {report.status}
                    </span>
                    <span className="text-xs text-gray-400">{new Date(report.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm">
                      <User className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                      <span className="font-medium text-gray-800">{report.citizenName}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <MapPin className="h-4 w-4 text-red-500 mr-2 flex-shrink-0" />
                      <span className="text-gray-600">{report.location}</span>
                    </div>
                    {report.description && (
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{report.description}</p>
                    )}
                  </div>

                  {/* Status Actions */}
                  <div className="flex gap-2">
                    {report.status !== 'in-progress' && (
                      <button onClick={() => updateStatus(report._id, 'in-progress')} className="flex-1 text-xs bg-blue-50 text-blue-700 hover:bg-blue-100 py-2 rounded-lg font-medium transition">
                        Mark In Progress
                      </button>
                    )}
                    {report.status !== 'resolved' && (
                      <button onClick={() => updateStatus(report._id, 'resolved')} className="flex-1 text-xs bg-green-50 text-green-700 hover:bg-green-100 py-2 rounded-lg font-medium transition">
                        Mark Resolved
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Image Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Full view" className="max-w-full max-h-[90vh] rounded-lg shadow-2xl" />
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
