import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Truck, Recycle, Building, CheckCircle, ShieldCheck, MapPin, Leaf, Upload, Camera, User, Send } from 'lucide-react';
import API from '../utils/api';

const ReportWasteSection = () => {
  const [form, setForm] = useState({ citizenName: '', location: '', description: '' });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) { setImage(file); setPreview(URL.createObjectURL(file)); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.citizenName || !form.location || !image) {
      setError('Please fill name, location and upload an image.');
      return;
    }
    setStatus('sending');
    try {
      const fd = new FormData();
      fd.append('citizenName', form.citizenName);
      fd.append('location', form.location);
      fd.append('description', form.description);
      fd.append('image', image);
      await API.post('/reports', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setStatus('sent');
      setForm({ citizenName: '', location: '', description: '' });
      setImage(null); setPreview(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong.');
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-2xl shadow-lg p-10 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-dark-bg mb-3">Report Submitted!</h3>
        <p className="text-gray-600 mb-6">Our team has been notified and will take action shortly.</p>
        <button onClick={() => setStatus('idle')} className="bg-green-primary hover:bg-green-dark text-white font-medium py-3 px-8 rounded-md transition">Submit Another</button>
      </motion.div>
    );
  }

  return (
    <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 md:p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="flex items-center text-sm font-semibold text-gray-700 mb-2"><User className="h-4 w-4 mr-1.5 text-green-600" /> Your Name *</label>
          <input type="text" name="citizenName" value={form.citizenName} onChange={handleChange} placeholder="Enter your full name" required className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent" />
        </div>
        <div>
          <label className="flex items-center text-sm font-semibold text-gray-700 mb-2"><MapPin className="h-4 w-4 mr-1.5 text-green-600" /> Location *</label>
          <input type="text" name="location" value={form.location} onChange={handleChange} placeholder="e.g. Sector 21, near Main Market" required className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent" />
        </div>
      </div>
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Description (Optional)</label>
        <textarea name="description" value={form.description} onChange={handleChange} rows="3" placeholder="Describe the waste issue..." className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"></textarea>
      </div>
      <div className="mb-6">
        <label className="flex items-center text-sm font-semibold text-gray-700 mb-2"><Camera className="h-4 w-4 mr-1.5 text-green-600" /> Upload Waste Image *</label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-400 transition-colors cursor-pointer relative">
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImage} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
          {preview ? (
            <div className="flex flex-col items-center">
              <img src={preview} alt="Preview" className="max-h-48 rounded-lg mb-3 object-contain" />
              <p className="text-sm text-green-600 font-medium">{image?.name}</p>
              <p className="text-xs text-gray-400 mt-1">Click to change</p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <Upload className="h-10 w-10 text-gray-400 mb-3" />
              <p className="text-gray-600 font-medium">Click or drag image here</p>
              <p className="text-xs text-gray-400 mt-1">JPG, PNG, WebP (Max 10MB)</p>
            </div>
          )}
        </div>
      </div>
      {error && <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">{error}</div>}
      <button type="submit" disabled={status === 'sending'} className="w-full bg-green-primary hover:bg-green-dark text-white font-semibold py-3.5 rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-60 text-lg">
        {status === 'sending' ? (<><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Submitting...</>) : (<><Send className="h-5 w-5" /> Submit Report</>)}
      </button>
    </motion.form>
  );
};

