import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Button } from './ui/button';

const CategoryCarousel = () => {
  const category = [
    {
      image: 'https://www.jhs.ac.in/images/blog/evolution-of-indian-boarding-school-education-over-centuries.jpg',
      title: 'Empowering Students',
      description: 'Our school fosters creativity, learning, and innovation.',
    },
    {
      image: 'https://images.pexels.com/photos/4019754/pexels-photo-4019754.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
      title: 'World-Class Education',
      description: 'Dedicated to providing a globally recognized curriculum.',
    },
    {
      image: 'https://www.jhs.ac.in/images/blog/benefits-of-educational-tour-for-school-students.jpg',
      title: 'Bright Futures',
      description: 'Preparing students to excel in academics and life.',
    },
  ];

  return (
    <div className="w-full w-7xl h-[500px] mx-auto">
      <Carousel className="relative">
        <CarouselContent>
          {category.map((cat, index) => (
            <CarouselItem key={index} className="relative flex-shrink-0 w-full h-[500px]">
              {/* Background Image */}
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover rounded-none"
              />
              {/* Overlay Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6 text-[var(--color-optional)]">
                <h2 className="text-2xl font-bold">{cat.title}</h2>
                <p className="text-sm mt-2">{cat.description}</p>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {/* Navigation Buttons */}
        <CarouselPrevious className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-[var(--color-optional)] rounded-full p-2 shadow">
          &#8592; prev
        </CarouselPrevious>
        <CarouselNext className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[var(--color-optional)] rounded-full p-2 shadow">
          next &#8594;
        </CarouselNext>
      </Carousel>
    </div>
  );
};

export default CategoryCarousel;