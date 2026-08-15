import Navbar1 from '@/shared/Navbar1'
import Navbar2 from '@/shared/Navbar2'
import React from 'react'
import CategoryCarousel from './CategoryCarousel'
import Footer from '@/shared/Footer'
import Banner from '../shared/Banner'
import ImageDescription from './ImageDescription'
import SchoolMoto from './SchoolMoto'
import Statistics from './Statistics'
import Gallery1 from './Gallery1'
import Gallery2 from './Gallery2'
import Events from './Events'
import Activities from './Activities'
import SchoolHouses from './SchoolHouses'
import ImportantDays from './ImportantDays'
import VideoGallery from './VideoGallery'
import Testimonials from './Testimonials'

const Home = () => {
  const data = {
  heading: "LEAD. INSPIRE. SUCCEED.",
  title: "About the Instils",
  description1:`Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.`,
  imageSrc:
    "https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?cs=srgb&dl=pexels-anastasiya-gepp-654466-1462630.jpg&fm=jpg",
  description2: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of de Finibus Bonorum et Malorum (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, Lorem ipsum dolor sit amet.., comes from a line in section 1.10.32.",
};
  return (
    <div>
        <Navbar1 />
        <Navbar2 />
        <CategoryCarousel />
        <Banner />
        <ImageDescription 
          heading={data.heading}
          title={data.title}
          imageSrc={data.imageSrc}
          description1={data.description1}
          description2={data.description2}
        />
        <SchoolMoto />
        <Statistics />
        <Gallery1 />
        <Gallery2 />
        <Events />
        <Activities />
        <SchoolHouses />
        <ImportantDays />
        <VideoGallery />
        <Testimonials />
        <Footer />
    </div>
  )
}

export default Home