import Banner from "@/shared/Banner";
import Footer from "@/shared/Footer";
import Navbar1 from "@/shared/Navbar1";
import Navbar2 from "@/shared/Navbar2";
import React from "react";
import { motion } from "framer-motion";
import Statistics from "./Statistics";

const mediaData = [
  {
    image: "https://prudenceschools.com/wap/uploads/media-prudence-sch-2.jpg",
    date: "January 12, 2024",
    title: "Prudence School featured in leading newspaper",
  },
  {
    image: "https://prudenceschools.com/wap/uploads/media-prudence-sch-3.jpg",
    date: "February 5, 2024",
    title: "Recognition for excellence in digital education",
  },
  {
    image: "https://prudenceschools.com/wap/uploads/media-prudence-sch-4.jpg",
    date: "March 20, 2024",
    title: "Award-winning performance in national education awards",
  },
];

const Media = () => {
  return (
    <div>
      <Navbar1 />
      <Navbar2 />
      <div>
        {/* Hero Image */}
        <img
          src="https://prudenceschools.com/wap/uploads/WhatsApp%20Image%202024-11-20%20at%203.33.40%20PM.jpeg"
          alt="Awards Logo"
          className="w-full h-[550px] object-cover"
        />
        <Banner />

        {/* Content Section */}
        <div className="w-full bg-[var(--color-optional)] relative p-8">
          {/* Heading */}
          <div className="flex items-center justify-between">
            <div className="text-center pt-20">
              <h1
                className="flex items-center text-2xl font-bold space-x-2"
                style={{ color: "var(--color-primary)" }}
              >
                DIGITAL MEDIA{" "}
                <div
                  className="w-24 h-[2px] mt-1 ml-4"
                  style={{ backgroundColor: "var(--color-primary)" }}
                ></div>
              </h1>

              <h2
                className="flex text-5xl font-bold text-[var(--color-text-primary)] mt-4"
              >
                Instils in Print Media
              </h2>
            </div>
          </div>

          {/* Media Pages Section */}
          <div className="mt-12 space-y-12">
            {mediaData.map((media, index) => (
              <motion.div
                key={index}
                className="bg-[var(--color-text-optional)] p-6 rounded-lg shadow-lg"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once:true, amount: 0.3 }}
              >
                {/* Upper Section: Image with Date */}
                <div className="relative w-full">
                  <img
                    src={media.image}
                    alt="Media Coverage"
                    className="w-full h-auto object-cover rounded-lg shadow-md"
                  />
                  <div className="absolute top-4 right-4 bg-[var(--color-text-primary)] text-[var(--color-ooptional)] px-4 py-2 text-sm font-semibold rounded-lg">
                    {media.date}
                  </div>
                </div>

                {/* Lower Section: Date & Title */}
                <div className="flex flex-col mt-6 border-t pt-4">
                  <span className="text-sm font-semibold text-[var(--color-text-secondary)]">
                    {media.date}
                  </span>
                  <h3 className="text-2xl font-bold mt-2"
                  style={{color: "var(--color-text-primary)"}}
                  >
                    {media.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Statistics />
      <Footer />
    </div>
  );
};

export default Media;