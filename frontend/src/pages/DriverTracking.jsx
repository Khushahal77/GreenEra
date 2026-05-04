import { useState, useEffect } from 'react';
import { MapPin, Truck, Clock } from 'lucide-react';

const mockDrivers = [
  { id: 'D1', name: 'James Wilson', truck: 'TRUCK-1', status: 'active', lat: 40.7128, lng: -74.0060, speed: 25, stopsCompleted: 3, totalStops: 8, eta: '45 min' },
  { id: 'D2', name: 'Maria Garcia', truck: 'TRUCK-2', status: 'active', lat: 40.7200, lng: -74.0020, speed: 18, stopsCompleted: 5, totalStops: 7, eta: '20 min' },
  { id: 'D3', name: 'Robert Chen', truck: 'TRUCK-3', status: 'idle', lat: 40.7300, lng: -73.9950, speed: 0, stopsCompleted: 7, totalStops: 7, eta: 'Done' },
  { id: 'D4', name: 'Sarah Johnson', truck: 'TRUCK-4', status: 'active', lat: 40.7050, lng: -74.0150, speed: 30, stopsCompleted: 1, totalStops: 6, eta: '1h 15min' },
];

const statusColors = { active: 'bg-green-100 text-green-700', idle: 'bg-gray-100 text-gray-600', maintenance: 'bg-red-100 text-red-700' };

const DriverTracking = () => {
  const [drivers, setDrivers] = useState(mockDrivers);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setDrivers(prev => prev.map(d => d.status === 'active' ? {
        ...d,
        lat: d.lat + (Math.random() - 0.5) * 0.002,
        lng: d.lng + (Math.random() - 0.5) * 0.002,
        speed: Math.max(0, d.speed + Math.round((Math.random() - 0.5) * 10)),
      } : d));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
          <Truck className="h-8 w-8 text-green-600" /> Real-Time Driver Tracking
        </h1>
        <p className="text-gray-500 mb-8">Live GPS monitoring of all active fleet vehicles.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map placeholder */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-br from-green-50 to-blue-50 h-96 flex items-center justify-center relative">
              <div className="text-center text-gray-400">
                <MapPin className="h-16 w-16 mx-auto mb-3 text-green-300" />
                <p className="text-lg font-medium">Live Map View</p>
                <p className="text-sm">Drivers are updating in real-time</p>
              </div>
              {drivers.filter(d => d.status === 'active').map(d => (
                <div key={d.id} onClick={() => setSelected(d.id)}
                  className="absolute cursor-pointer animate-pulse"
                  style={{ top: `${30 + Math.random() * 40}%`, left: `${20 + Math.random() * 60}%` }}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg ${selected === d.id ? 'bg-blue-600 ring-4 ring-blue-200' : 'bg-green-600'}`}>
                    {d.id}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-gray-50 border-t flex items-center justify-between text-sm">
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span> {drivers.filter(d => d.status === 'active').length} active</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-gray-400 rounded-full"></span> {drivers.filter(d => d.status === 'idle').length} idle</span>
              <span className="text-gray-400">Updates every 3s</span>
            </div>
          </div>

          {/* Driver List */}
          <div className="space-y-3">
            {drivers.map(d => (
              <div key={d.id} onClick={() => setSelected(d.id)}
                className={`bg-white p-4 rounded-xl shadow-sm border cursor-pointer transition ${selected === d.id ? 'border-green-500 ring-2 ring-green-100' : 'border-gray-100 hover:border-green-300'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-sm">{d.name}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${statusColors[d.status]}`}>{d.status}</span>
                </div>
                <div className="text-xs text-gray-500 space-y-1">
                  <p className="flex items-center gap-1"><Truck className="h-3 w-3" /> {d.truck} • {d.speed} km/h</p>
                  <p className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {d.lat.toFixed(4)}, {d.lng.toFixed(4)}</p>
                  <p className="flex items-center gap-1"><Clock className="h-3 w-3" /> ETA: {d.eta}</p>
                </div>
                <div className="mt-2">
                  <div className="flex justify-between text-xs mb-1">
                    <span>Progress</span><span>{d.stopsCompleted}/{d.totalStops} stops</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full transition-all" style={{ width: `${(d.stopsCompleted / d.totalStops) * 100}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverTracking;
