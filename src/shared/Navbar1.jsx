import React from 'react';
import { FaEnvelope, FaFacebook, FaInstagram, FaMapMarkerAlt, FaTwitter } from 'react-icons/fa';
// import CSS from '../../src/App.css';

const Navbar1 = () => {
  return (
    <nav style={{backgroundColor: 'black', padding: '12px'}}>
      <div className="container mx-auto flex justify-between items-center">
        {/* Left Section: Location and Email */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <FaMapMarkerAlt className="mr-2" />
            <span className="text-sm">Find a Location</span>
          </div>
          <div className="flex items-center">
            <FaEnvelope className="mr-2" />
            <span className="text-sm">info@example.com</span>
          </div>
        </div>

        {/* Right Section: Social Media Icons */}
        <div className="flex items-center space-x-4">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent">
            <FaFacebook />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent">
            <FaTwitter /> 
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent">
            <FaInstagram /> 
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar1;