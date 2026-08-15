import React, { useState } from "react";
import { Button } from "./ui/button";

const Testimonials = () => {
  const testimonials = [
    {
      name: "John Doe",
      image: "https://via.placeholder.com/150",
      review:
        "The school provides excellent education and extracurricular activities. My child loves it here! The teachers are very supportive and focus on every student's growth individually.",
      role: "Parent",
    },
    {
      name: "Jane Smith",
      image: "https://via.placeholder.com/150",
      review:
        "The staff is very professional and caring. The environment is amazing for kids. I truly appreciate the commitment they have toward children's education.",
      role: "Teacher",
    },
    {
      name: "Emily Johnson",
      image: "https://via.placeholder.com/150",
      review:
        "One of the best schools in the area! Highly recommended for quality education and a strong focus on both academics and extracurriculars.",
      role: "Student",
    },
    {
      name: "Michael Brown",
      image: "https://via.placeholder.com/150",
      review:
        "This school has changed my child's life. It's an amazing place for learning with a wonderful staff and great facilities. My child has grown both academically and socially here.",
      role: "Parent",
    },
    {
      name: "Sophia Williams",
      image: "https://via.placeholder.com/150",
      review:
        "A great environment for growth and development. Highly recommended! The school focuses on overall personality development and provides ample opportunities for students.",
      role: "Teacher",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [expandedReview, setExpandedReview] = useState(null); // Track which review is expanded

  const handleNext = () => {
    if (currentIndex < testimonials.length - 3) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const toggleReadMore = (index) => {
    setExpandedReview(expandedReview === index ? null : index);
  };

  return (
    <div className="bg-[var(--color-optional)] py-8 px-10 relative">
      {/* Header */}
      <div className="text-center pt-20">
        <h1
          className="flex items-center text-2xl font-bold space-x-4"
          style={{ color: "var(--color-primary)" }}
        >
          SCHOOL REVIEWS{" "}
          <div className="w-16 h-[2px] bg-[var(--color-primary)] mt-1 ml-4"></div>
        </h1>

        <h2 className="flex text-4xl text-[var(--color-text-primary)] font-bold mt-4">
          Reviews for our schools
        </h2>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center mt-8">
        <Button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="bg-[var(--color-primary)] text-[var(--color-optional)] px-4 py-2 rounded-full shadow disabled:opacity-50 disabled:cursor-not-allowed"
        >
          &#8592; Prev
        </Button>
        <Button
          onClick={handleNext}
          disabled={currentIndex >= testimonials.length - 3}
          className="bg-[var(--color-primary)] text-[var(--color-optional)] px-4 py-2 rounded-full shadow disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next &#8594;
        </Button>
      </div>

      {/* Testimonials Section */}
      <div className="w-full overflow-hidden mt-8">
        <div
          className="flex transition-transform duration-500"
          style={{
            transform: `translateX(-${currentIndex * (100 / 3)}%)`,
          }}
        >
          {testimonials.map((testimonial, index) => (
            <div key={index} className="flex-shrink-0 w-1/3 px-4">
              <div className="bg-[var(--color-text-optional)] shadow-lg rounded-lg p-6 text-center">
                {/* Avatar */}
                <div className="relative w-24 h-24 rounded-full mx-auto mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-[var(--color-primary)]"
                  />
                </div>

                {/* Testimonial Content */}
                <h3 className="text-lg font-semibold text-[var(--color-text-secondary)] mt-2">
                  {testimonial.name}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {testimonial.role}
                </p>

                {/* Review with "Read More" */}
                <p className="text-[var(--color-text-secondary)] mt-4">
                  {expandedReview === index
                    ? testimonial.review
                    : `${testimonial.review.slice(0, 100)}...`}
                </p>
                <button
                  onClick={() => toggleReadMore(index)}
                  className="w-1/2 px-6 py-2 rounded-lg text-[var(--color-optional)] bg-[var(--color-primary)] font-bold mt-2"
                >
                  {expandedReview === index ? "Read Less" : "Read More"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
