
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-2xl font-bold mb-2">D.K ELECTRICALS & MOTOR WINDINGS</h3>
        <p className="mb-4">
          Near Dimple Petrol Pump, Galla Mandi Road, Tilakganj, Sagar
        </p>
        <div className="flex justify-center space-x-6 mb-6">
          <a href="tel:8878163592" className="hover:text-secondary transition-colors">8878163592</a>
          <span>|</span>
          <a href="tel:9589400794" className="hover:text-secondary transition-colors">9589400794</a>
        </div>
        <p className="text-sm text-gray-300">
          &copy; {currentYear} D.K Electricals. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
