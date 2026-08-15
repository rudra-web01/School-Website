import Banner from "@/shared/Banner";
import Navbar1 from "@/shared/Navbar1";
import Navbar2 from "@/shared/Navbar2";
import React, { useState } from "react";
import { Button } from "./ui/button";
import Statistics from "./Statistics";
import Footer from "@/shared/Footer";

const SchoolLeadership = () => {
  const toppers = [
    {
      name: "Dhruv",
      image:
        "https://images.ctfassets.net/hrltx12pl8hq/28ECAQiPJZ78hxatLTa7Ts/2f695d869736ae3b0de3e56ceaca3958/free-nature-images.jpg?fit=fill&w=1200&h=630",
      score: "Ranchi",
    },
    {
      name: "Viral",
      image: "https://pixlr.com/images/generator/text-to-image.webp",
      score: "Gujarat",
    },
    {
      name: "Prem",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe_OlHEe2L-0VtexCxjIV5tc0dLor3wd57Yg&s",
      score: "Indore",
    },
    {
      name: "Nimit",
      image: "https://th.bing.com/th/id/OIG4.7h3EEAkofdcgjDEjeOyg",
      score: "Noida",
    },
    {
      name: "Naman",
      image:
        "https://huggingface.co/datasets/huggingfacejs/tasks/resolve/main/image-classification/image-classification-input.jpeg",
      score: "Gurgaon",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < toppers.length - 3) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div>
      <Navbar1 />
      <Navbar2 />
      <div>
        <img
          src="https://jpsedu.in/wp-content/uploads/2024/09/principal.jpg"
          alt="School Leadership Logo"
          className="w-full h-[550px] object-cover"
        />
        <Banner />
      </div>
      <div className="">
            <div className="w-full h-full bg-[var(--color-optional)] relative p-8">
              {/* Heading */}
              <div className="flex items-center justify-between">
                <div className="text-center pt-20">
                  <h1 
                  className="flex items-center text-2xl font-bold space-x-2"
                  style={{color: "var(--color-primary)"}}
                  >
                    SCHOOL LEADERSHIP TEAM{" "}
                    <div className="w-16 h-[2px] mt-2 ml-4"
                    style={{backgroundColor: "var(--color-primary)"}}
                    ></div>
                  </h1>
      
                  <h2 
                  className="flex text-5xl text-[var(--color-text-primary)] font-bold mt-4"
                  >
                    Our School Leadership
                  </h2>
                </div>
              </div>
      
              <div className="flex mt-16 mx-auto justify-between">
                {/* Left Button */}
                <Button
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="flex items-center justify-center left-4 transform -translate-y-1/2 bg-[var(--color-primary)]-500 text-[var(--color-primary)] p-4 rounded-full shadow disabled:opacity-50 disabled:cursor-not-allowed z-10"
                >
                  <span>&#8592;</span> {/* Left Arrow */}
                  <span>Prev</span> {/* Text */}
                </Button>
      
                {/* Right Button */}
                <Button
                  onClick={handleNext}
                  disabled={currentIndex === toppers.length - 3}
                  className="flex items-center justify-center right-4 transform -translate-y-1/2 bg-[var(--color-primary)] text-[var(--color-optional)] p-4 rounded-full shadow disabled:opacity-50 disabled:cursor-not-allowed z-10 "
                >
                  <span>Next</span> {/* Text */}
                  <span>&#8594;</span> {/* Right Arrow */}
                </Button>
              </div>
      
              <div className="mt-10 relative">
                {/* Image Section */}
                <div className="w-full h-full overflow-hidden relative mt-10">
                  <div
                    className="flex transition-transform duration-500"
                    style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
                  >
                    {toppers.map((topper, index) => (
                      <div
                        key={index}
                        className="flex-shrink-0 w-1/3 px-4 flex flex-col items-center group" // Added `group` class
                      >
                        {/* Image */}
                        <div className="overflow-hidden rounded-t-lg">
                          {" "}
                          {/* Updated */}
                          <img
                            src={topper.image}
                            alt={topper.name}
                            className="w-full h-[500px] object-cover transform transition-transform duration-500 group-hover:scale-110" // Added hover effect
                          />
                        </div>
                        {/* Info Section */}
                        <div className="bg-[var(--color-optional)] text-center p-4 rounded-b-lg shadow-lg w-full">
                          <h3 className="text-xl font-semibold text-[var(--color-text-primary)]">
                            {topper.name}
                          </h3>
                          <p className="text-[var(--color-text-secondary)]">{topper.score}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
        </div>
        <Statistics />
        <Footer />
    </div>
  );
};

export default SchoolLeadership;
