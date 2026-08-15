import Navbar1 from "@/shared/Navbar1";
import React from "react";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react"; // Swiper Components
import { Pagination, Autoplay } from "swiper/modules"; // Swiper Modules
import "swiper/css"; // Swiper Styles
import "swiper/css/pagination"; // Swiper Pagination Styles
import { FaGraduationCap } from "react-icons/fa";
import { motion } from "framer-motion";

const Apply = () => {
  const navigate = useNavigate(); // React Router navigation

  // Image Data
  const imageData = [
    "https://www.oakridge.in/wp-content/uploads/2024/06/First-Day-School-e1718272560628.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCawS5fJS5GL2tTrsUiS896jOEy5IiBBARSQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxpkYm-hrdIG8mJzwfZX8ZCG3hHdorBeLtZg&s",
    "https://www.greatschools.org/gk/wp-content/uploads/2014/03/The-school-visit-what-to-look-for-what-to-ask-1-750x325.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXeOzPrs3EpsLOBWjWvfGmOQgz6ID8_fS1R9EGcxvjaeNboiJsvyAcoIyjbFv0V4r5-MI&usqp=CAU",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe0KT918ClrzhP5FYlet94qU44DXzERvAEyA&s",
  ];

  const facilities = [
    {
      name: "Library",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/SanDiegoCityCollegeLearningResource_-_bookshelf.jpg/1200px-SanDiegoCityCollegeLearningResource_-_bookshelf.jpg",
    },
    {
      name: "Science Lab",
      img: "https://media.istockphoto.com/id/1012405368/photo/scientists-in-laboratory-working-on-research.jpg?s=612x612&w=0&k=20&c=qGuh-kPQ2EBLU1dHZ2aMv5CDAt4pv6uTr-oRdOZO2Ck=",
    },
    {
      name: "Sports Complex",
      img: "https://thane.universalhigh.edu.in/wp-content/uploads/2024/01/Sports-activities-924x471-header-banner.jpg",
    },
    {
      name: "Computer Lab",
      img: "https://5.imimg.com/data5/DJ/PV/GLADMIN-64970456/computer-lab-class.png",
    },
    {
      name: "Auditorium",
      img: "https://images.unsplash.com/photo-1596522354195-e84ae3c98731?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXVkaXRvcml1bXxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      name: "Cafeteria",
      img: "https://mannionmiddleschool.com/wp-content/uploads/2017/06/cafeteriaPageHeader.jpg",
    },
    {
      name: "Music & Dance Room",
      img: "https://thetrivenischool.in/wp-content/uploads/2024/04/music-room-1024x366.jpg",
    },
    {
      name: "Medical Room",
      img: "https://bbps.bluebells.org/wp-content/gallery/medical/Medical1.JPG",
    },
  ];

  return (
    <>
      <nav className="bg-[var(--color-optional)] shadow-md">
        <Navbar1 />
        <div className="w-full container mx-auto flex items-center justify-between p-6">
          {/* Left Section: Logo and School Name */}
          <div className="flex items-center space-x-4">
            <img
              src="https://img.freepik.com/premium-vector/education-school-logo-design_586739-1335.jpg"
              alt="School Logo"
              className="h-10 w-10"
            />
            <span className="text-xl font-bold text-[var(--color-text-primary)]">
              Split Valley High School
            </span>
          </div>

          {/* Right Section: Links */}
          <div className="flex space-x-6">
            {[
              { text: "NEW ENQUIRY", path: "/new-enquiry" },
              { text: "ALREADY ENQUIRED", path: "/already-registered" },
              { text: "ALREADY REGISTERED", path: "/already-registered" },
            ].map((link, index) => (
              <button
                key={index}
                className="text-[var(--color-primary)] font-semibold hover:text-[var(--color-secondary)] transition duration-300"
                onClick={() => navigate(link.path)} // Navigate on click
              >
                {link.text}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Image Slideshow Section */}
      <div className="w-full h-[600px]">
        <Swiper
          modules={[Pagination, Autoplay]} // Enable Pagination & Auto Slide
          pagination={{ clickable: true }} // Show Dots for Navigation
          autoplay={{ delay: 4000 }} // Auto-slide every 4 seconds
          loop={true} // Infinite Loop
          className="w-full h-full"
        >
          {imageData.map((image, index) => (
            <SwiperSlide key={index}>
              <img
                src={image}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="flex flex-col items-center text-center py-12 px-6 bg-[var(--color-optional)]">
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)] mb-4">
          WELCOME TO SPLIT  VALLEY HIGH SCHOOL
        </h1>

        {/* Separator with Icon */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-24 h-[3px] bg-[var(--color-primary)]"></div>
          <FaGraduationCap size={32} className="text-[var(--color-primary)]" />
          <div className="w-24 h-[3px] bg-[var(--color-primary)]"></div>
        </div>

        {/* Description */}
        <p className="text-lg text-[var(--color-text-secondary)] max-w-4xl">
        Split Valley High School is a premier educational institution dedicated to shaping
          young minds for a brighter future. Our holistic approach ensures that
          students excel academically while developing essential life skills.
          With a strong emphasis on innovation and creativity, we nurture
          tomorrow's leaders today.
          <br />
          <br />
          At Split Valley High School, we believe in providing **a well-rounded education** that
          fosters curiosity and critical thinking. Our dedicated faculty members
          bring expertise and passion to the classroom, creating an **engaging
          and supportive learning environment**. We offer a **diverse
          curriculum**, blending traditional subjects with **modern technology
          and practical learning** experiences.
          <br />
          <br />
          Our state-of-the-art infrastructure includes **smart classrooms,
          well-equipped science labs, a vast library, and modern sports
          facilities**. We encourage students to participate in
          **extracurricular activities**, helping them develop leadership
          skills, teamwork, and confidence. Split Valley High School is not just a school; it's a
          **community where dreams are nurtured, and potential is unlocked**.
          <br />
          <br />
          Join us at Split Valley High School and embark on an **inspiring educational journey**
          where **excellence meets innovation**.
        </p>

        {/* Button Section */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          {[
            { text: "NEW ENQUIRY", path: "/new-enquiry" },
            { text: "ALREADY ENQUIRED", path: "/already-enquired" },
            { text: "ALREADY REGISTERED", path: "/already-registered" },
          ].map((link, index) => (
            <button
              key={index}
              className="px-6 py-3 text-[var(--color-optional)] font-semibold bg-[var(--color-primary)] rounded-full shadow-md 
                     hover:bg-[var(--color-secondary)] transition duration-300 transform hover:scale-105"
              onClick={() => navigate(link.path)} // Navigate on click
            >
              {link.text}
            </button>
          ))}
        </div>
      </div>

      {/* Boards Section */}
      <div className="flex flex-col items-center text-center py-12 px-6 bg-[var(--color-text-optional)]">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)] mb-4">
          CBSE BOARD CLASS XII RESULTS 2023-2024
        </h1>
        {/* Separator with Icon */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-24 h-[2px] bg-[var(--color-primary)]"></div>
          <FaGraduationCap size={32} className="text-[var(--color-primary)]" />
          <div className="w-24 h-[2px] bg-[var(--color-primary)]"></div>
        </div>
        {/* Card Sections */}
        <div className="flex flex-wrap justify-center gap-6">
          {/* Card 1 */}
          <div className="bg-[var(--color-optional)] shadow-lg rounded-lg p-6 w-72 text-center transform transition duration-300 hover:scale-105">
            <h2 className="text-xl font-semibold text-[var(--color-text-secondary)]">
              Top Achiever
            </h2>
            <p className="text-[var(--color-text-secondary)] text-lg">
              Congratulations to our highest scorer with an outstanding 98.2%!
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[var(--color-optional)] shadow-lg rounded-lg p-6 w-72 text-center transform transition duration-300 hover:scale-105">
            <h2 className="text-xl font-semibold text-[var(--color-text-secondary)]">
              Excellence in Academics
            </h2>
            <p className="text-[var(--color-text-secondary)] text-lg">
              Our students continue to excel with a remarkable pass percentage
              of 97.6%.
            </p>
          </div>
        </div>
      </div>

      {/* Boards Section */}
      <div className="flex flex-col items-center text-center py-12 px-6 bg-[var(--color-optional)]">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)] mb-4">
          CBSE BOARD CLASS X RESULTS 2023-2024
        </h1>
        {/* Separator with Icon */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-24 h-[2px] bg-[var(--color-primary)]"></div>
          <FaGraduationCap size={32} className="text-[var(--color-primary)]" />
          <div className="w-24 h-[2px] bg-[var(--color-primary)]"></div>
        </div>
        {/* Card Sections */}
        <div className="flex flex-wrap justify-center gap-6">
          {/* Card 1 */}
          <div className="bg-[var(--color-optional)] shadow-lg rounded-lg p-6 w-72 text-center transform transition duration-300 hover:scale-105">
            <h2 className="text-xl font-semibold text-[var(--color-text-secondary)]">
              Top Achiever
            </h2>
            <p className="text-[var(--color-text-secondary)] text-lg">
              Congratulations to our highest scorer with an outstanding 98.2%!
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[var(--color-optional)] shadow-lg rounded-lg p-6 w-72 text-center transform transition duration-300 hover:scale-105">
            <h2 className="text-xl font-semibold text-[var(--color-text-secondary)]">
              Excellence in Academics
            </h2>
            <p className="text-[var(--color-text-secondary)] text-lg">
              Our students continue to excel with a remarkable pass percentage
              of 97.6%.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[var(--color-optional)] shadow-lg rounded-lg p-6 w-72 text-center transform transition duration-300 hover:scale-105">
            <h2 className="text-xl font-semibold text-[var(--color-text-secondary)]">
              Subject Toppers
            </h2>
            <p className="text-[var(--color-text-secondary)] text-lg">
              Our students achieved **100% scores** in Mathematics, Science, and
              Computer Science!
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center text-center py-12 px-6 bg-[var(--color-text-optional)]">
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)] mb-4">
          SCHOOL FACILITIES
        </h1>

        {/* Separator with Icon */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-24 h-[2px] bg-[var(--color-primary)]"></div>
          <FaGraduationCap size={32} className="text-[var(--color-primary)]" />
          <div className="w-24 h-[2px] bg-[var(--color-primary)]"></div>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {facilities.map((facility, index) => (
            <motion.div
              key={index}
              className="bg-[var(--color-optional)] shadow-lg rounded-lg overflow-hidden w-64 cursor-pointer"
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 10px 20px rgba(0,0,0,0.2)",
              }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={facility.img}
                alt={facility.name}
                className="w-full h-40 object-cover"
              />
              <h2 className="text-lg font-semibold text-gray-800 py-3">
                {facility.name}
              </h2>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer Section */}
      <div className="bg-[var(--color-primary)] text-[var(--color-optional)] py-4">
        <div className="w-full container mx-auto text-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Split Valley High School. All rights
            reserved.
          </p>
        </div>
      </div>
    </>
  );
};

export default Apply;
