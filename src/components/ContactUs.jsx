import Navbar2 from "@/shared/Navbar2";
import React from "react";
import Banner from "../shared/Banner";
import Navbar1 from "@/shared/Navbar1";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Share2,
  Twitter,
} from "lucide-react";
import { FaHome } from "react-icons/fa";
import Footer from "@/shared/Footer";

const ContactUs = () => {
  return (
    <div className="w-full min-w-full">
      <Navbar1 />
      <Navbar2 />
      <div className="w-full">
        <img
          src="https://static.vecteezy.com/system/resources/previews/011/746/756/non_2x/admission-open-now-banner-with-megaphone-speaker-vector.jpg"
          alt="contact us logo"
          className="w-full h-[550px] object-cover"
        />
        <Banner />
      </div>
      <div className="bg-[var(--color-optional)] p-14">
        {/* Heading */}
        <div className="flex items-center justify-between">
          <div className="text-center pt-20">
            <h1
              className="flex items-center text-xl font-bold space-x-2"
              style={{ color: "var(--color-primary)" }}
            >
              CONTACT US{" "}
              <div className="w-24 h-[2px] bg-[var(--color-primary)] ml-4"></div>
            </h1>
            <h2
              className="flex text-5xl font-bold text-[var(--color-text-secondary)] mt-4"
              style={{ color: "var(--color-text-primary)" }}
            >
              General Enquiry Form
            </h2>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
          {/* Left: Enquiry Form */}
          <div className="bg-[var(--color-text-optional)] p-8 rounded-lg shadow-md">
            <form className="space-y-6">
              {/* Name and Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-[var(--color-text-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="mt-1 block w-full p-2 border border-[var(--color-text-secondary)] bg-[var(--color-text-optional)] rounded-md"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-[var(--color-text-secondary)]"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="mt-1 block w-full p-2 border border-[var(--color-text-secondary)] bg-[var(--color-text-optional)] rounded-md"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              {/* Email and Subject */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[var(--color-text-secondary)]"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="mt-1 block w-full p-2 border border-[var(--color-text-secondary)] bg-[var(--color-text-optional)] rounded-md"
                    placeholder="Enter your email address"
                  />
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-[var(--color-text-secondary)]"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="mt-1 block w-full p-2 border border-[var(--color-text-secondary)] bg-[var(--color-text-optional)] rounded-md"
                    placeholder="Enter the subject"
                  />
                </div>
              </div>

              {/* Branch */}
              <div>
                <label
                  htmlFor="branch"
                  className="block text-sm font-medium text-[var(--color-text-secondary)]"
                >
                  Branch
                </label>
                <select
                  id="branch"
                  name="branch"
                  required
                  className="mt-1 block w-full p-2 border border-[var(--color-text-secondary)] bg-[var(--color-text-optional)] rounded-md"
                  placeholder="select branch"
                >
                  <option value="" disabled selected>
                    Select Branch
                  </option>
                  <option value="branch-1">Branch 1</option>
                  <option value="branch-2">Branch 2</option>
                  <option value="branch-3">Branch 3</option>
                  <option value="branch-4">Branch 4</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-[var(--color-text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  required
                  className="mt-1 block w-full p-2 border [var(--color-text-secondary)] bg-[var(--color-text-optional)] rounded-md"
                  placeholder="Enter your message"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-[var(--color-primary)] text-[var(--color-optional)] px-4 py-2 rounded-lg font-semibold hover:bg-[var(--color-text-secondary)]"
              >
                Submit
              </button>
            </form>
          </div>

          {/* Right: School Information */}
          <div className="p-16 bg-[var(--color-text-optional)] rounded-lg shadow-md">
            <div className="flex items-center space-x-4">
              <a href="#" className="text-[var(--color-primary)] mb-5">
                <FaHome size={28} />
              </a>
              <h3
                className="text-2xl font-bold mb-5"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Instils Group of Schools
              </h3>
            </div>
            <div className="space-y-4 text-[var(--color-text-primary)]">
              <div className="flex items-center space-x-4">
                <Phone size={28} className="text-[var(--color-primary)]" />
                <span>+1 (123) 456-7890</span>
              </div>
              <div className="flex items-center space-x-4">
                <Mail size={28} className="text-[var(--color-primary)]" />
                <span>contact@instils-tech.com</span>
              </div>
              <div className="flex items-center space-x-4">
                <MapPin size={28} className="text-[var(--color-primary)]" />
                <span>1234 School Lane, Education City, USA</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <h4 className="text-lg font-semibold mb-2 text-[var(--color-primary)]">
                Follow Us
              </h4>
              <div className="flex space-x-4">
                <a href="#">
                  <Share2 />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-primary)] hover:[var(--color-primary)]"
                >
                  <Facebook size={24} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-primary)] hover:text-[var(--color-primary)]"
                >
                  <Twitter size={24} />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-primary)] hover:text-[var(--color-primary)]"
                >
                  <Instagram size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ContactUs;
