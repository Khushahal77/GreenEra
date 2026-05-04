import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Truck, MapPin, Clock } from 'lucide-react';
import API from '../utils/api';

const COLORS = ['#16a34a', '#0ea5e9', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const DemandPrediction = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrediction();
  }, []);

  const fetchPrediction = async () => {
    try {
      const { data } = await API.get('/ai/demand-prediction');
      setData(data);
    } catch (err) {
      console.error('Failed to load demand prediction:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!userInfo) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please login to access this page</h2>
          <Link to="/login" className="bg-green-600 text-white px-6 py-2 rounded-md">Login</Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-600">
          <div className="w-6 h-6 border-2 border-green-500 border-t-transparent rounded-full animate-spin"></div>
          Loading demand forecast...
        </div>
      </div>
    );
  }

  const intensityColors = { high: 'bg-red-100 text-red-700', medium: 'bg-yellow-100 text-yellow-700', low: 'bg-green-100 text-green-700' };

  return (
    <div className="bg-light-bg min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-bg flex items-center gap-2">
            <TrendingUp className="h-8 w-8 text-green-600" />
            AI Demand Prediction
          </h1>
          <p className="text-gray-600 mt-2">Historical trends and next-week forecast to optimize resource allocation.</p>
        </div>

        {data && (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
                <p className="text-3xl font-bold text-green-600">{data.summary.totalOrders}</p>
                <p className="text-sm text-gray-500 mt-1">Total Orders</p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
                <p className="text-3xl font-bold text-blue-600">{data.summary.avgDaily}</p>
                <p className="text-sm text-gray-500 mt-1">Avg Daily</p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
                <p className="text-3xl font-bold text-red-600">{data.summary.peakDay}</p>
                <p className="text-sm text-gray-500 mt-1">Peak Day</p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
                <p className="text-3xl font-bold text-amber-600">{data.summary.growthRate}</p>
                <p className="text-sm text-gray-500 mt-1">Growth Rate</p>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Bar Chart - Daily Breakdown */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold mb-4">Orders vs Forecast by Day</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.dailyBreakdown}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="orders" fill="#16a34a" name="Current" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="forecast" fill="#93c5fd" name="Forecast" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Pie Chart - Area Demand */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold mb-4">Demand by Area</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={data.areaDemand} dataKey="count" nameKey="area" cx="50%" cy="50%" outerRadius={100} label={({ area, percentage }) => `${area} (${percentage}%)`}>
                        {data.areaDemand.map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Resource Allocation Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Truck className="h-5 w-5 text-green-600" />
                Recommended Resource Allocation
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-left">
                      <th className="px-4 py-3 font-semibold">Day</th>
                      <th className="px-4 py-3 font-semibold">Current Orders</th>
                      <th className="px-4 py-3 font-semibold">Forecast</th>
                      <th className="px-4 py-3 font-semibold">Trucks Needed</th>
                      <th className="px-4 py-3 font-semibold">Drivers Needed</th>
                      <th className="px-4 py-3 font-semibold">Intensity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.dailyBreakdown.map((row, i) => (
                      <tr key={i} className="border-t border-gray-100">
                        <td className="px-4 py-3 font-medium">{row.day}</td>
                        <td className="px-4 py-3">{row.orders}</td>
                        <td className="px-4 py-3">{row.forecast}</td>
                        <td className="px-4 py-3">{row.trucksNeeded}</td>
                        <td className="px-4 py-3">{row.driversNeeded}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-bold ${intensityColors[row.intensity]}`}>
                            {row.intensity.toUpperCase()}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* AI Insights */}
            <div className="bg-gradient-to-r from-green-700 to-emerald-600 rounded-xl p-6 text-white">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">💡 AI Insights</h3>
              <ul className="space-y-2">
                {data.insights.map((insight, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-yellow-300 mt-0.5">▸</span>
                    <span className="text-green-100">{insight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DemandPrediction;
