import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { Leaf, Sun, Wind } from 'lucide-react';

const data = [
  { name: 'Recycled', value: 65, color: '#22c55e' },
  { name: 'Composted', value: 15, color: '#84cc16' },
  { name: 'Waste-to-Energy', value: 10, color: '#eab308' },
  { name: 'Landfill', value: 10, color: '#64748b' },
];

const Sustainability = () => {
  return (
    <div className="w-full">
      <div className="bg-green-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Sustainability at GreenEra</h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">Committed to protecting our planet through innovative waste diversion and clean energy solutions.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold text-dark-bg mb-6">Our Journey to Zero Waste</h2>
            <p className="text-gray-600 mb-6 text-lg">
              We believe that waste is not an end, but a beginning. Through advanced material recovery facilities and community partnerships, we are aggressively working to divert 90% of collected materials away from landfills by 2030.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <Leaf className="h-6 w-6 text-green-primary mr-3 mt-1" />
                <div>
                  <h4 className="font-bold text-dark-bg">Circular Economy Focus</h4>
                  <p className="text-sm text-gray-500">Transforming single-use plastics and paper into reusable raw materials.</p>
                </div>
              </div>
              <div className="flex items-start">
                <Sun className="h-6 w-6 text-yellow-500 mr-3 mt-1" />
                <div>
                  <h4 className="font-bold text-dark-bg">Solar-Powered Facilities</h4>
                  <p className="text-sm text-gray-500">Our main sorting plants are 100% powered by renewable solar energy.</p>
                </div>
              </div>
              <div className="flex items-start">
                <Wind className="h-6 w-6 text-blue-400 mr-3 mt-1" />
                <div>
                  <h4 className="font-bold text-dark-bg">Clean Fleet</h4>
                  <p className="text-sm text-gray-500">Over 60% of our collection trucks run on compressed natural gas (CNG) or electricity.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-xl font-bold text-center mb-6 text-dark-bg">Current Diversion Rates (2025)</h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 flex-wrap mt-4">
              {data.map((item) => (
                <div key={item.name} className="flex items-center text-sm">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                  <span>{item.name} ({item.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sustainability;
