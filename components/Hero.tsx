import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      id="home" 
      className="relative bg-cover bg-center text-white" 
      style={{ 
        backgroundImage: "url('https://storage.googleapis.com/aistudio-hosting/workspace-assets/5e019a86-455b-439d-b892-7104f981f333/216441551-b8830113-d343-40f4-8a43-0c3d9dfc29c5.jpg')",
        height: 'calc(100vh - 80px)' // Full viewport height minus header
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-wider mb-4">
          D.K Electricals & Motor Windings
        </h1>
        <p className="text-xl md:text-2xl font-light mb-8 max-w-3xl">
          Expert in All Types of Motor Rewinding & Electrical Repairs
        </p>
        <div className="text-2xl md:text-3xl font-semibold flex items-center space-x-4 md:space-x-8 mb-10">
          <span>Quality</span>
          <span className="text-secondary text-4xl">&bull;</span>
          <span>Trust</span>
          <span className="text-secondary text-4xl">&bull;</span>
          <span>Reliability</span>
        </div>
        <a 
          href="#contact" 
          className="bg-secondary hover:bg-orange-700 text-white font-bold py-4 px-10 rounded-full text-lg uppercase tracking-wider transition-transform transform hover:scale-105 duration-300 shadow-lg"
        >
          Get a Quote
        </a>
      </div>
    </section>
  );
};

export default Hero;