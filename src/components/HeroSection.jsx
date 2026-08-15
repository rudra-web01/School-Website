import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const HeroSection = () => {
  const slides = [
    {
      id: 1,
      image: "https://www.nps.ac.in/assets/img/nps/NPS-principal.jpeg",
      title: "Join the Best Schools in India",
      subtitle: "Shape the Future with Quality Education",
    },
    {
      id: 2,
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Staples_High_School%2C_Westport%2C_CT.jpg/1200px-Staples_High_School%2C_Westport%2C_CT.jpg",
      title: "World-Class Education for Every Child",
      subtitle: "Empowering Students for a Brighter Tomorrow",
    },
    {
      id: 3,
      image: "https://www.oakridge.in/wp-content/uploads/2024/06/First-Day-School-e1718272560628.jpg",
      title: "Your Child’s First Step to Success",
      subtitle: "Join a Thriving Learning Community",
    },
  ];

  return (
    <div className="relative w-full h-screen">
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{ delay: 4000 }}
        loop
        className="w-full h-screen"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="w-full h-[600px] bg-cover bg-center flex items-center justify-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="text-center text-[var(--color-optional)] bg-black/50 p-6 rounded-md">
                <h2 className="text-4xl font-bold">{slide.title}</h2>
                <p className="mt-2 text-lg">{slide.subtitle}</p>
                <div className="mt-4 flex justify-center gap-4">
                  <button className="bg-[var(--color-primary)] text-[var(--color-optional)] px-6 py-3 rounded-md hover:[var(--color-secondary)] transition">
                    Enquire Now
                  </button>
                  <button className="bg-[var(--color-primary)] text-[var(--color-optional)] px-6 py-3 rounded-md hover:bg-[var(--color-secondary)] transition">
                    Know More
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSection;