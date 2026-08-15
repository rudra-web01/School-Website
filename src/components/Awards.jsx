import Banner from '@/shared/Banner'
import Navbar1 from '@/shared/Navbar1'
import Navbar2 from '@/shared/Navbar2'
import React from 'react'
import { motion } from 'framer-motion';
import Statistics from './Statistics';
import Footer from '@/shared/Footer';

const awardsData = [
  {
    image: "https://prudenceschools.com/wap/uploads/8.jpeg",
    title: "Best Emerging School of the Year",
    date: "March 2023",
    description: "Prudence School received the Best Emerging School award for its excellence in academics and extracurricular activities."
  },
  {
    image: "https://prudenceschools.com/wap/uploads/3.jpeg",
    title: "Innovative Teaching Award",
    date: "July 2022",
    description: "Awarded for implementing modern and innovative teaching methodologies to enhance student learning."
  },
  {
    image: "https://prudenceschools.com/wap/uploads/10.jpg",
    title: "Excellence in Sports",
    date: "December 2021",
    description: "Recognized for outstanding performance in inter-school sports competitions at the national level."
  },
  {
    image: "https://prudenceschools.com/wap/uploads/4.jpeg",
    title: "ICON OF EXCELLENCE BY TIMES GROUP",
    date: "December 2024",
    description: "Recognized for outstanding performance in inter-school sports competitions at the national level."
  },
];

const Awards = () => {
  return (
    <div>
      <Navbar1 />
      <Navbar2 />
      <div>
        {/* Hero Image */}
        <img
          src="https://prudenceschools.com/wap/uploads/award-ass.jpeg"
          alt="Awards Logo"
          className="w-full h-[550px] object-cover"
        />
        <Banner />
        
        {/* Section Background */}
        <div className='w-full bg-[var(--color-optional)] relative py-16 px-6'>
          {/* Heading */}
          <div className="flex items-center justify-between mb-12">
            <h1 className="flex items-center justify-center text-4xl font-bold space-x-2"
                style={{ color: "var(--color-text-optional2)" }}>
              AWARDS & ACCOLADES
              <div className="w-24 h-[2px] mt-1 ml-4" style={{ backgroundColor: "var(--color-primary)" }}></div>
            </h1>
          </div>

          {/* Awards List */}
          <div className="flex flex-col gap-y-12">
            {awardsData.map((award, index) => (
              <motion.div
                key={index}
                className="flex flex-col lg:flex-row items-center gap-8 bg-[var(--color-text-optional)] p-6 rounded-lg shadow-md"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ amount: 0.3 }}
              >
                {/* Award Image (Left) */}
                <motion.img
                  src={award.image}
                  alt={award.title}
                  className="w-full lg:w-5/12 h-64 object-cover rounded-lg shadow-lg"
                  initial={{ scale: 0.8 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ amount: 0.3 }}
                />

                {/* Award Details (Right) */}
                <div className="w-full lg:w-7/12">
                  <motion.h2 className="text-2xl font-bold text-[var(--color-text-secondary)]"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true, amount: 0.3 }}
                  >
                    {award.title}
                  </motion.h2>
                  
                  <motion.p className="text-sm text-[var(--color-text-secondary)] mt-1"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true, amount: 0.3 }}
                  >
                    {award.date}
                  </motion.p>
                  
                  <motion.p className="text-base text-[var(--color-text-secondary)] mt-4"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true, amount: 0.3 }}
                  >
                    {award.description}
                  </motion.p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <Statistics />
        <Footer />
      </div>
    </div>
  )
}

export default Awards;