import React, { useState } from "react";
import { Button } from "./ui/button";

const Gallery1 = () => {
  const toppers = [
    {
      name: "Instils-TechTok4U",
      image:
        "https://images.ctfassets.net/hrltx12pl8hq/28ECAQiPJZ78hxatLTa7Ts/2f695d869736ae3b0de3e56ceaca3958/free-nature-images.jpg?fit=fill&w=1200&h=630",
      score: "98%",
    },
    {
      name: "Instils-TechTok4U",
      image: "https://th.bing.com/th/id/OIG3.80EN2JPNx7kp5VqoB5kz",
      score: "97%",
    },
    {
      name: "Instils-TechTok4U",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe_OlHEe2L-0VtexCxjIV5tc0dLor3wd57Yg&s",
      score: "96%",
    },
    {
      name: "Instils-TechTok4U",
      image: "https://th.bing.com/th/id/OIG4.7h3EEAkofdcgjDEjeOyg",
      score: "95%",
    },
    {
      name: "Instils-TechTok4U",
      image:
        "https://images.pexels.com/photos/674010/pexels-photo-674010.jpeg?cs=srgb&dl=pexels-anjana-c-169994-674010.jpg&fm=jpg",
      score: "94%",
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
    <div className="">
      <div className="w-full h-full bg-[var(--color-optional)] relative p-8">
        {/* Heading */}
        <div className="flex items-center justify-between pt-28">
          <div className="text-center pt-20">
            <h1
              className="flex items-center text-xl font-bold space-x-2"
              style={{ color: "var(--color-primary)" }}
            >
              OUR RESULT{" "}
              <div className="w-24 h-[2px] bg-[var(--color-primary)] mt-1 ml-4"></div>
            </h1>

            <h2
              className="flex text-5xl font-bold text-[var(--color-text-secondary)] mt-4"
              style={{ color: "var(--color-text-primary)" }}
            >
              Our School Toppers
            </h2>
          </div>
          <div 
          className="mt-10"
          >
            <Button style={{backgroundColor: "var(--color-primary"}}>View Toppers</Button>
          </div>
        </div>

        <div className="mt-16">
          {/* Left Button */}
          <Button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            // className="left-4 button"
            style={{backgroundColor: "var(--color-primary"}}
            className="left-4 transform -translate-y-1/2 text-[var(--color-optional)] p-4 rounded-full shadow disabled:opacity-50 disabled:cursor-not-allowed z-10"
          >
            &#8592; prev
          </Button>

          {/* Right Button */}
          <Button
            onClick={handleNext}
            disabled={currentIndex === toppers.length - 3}
            // className="absolute right-4 button"
            style={{backgroundColor: "var(--color-primary"}}
            className="absolute right-4 transform -translate-y-1/2 text-[var(--color-optional)] p-4 rounded-full shadow disabled:opacity-50 disabled:cursor-not-allowed z-10"
          >
            next &#8594;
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
                  className="flex-shrink-0 w-1/3 px-4 flex flex-col items-center"
                >
                  {/* Image */}
                  <img
                    src={topper.image}
                    alt={topper.name}
                    className="w-full h-[500px] object-cover rounded-t-lg"
                  />
                  {/* Info Section */}
                  <div className="bg-[var(--color-optional)] text-center p-4 rounded-b-lg shadow-lg w-full">
                    <h3 className="text-xl font-semibold text-[var(--color-text-primary)]">
                      {topper.name}
                    </h3>
                    <p className="text-[var(--color-text-secondary)]">{topper.score}</p>
                    <Button className="mt-4 bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] ">
                      Read More
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery1;
