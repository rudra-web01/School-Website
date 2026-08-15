import Banner from "@/shared/Banner";
import Footer from "@/shared/Footer";
import Navbar1 from "@/shared/Navbar1";
import Navbar2 from "@/shared/Navbar2";
import React from "react";
import Statistics from "./Statistics";

const Careers = () => {
  return (
    <div>
      <Navbar1 />
      <Navbar2 />
      <div>
        {/* Hero Image */}
        <img
          src="https://prudenceschools.com/wap/uploads/careers-bg.jpeg"
          alt="Awards Logo"
          className="w-full h-[550px] object-cover"
        />
        <Banner />
      </div>
      <div className="w-full bg-[var(--color-optional)] relative p-8">
        {/* Heading */}
        <div className="flex p-8 items-center justify-between">
            <div className="text-center pt-16">
              <h1
                className="flex items-center text-2xl font-bold space-x-2 text-[var(--color-primary)]"
              >
                REACH US FOR CAREER{" "}
                <div
                  className="w-24 h-[2px] mt-1 ml-4"
                  style={{ backgroundColor: "var(--color-primary)" }}
                ></div>
              </h1>
              <p className="text-5xl font-semibold mt-8 text-[var(--color-text-primary)]"><span className="text-[var(--color-primary)]">careers</span>@splitvalley.in | <span className="text-[var(--color-primary)]">careers</span>@splitvalleyschools.com</p>
            </div>
          </div>
          <p className="pl-8 text-[var(--color-text-primary)] font-semibold mb-10">We would be glad to have your CV for suitable job openings.</p>
      </div>
      <Statistics />
      <Footer />
    </div>
  );
};

export default Careers;
