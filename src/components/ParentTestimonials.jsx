import Banner from "@/shared/Banner";
import Navbar1 from "@/shared/Navbar1";
import Navbar2 from "@/shared/Navbar2";
import React from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import Footer from "@/shared/Footer";

// Testimonial Data
const testimonials = [
  {
    image: "https://prudenceschools.com/wap/uploads/parent1.jpg",
    name: "Rajesh Sharma",
    info: "Father of Aarav, Grade 8",
    rating: 5,
    review:
      "Prudence School has exceeded my expectations in academics and extracurriculars. My child is growing in a well-rounded manner, and the teachers are fantastic!",
  },
  {
    image: "https://prudenceschools.com/wap/uploads/parent2.jpg",
    name: "Neha Kapoor",
    info: "Mother of Meera, Grade 5",
    rating: 4.5,
    review:
      "The school's innovative teaching approach has truly helped my daughter. The faculty is caring and focuses on overall development.",
  },
  {
    image: "https://prudenceschools.com/wap/uploads/parent3.jpg",
    name: "Amit Verma",
    info: "Father of Rohan, Grade 10",
    rating: 5,
    review:
      "Fantastic faculty and great school culture. My son has improved a lot in academics and sports. Highly recommend this institution!",
  },
];

const ParentTestimonials = () => {
  return (
    <div>
      <Navbar1 />
      <Navbar2 />
      <div>
        {/* Background Image */}
        <img
          src="https://prudenceschools.com/wap/uploads/testimonials-bg.jpeg"
          alt="Awards Logo"
          className="w-full h-[550px] object-cover"
        />

        {/* Banner for testimonials */}
        <div
          className="flex flex-col items-center justify-center w-full h-[250px]"
          style={{ backgroundColor: "var(--color-primary)" }}
        >
          <h1 className="font-bold text-[var(--color-optional)] text-3xl">TESTIMONIALS</h1>
          <div
            className="w-24 h-1 mt-2"
            style={{ backgroundColor: "var(--color-optional)" }}
          ></div>
          <h3 className="text-3xl font-bold text-[var(--color-optional)] mt-5">
            Reviews of our schools
          </h3>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-[var(--color-text-optional)] py-16 px-6">
        <div className="flex flex-col gap-y-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-[var(--color-optional)] p-8 rounded-lg shadow-lg flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              {/* Profile Image */}
              <motion.img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-32 h-32 object-cover rounded-full shadow-md mb-4"
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              />

              {/* Name */}
              <motion.h2
                className="text-xl font-bold text-[var(--color-text-secondary)]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                {testimonial.name}
              </motion.h2>

              {/* Info */}
              <motion.p
                className="text-sm text-[var(--color-text-secondary)] mb-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                {testimonial.info}
              </motion.p>

              {/* Ratings */}
              <motion.div
                className="flex justify-center items-center text-[var(--color-text-optional)] mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                {Array.from({ length: Math.floor(testimonial.rating) }).map(
                  (_, i) => (
                    <FaStar key={i} />
                  )
                )}
                {testimonial.rating % 1 !== 0 && <FaStar className="opacity-50" />}
              </motion.div>

              {/* Review */}
              <motion.p
                className="text-base text-[var(--color-text-secondary)]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                {testimonial.review}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ParentTestimonials;