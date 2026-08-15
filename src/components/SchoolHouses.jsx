import React from "react";

const SchoolHouses = () => {
  const toppers = [
    {
      name: "Subhash",
      image:
        "https://images.ctfassets.net/hrltx12pl8hq/28ECAQiPJZ78hxatLTa7Ts/2f695d869736ae3b0de3e56ceaca3958/free-nature-images.jpg?fit=fill&w=1200&h=630",
      desc: "The spirit of freedom and courage."
    },
    {
      name: "Tagore",
      image: "https://pixlr.com/images/generator/text-to-image.webp",
      desc: "Promoting creativity and intellect."
    },
    {
      name: "Aurobindo",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe_OlHEe2L-0VtexCxjIV5tc0dLor3wd57Yg&s",
      desc: "Inspiration for spiritual growth."
    },
    {
      name: "Raman",
      image: "https://th.bing.com/th/id/OIG4.7h3EEAkofdcgjDEjeOyg",
      desc: "Encouraging scientific temperament."
    }
  ];

  return (
    <div className="w-full h-full bg-[var(--color-optional)] p-8">
      {/* Heading */}
      <div className="flex items-center justify-between pt-28">
                <div className="text-center pt-20">
                  <h1 
                  className="flex items-center text-xl font-bold text-[var(--color-primary)] space-x-2"
                  style={{color: "var(--color-text-secondary)"}}
                  >
                    SCHOLAR HOUSES{" "}
                    <div 
                    className="w-24 h-[2px] bg-[var(--color-primary)] mt-1 ml-4"
                    style={{color: "var(--color-text-secondary)"}}
                    ></div>
                  </h1>
      
                  <h2 
                  className="flex text-5xl font-bold text-[var(--color-text-secondary)] mt-4"
                  style={{color: "var(--color-text-primary)"}}
                  >
                    Our Scholar House System
                  </h2>
                </div>
              </div>

      {/* Cards Section */}
      <div className="grid grid-cols-4 gap-6 mt-20">
        {toppers.map((topper, index) => (
          <div
            key={index}
            className="flex-shrink-0 bg-[var(--color-optional)] shadow-lg rounded-lg overflow-hidden"
          >
            {/* Image Container */}
            <div className="group relative overflow-hidden">
              <img
                src={topper.image}
                alt={topper.name}
                className="w-full h-[400px] object-cover transform transition-transform duration-500 group-hover:scale-125"
              />
            </div>
            {/* Info Section */}
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold text-[var(--color-text-primary)]">{topper.name}</h3>
              <p className="text-[var(--color-text-secondary)] mt-2">{topper.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SchoolHouses;