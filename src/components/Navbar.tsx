import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white shadow-sm py-4 px-6 md:px-10 flex items-center justify-between">
      <Link to="/" className="flex items-center">
        <span className="text-primary font-bold text-xl">Smart Tourism Jharkhand</span>
      </Link>
      
      <div className="hidden md:flex space-x-8">
        <Link to="/itinerary" className="text-gray-700 hover:text-primary transition-colors">
          Itinerary
        </Link>
        <Link to="/places" className="text-gray-700 hover:text-primary transition-colors">
          Places
        </Link>
        <Link to="/marketplace" className="text-gray-700 hover:text-primary transition-colors">
          Marketplace
        </Link>
      </div>
      
      <div className="md:hidden">
        {/* Mobile menu button */}
        <button className="text-gray-700">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;