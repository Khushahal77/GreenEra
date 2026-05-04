import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-bg text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <Leaf className="h-8 w-8 text-green-light" />
              <span className="font-bold text-2xl text-white">GreenEra</span>
            </Link>
            <p className="text-sm text-gray-400 mb-6">
              Smart Waste Solutions for Modern Communities. We provide sustainable and efficient waste management services.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 font-bold hover:text-green-light transition">FB</a>
              <a href="#" className="text-gray-400 font-bold hover:text-green-light transition">TW</a>
              <a href="#" className="text-gray-400 font-bold hover:text-green-light transition">IG</a>
              <a href="#" className="text-gray-400 font-bold hover:text-green-light transition">IN</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="hover:text-green-light transition">About Us</Link></li>
              <li><Link to="/services" className="hover:text-green-light transition">Services</Link></li>
              <li><Link to="/dumpster" className="hover:text-green-light transition">Dumpster Rental</Link></li>
              <li><Link to="/sustainability" className="hover:text-green-light transition">Sustainability</Link></li>
              <li><Link to="/careers" className="hover:text-green-light transition">Careers</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              <li><Link to="/services#residential" className="hover:text-green-light transition">Residential Pickup</Link></li>
              <li><Link to="/services#commercial" className="hover:text-green-light transition">Commercial Waste</Link></li>
              <li><Link to="/services#recycling" className="hover:text-green-light transition">Recycling Programs</Link></li>
              <li><Link to="/dumpster" className="hover:text-green-light transition">Roll-off Dumpsters</Link></li>
              <li><Link to="/services#bulk" className="hover:text-green-light transition">Bulk Item Removal</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-green-light mr-3 mt-1 flex-shrink-0" />
                <span>123 Eco Way, Suite 100<br />Green City, GC 12345</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-green-light mr-3 flex-shrink-0" />
                <span>1-800-GREEN-ERA</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-green-light mr-3 flex-shrink-0" />
                <span>support@greenera.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} GreenEra Waste Solutions. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-sm">
            <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
