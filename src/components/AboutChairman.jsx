import Navbar2 from "@/shared/Navbar2";
import React from "react";
import Banner from "../shared/Banner";
import Navbar1 from "@/shared/Navbar1";
import Footer from "@/shared/Footer";
import ImageDescription from "./ImageDescription";
import Statistics from "./Statistics";

const Connect = () => {
  const chairmanData = {
    heading: "Nimisha Kaur",
    title: `Our Chairman`,
    imageSrc: `https://www.womenscollegekolkata.ac.in/uploads/1732600296_wcc_principal.jpg`,
    description1: `Dr. G.S. Matharoo, Chairman, Prudence Group of Schools has a great passion for providing the right education system especially for the school going students. There was a deep sense of disquiet about several aspects of our educational system, particularly the school system, which he sincerely wished to set it right. His ardent desire drove him to voluntarily retire from his successful career in the Indian Civil Service when it was at its peak, and take upon himself the responsibility to set up schools on the lines of his principles and beliefs. He was so enamoured with the inclination to serve the nation with his contribution towards facilitating a good education system, that nothing could thwart him from starting a new chain of school by the name of Prudence. With his unparalleled commitment to the cause of education and a dream for a truly educated and self-sufficient nation, he started reforming and practising in his schools, those essential areas that needed urgent attention. He has been pioneering far reaching transformation in the field of School Education through his dynamic and visionary leadership.

Dr Matharoo’s ways are very refreshing as he relates from real life situations sharing instances from his own life and leading by examples. He dwells on the overall development of the students and emphasizes on personalized attention to be given to each student.

`,
    description2: `He inspires his school heads and team members to focus on the present grooming and nurturing of the students so that their future is taken care of. For more than a decade now, he has successfully delivered amongst others- attainment based learning; personal learning plans; performance-based learning; advanced technologies as tools; and teachers as facilitators.

His education system is highly relevant to the present-day needs. He challenges students, parents, teachers to work and think outside the traditional mind set. His success can also be attributed to a determined focus on the holistic development of each student while providing academic rigour so that students score high grades and deliver superior performances. This has been achieved by providing individualized support and a nurturing environment to each student, creating systems that embrace and engage the students and furnishing them with the information, tools and facilities they need at every step of their way ahead. Here students are very proactive and they look forward to come to school.

As a leader of the organisation, he has contributed tremendously to its growth and development, bringing innovation in the standards of education in his schools. There is sea change in the schools steered by him.`,
  };
  return (
    <div>
      <Navbar1 />
      <Navbar2 />
      <div>
        <img
          src="https://miro.medium.com/v2/resize:fit:1400/1*QBBQWsHKza6tCOylfFAdPA.jpeg"
          alt="contact us logo"
          className="w-full h-[550px] object-cover"
        />
        <Banner />
        <div>
        <ImageDescription 
        heading={chairmanData.heading}
        title={chairmanData.title}
        imageSrc={chairmanData.imageSrc}
        description1={chairmanData.description1}
        description2={chairmanData.description2}
        />
        <div className="flex text-2xl items-center justify-center font-bold p-6"
        style={{backgroundColor: "var(--color-primary)"}}
        >
            <h2 className="pl-14">Viral is an educationist par excellence who is prepared to thrive and willing to make a difference.</h2>
        </div>
        </div>
      </div>
      <Statistics />
      
      <Footer />
    </div>
  );
};

export default Connect;
