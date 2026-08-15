import Banner from "@/shared/Banner";
import Navbar1 from "@/shared/Navbar1";
import Navbar2 from "@/shared/Navbar2";
import React from "react";
import { motion } from "framer-motion";
import ImageDescription from "./ImageDescription";
import Statistics from "./Statistics";
import Footer from "@/shared/Footer";

const Vision = () => {
  const imageData = {
    heading: "VISION & MISSION",
    title: "OUR VISION",
    imageSrc: "https://prudenceschools.com/wap/uploads/about-vision-1.jpg",
    description1:
      "Instils aims to pioneer a new paradigm of excellence in school education, awakening the unique individuality of every child. We aspire our children grow up innovating and creating enthusiastically their scholarly pursuits and intellectual awareness, and emerge educated holistically with strong human values and competencies of the newer world order to stride ahead confidently as contributing, secular, true citizens of the nation and the world.",
  };

  return (
    <div>
      <Navbar1 />
      <Navbar2 />
      <div>
        <img
          src="https://prudenceschools.com/wap/uploads/bg-sm-gsm.jpeg"
          alt="Awards Logo"
          className="w-full h-[550px] object-cover"
        />
        <Banner />
        <ImageDescription
          heading={imageData.heading}
          title={imageData.title}
          imageSrc={imageData.imageSrc}
          description1={imageData.description1}
        />
      </div>

      <motion.div
        className="flex flex-col md:flex-row items-center justify-between bg-[var(--color-optional)] p-12 space-y-8 md:space-y-0"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Left Section - Mission Description */}
        <motion.div
          className="md:w-1/2 space-y-6"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-4xl font-extrabold text-[var(--color-primary)]">
            OUR MISSION
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            Instils is a school dedicated to providing an educational
            environment that nurtures each child as a unique, special, and
            powerful individual. We strive to educate our students to reach
            their highest potential through rigorous learning experiences that
            foster inquiry, innovation, and creativity.
          </p>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            Our students grow into compassionate individuals, sensitive to their
            surroundings and the world around them. This journey of integrative
            growth is supported by our dedicated teachers, proactive management,
            and involved parents, all working together with a shared spirit of
            excellence.
          </p>
        </motion.div>

        {/* Right Section - Mission Image */}
        <motion.div
          className="md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <img
            src="https://prudenceschools.com/wap/uploads/about-mission-2.jpg"
            alt="Mission Image"
            className="w-full max-w-lg rounded-2xl shadow-lg"
          />
        </motion.div>
      </motion.div>
      <Statistics />
      <Footer />
    </div>
  );
};

export default Vision;
