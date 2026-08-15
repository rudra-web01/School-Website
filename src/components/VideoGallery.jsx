import React, { useState } from "react";

const VideoGallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Chairman Message",
    "Sports",
    "Activities",
    "Virtual Tour",
    "Miscellaneous",
  ];

  const videos = [
    { id: 1, category: "Sports", title: "Sports Day Highlights", url: "https://via.placeholder.com/300" },
    { id: 2, category: "Chairman Message", title: "Chairman Speech", url: "https://via.placeholder.com/300" },
    { id: 3, category: "Activities", title: "Annual Fest", url: "https://via.placeholder.com/300" },
    { id: 4, category: "Virtual Tour", title: "Campus Virtual Tour", url: "https://via.placeholder.com/300" },
    { id: 5, category: "Miscellaneous", title: "Cultural Dance", url: "https://via.placeholder.com/300" },
    { id: 6, category: "Sports", title: "Inter-School Matches", url: "https://via.placeholder.com/300" },
    { id: 7, category: "Activities", title: "Art Workshop", url: "https://via.placeholder.com/300" },
    { id: 8, category: "Miscellaneous", title: "Talent Show", url: "https://via.placeholder.com/300" },
    { id: 9, category: "Chairman Message", title: "Motivational Speech", url: "https://via.placeholder.com/300" },
  ];

  const filteredVideos =
    activeCategory === "All"
      ? videos
      : videos.filter((video) => video.category === activeCategory);

  return (
    <div className="p-14 bg-[var(--color-text-optional)]">
      {/* Heading */}
      <div className="text-center pt-20">
        <h1 
        className="flex items-center text-2xl font-bold space-x-4"
        style={{color: "var(--color-primary)"}}
        >Video Gallery <div className="w-16 h-[2px] bg-[var(--color-primary)] mt-1 ml-4"></div></h1>
         
        <h2 
        className="flex text-4xl text-[var(--color-text-secondary)] font-bold mt-4"
        style={{color: "var(--color-text-primary)"}}
        >Our Video Gallery</h2>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-4 mt-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-full font-medium ${
              activeCategory === category
                ? "bg-[var(--color-primary)] text-[var(--color-optional)] border"
                : "bg-[var(--color-text-optional)] border text-[var(--color-text-secondary)] hover:bg-gray-300"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Video Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {filteredVideos.map((video) => (
          <div key={video.id} className="bg-[var(--color-optional)] shadow rounded-lg overflow-hidden">
            <img
              src={video.url}
              alt={video.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-bold text-[var(--color-text-secondary)]">{video.title}</h3>
              <p className="text-sm text-[var(--color-text-secondary)] mt-2">{video.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoGallery;