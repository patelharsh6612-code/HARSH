
import React from 'react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const BoltIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5.293l6.293-6.293a1 1 0 111.414 1.414L13.414 8.707H18a1 1 0 01.954 1.287l-2.062 6.185A1 1 0 0116 17H9.293l-6.293 6.293a1 1 0 01-1.414-1.414l6.293-6.293V11a1 1 0 01.713-.954l6.185-2.062A1 1 0 0111.3 7.046V1.046z" clipRule="evenodd" />
    </svg>
);

const CogIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
  </svg>
);

const WrenchIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1.25a1.5 1.5 0 00-1.42 1.056l-1.3 3.481a1.5 1.5 0 01-2.82 0l-1.3-3.48a1.5 1.5 0 00-1.42-1.057H3a1 1 0 01-1-1V6a1 1 0 011-1h3a1 1 0 001-1v-.5z" />
        <path d="M10 10.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
    </svg>
);

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-lg shadow-lg text-center transition-transform transform hover:-translate-y-2 duration-300">
    <div className="mb-4 inline-block bg-secondary text-white p-4 rounded-full">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const Services: React.FC = () => {
  const services = [
    {
      icon: <CogIcon className="h-8 w-8" />,
      title: 'Motor Rewinding',
      description: 'Complete rewinding services for AC/DC motors of all sizes. We use high-quality copper and insulation materials.',
    },
    {
      icon: <WrenchIcon className="h-8 w-8" />,
      title: 'Rotor Repair',
      description: 'Expert diagnosis and repair of motor rotors, including re-baring, shaft replacement, and dynamic balancing.',
    },
    {
      icon: <BoltIcon className="h-8 w-8" />,
      title: 'General Electrical Repairs',
      description: 'Comprehensive repair services for various electrical equipment, including panels, transformers, and control systems.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Expert Services</h2>
          <p className="mt-4 text-lg text-gray-600">
            Precision, quality, and reliability in every job we undertake.
          </p>
          <div className="mt-4 w-24 h-1 bg-secondary mx-auto rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
