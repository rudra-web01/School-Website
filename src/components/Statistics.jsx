import React from "react";

const Statistics = () => {
  const stats = [
    {
      title: "HAPPY STUDENTS",
      value: "10,000 +",
    },
    {
      title: "CBSE RESULT",
      value: "100%",
    },
    {
      title: "QUALIFIED STAFF",
      value: "1000+",
    },
    {
      title: "STUDENT AWARDS WON",
      value: "2000+",
    },
  ];

  return (
    <div className="flex flex-wrap justify-center items-center bg-[var(--color-text-optional)] py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14 pt-20 max-w-7xl mx-auto">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="flex flex-col justify-center items-center rounded-b-full shadow-lg overflow-hidden"
          >
            {/* Top Section */}
            <div 
            className="w-full text-center rounded-t-xl py-12"
            style={{backgroundColor: "var(--color-primary"}}
            >
              <h3 className="text-[var(--color-optional)] text-wrap font-bold text-lg">{stat.title}</h3>
            </div>
            {/* Bottom Section */}
            <div className="bg-[var(--color-optional)] w-full text-center py-12">
              <p className="text-[var(--color-primary)] text-3xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Statistics;