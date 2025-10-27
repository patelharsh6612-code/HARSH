import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Your Trusted Electrical Experts</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Decades of combined experience in motor and rotor repairs.
          </p>
          <div className="mt-4 w-24 h-1 bg-secondary mx-auto rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-gray-700 space-y-4 text-lg">
            <p>
              At D.K Electricals, we pride ourselves on delivering top-tier motor rewinding and electrical repair services. Our team of skilled technicians is dedicated to restoring your equipment to peak performance with efficiency and precision.
            </p>
            <p>
              We handle a wide variety of motors and electrical systems, ensuring that every job is completed to the highest standards of quality and safety. Our commitment to reliability has made us a trusted partner for industries and individuals alike.
            </p>
            <p>
              We believe in honest work and transparent communication. When you choose us, you're choosing a partner committed to excellence and your complete satisfaction.
            </p>
          </div>
          <div>
            <img 
              src="https://storage.googleapis.com/aistudio-hosting/workspace-assets/5e019a86-455b-439d-b892-7104f981f333/216441551-933e142e-158a-4934-bc2c-7b4733e839e1.jpg"
              alt="Technician working on a motor" 
              className="rounded-lg shadow-2xl object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;