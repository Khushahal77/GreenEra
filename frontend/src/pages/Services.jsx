import { motion } from 'framer-motion';
import { Truck, Building, Recycle, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <div className="w-full">
      <div className="bg-green-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">Comprehensive waste management solutions tailored to meet the needs of homes, businesses, and communities.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
        
        {/* Residential */}
        <section id="residential" className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <img src="https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&q=80&w=800" alt="Residential pickup" className="rounded-lg shadow-lg" />
          </div>
          <div className="md:w-1/2">
            <div className="flex items-center text-green-primary mb-4">
              <Truck className="h-8 w-8 mr-3" />
              <h2 className="text-3xl font-bold text-dark-bg">Residential Waste & Recycling</h2>
            </div>
            <p className="text-gray-600 mb-6 text-lg">We provide dependable, weekly curbside pickup for household trash and recycling. Our single-stream recycling makes it easy for you to contribute to a greener planet.</p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center"><div className="w-2 h-2 bg-green-primary rounded-full mr-3"></div>Weekly automated trash collection</li>
              <li className="flex items-center"><div className="w-2 h-2 bg-green-primary rounded-full mr-3"></div>Bi-weekly single-stream recycling</li>
              <li className="flex items-center"><div className="w-2 h-2 bg-green-primary rounded-full mr-3"></div>Yard waste removal (seasonal)</li>
            </ul>
            <Link to="/register" className="bg-green-primary hover:bg-green-dark text-white px-6 py-3 rounded-md transition font-medium">Check Availability</Link>
          </div>
        </section>

        {/* Commercial */}
        <section id="commercial" className="flex flex-col md:flex-row-reverse gap-12 items-center">
          <div className="md:w-1/2">
            <img src="https://images.unsplash.com/photo-1595278069441-2f29f800340d?auto=format&fit=crop&q=80&w=800" alt="Commercial dumpster" className="rounded-lg shadow-lg" />
          </div>
          <div className="md:w-1/2">
            <div className="flex items-center text-green-primary mb-4">
              <Building className="h-8 w-8 mr-3" />
              <h2 className="text-3xl font-bold text-dark-bg">Commercial Solutions</h2>
            </div>
            <p className="text-gray-600 mb-6 text-lg">Keep your business clean and compliant with our customizable commercial waste solutions. From small retail shops to large manufacturing plants, we have the right size bin and schedule for you.</p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center"><div className="w-2 h-2 bg-green-primary rounded-full mr-3"></div>Front-load bins (2 to 8 cubic yards)</li>
              <li className="flex items-center"><div className="w-2 h-2 bg-green-primary rounded-full mr-3"></div>Customized pickup frequency</li>
              <li className="flex items-center"><div className="w-2 h-2 bg-green-primary rounded-full mr-3"></div>Compactors for high-volume waste</li>
            </ul>
            <Link to="/contact" className="bg-green-primary hover:bg-green-dark text-white px-6 py-3 rounded-md transition font-medium">Request Quote</Link>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Services;
