import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="w-full">
      <div className="bg-dark-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-6">About GreenEra</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">Pioneering sustainable waste management since 2025. We are more than a trash company; we are environmental stewards.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-dark-bg mb-6">Our Mission</h2>
            <p className="text-gray-600 mb-4 text-lg">
              To provide communities with reliable, efficient, and environmentally responsible waste and recycling solutions while fostering a culture of sustainability and safety.
            </p>
            <p className="text-gray-600 text-lg">
              We believe that true progress is achieved by looking at the big picture. That's why we continuously invest in cutting-edge recycling technology and clean-fleet vehicles to ensure that the services we provide today don't compromise the world of tomorrow.
            </p>
          </div>
          <div>
            <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800" alt="Recycling facility" className="rounded-lg shadow-lg" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
