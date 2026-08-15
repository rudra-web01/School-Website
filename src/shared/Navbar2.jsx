import React, { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react"; // For hamburger and close icons

const Navbar2 = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // Track active dropdown

  const toggleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  return (
    <nav className="bg-[var(--color-optional)] text-[var(--color-primary)] py-6 shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-4">
        {/* Left Section: Logo and School Name */}
        <div className="flex items-center space-x-4">
          <img
            src="https://img.freepik.com/premium-vector/education-school-logo-design_586739-1335.jpg"
            alt="School Logo"
            className="h-10 w-10"
          />
          <span className="text-xl font-bold">Split Valley High School</span>
        </div>

        {/* Hamburger Icon for Small Screens */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-[var(--color-text-primary)] focus:outline-none"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Middle Section: Links */}
        <ul
          className={`${
            isMenuOpen ? "flex flex-col" : "hidden"
          } fixed top-16 left-0 w-auto bg-[var(--color-optional)] text-[var(--color-primary)] text-center text-nowrap md:static md:flex md:flex-row md:space-x-8 md:w-auto md:text-sm font-medium`}
        >
          {[
            { label: "Home", link: "/" },
            {
              label: "About",
              links: [
                { label: "About Chairman", href: "/chairman" },
                { label: "Our School Leadership", href: "/leadership" },
                { label: "Values & Attributes", href: "/values" },
                { label: "Vision & Mission", href: "/vision" },
              ],
            },
            {
              label: "Academics",
              links: [{ label: "Co-Scholastic | Houses", href: "/houses" }],
            },
            {
              label: "Achievements",
              links: [{ label: "Awards & Accolades", href: "/awards" }],
            },
            {
              label: "Showcase",
              links: [
                { label: "SVHS in Media", href: "/media" },
                { label: "Parent Testimonials", href: "/parent-testimonials" },
              ],
            },
            {
              label: "Admissions",
              links: [
                { label: "Admission Criteria", href: "/criteria" },
                { label: "Apply Now", href: "/apply" },
              ],
            },
            {
              label: "Connect",
              links: [
                { label: "Setup Your Own School", href: "/setup-school" },
                { label: "Careers", href: "/careers" },
                { label: "Contact Us", href: "/contact-us" },
              ],
            },
          ].map((item, index) => (
            <li key={index} className="relative">
              {/* If the menu item has links, render a dropdown; otherwise, render a direct link */}
              {item.links ? (
                <button
                  onClick={() => toggleDropdown(item.label)}
                  className="block py-2 md:py-0 flex text-[16px] items-center  whitespace-nowrap"
                  style={{ color: "var(--color-primary)" }}
                >
                  <span>{item.label}</span>
                  <ChevronDown size={18} />
                </button>
              ) : (
                <a
                  href={item.link}
                  className="block py-2 text-[16px] md:py-0 whitespace-nowrap"
                  style={{ color: "var(--color-primary)" }}
                >
                  {item.label}
                </a>
              )}
              {/* Dropdown options */}
              {item.links && activeDropdown === item.label && (
                <ul className="absolute left-0 top-full bg-[var(--color-optional)] shadow-lg rounded-md mt-2 w-auto py-2 z-10">
                  {item.links.map((link, idx) => (
                    <li key={idx}>
                      <a
                        href={link.href}
                        className="block px-4 py-2 text-sm hover:bg-gray-100"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        {/* Right Section: Register Button */}
        <div className="hidden md:block">
          <button
            className="text-[var(--color-optional)] bg-[var(--color-primary)] px-4 py-2 rounded-lg font-semibold hover:bg-[var(--color-text-secondary)]"
          >
            Register
          </button>
        </div>
      </div>

      {/* Mobile Register Button */}
      {isMenuOpen && (
        <div className="md:hidden text-center mt-4">
          <button className="bg-[var(--color-primary)] text-[var(--color-optional)] px-4 py-2 rounded-lg font-semibold hover:bg-[var(--color-text-primary)]">
            Register
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar2;
