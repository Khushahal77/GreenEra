import { useState } from 'react';
import { Leaf, Droplets, Zap, TreePine, Award, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const CarbonCalculator = () => {
  const [inputs, setInputs] = useState({
    trashBags: 4,
    recyclingBags: 2,
    compostBags: 1,
    bulkItems: 0,
  });
  const [results, setResults] = useState(null);

  const handleChange = (field, value) => {
    setInputs(prev => ({ ...prev, [field]: Math.max(0, parseInt(value) || 0) }));
  };

  const calculate = () => {
    const trashCO2 = inputs.trashBags * 2.5; // kg CO2 per bag to landfill
    const recyclingSaved = inputs.recyclingBags * 1.8; // kg CO2 saved per bag recycled
    const compostSaved = inputs.compostBags * 0.9; // kg CO2 saved per bag composted
    const bulkSaved = inputs.bulkItems * 5.0; // kg CO2 saved per bulk item diverted

    const totalEmitted = trashCO2;
    const totalSaved = recyclingSaved + compostSaved + bulkSaved;
    const netImpact = totalSaved - totalEmitted;
    const treesEquivalent = Math.round(totalSaved / 21 * 10) / 10; // 1 tree absorbs ~21kg CO2/year
    const waterSaved = Math.round(inputs.recyclingBags * 13.5); // liters per bag
    const energySaved = Math.round(inputs.recyclingBags * 3.2 + inputs.compostBags * 1.1); // kWh

    // Green Score (0-100)
    const totalBags = inputs.trashBags + inputs.recyclingBags + inputs.compostBags;
    const diversionRate = totalBags > 0 ? ((inputs.recyclingBags + inputs.compostBags) / totalBags) * 100 : 0;
    const greenScore = Math.min(100, Math.round(diversionRate + (inputs.bulkItems > 0 ? 10 : 0)));

    // Badge
    let badge, badgeColor;
    if (greenScore >= 80) { badge = '🏆 Eco Champion'; badgeColor = 'bg-yellow-100 text-yellow-800 border-yellow-300'; }
    else if (greenScore >= 60) { badge = '🌟 Green Leader'; badgeColor = 'bg-green-100 text-green-800 border-green-300'; }
    else if (greenScore >= 40) { badge = '🌱 Eco Starter'; badgeColor = 'bg-blue-100 text-blue-800 border-blue-300'; }
    else { badge = '💪 Keep Going!'; badgeColor = 'bg-gray-100 text-gray-800 border-gray-300'; }

    const monthlyData = [
      { month: 'Jan', saved: Math.round(totalSaved * 0.8) },
      { month: 'Feb', saved: Math.round(totalSaved * 0.85) },
      { month: 'Mar', saved: Math.round(totalSaved * 0.9) },
      { month: 'Apr', saved: Math.round(totalSaved * 0.95) },
      { month: 'May', saved: Math.round(totalSaved) },
      { month: 'Jun', saved: Math.round(totalSaved * 1.05) },
    ];

    const breakdownData = [
      { name: 'Recycling', value: recyclingSaved, color: '#16a34a' },
      { name: 'Composting', value: compostSaved, color: '#f59e0b' },
      { name: 'Bulk Diversion', value: bulkSaved, color: '#8b5cf6' },
    ].filter(d => d.value > 0);

    setResults({
      totalEmitted, totalSaved, netImpact, treesEquivalent, waterSaved, energySaved,
      greenScore, badge, badgeColor, diversionRate: Math.round(diversionRate),
      monthlyData, breakdownData
    });
  };

  return (
    <div className="w-full">
      {/* Hero */}
      <div className="bg-gradient-to-r from-emerald-700 to-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">🌍 Carbon Footprint Calculator</h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">See how your waste habits impact the planet. Get your Green Score and earn eco badges!</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Input Form */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-bold mb-6 text-gray-800">Your Weekly Waste Habits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">🗑️ Trash Bags / Week</label>
              <input type="number" min="0" value={inputs.trashBags} onChange={(e) => handleChange('trashBags', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg font-bold text-center focus:ring-green-500 focus:border-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">♻️ Recycling Bags / Week</label>
              <input type="number" min="0" value={inputs.recyclingBags} onChange={(e) => handleChange('recyclingBags', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg font-bold text-center focus:ring-green-500 focus:border-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">🌿 Compost Bags / Week</label>
              <input type="number" min="0" value={inputs.compostBags} onChange={(e) => handleChange('compostBags', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg font-bold text-center focus:ring-green-500 focus:border-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">📦 Bulk Items / Month</label>
              <input type="number" min="0" value={inputs.bulkItems} onChange={(e) => handleChange('bulkItems', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg font-bold text-center focus:ring-green-500 focus:border-green-500" />
            </div>
          </div>
          <button onClick={calculate}
            className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition text-lg">
            Calculate My Impact 🌍
          </button>
        </div>

        {/* Results */}
        {results && (
          <>
            {/* Green Score Badge */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-8 text-center">
              <div className="inline-block relative mb-4">
                <div className="w-32 h-32 rounded-full border-8 border-green-500 flex items-center justify-center mx-auto" style={{
                  borderColor: results.greenScore >= 60 ? '#16a34a' : results.greenScore >= 40 ? '#f59e0b' : '#ef4444'
                }}>
                  <div>
                    <p className="text-3xl font-black">{results.greenScore}</p>
                    <p className="text-xs text-gray-500">Green Score</p>
                  </div>
                </div>
              </div>
              <div className={`inline-block px-4 py-2 rounded-full border text-lg font-bold ${results.badgeColor}`}>
                {results.badge}
              </div>
              <p className="text-gray-500 mt-2">Waste Diversion Rate: <strong>{results.diversionRate}%</strong></p>
            </div>

            {/* Impact Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
                <Leaf className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">{results.totalSaved.toFixed(1)} kg</p>
                <p className="text-sm text-gray-500">CO₂ Saved/Week</p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
                <TreePine className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-emerald-600">{results.treesEquivalent}</p>
                <p className="text-sm text-gray-500">Trees Equivalent/Year</p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
                <Droplets className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{results.waterSaved} L</p>
                <p className="text-sm text-gray-500">Water Saved/Week</p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
                <Zap className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-amber-600">{results.energySaved} kWh</p>
                <p className="text-sm text-gray-500">Energy Saved/Week</p>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold mb-4">CO₂ Savings Trend</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={results.monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="saved" fill="#16a34a" name="CO₂ Saved (kg)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold mb-4">Savings Breakdown</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={results.breakdownData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, value }) => `${name}: ${value.toFixed(1)}kg`}>
                        {results.breakdownData.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-r from-green-700 to-emerald-600 rounded-xl p-6 text-white">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2"><Award className="h-5 w-5 text-yellow-300" /> How to Improve Your Score</h3>
              <ul className="space-y-2 text-green-100">
                {results.greenScore < 80 && <li>▸ Increase recycling bags by 1/week to boost your score by ~15 points</li>}
                {inputs.compostBags === 0 && <li>▸ Start composting! Even 1 bag/week reduces landfill methane emissions</li>}
                {inputs.trashBags > 3 && <li>▸ Try to reduce trash bags to 3/week by sorting recyclables more carefully</li>}
                <li>▸ Use reusable bags when shopping to reduce single-use plastic waste</li>
                <li>▸ Donate usable items instead of trashing them — schedule a bulk pickup!</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CarbonCalculator;
