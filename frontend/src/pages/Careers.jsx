import { Briefcase, MapPin, Clock } from 'lucide-react';

const jobs = [
  { title: 'CDL Truck Driver', location: 'Green City, GC', type: 'Full-time', dept: 'Operations', description: 'Drive residential and commercial collection routes. CDL Class B required.' },
  { title: 'Route Supervisor', location: 'Green City, GC', type: 'Full-time', dept: 'Operations', description: 'Oversee daily collection routes, manage driver teams, and ensure on-time performance.' },
  { title: 'Recycling Facility Operator', location: 'Green City, GC', type: 'Full-time', dept: 'Processing', description: 'Operate sorting equipment at our material recovery facility.' },
  { title: 'Customer Service Representative', location: 'Remote', type: 'Full-time', dept: 'Support', description: 'Handle customer inquiries, schedule pickups, and resolve billing questions.' },
  { title: 'Full-Stack Developer', location: 'Remote', type: 'Full-time', dept: 'Technology', description: 'Build and maintain our customer portal, driver apps, and internal tools.' },
  { title: 'Environmental Compliance Analyst', location: 'Green City, GC', type: 'Full-time', dept: 'Sustainability', description: 'Ensure all operations meet federal, state, and local environmental regulations.' },
];

const Careers = () => {
  return (
    <div className="w-full">
      <div className="bg-dark-bg text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Join the GreenEra Team</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Help us build a cleaner, greener future. We're always looking for passionate individuals.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold mb-8 text-dark-bg">Open Positions</h2>
        <div className="space-y-4">
          {jobs.map((job, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-dark-bg">{job.title}</h3>
                  <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</span>
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {job.type}</span>
                    <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" /> {job.dept}</span>
                  </div>
                  <p className="text-gray-600 mt-2 text-sm">{job.description}</p>
                </div>
                <button className="flex-shrink-0 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-md transition text-sm font-medium">
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Careers;