const Home = () => {
  const { userInfo } = useSelector((state) => state.auth);

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative bg-dark-bg text-white">
      <div className="absolute inset-0 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=2070&auto=format&fit=crop" alt="Waste Management" className="w-full h-full object-cover opacity-30" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="md:w-2/3">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">Smart Waste Solutions for Modern Communities</h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg">Reliable, sustainable, and efficient waste management and recycling services for residential and commercial needs.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/services" className="bg-green-primary hover:bg-green-light text-white font-semibold py-3 px-8 rounded-md transition text-center text-lg">Explore Services</Link>
            {(!userInfo || userInfo.role !== 'admin') && (
              <a href="#report-waste" className="bg-white text-green-dark hover:bg-gray-100 font-semibold py-3 px-8 rounded-md transition text-center text-lg">Report Waste</a>
            )}
          </div>
        </motion.div>
      </div>
    </section>

    {/* Report Waste */}
    {(!userInfo || userInfo.role !== 'admin') && (
      <section id="report-waste" className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">🚨 Citizen Reporting</span>
            <h2 className="text-3xl md:text-4xl font-bold text-dark-bg mb-4">Report Waste in Your Area</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Spotted illegal dumping or overflowing bins? Upload a photo with your details and our team will take action.</p>
          </div>
          <div className="max-w-3xl mx-auto"><ReportWasteSection /></div>
        </div>
      </section>
    )}

    {/* Services Overview */}
    <section className="py-20 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-bg mb-4">Comprehensive Waste Solutions</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Tailored services to keep neighborhoods clean and businesses running smoothly.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div whileHover={{ y: -10 }} className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <div className="bg-green-100 w-16 h-16 flex items-center justify-center rounded-full mb-6"><Truck className="h-8 w-8 text-green-primary" /></div>
            <h3 className="text-xl font-bold mb-3 text-dark-bg">Residential Collection</h3>
            <p className="text-gray-600 mb-6">Weekly curbside trash and recycling pickup for homes.</p>
            <Link to="/services" className="text-green-primary font-semibold hover:underline">Learn More &rarr;</Link>
          </motion.div>
          <motion.div whileHover={{ y: -10 }} className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <div className="bg-green-100 w-16 h-16 flex items-center justify-center rounded-full mb-6"><Building className="h-8 w-8 text-green-primary" /></div>
            <h3 className="text-xl font-bold mb-3 text-dark-bg">Commercial Dumpsters</h3>
            <p className="text-gray-600 mb-6">Scalable waste management for businesses of all sizes.</p>
            <Link to="/services" className="text-green-primary font-semibold hover:underline">Learn More &rarr;</Link>
          </motion.div>
          <motion.div whileHover={{ y: -10 }} className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <div className="bg-green-100 w-16 h-16 flex items-center justify-center rounded-full mb-6"><Recycle className="h-8 w-8 text-green-primary" /></div>
            <h3 className="text-xl font-bold mb-3 text-dark-bg">Roll-Off Rentals</h3>
            <p className="text-gray-600 mb-6">Temporary dumpster rentals for construction and cleanups.</p>
            <Link to="/dumpster" className="text-green-primary font-semibold hover:underline">Rent Dumpster &rarr;</Link>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Trust & Sustainability */}
    <section className="py-20 bg-green-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Committed to a Greener Tomorrow</h2>
            <p className="text-gray-300 mb-8">At GreenEra, we don't just collect waste—we manage it responsibly.</p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center"><CheckCircle className="text-green-light h-6 w-6 mr-3" /> Zero waste to landfill initiatives</li>
              <li className="flex items-center"><CheckCircle className="text-green-light h-6 w-6 mr-3" /> Advanced material recovery facilities</li>
              <li className="flex items-center"><CheckCircle className="text-green-light h-6 w-6 mr-3" /> CNG-powered fleet to reduce emissions</li>
            </ul>
            <Link to="/sustainability" className="inline-block border-2 border-green-light text-green-light hover:bg-green-light hover:text-dark-bg font-semibold py-2 px-6 rounded-md transition">View Sustainability Report</Link>
          </div>
          <div className="grid grid-cols-2 gap-6 text-center">
            {[['2M+','Tons Recycled'],['50k+','Happy Customers'],['30%','Emission Reduction'],['99%','On-time Pickups']].map(([v,l])=>(
              <div key={l} className="bg-white/10 p-6 rounded-lg backdrop-blur-sm border border-white/20">
                <div className="text-4xl font-bold text-green-light mb-2">{v}</div>
                <div className="text-gray-300">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Trust Badges */}
    <section className="py-12 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm uppercase tracking-wider text-gray-500 font-semibold mb-8">Trusted by industry leaders and municipalities</p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale">
          <div className="flex items-center font-bold text-xl text-gray-800"><ShieldCheck className="h-6 w-6 mr-1" /> SecureCorp</div>
          <div className="flex items-center font-bold text-xl text-gray-800"><Building className="h-6 w-6 mr-1" /> MetroCity</div>
          <div className="flex items-center font-bold text-xl text-gray-800"><Truck className="h-6 w-6 mr-1" /> BuildRight</div>
          <div className="flex items-center font-bold text-xl text-gray-800"><Leaf className="h-6 w-6 mr-1" /> EcoBuilders</div>
        </div>
      </div>
    </section>
  </div>
  );
};

export default Home;
