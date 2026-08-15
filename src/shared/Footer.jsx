import React from "react";
import { FaEnvelope, FaPhone } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[var(--color-text-primary)] h-[400px] text-white pt-20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-14">
        {/* Left Section: School Logo and Description */}
        <div className="flex flex-col items-center md:items-start space-y-4">
          <img
            src="https://img.freepik.com/premium-vector/education-school-logo-design_586739-1335.jpg"
            alt="School Logo"
            className="h-16 w-16"
          />
          <h2 className="text-xl font-bold">Split Valley High School</h2>
          <p className="text-sm">
            Inspiring young minds to achieve their full potential with
            dedication and excellence.
          </p>
        </div>

        {/* Middle Section: Quick Links */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="/about" className="hover:underline">
                About Us
              </a>
            </li>
            <li>
              <a href="/admissions" className="hover:underline">
                Admissions
              </a>
            </li>
            <li>
              <a href="/academics" className="hover:underline">
                Academics
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:underline">
                Contact Us
              </a>
            </li>
            <li>
              <a href="/events" className="hover:underline">
                Events
              </a>
            </li>
          </ul>
        </div>

        {/* Right Section: Contact Information */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <p className="flex items-center space-x-2">
            <FaEnvelope />
            <span>info@greenvalleyhigh.edu</span>
          </p>
          <p className="flex items-center space-x-2 mt-2">
            <FaPhone />
            <span>+1 234 567 890</span>
          </p>
          <p className="mt-4">
            Split Valley High School, Greater Noida, Uttar Pradesh
          </p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-16 border-t border-[var(--color-secondary)] pt-4 text-center text-sm">
        © {new Date().getFullYear()} Split Valley High School. All rights
        reserved.
      </div>
    </footer>
  );
};

export default Footer;
