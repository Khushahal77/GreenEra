import { useState } from 'react';
import { Upload, Camera, Recycle, Trash2, AlertTriangle, Package, Loader } from 'lucide-react';
import API from '../utils/api';

const wasteTypeConfig = {
  recyclable: { color: 'bg-green-100 text-green-800 border-green-300', icon: <Recycle className="h-8 w-8 text-green-600" />, label: 'Recyclable' },
  organic: { color: 'bg-amber-100 text-amber-800 border-amber-300', icon: <Recycle className="h-8 w-8 text-amber-600" />, label: 'Organic / Compostable' },
  hazardous: { color: 'bg-red-100 text-red-800 border-red-300', icon: <AlertTriangle className="h-8 w-8 text-red-600" />, label: 'Hazardous' },
  bulk: { color: 'bg-purple-100 text-purple-800 border-purple-300', icon: <Package className="h-8 w-8 text-purple-600" />, label: 'Bulk Item' },
  construction: { color: 'bg-orange-100 text-orange-800 border-orange-300', icon: <Package className="h-8 w-8 text-orange-600" />, label: 'Construction Debris' },
  general: { color: 'bg-gray-100 text-gray-800 border-gray-300', icon: <Trash2 className="h-8 w-8 text-gray-600" />, label: 'General Waste' },
};

const WasteClassifier = () => {
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setResult(null);
      setError('');
    }
  };

  const handleClassify = async () => {
    if (!file) return;
    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('image', file);

      const { data } = await API.post('/ai/classify-waste', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Classification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const config = result ? wasteTypeConfig[result.wasteType] || wasteTypeConfig.general : null;

  return (
    <div className="w-full">
      <div className="bg-gradient-to-r from-green-700 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">🤖 AI Waste Classifier</h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">Upload a photo of your waste and our AI will identify the type, tell you if it's recyclable, and recommend the right service.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Upload Area */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Upload Waste Image</h2>

          {!preview ? (
            <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-green-500 hover:bg-green-50 transition">
              <Upload className="h-12 w-12 text-gray-400 mb-3" />
              <p className="text-gray-600 font-medium">Click to upload or drag an image</p>
              <p className="text-gray-400 text-sm mt-1">JPG, PNG, or WebP (max 10MB)</p>
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </label>
          ) : (
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden border border-gray-200">
                <img src={preview} alt="Uploaded waste" className="w-full h-64 object-cover" />
                <button
                  onClick={() => { setPreview(null); setFile(null); setResult(null); }}
                  className="absolute top-3 right-3 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 transition"
                >
                  ✕
                </button>
              </div>
              <button
                onClick={handleClassify}
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader className="h-5 w-5 animate-spin" />
                    AI is analyzing...
                  </>
                ) : (
                  <>
                    <Camera className="h-5 w-5" />
                    Classify Waste
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-md text-sm">{error}</div>
        )}

        {/* Results */}
        {result && config && (
          <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
            <div className={`px-6 py-4 border-b ${config.color} flex items-center gap-3`}>
              {config.icon}
              <div>
                <h3 className="text-lg font-bold">{config.label}</h3>
                <p className="text-sm opacity-75">Confidence: {Math.round((result.confidence || 0.5) * 100)}%</p>
              </div>
            </div>

            <div className="p-6 space-y-4">
              {result.items && result.items.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Detected Items</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.items.map((item, i) => (
                      <span key={i} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">{item}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-1">♻️ Recyclable?</h4>
                  <p className="text-blue-700">{result.recyclable ? 'Yes — this can be recycled!' : 'No — place in general waste.'}</p>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-1">🚛 Recommended Service</h4>
                  <p className="text-green-700">{result.recommendedService}</p>
                </div>
              </div>

              {result.disposalInstructions && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-800 mb-1">📋 Disposal Instructions</h4>
                  <p className="text-yellow-700 text-sm">{result.disposalInstructions}</p>
                </div>
              )}

              {result.environmentalTip && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                  <h4 className="font-semibold text-emerald-800 mb-1">🌍 Eco Tip</h4>
                  <p className="text-emerald-700 text-sm">{result.environmentalTip}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WasteClassifier;
