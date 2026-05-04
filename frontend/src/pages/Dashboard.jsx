import { useSelector } from 'react-redux';
import { useState, useEffect } from 'react';
import { Calendar, CreditCard, Ticket, Sparkles, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import API from '../utils/api';

const Dashboard = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const [recommendations, setRecommendations] = useState([]);
  const [loadingRecs, setLoadingRecs] = useState(false);
  const [myReports, setMyReports] = useState([]);
  const [loadingReports, setLoadingReports] = useState(false);

  // Mock data for display
  const nextPickup = "Tomorrow, 8:00 AM";
  const activeOrders = 2;
  const pendingBills = "$45.00";

  useEffect(() => {
    if (userInfo) {
      fetchRecommendations();
      fetchMyReports();
    }
  }, [userInfo]);

  const fetchMyReports = async () => {
    setLoadingReports(true);
    try {
      const { data } = await API.get('/reports/myreports');
      setMyReports(data);
    } catch (error) {
      console.error('Failed to fetch user reports');
    } finally {
      setLoadingReports(false);
    }
  };

  const fetchRecommendations = async () => {
    setLoadingRecs(true);
    try {
      const { data } = await API.post('/ai/recommendations', {
        address: userInfo.address || '',
        currentServices: ['trash'],
        orderHistory: [],
        monthlySpend: 25
      });
      setRecommendations(data.recommendations || []);
    } catch (error) {
      // Use defaults on error
      setRecommendations([
        { title: '♻️ Add Recycling', description: 'Single-stream recycling for just $15/month.', savings: '$5/month bundle discount' },
        { title: '📦 Switch to AutoPay', description: 'Save 5% on your monthly bill.', savings: '5% off' }
      ]);
    } finally {
      setLoadingRecs(false);
    }
  };

  if (!userInfo) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please login to view your dashboard</h2>
          <Link to="/login" className="bg-green-primary text-white px-6 py-2 rounded">Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-light-bg min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-dark-bg">Welcome back, {userInfo.name || 'User'}!</h1>
            <p className="text-gray-600">Here is an overview of your account.</p>
          </div>
          <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-medium text-sm">
            Role: {userInfo.role || 'Customer'}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-700">Next Pickup</h3>
              <Calendar className="text-green-600 h-6 w-6" />
            </div>
            <p className="text-2xl font-bold text-dark-bg">{nextPickup}</p>
            <p className="text-sm text-gray-500 mt-2">Residential Trash & Recycling</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-700">Active Services</h3>
              <Ticket className="text-blue-500 h-6 w-6" />
            </div>
            <p className="text-2xl font-bold text-dark-bg">{activeOrders}</p>
            <p className="text-sm text-gray-500 mt-2">Manage your subscriptions</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-700">Pending Bills</h3>
              <CreditCard className="text-red-500 h-6 w-6" />
            </div>
            <p className="text-2xl font-bold text-dark-bg">{pendingBills}</p>
            <button className="text-sm text-green-600 font-medium hover:underline mt-2">Pay Now</button>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-gradient-to-r from-green-700 to-emerald-600 rounded-xl shadow-lg p-6 mb-8 text-white">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-6 w-6 text-yellow-300" />
            <h2 className="text-xl font-bold">AI-Powered Recommendations</h2>
          </div>
          {loadingRecs ? (
            <div className="flex items-center gap-2 text-green-100">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Analyzing your usage patterns...
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recommendations.map((rec, i) => (
                <div key={i} className="bg-white/15 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                  <h3 className="font-bold text-lg mb-2">{rec.title}</h3>
                  <p className="text-sm text-green-100 mb-3">{rec.description}</p>
                  {rec.savings && (
                    <div className="inline-block bg-yellow-400 text-green-900 text-xs font-bold px-2 py-1 rounded-full">
                      💰 Save {rec.savings}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
           <h2 className="text-xl font-bold mb-4 border-b pb-2">Recent Activity</h2>
           <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                 <div>
                    <p className="font-medium">Weekly Trash Pickup</p>
                    <p className="text-sm text-gray-500">Completed on {new Date().toLocaleDateString()}</p>
                 </div>
                 <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Completed</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                 <div>
                    <p className="font-medium">Invoice #INV-2025-04</p>
                    <p className="text-sm text-gray-500">Generated on {new Date().toLocaleDateString()}</p>
                 </div>
                 <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">Pending</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                 <div>
                    <p className="font-medium">Recycling Pickup</p>
                    <p className="text-sm text-gray-500">Scheduled for {new Date(Date.now() + 86400000 * 3).toLocaleDateString()}</p>
                 </div>
                 <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">Upcoming</span>
              </div>
           </div>
        </div>

        {/* Waste Report History */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
           <h2 className="text-xl font-bold mb-4 border-b pb-2">Waste Report History</h2>
           {loadingReports ? (
             <div className="text-center py-6 text-gray-500">Loading reports...</div>
           ) : myReports.length === 0 ? (
             <div className="text-center py-6 text-gray-500">
               <Leaf className="h-8 w-8 text-gray-300 mx-auto mb-2" />
               You haven't submitted any waste reports yet.
             </div>
           ) : (
             <div className="space-y-4">
               {myReports.map((report) => (
                 <div key={report._id} className="flex justify-between items-center py-3 border-b border-gray-50 last:border-0">
                    <div className="flex items-center gap-4">
                      {report.imageUrl && (
                        <div className="h-12 w-12 rounded-md overflow-hidden flex-shrink-0">
                          <img src={`${import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:5000'}${report.imageUrl}`} alt="Report" className="h-full w-full object-cover" onError={(e) => e.target.style.display = 'none'} />
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-gray-800">{report.location}</p>
                        <p className="text-xs text-gray-500">{new Date(report.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      report.status === 'resolved' ? 'bg-green-100 text-green-800' :
                      report.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                    </span>
                 </div>
               ))}
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
