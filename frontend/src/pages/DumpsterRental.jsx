import { Link } from 'react-router-dom';

const DumpsterRental = () => {
  return (
    <div className="w-full">
      <div className="bg-dark-bg text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4 text-green-light">Roll-Off Dumpster Rentals</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Fast delivery, flexible pickup, and transparent pricing for your next big project.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* 10 Yard */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
            <div className="bg-gray-100 h-40 flex items-center justify-center p-4">
               {/* Placeholder for Dumpster Image */}
               <div className="w-full h-full bg-green-800 rounded flex items-center justify-center text-white font-bold text-2xl">10 YARD</div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-dark-bg mb-2">10 Yard</h3>
              <p className="text-gray-600 mb-4 text-sm">Perfect for small bathroom renovations, basement cleanouts, or heavy debris like dirt and concrete.</p>
              <div className="mb-4">
                <span className="text-xl font-bold text-green-primary">From $299</span>
                <span className="text-gray-500 text-sm"> / 7 days</span>
              </div>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>&bull; Holds ~50-70 trash bags</li>
                <li>&bull; Ideal for tight spaces</li>
                <li>&bull; 1 ton weight limit included</li>
              </ul>
              <Link to="/register" className="block w-full text-center bg-green-primary hover:bg-green-dark text-white py-2 rounded transition font-medium">Book Now</Link>
            </div>
          </div>

          {/* 20 Yard */}
          <div className="bg-white border border-green-500 rounded-xl overflow-hidden shadow-md transform md:-translate-y-2 relative">
            <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
            <div className="bg-gray-100 h-40 flex items-center justify-center p-4">
               <div className="w-full h-full bg-green-800 rounded flex items-center justify-center text-white font-bold text-2xl">20 YARD</div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-dark-bg mb-2">20 Yard</h3>
              <p className="text-gray-600 mb-4 text-sm">The most common size. Great for medium home renovations, roof replacements, and large cleanouts.</p>
              <div className="mb-4">
                <span className="text-xl font-bold text-green-primary">From $399</span>
                <span className="text-gray-500 text-sm"> / 7 days</span>
              </div>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>&bull; Holds ~110-130 trash bags</li>
                <li>&bull; Driveway friendly</li>
                <li>&bull; 2 ton weight limit included</li>
              </ul>
              <Link to="/register" className="block w-full text-center bg-green-primary hover:bg-green-dark text-white py-2 rounded transition font-medium">Book Now</Link>
            </div>
          </div>

          {/* 30 Yard */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
            <div className="bg-gray-100 h-40 flex items-center justify-center p-4">
               <div className="w-full h-full bg-green-800 rounded flex items-center justify-center text-white font-bold text-2xl">30 YARD</div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-dark-bg mb-2">30 Yard</h3>
              <p className="text-gray-600 mb-4 text-sm">Ideal for commercial construction, major additions, and whole-home cleanouts.</p>
              <div className="mb-4">
                <span className="text-xl font-bold text-green-primary">From $499</span>
                <span className="text-gray-500 text-sm"> / 7 days</span>
              </div>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>&bull; Holds ~170-190 trash bags</li>
                <li>&bull; Requires more space</li>
                <li>&bull; 3 ton weight limit included</li>
              </ul>
              <Link to="/register" className="block w-full text-center bg-green-primary hover:bg-green-dark text-white py-2 rounded transition font-medium">Book Now</Link>
            </div>
          </div>

          {/* 40 Yard */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
            <div className="bg-gray-100 h-40 flex items-center justify-center p-4">
               <div className="w-full h-full bg-green-800 rounded flex items-center justify-center text-white font-bold text-2xl">40 YARD</div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-dark-bg mb-2">40 Yard</h3>
              <p className="text-gray-600 mb-4 text-sm">Maximum capacity for large demolition projects, commercial roofing, and major commercial cleanups.</p>
              <div className="mb-4">
                <span className="text-xl font-bold text-green-primary">From $599</span>
                <span className="text-gray-500 text-sm"> / 7 days</span>
              </div>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>&bull; Holds ~230-250 trash bags</li>
                <li>&bull; Largest standard size</li>
                <li>&bull; 4 ton weight limit included</li>
              </ul>
              <Link to="/register" className="block w-full text-center bg-green-primary hover:bg-green-dark text-white py-2 rounded transition font-medium">Book Now</Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DumpsterRental;
