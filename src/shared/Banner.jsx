import React from "react";

const Banner = () => {
  return (
    <div className="flex w-full h-[140px] bg-[var(--color-primary)] items-center justify-center">
      <h1 className="text-[var(--color-optional)] text-4xl font-semibold">
        For Admissions, connect us{" "} 
        <span className="text-white font-semibold">+91 9189456734</span>
      </h1>
    </div>
  );
};

export default Banner;