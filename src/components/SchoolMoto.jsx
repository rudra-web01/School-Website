import React from "react";

const SchoolMoto = () => {
    const words = ["Excellence", "Innovation", "Growth", "Integrity", "Community"];

    return (
      <div className="relative w-full h-[400px] flex items-center justify-center">
        {/* Center Image */}
        <div
          className="relative w-40 h-40 rounded-full bg-cover bg-center shadow-lg border-4 border-[var(--color-text-secondary)]"
          style={{ backgroundImage: "url('https://via.placeholder.com/200')" }}
        ></div>
  
        {/* Words around the circle with animation */}
        {words.map((word, index) => {
          const angle = (index / words.length) * 2 * Math.PI; // Calculate angle for each word
          const x = Math.cos(angle) * 150; // Horizontal position (radius: 150px)
          const y = Math.sin(angle) * 150; // Vertical position (radius: 150px)
  
          return (
            <span
              key={index}
              className={`absolute text-lg font-bold text-[var(--color-optional)] bg-[var(--color-primary)] px-3 py-1 rounded-lg shadow-md transform -translate-x-1/2 -translate-y-1/2 animate-pop`}
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                animationDelay: `${index * 0.3}s`, // Delay based on word index
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
  );
};

export default SchoolMoto;