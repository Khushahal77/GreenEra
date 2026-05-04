import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { MapPin, Truck, Clock, Fuel, Route, Loader } from 'lucide-react';
import API from '../utils/api';

const RouteOptimizer = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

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

  const handleOptimize = async () => {
    setLoading(true);
    try {
      const { data } = await API.post('/ai/optimize-routes', { pickupLocations: [] }); // empty = use mock data
      setResult(data);
    } catch (err) {
      console.error('Route optimization error:', err);
    } finally {
      setLoading(false);
    }
  };

  const priorityColors = {
    high: 'bg-red-100 text-red-700',
    normal: 'bg-blue-100 text-blue-700',
    low: 'bg-gray-100 text-gray-600',
  };

  return (
    <div className="bg-light-bg min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-bg flex items-center gap-2">
            <Route className="h-8 w-8 text-green-600" />
            Smart Route Optimizer
          </h1>
          <p className="text-gray-600 mt-2">AI-powered route optimization using nearest-neighbor algorithm with priority sorting.</p>
        </div>

        {/* Run Button */}
        {!result && (
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-8 text-center">
            <Truck className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-3 text-dark-bg">Optimize Today's Routes</h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">Our AI will analyze 10 pending pickups, sort by priority, and create optimized truck routes using the nearest-neighbor algorithm.</p>
            <button
              onClick={handleOptimize}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg transition disabled:opacity-50 inline-flex items-center gap-2"
            >
              {loading ? (
                <><Loader className="h-5 w-5 animate-spin" /> Optimizing Routes...</>
              ) : (
                <><Route className="h-5 w-5" /> Run Optimization</>
              )}
            </button>
          </div>
        )}

        {result && (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
                <MapPin className="h-6 w-6 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-dark-bg">{result.summary.totalStops}</p>
                <p className="text-sm text-gray-500">Total Stops</p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
                <Truck className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-dark-bg">{result.summary.totalTrucks}</p>
                <p className="text-sm text-gray-500">Trucks Assigned</p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
                <Clock className="h-6 w-6 text-amber-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-dark-bg">{result.summary.estimatedTime}</p>
                <p className="text-sm text-gray-500">Total Time</p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
                <Fuel className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-dark-bg">{result.summary.estimatedFuelSaved}</p>
                <p className="text-sm text-gray-500">Fuel Saved</p>
              </div>
            </div>

            {/* Truck Routes */}
            <div className="space-y-6 mb-8">
              {result.truckRoutes.map((truck, i) => (
                <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Truck className="h-5 w-5" />
                      <span className="font-bold">{truck.truckId}</span>
                    </div>
                    <div className="flex gap-4 text-sm text-green-100">
                      <span>{truck.distance}</span>
                      <span>{truck.estimatedTime}</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                      <MapPin className="h-4 w-4" /> Start: {truck.startPoint}
                    </div>
                    <div className="space-y-2">
                      {truck.stops.map((stop, j) => (
                        <div key={j} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-gray-50 border border-gray-100">
                          <div className="w-7 h-7 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                            {stop.stopOrder}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-sm">{stop.address}</p>
                            <p className="text-xs text-gray-500">ID: {stop.id} • {stop.type}</p>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${priorityColors[stop.priority]}`}>
                            {stop.priority}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-3">
                      <MapPin className="h-4 w-4" /> Return: {truck.startPoint}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Insights */}
            <div className="bg-gradient-to-r from-green-700 to-emerald-600 rounded-xl p-6 text-white mb-8">
              <h3 className="text-lg font-bold mb-3">💡 Optimization Insights</h3>
              <ul className="space-y-2">
                {result.insights.map((insight, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-yellow-300 mt-0.5">▸</span>
                    <span className="text-green-100">{insight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Re-run */}
            <div className="text-center">
              <button
                onClick={handleOptimize}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition disabled:opacity-50"
              >
                Re-run Optimization
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default RouteOptimizer;
