import Navbar2 from "@/shared/Navbar2";
import React from "react";
import HeroSection from "./HeroSection";
import { motion } from "framer-motion";
import {
  Home,
  Building2,
  Layers,
  Users,
  BookCheck,
  ShieldCheck,
  UserPlus,
  Lightbulb,
  BookOpen,
  Music,
  NotebookText,
  Package,
  Phone,
  Mail,
  MapPin,
  Share2,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react";
import { FaHome } from "react-icons/fa";
import Footer from "@/shared/Footer";

const SetupSchool = () => {
  const cardData = [
    {
      id: 1,
      icon: <Home size={40} />,
      title: "Land Requirement",
      description:
        "Guidelines for selecting the right location and land for your school.",
    },
    {
      id: 2,
      icon: <Building2 size={40} />,
      title: "Building & Layout",
      description:
        "Optimized school infrastructure planning for maximum efficiency.",
    },
    {
      id: 3,
      icon: <Layers size={40} />,
      title: "Infrastructure & School Setup",
      description:
        "Complete assistance in setting up a modern and well-equipped school.",
    },
    {
      id: 4,
      icon: <Users size={40} />,
      title: "Marketing & Student Enrollment",
      description:
        "Strategies to attract students and establish a strong presence.",
    },
    {
      id: 5,
      icon: <BookCheck size={40} />,
      title: "Guidance for Recognition",
      description:
        "Helping you meet educational board standards for official recognition.",
    },
    {
      id: 6,
      icon: <ShieldCheck size={40} />,
      title: "CBSE Affiliation",
      description: "Step-by-step support for obtaining CBSE accreditation.",
    },
    {
      id: 7,
      icon: <UserPlus size={40} />,
      title: "Staff Recruitment",
      description:
        "Recruiting qualified teachers and staff for academic excellence.",
    },
    {
      id: 8,
      icon: <Lightbulb size={40} />,
      title: "Research & Training",
      description:
        "Continuous learning programs to enhance teaching effectiveness.",
    },
    {
      id: 9,
      icon: <BookOpen size={40} />,
      title: "Instil Curriculum",
      description: "Structured and research-based curriculum development.",
    },
    {
      id: 10,
      icon: <Music size={40} />,
      title: "Co-Curricular Activities",
      description:
        "Enhancing student development through extra-curricular programs.",
    },
    {
      id: 11,
      icon: <NotebookText size={40} />,
      title: "Instil Handbook",
      description: "Comprehensive guidebook for smooth school operations.",
    },
    {
      id: 12,
      icon: <Package size={40} />,
      title: "Resources & Delivery",
      description: "Ensuring availability of learning materials and resources.",
    },
  ];

  return (
    <div>
    <div className="bg-[var(--color-text-optional)]">
      {/* Top Bar */}
      <div className="w-full h-6 bg-[var(--color-secondary)]"></div>

      {/* Navbar */}
      <Navbar2 />

      {/* Hero Section */}
      <HeroSection />

      {/* Section Header */}
      <div className="flex flex-col text-center">
        <div className="flex justify-center items-center">
          <div className="w-24 h-[2px] bg-[var(--color-primary)]"></div>
          <h3 className="ml-4 text-xl font-semibold text-[var(--color-primary)]">
            JOIN HANDS WITH US
          </h3>
        </div>
        <h1 className="mt-2 text-5xl font-bold text-[var(--color-primary)]">
          Educate, Innovate, Create
        </h1>
      </div>

      {/* 12 Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-16 py-12">
        {cardData.map((card) => (
          <div
            key={card.id}
            className="bg-white shadow-lg rounded-lg p-6 text-center hover:shadow-2xl transition"
          >
            <div className="text-red-600 flex justify-center">{card.icon}</div>
            <h2
              className="text-2xl font-bold mt-4"
              style={{ color: "var(--color-primary)" }}
            >
              {card.id}. {card.title}
            </h2>
            <p className="mt-2 text-gray-600">{card.description}</p>
          </div>
        ))}
      </div>
      {/* Stats Section */}
      <div className="flex p-20 gap-5">
        {[
          { number: "100+", label: "Schools Established" },
          { number: "5000+", label: "Students Enrolled" },
          { number: "500+", label: "Trained Staff" },
          { number: "50+", label: "Cities Covered" },
        ].map((stat, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center w-[300px] h-[250px] bg-[var(--color-secondary)] rounded-lg shadow-lg"
          >
            <div className="flex flex-col w-[250px] h-[200px] items-center justify-center bg-[var(--color-primary)] rounded-md shadow-md">
              <h2 className="text-4xl font-bold text-white">{stat.number}</h2>
              <p className="mt-2 text-lg text-white text-center">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mt-16">
        <div className="flex items-center">
          <div className="w-24 h-[2px] bg-[var(--color-primary)]"></div>
          <h3 className="ml-4 text-xl font-semibold text-[var(--color-primary)]">
            OUR CORE TEAM
          </h3>
        </div>
        <h1 className="mt-4 text-5xl font-bold text-[var(--color-primary)]">
          Our Strength
        </h1>
      </div>

      {/* Team Section */}
      <div className="flex flex-col items-center justify-center mt-12 w-full">
        {/* Chairman Card */}
        <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center w-[400px] mb-8">
          <motion.img
            src="https://prudenceschools.com/campaign/cbse-schools-franchise/assets/img/team/gs-matharoo.jpg"
            alt="Kumar Shanu"
            className="w-40 h-40 rounded-full object-cover border-4 border-[var(--color-primary)]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            whileHover={{ scale: 1.1 }}
          />
          <h1 className="mt-4 text-2xl font-bold text-[var(--color-primary)]">
            Nimisha Kaur
          </h1>
          <p className="mt-2 text-gray-600 text-lg">
            Chairman, Split Valley High School 
          </p>
        </div>

        {/* Column for the Other Two Cards */}
        <div className="flex items-stretch justify-center gap-12 mt-6 w-full">
          {[
            {
              name: "Dr. Ananya Verma",
              title: "Head, Academic Research & Trainings",
              image:
                "https://prudenceschools.com/campaign/cbse-schools-franchise/assets/img/team/smriti-nanda.jpg",
            },
            {
              name: "Prof. Rajeev Sharma",
              title: "Director, Academics",
              image:
                "https://prudenceschools.com/campaign/cbse-schools-franchise/assets/img/team/neena-newar.jpg",
            },
          ].map((member, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center w-[400px]"
            >
              {/* Image with Framer Motion */}
              <motion.img
                src={member.image}
                alt={member.name}
                className="w-40 h-40 rounded-full object-cover border-4 border-[var(--color-primary)]"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                whileHover={{ scale: 1.1 }}
              />
              {/* Name & Title */}
              <h1 className="mt-7 text-2xl font-bold text-[var(--color-primary)]">
                {member.name}
              </h1>
              <p className="mt-2 text-gray-600 text-lg text-center whitespace-normal">
                {member.title}
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* Supporting Team Section */}
      <div className="mt-24 flex flex-col items-center w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="flex items-center">
            <div className="w-24 h-[2px] bg-[var(--color-primary)]"></div>
            <h3 className="ml-4 text-xl font-semibold text-[var(--color-primary)]">
              OUR SUPPORTING TEAM
            </h3>
          </div>
          <h1 className="mt-4 text-5xl font-bold text-[var(--color-primary)]">
            Meet Our Experts
          </h1>
        </div>

        {/* Team Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-4 px-12">
          {[
            "Curriculum Developer",
            "Operations Manager",
            "Educational Consultant",
            "Tech Integration Lead",
            "Student Counselor",
            "Training Specialist",
          ].map((title, index) => (
            <motion.div
              key={index}
              className="bg-[var(--color-optional)] shadow-lg rounded-lg p-8 flex items-center justify-center text-center transition-all duration-300 hover:bg-[var(--color-primary)]"
            >
              <h2 className="text-2xl font-bold text-[var(--color-text-primary)] hover:text-[var(--color-optional)]">{title}</h2>
            </motion.div>
          ))}
        </div>
      </div>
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
              <div className="w-24 h-[2px] bg-[var(--color-primary)] mt-1 ml-4"></div>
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
                  className="mt-1 block w-full p-2 border border-[var(--color-text-secondary)] bg-[var(--color-text-optional)] rounded-md"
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
                Split Valley Group of Schools
              </h3>
            </div>
            <div className="space-y-4 text-gray-700">
              <div className="flex items-center space-x-4">
                <Phone size={24} className="text-[var(--color-primary)]" />
                <span>+1 (123) 456-7890</span>
              </div>
              <div className="flex items-center space-x-4">
                <Mail size={24} className="text-[var(--color-primary)]" />
                <span>contact@split-valley.com</span>
              </div>
              <div className="flex items-center space-x-4">
                <MapPin size={24} className="text-[var(--color-primary)]" />
                <span>1234 School Lane, Education City, USA</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <h4 className="text-lg font-semibold mb-2">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#">
                  <Share2 />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-text-optional2)] hover:text-[var(--color-secondary)]"
                >
                  <Facebook size={24} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-text-optional2)] hover:text-[var(--color-secondary)]"
                >
                  <Twitter size={24} />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-text-optional2)] hover:text-[var(--color-secondary)]"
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

export default SetupSchool;
