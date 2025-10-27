import React from 'react';

const LocationIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 21l-4.95-6.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
    </svg>
);

const PhoneIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
    </svg>
);

const BoltIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5.293l6.293-6.293a1 1 0 111.414 1.414L13.414 8.707H18a1 1 0 01.954 1.287l-2.062 6.185A1 1 0 0116 17H9.293l-6.293 6.293a1 1 0 01-1.414-1.414l6.293-6.293V11a1 1 0 01.713-.954l6.185-2.062A1 1 0 0111.3 7.046V1.046z" clipRule="evenodd" />
    </svg>
);

const WrenchIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M11.586 2.03a2 2 0 012.828 0L18.95 6.57a2 2 0 010 2.828l-1.414 1.414a2 2 0 01-2.828 0L10.12 6.223a2 2 0 010-2.828l1.466-1.365zM3.43 14.571a2 2 0 010-2.828l1.414-1.414a2 2 0 012.828 0l4.586 4.586a2 2 0 010 2.828l-1.414 1.414a2 2 0 01-2.828 0L3.43 14.57z" clipRule="evenodd" />
    </svg>
);


const Contact: React.FC = () => {
    const address = "Near Dimple Petrol Pump, Galla Mandi Road, Tilakganj, Sagar";
    const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Get In Touch</h2>
          <p className="mt-4 text-lg text-gray-600">
            Ready to get started? Contact us today for a free consultation.
          </p>
          <div className="mt-4 w-24 h-1 bg-secondary mx-auto rounded"></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="bg-white p-8 rounded-lg shadow-2xl border-t-8 border-primary">
            <div className="relative mb-6">
                <div className="absolute -left-2 top-0 h-10 w-10 text-orange-400 transform -rotate-12">
                    <BoltIcon />
                </div>
                 <div className="absolute -right-2 top-0 h-10 w-10 text-gray-400 transform rotate-12">
                    <WrenchIcon />
                </div>
                <h3 className="text-2xl font-black text-gray-800">D K ELECTRICALS</h3>
                <h4 className="text-2xl font-bold text-gray-800">& MOTOR WINDINGS</h4>
                <p className="text-sm text-gray-500 mt-2">GSTIN: 23IMKPP8563H1ZF</p>
            </div>
            <p className="mb-6 font-medium text-gray-700">Expert in All Types of Motor Rewinding & Electrical Repairs</p>
            <hr className="my-6 border-gray-300"/>
            <div className="space-y-4 text-gray-800">
              <a href={gmapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start group">
                <LocationIcon className="h-6 w-6 text-secondary mt-1 mr-4 flex-shrink-0" />
                <span className="group-hover:text-primary transition-colors">{address}</span>
              </a>
              <a href="tel:8878163592" className="flex items-center group">
                <PhoneIcon className="h-6 w-6 text-secondary mr-4 flex-shrink-0" />
                <span className="group-hover:text-primary transition-colors">8878163592</span>
              </a>
              <a href="tel:9589400794" className="flex items-center group">
                <PhoneIcon className="h-6 w-6 text-secondary mr-4 flex-shrink-0" />
                <span className="group-hover:text-primary transition-colors">9589400794</span>
              </a>
            </div>
             <hr className="my-6 border-gray-300"/>
             <p className="text-center text-xl font-semibold text-primary">Quality &bull; Trust &bull; Reliability</p>
          </div>
          <div className="flex justify-center items-center">
             <img src="https://storage.googleapis.com/aistudio-hosting/workspace-assets/5e019a86-455b-439d-b892-7104f981f333/216441551-c0062c38-8959-42b7-84a1-b842cd895781.jpg" alt="Newly wound motor stator" className="rounded-lg shadow-2xl object-cover"/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;