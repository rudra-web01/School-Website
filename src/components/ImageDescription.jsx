import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

// Custom hook to detect if the element is in the viewport
const useInView = (options = {}) => {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        threshold: 0.2, // 20% of the element needs to be in view
        ...options,
      }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.disconnect();
    };
  }, [options]);

  return [isInView, ref];
};

const ImageDescription = ({
  heading,
  imageSrc,
  title,
  description1,
  description2,
}) => {
  // Hook for detecting if the image section is in view
  const [isImageInView, imageRef] = useInView();
  // Hook for detecting if the description section is in view
  const [isDescInView, descRef] = useInView();

  return (
    <div className="bg-[var(--color-optional)] p-8">
      {/* Dynamic Heading */}
      <h2
        className="flex pt-20 text-3xl font-bold items-center justify-center"
        style={{ color: "var(--color-primary)" }}
      >
        {heading}
        <div
          className="w-20 h-[2px] ml-4"
          style={{ backgroundColor: "var(--color-primary)" }}
        ></div>
      </h2>

      <div className="flex flex-col lg:flex-row justify-between items-start mt-8 w-full gap-x-4">
        {/* Image Section with animation */}
        <motion.div
          className="w-full lg:w-5/12 h-auto mt-4 ml-6"
          ref={imageRef}
          initial={{ x: -200, opacity: 0 }} // Starts from left with opacity 0
          animate={
            isImageInView ? { x: 0, opacity: 1 } : { x: -200, opacity: 0 }
          } // Triggers when in view
          transition={{ duration: 0.8 }}
        >
          <img
            src={imageSrc}
            alt="Descriptive Alt Text"
            className="w-full h-[550px] rounded-lg shadow-lg object-cover"
          />
        </motion.div>

        {/* Description Section with animation */}
        <motion.div
          className="w-full lg:w-7/12 p-4 flex flex-col justify-center"
          ref={descRef}
          initial={{ x: 200, opacity: 0 }} // Starts from right with opacity 0
          animate={isDescInView ? { x: 0, opacity: 1 } : { x: 200, opacity: 0 }} // Triggers when in view
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-4 text-[var(--color-primary)]">{title}</h2>
          <p
            className="text-base leading-7"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {description1}
          </p>
        </motion.div>
      </div>

      <div className="p-6">
        <p
          className="text-base leading-7"
          style={{ color: "var(--color-text-secondary)" }}
        >
          {description2}
        </p>
      </div>
    </div>
  );
};

export default ImageDescription;
