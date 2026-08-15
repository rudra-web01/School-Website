import Banner from "@/shared/Banner";
import Navbar1 from "@/shared/Navbar1";
import Navbar2 from "@/shared/Navbar2";
import React from "react";
import ImageDescription from "./ImageDescription";
import Statistics from "./Statistics";
import SchoolHouses from "./SchoolHouses";
import Footer from "@/shared/Footer";

const ScholasticHouses = () => {
  const houseData = {
    heading: `OUR SCHOLAR HOUSE SYSTEM`,
    imageSrc: `https://prudenceschools.com/wap/uploads/house-prudence.png`,
    title: `TagLines:`,
    description1: `The Prudence Group of Schools' house system offers students extensive opportunities to participate in a diverse array of activities, both academic and extracurricular.

These activities encompass sports tournaments, drama productions, music concerts, community service initiatives, and more.

Every student is assigned to one of the four houses—SUBHASH, TAGORE, AUROBINDO, or RAMAN — each of which competes in various inter-house challenges spanning academic and co-curricular events.`,
  };
  return (
    <div>
      <Navbar1 />
      <Navbar2 />
      <div>
        <img
          src="https://prudenceschools.com/wap/uploads/coscholastic-houses.jpeg"
          alt="School Leadership Logo"
          className="w-full h-[550px] object-cover"
        />
        <Banner />
        <div >
          <ImageDescription
            heading={houseData.heading}
            imageSrc={houseData.imageSrc}
            title={houseData.title}
            description1={houseData.description1}
          />

        </div>
        <Statistics />
        <SchoolHouses />
        <Footer />
      </div>
    </div>
  );
};

export default ScholasticHouses;
