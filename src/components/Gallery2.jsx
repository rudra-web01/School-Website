import React from "react";
import { Button } from "./ui/button";

const Gallery2 = () => {
  const toppers = [
    {
      name: "Instils-TechTok4U",
      image:
        "https://images.ctfassets.net/hrltx12pl8hq/28ECAQiPJZ78hxatLTa7Ts/2f695d869736ae3b0de3e56ceaca3958/free-nature-images.jpg?fit=fill&w=1200&h=630",
      score: "98%",
    },
    {
      name: "Instils-TechTok4U",
      image: "https://pixlr.com/images/generator/text-to-image.webp",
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
        "https://huggingface.co/datasets/huggingfacejs/tasks/resolve/main/image-classification/image-classification-input.jpeg",
      score: "94%",
    },
    {
      name: "Instils-TechTok4U",
      image:
        "https://huggingface.co/datasets/huggingfacejs/tasks/resolve/main/image-classification/image-classification-input.jpeg",
      score: "94%",
    },
  ];

  const splitIntoChunks = (array, chunkSize) => {
    const chunks = [];
    for (let i = 0; i < array.length; i += chunkSize) {
      chunks.push(array.slice(i, i + chunkSize));
    }
    return chunks;
  };

  const rows = splitIntoChunks(toppers, 3); // Split the toppers array into chunks of 3

  return (
    <div className="w-full h-full bg-[var(--color-optional)] p-8">
      {/* Heading */}
      <div className="flex items-center justify-between pt-28">
        <div className="text-center pt-20">
          <h1 
          className="flex items-center text-xl font-bold space-x-2"
          style={{color: "var(--color-primary)"}}
          >
          BEST SCHOOLS IN DELHI/NCR <div className="w-24 h-[2px] bg-[var(--color-primary)] mt-1 ml-4"></div>
          </h1>

          <h2 
          className="flex text-5xl font-bold text-[var(--color-text-secondary)] mt-4"
          style={{color: "var(--color-text-primary)"}}
          >
            Our Schools
          </h2>
        </div>
        <div className="mt-10">
          <Button className="rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-secondary)]">View All Events</Button>
        </div>
      </div>

      <div className="mt-10">
        {/* Render rows */}
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center mb-10">
            {row.map((topper, index) => (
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
                <div className="pt-5 bg-[var(--color-optional)] text-center p-4 rounded-b-lg shadow-lg w-full">
                  <h3 className="text-xl font-semibold text-[var(--color-text-primary)]">
                    {topper.name}
                  </h3>
                  <p className="text-[var(--color-text-secondary)]">{topper.score}</p>
                  <Button className="mt-4 bg-[var(--color-primary)] hover:bg-[var(--color-secondary)]">
                    Read More
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery2;
