import Banner from "@/shared/Banner";
import Navbar1 from "@/shared/Navbar1";
import Navbar2 from "@/shared/Navbar2";
import React from "react";
import Statistics from "./Statistics";
import Footer from "@/shared/Footer";

const Values = () => {
  return (
    <div>
      <Navbar1 />
      <Navbar2 />
      <div>
        {/* Background Image */}
        <img
          src="https://prudenceschools.com/wap/uploads/Website%20header_page-0012.jpg"
          alt="Awards Logo"
          className="w-full h-[550px] object-cover"
        />
        <Banner />
      </div>
      {/* Image Description section */}
      <div className="bg-[var(--color-optional)] flex flex-col md:flex-row items-center gap-12 px-8 py-12">
        {/* Image Section */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://prudenceschools.com/wap/uploads/values_and_attributes.jpeg"
            alt="Values & Attributes"
            className="w-full md:w-[80%] rounded-lg shadow-lg"
          />
        </div>

        {/* Description Section */}
        <div className="w-full md:w-1/2">
          <h1 className="flex items-center text-[var(--color-primary)] text-4xl font-bold">
            VALUES & ATTRIBUTES
            <div className="w-24 h-[3px] ml-4 bg-[var(--color-primary)]"></div>
          </h1>
          <span className="text-6xl text-pink-500 font-semibold block mt-4">
            We strive to seek,
          </span>
          <p className="text-[var(--color-text-primary)] font-bold text-6xl leading-tight">
            to reach out, inform, involve, and take along with us all those who
            share our values and beliefs.
          </p>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-[var(--color-optional)] p-24 w-full space-y-8">
        {/* Each row contains a heading and its corresponding paragraph in an attached format */}
        <div className="flex w-full">
          <h2 className="text-4xl font-bold text-white bg-purple-600 px-6 py-4 w-1/3">
            EXCELLENCE
          </h2>
          <p className="text-lg text-purple-900 bg-purple-200 px-6 py-4 w-2/3">
            Instils the pursuit of excellence as the first step towards a more
            effective and satisfying life. We encourage students to strive for
            excellence in all their endeavors and realize their full potential.
          </p>
        </div>

        <div className="flex w-full">
          <h2 className="text-4xl font-bold text-white bg-green-700 px-6 py-4 w-1/3">
            INTEGRITY
          </h2>
          <p className="text-lg text-green-900 bg-green-200 px-6 py-4 w-2/3">
            Instils integrity and high moral character by adhering to ethical
            principles, acting honorably, and ensuring consistency between
            beliefs, words, and actions.
          </p>
        </div>

        <div className="flex w-full">
          <h2 className="text-4xl font-bold text-white bg-blue-700 px-6 py-4 w-1/3">
            CREATIVITY & INNOVATION
          </h2>
          <p className="text-lg text-blue-900 bg-blue-200 px-6 py-4 w-2/3">
            Instils the awakening of each student's unique individuality and
            creativity, making them realize the importance of exploration and
            innovation.
          </p>
        </div>

        <div className="flex w-full">
          <h2 className="text-4xl font-bold text-white bg-orange-600 px-6 py-4 w-1/3">
            RESPECT & RESPONSIBILITY
          </h2>
          <p className="text-lg text-orange-900 bg-orange-200 px-6 py-4 w-2/3">
            Instils respect and responsibility by fostering a culture of trust,
            accountability, and mutual dignity in interactions.
          </p>
        </div>

        <div className="flex w-full">
          <h2 className="text-4xl font-bold text-white bg-yellow-600 px-6 py-4 w-1/3">
            LEADERSHIP
          </h2>
          <p className="text-lg text-yellow-900 bg-yellow-200 px-6 py-4 w-2/3">
            Instils leadership qualities that inspire, empower, and cultivate
            vision, driving positive change in society.
          </p>
        </div>

        <div className="flex w-full">
          <h2 className="text-4xl font-bold text-white bg-teal-600 px-6 py-4 w-1/3">
            COMMUNITY
          </h2>
          <p className="text-lg text-teal-900 bg-teal-200 px-6 py-4 w-2/3">
            Instils the importance of community building, fostering strong
            relationships, and working together for shared success.
          </p>
        </div>

        <div className="flex w-full">
          <h2 className="text-4xl font-bold text-white bg-red-600 px-6 py-4 w-1/3">
            ENVIRONMENTAL CONSCIOUSNESS
          </h2>
          <p className="text-lg text-red-900 bg-red-200 px-6 py-4 w-2/3">
            Instils awareness and responsibility toward sustainable practices,
            ensuring a greener and better future.
          </p>
        </div>
      </div>
      <Statistics />
      <Footer />
    </div>
  );
};

export default Values;
